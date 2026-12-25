import type { RequestMessage, ResponseMessage } from '@shared/messages';
import { GitError } from '@shared/errors';
import type { CustomAutolink } from '@shared/autolinks';
import type { FixupCommitArgsOptions } from '@shared/fixupCommit';
import type { RefExpectation } from '@shared/refRevalidation';
import type { BranchCheckoutTarget, CherryPickOptions, Commit, CompareMode, GraphFilters, InteractiveRebaseConfig, RebaseRangeCommit, MergeOptions, PersistedUIState, PushForceMode, ResetMode, RevertOptions, SlotValue, CommitParentInfo, FileChangeStatus, MultiDiffFile, MultiDiffSource, WorktreeBranchMode, ToolbarBooleanSetting, WorktreeFolderNameStyle } from '@shared/types';
import { useGraphStore } from '../stores/graphStore';
import {
  COMMIT_NAVIGATION_MESSAGES,
  decideHeadContinuation,
  decideHeadNavigation,
  decideLoadedCommitNavigation,
  type HeadContinuationDecision,
  type HeadNavigationDecision,
  type LoadedCommitDecision,
} from '../utils/headNavigation';
import { findHeadCommitHash } from '../utils/commitRefs';
import type { ResolvedWorktreePaths } from '../utils/worktreePathChoice';
import type { SettingSaveOutcome } from '../utils/settingDrafts';

/**
 * The subset of the active filters that may reach git.
 *
 * Author and text filtering stay client-side: the webview needs the full commit
 * ancestry to compute topology, and handing those to `git log` would punch holes
 * in the stream. Every request that walks the log shares this one rule, so a new
 * backend-side filter is added here rather than at three call sites.
 */
function backendFilters(filters: GraphFilters): Pick<GraphFilters, 'branches' | 'afterDate' | 'beforeDate'> {
  const { branches, afterDate, beforeDate } = filters;
  return { branches, afterDate, beforeDate };
}

declare const acquireVsCodeApi: () => {
  postMessage: (message: unknown) => void;
  getState: () => unknown;
  setState: (state: unknown) => void;
};

/** Fail every request still waiting in a pending-request map, and empty it. */
function rejectAll(pending: Map<unknown, { reject: (error: Error) => void }>, error: Error) {
  for (const request of pending.values()) request.reject(error);
  pending.clear();
}

class RpcClient {
  private vscode: ReturnType<typeof acquireVsCodeApi> | undefined;
  private initialized = false;
  private nextRequestId = 1;
  private pendingPushedChecks = new Map<string, { resolve: (pushed: boolean) => void; reject: (error: Error) => void }>();
  private pendingParentLookups = new Map<number, { resolve: (parents: CommitParentInfo[]) => void; reject: (error: Error) => void }>();
  private parentRequestIdByHash = new Map<string, number>();
  private pendingPush: { resolve: (message: string) => void; reject: (error: Error) => void } | null = null;
  private pendingCommitMessages = new Map<string, { resolve: (message: string) => void; reject: (error: Error) => void }>();
  private pendingRebaseRanges = new Map<string, { resolve: (commits: RebaseRangeCommit[]) => void; reject: (error: Error) => void }>();
  /** A `getGitVersion` request is in flight; the answer is kept in the store for the session. */
  private gitVersionRequested = false;
  /**
   * One-shot: re-select the head row once the next reloaded commit list lands.
   *
   * An amend always changes the tip's hash, and `setCommits` keeps the selection
   * only while its hash still resolves — so without this an amend would clear the
   * selection every time. Resolved from the head ref rather than from a hash the
   * backend hands back, which keeps it correct in detached HEAD too.
   */
  private selectHeadOnNextLoad = false;
  /** One-shot slot for a `resolveWorktreePath` request awaiting its `worktreePathResolved` response. */
  private pendingWorktreePath: { requestId: number; resolve: (value: ResolvedWorktreePaths) => void; reject: (error: Error) => void } | null = null;
  /** One-shot slot for a `getWorktreeEnvFiles` request awaiting its `worktreeEnvFiles` response. */
  private pendingWorktreeEnvFiles: {
    requestId: number;
    resolve: (value: { ignoredEnvFiles: string[]; envFilesPresent: boolean }) => void;
    reject: (error: Error) => void;
  } | null = null;
  /** `getBranchPrefix` requests awaiting their `branchPrefix` response, by request id. */
  private pendingBranchPrefixes = new Map<number, (prefix: string) => void>();
  /**
   * Promise slot for correlating a dialog-initiated git action with its
   * backend response. Used by FilePickerDialog to lift its `isRunning` busy
   * state on the actual response (success or error), not on an unrelated
   * store update. See `awaitNextDialogAction()`.
   */
  private pendingDialogAction: { resolve: () => void; reject: (error: string) => void } | null = null;
  /** Settings dialog saves awaiting their `settingSaveResult`, by request id. */
  private pendingSettingSaves = new Map<number, (outcome: SettingSaveOutcome) => void>();
  /**
   * `getCommitsByHash` requests (GH #214) re-reading the revealed extras after a
   * refresh. Each carries the `revealGeneration` it was asked under; a reply that
   * outlived a filter change, repo switch or Hide is dropped.
   */
  private pendingExtrasRevalidations = new Map<number, { hashes: string[]; revealGeneration: number }>();
  /**
   * The `getCommitsByHash` request of the navigation in flight, if it is waiting
   * on one. A reply to any other request belongs to a navigation that already
   * ended, and must not land over the one running now.
   */
  private activeNavigationFetch: { requestId: number; hash: string; revealGeneration: number } | null = null;

  private messageHandler = (event: MessageEvent) => {
    const message = event.data as ResponseMessage;
    this.handleMessage(message);
  };

  initialize() {
    if (this.initialized) return;
    this.initialized = true;

    if (typeof acquireVsCodeApi !== 'undefined') {
      this.vscode = acquireVsCodeApi();
    }

    window.addEventListener('message', this.messageHandler);

    // Ask once up front so the Avatars section and the Author-header gear render
    // their correct variant instead of briefly showing the unauthorized one.
    // This is also the page's first message, which tells `WebviewPanelHost` that
    // the listener above is ready: until then it holds every message, the first
    // commits included. Something must always be sent here.
    this.getAvatarAuthState();
  }

  dispose() {
    window.removeEventListener('message', this.messageHandler);
    this.initialized = false;
    this.rejectPendingLookups('RPC client disposed');
    if (this.pendingWorktreePath) {
      this.pendingWorktreePath.reject(new Error('RPC client disposed'));
      this.pendingWorktreePath = null;
    }
    if (this.pendingWorktreeEnvFiles) {
      this.pendingWorktreeEnvFiles.reject(new Error('RPC client disposed'));
      this.pendingWorktreeEnvFiles = null;
    }
    for (const resolve of this.pendingBranchPrefixes.values()) resolve('');
    this.pendingBranchPrefixes.clear();
    this.clearPendingDialogAction();
    for (const resolve of this.pendingSettingSaves.values()) resolve({ ok: false, reason: 'failed', message: 'RPC client disposed' });
    this.pendingSettingSaves.clear();
    this.pendingExtrasRevalidations.clear();
    this.activeNavigationFetch = null;
  }

  private handleMessage(message: ResponseMessage) {
    const store = useGraphStore.getState();

    switch (message.type) {
      case 'commits':
        store.setCommits(message.payload.commits);
        this.revalidateRevealedExtras();
        this.applyPendingHeadSelection();
        if (message.payload.totalLoadedWithoutFilter !== undefined) {
          store.setTotalLoadedWithoutFilter(message.payload.totalLoadedWithoutFilter);
        }
        store.setIsLoadingRepo(false);
        // T034: re-run any active working-tree compare when the graph refreshes (FR-032)
        store.maybeRerunCompareForWorkingTree();
        this.firePrefetch();
        this.prefetchFilterDataIfMissing();
        break;
      case 'commitsAppended': {
        if (message.payload.generation !== store.fetchGeneration) {
          store.setPrefetching(false);
          // A stale batch means the graph was reloaded mid-navigation; the
          // located HEAD position no longer applies.
          store.resetGoToHead();
          break;
        }
        store.appendCommits(message.payload.commits, message.payload.totalLoadedWithoutFilter);
        store.setHasMore(message.payload.hasMore);
        store.setPrefetching(false);
        this.continueGoToHeadAfterAppend();
        // Auto-retry: if batch yielded no visible commits and cap not reached, fetch more
        const updatedStore = useGraphStore.getState();
        if (
          updatedStore.consecutiveEmptyBatches > 0 &&
          updatedStore.consecutiveEmptyBatches < 3 &&
          updatedStore.hasMore
        ) {
          this.firePrefetch();
        }
        break;
      }
      case 'headLocation': {
        // Ignore unsolicited/stale answers (e.g. after a refresh reset the flow).
        if (store.goToHeadState !== 'locating') break;
        const { hash, index } = message.payload;
        const decision = decideHeadNavigation({
          hash,
          index,
          loadedCount: store.commits.length,
          mergedIndex: hash ? store.mergedCommits.findIndex((c) => c.hash === hash) : -1,
          isHiddenClientSide: hash ? store.hiddenCommitHashes.has(hash) : false,
          hasMore: store.hasMore,
        });
        this.applyHeadNavigation(decision, hash);
        break;
      }
      case 'commitsByHash':
        this.handleCommitsByHash(message.payload.requestId, message.payload.commits, message.payload.failed === true);
        break;
      case 'headLocationFailed':
        // Only this response — never the generic `error` below — ends the flow
        // on a failure, because only this one is known to belong to it.
        if (store.goToHeadState !== 'locating') break;
        store.resetGoToHead();
        store.setError(message.payload.error.message);
        break;
      case 'repoList':
        store.setRepos(message.payload.repos, message.payload.activeRepoPath);
        break;
      case 'settingsData':
        store.setUserSettings(message.payload.settings);
        break;
      case 'settingSaveResult': {
        const { requestId, error } = message.payload;
        const resolve = this.pendingSettingSaves.get(requestId);
        this.pendingSettingSaves.delete(requestId);
        resolve?.(error === undefined ? { ok: true } : { ok: false, reason: 'failed', message: error });
        break;
      }
      case 'peerActivity':
        store.setPeerOperationInProgress(message.payload.busy);
        break;
      case 'backgroundFetchState':
        store.setBackgroundFetchRunning(message.payload.running);
        break;
      case 'fetchFinished':
        store.setRepoFetching(message.payload.repoPath, false);
        break;
      case 'branches':
        store.setBranches(message.payload.branches);
        break;
      case 'commitDetails':
        store.setCommitDetails(message.payload.details);
        break;
      case 'loading':
        store.setLoading(message.payload.loading);
        break;
      case 'error': {
        const errorMessage = message.payload.error.message;
        store.setError(errorMessage);
        store.setIsRefreshing(false);
        store.setWorktreeListLoading(false);
        // Deliberately does NOT reset Go to HEAD: this generic error belongs to
        // some other request (a failing background getCommitDetails, signature
        // lookup, …) and aborting an in-flight navigation over it left the user
        // with an unrelated toast and a graph that never moved. Every phase of
        // the flow has its own terminal response — headLocation,
        // headLocationFailed, commitsAppended, prefetchError — so it always ends
        // on a message that is actually its own.
        this.rejectPendingLookups(errorMessage);
        if (this.pendingWorktreePath) {
          this.pendingWorktreePath.reject(new Error(errorMessage));
          this.pendingWorktreePath = null;
        }
        if (this.pendingWorktreeEnvFiles) {
          this.pendingWorktreeEnvFiles.reject(new Error(errorMessage));
          this.pendingWorktreeEnvFiles = null;
        }
        if (this.pendingDialogAction) {
          const { reject } = this.pendingDialogAction;
          this.pendingDialogAction = null;
          reject(errorMessage);
        }
        break;
      }
      case 'commitMessage': {
        const pending = this.pendingCommitMessages.get(message.payload.hash);
        if (pending) {
          this.pendingCommitMessages.delete(message.payload.hash);
          pending.resolve(message.payload.message);
        }
        break;
      }
      case 'compareError': {
        // Latest-wins: ignore stale errors (e.g. CANCELLED from a superseded compare) whose
        // requestId no longer matches the active one. This guards both the cancellation race
        // (a newer compare's success would otherwise get dropped) and accidental routing of
        // unrelated errors into the compare panel.
        if (store.comparePanelUI.activeRequestId !== message.payload.requestId) break;
        const errorMessage = message.payload.error.message;
        const errorCode = (message.payload.error as { code?: string }).code;
        if (errorCode === 'CANCELLED') {
          store.endCompareCancelled();
        } else {
          store.endCompareError(errorMessage);
        }
        break;
      }
      case 'prefetchError':
        store.setError(message.payload.error.message);
        store.setPrefetching(false);
        store.resetGoToHead();
        break;
      case 'success':
        store.setSuccessMessage(message.payload.message);
        if (this.pendingDialogAction) {
          const { resolve } = this.pendingDialogAction;
          this.pendingDialogAction = null;
          resolve();
        }
        break;
      case 'pushResult':
        if (this.pendingPush) {
          if (message.payload.success) {
            store.setSuccessMessage(message.payload.message);
            this.pendingPush.resolve(message.payload.message);
          } else {
            store.setError(message.payload.message);
            this.pendingPush.reject(new GitError(message.payload.message, message.payload.errorCode));
          }
          this.pendingPush = null;
        }
        break;
      case 'remotes':
        store.setRemotes(message.payload.remotes);
        break;
      case 'stashes':
        store.setStashes(message.payload.stashes);
        break;
      case 'submodulesData':
        store.setSubmodules(message.payload.submodules, message.payload.stack);
        break;
      case 'submoduleOperationResult':
        if (message.payload.success) {
          store.setSuccessMessage('Submodule operation completed');
        } else {
          store.setError(message.payload.error ?? 'Submodule operation failed');
        }
        break;
      case 'cherryPickState':
        store.setCherryPickInProgress(message.payload.state === 'in-progress');
        break;
      case 'revertState':
        store.setRevertInProgress(message.payload.state === 'in-progress');
        break;
      case 'mergeState':
        store.setMergeInProgress(message.payload.state === 'in-progress');
        break;
      case 'rebaseState':
        store.setLoading(false);
        store.setRebaseInProgress(message.payload.state === 'in-progress');
        store.setRebaseConflictInfo(message.payload.conflictInfo);
        break;
      case 'rebaseRangeCommits': {
        const pending = this.pendingRebaseRanges.get(message.payload.upstream);
        if (pending) {
          this.pendingRebaseRanges.delete(message.payload.upstream);
          pending.resolve(message.payload.commits);
        }
        break;
      }
      case 'gitVersion':
        store.setGitVersion(message.payload.version);
        break;
      case 'rebaseCommits':
        store.setPendingRebaseEntries(message.payload.entries);
        break;
      case 'signatureInfo':
        store.setSignatureInfo(message.payload.hash, message.payload.signature);
        break;
      case 'signaturePresence':
        store.mergeSignaturePresence(message.payload.presence);
        break;
      case 'signaturePresenceFailed':
        store.markSignaturePresenceFailed(message.payload.hashes);
        break;
      case 'signaturesVerified':
        store.mergeVerifiedSignatures(message.payload.results);
        break;
      case 'commitPushedResult': {
        const pending = this.pendingPushedChecks.get(message.payload.hash);
        if (pending) {
          pending.resolve(message.payload.pushed);
          this.pendingPushedChecks.delete(message.payload.hash);
        }
        break;
      }
      case 'containingBranches':
        store.setContainingBranches(message.payload.hash, {
          branches: message.payload.branches,
          status: message.payload.status,
        });
        break;
      case 'worktreeList':
        store.setWorktreeList(message.payload.worktrees, message.payload.baseDir);
        break;
      case 'worktreePathResolved':
        // Latest-wins: ignore stale responses whose requestId no longer matches
        // the pending request (a slower earlier response must not resolve a newer one).
        if (this.pendingWorktreePath && this.pendingWorktreePath.requestId === message.payload.requestId) {
          this.pendingWorktreePath.resolve({
            nestedPath: message.payload.nestedPath,
            flatPath: message.payload.flatPath,
            hierarchical: message.payload.hierarchical,
          });
          this.pendingWorktreePath = null;
        }
        break;
      case 'worktreeEnvFiles':
        if (this.pendingWorktreeEnvFiles && this.pendingWorktreeEnvFiles.requestId === message.payload.requestId) {
          this.pendingWorktreeEnvFiles.resolve({
            ignoredEnvFiles: message.payload.ignoredEnvFiles,
            envFilesPresent: message.payload.envFilesPresent,
          });
          this.pendingWorktreeEnvFiles = null;
        }
        break;
      case 'branchPrefix': {
        const resolve = this.pendingBranchPrefixes.get(message.payload.requestId);
        this.pendingBranchPrefixes.delete(message.payload.requestId);
        resolve?.(message.payload.prefix);
        break;
      }
      case 'commitParents': {
        const lookupKey = message.payload.parents.map((parent) => parent.hash).join(',');
        const requestId = this.parentRequestIdByHash.get(lookupKey);
        if (requestId !== undefined) {
          const pending = this.pendingParentLookups.get(requestId);
          if (pending) {
            pending.resolve(message.payload.parents);
            this.pendingParentLookups.delete(requestId);
          }
          this.parentRequestIdByHash.delete(lookupKey);
        }
        break;
      }
      case 'checkoutNeedsStash':
        if (store.activeBranchCheckout?.requestId === message.payload.requestId
          && store.displayedRepoPath === message.payload.repoPath && !store.isLoadingRepo) {
          store.setPendingCheckout(message.payload);
        }
        break;
      case 'branchCheckoutFinished':
        if (store.activeBranchCheckout?.requestId === message.payload.requestId) {
          useGraphStore.setState({ activeBranchCheckout: null });
        }
        break;
      case 'checkoutCommitNeedsStash':
        store.setPendingCommitCheckout({ hash: message.payload.hash });
        break;
      case 'deleteBranchNeedsForce':
        store.setPendingForceDeleteBranch({ name: message.payload.name, deleteRemote: message.payload.deleteRemote });
        break;
      case 'checkoutPullFailed':
        store.setError(`Checked out '${message.payload.branch}'. Pull failed: ${message.payload.error.message}`);
        break;
      case 'avatarUrls':
        store.setGitHubAvatarUrls(message.payload.urls);
        break;
      case 'avatarAuthState':
        store.setAvatarAuthState(message.payload);
        break;
      case 'avatarCacheCleared':
        store.clearGitHubAvatarUrls();
        break;
      case 'tagMetadata':
        store.setTagMetadata(message.payload.metadata);
        break;
      case 'persistedUIState':
        store.hydratePersistedUIState(message.payload.uiState);
        break;
      case 'authorList':
        store.setRepoAuthorList(message.payload.repoPath, message.payload.authors);
        break;
      case 'currentUserEmail':
        store.setRepoUserEmail(message.payload.repoPath, message.payload.email);
        break;
      case 'authorListFailed': {
        const { repoPath, error } = message.payload;
        store.endAuthorListLoad(repoPath, !!error);
        // Only an open panel is waiting on the answer, so only it reports the failure.
        if (error && store.activeToggleWidget === 'filter') store.setError(error.message);
        break;
      }
      case 'uncommittedChanges':
        store.setUncommittedChanges(message.payload);
        break;
      case 'conflictState':
        store.setConflictState(message.payload);
        break;
      case 'whatsNew':
        store.setWhatsNew(message.payload);
        break;
      case 'initialData':
        store.setInitialData(message.payload);
        if (message.payload.commits !== null) this.revalidateRevealedExtras();
        store.setIsLoadingRepo(false);
        this.applyPendingHeadSelection();
        if (message.payload.errors.length > 0) {
          store.setError(`Some data sources failed: ${message.payload.errors.join('; ')}`);
        }
        // Re-run any active working-tree compare on initial data refresh (FR-032)
        store.maybeRerunCompareForWorkingTree();
        if (message.payload.commits !== null) {
          // The pages are already there; prefetching here would add one per refresh.
          if (!message.payload.keepsLoadedPages) this.firePrefetch();
          this.prefetchFilterDataIfMissing();
        }
        break;
      case 'compareResult': {
        // Latest-wins: ignore stale responses whose requestId no longer matches the active one.
        if (store.comparePanelUI.activeRequestId !== message.payload.requestId) break;
        store.endCompareSuccess(message.payload.result);
        break;
      }
    }
  }

  send(message: RequestMessage) {
    this.vscode?.postMessage(message);
  }

  getCommits(filters?: Partial<{ branches?: string[]; author?: string; authors?: string[]; afterDate?: string; beforeDate?: string; maxCount: number }>) {
    this.send({ type: 'getCommits', payload: { filters } });
  }

  /**
   * Scan the displayed repo's authors in the background. A no-op while a scan
   * of that repo is already running — the prefetch included — so opening the
   * Filter panel mid-prefetch waits on the one scan instead of starting another.
   */
  refreshAuthors() {
    const { displayedRepoPath, beginAuthorListLoad } = useGraphStore.getState();
    if (!displayedRepoPath || !beginAuthorListLoad(displayedRepoPath)) return;
    this.send({ type: 'getAuthors', payload: { repoPath: displayedRepoPath } });
  }

  /** Re-read the displayed repo's `user.email` — one config read, cheap enough for every Filter panel open. */
  refreshCurrentUserEmail() {
    const { displayedRepoPath } = useGraphStore.getState();
    if (!displayedRepoPath) return;
    this.send({ type: 'getCurrentUserEmail', payload: { repoPath: displayedRepoPath } });
  }

  /**
   * Prefetch what the Filter panel needs for the displayed repo, once per
   * session, so it never opens empty. Called when a page of commits lands — the
   * first load and every repo / submodule switch arrive as `initialData` —
   * because by then the backend shows that repo; a request sent mid-switch is
   * refused. `user.email` comes first and on its own, so "Me" is ready within
   * milliseconds; the author scan walks the whole history, hence after the first
   * page renders. Skips a repo already read, and an author scan git failed.
   */
  private prefetchFilterDataIfMissing() {
    const { authorScansByRepo, userEmailByRepo, displayedRepoPath } = useGraphStore.getState();
    if (!userEmailByRepo.has(displayedRepoPath)) this.refreshCurrentUserEmail();
    const scan = authorScansByRepo.get(displayedRepoPath);
    if (scan?.list || scan?.status === 'failed') return;
    this.refreshAuthors();
  }

  getBranches() {
    this.send({ type: 'getBranches', payload: {} });
  }

  getCommitDetails(hash: string) {
    this.send({ type: 'getCommitDetails', payload: { hash } });
  }

  navigateMatch(direction: 'next' | 'prev') {
    const store = useGraphStore.getState();
    if (store.searchState.matchIndices.length === 0) return;
    if (direction === 'next') store.nextMatch();
    else store.prevMatch();
    const hash = useGraphStore.getState().selectedCommit;
    if (hash) this.getCommitDetails(hash);
  }

  checkoutBranch(target: BranchCheckoutTarget, stash = false) {
    const store = useGraphStore.getState();
    if (store.activeBranchCheckout || store.isLoadingRepo || target.repoPath !== store.displayedRepoPath) return;
    const request = { ...target, requestId: this.nextRequestId++ };
    useGraphStore.setState({ activeBranchCheckout: request });
    this.send({ type: stash ? 'stashAndCheckout' : 'checkoutBranch', payload: request });
  }

  checkoutCommit(hash: string) {
    this.send({ type: 'checkoutCommit', payload: { hash } });
  }

  fetch(remote?: string, prune?: boolean, filters?: Partial<{ branches?: string[]; author?: string; maxCount: number }>) {
    const { displayedRepoPath, setRepoFetching } = useGraphStore.getState();
    setRepoFetching(displayedRepoPath, true);
    this.send({ type: 'fetch', payload: { repoPath: displayedRepoPath, remote, prune, filters } });
  }

  fastForwardLocalBranch(remote: string, branch: string, setUpstream?: boolean) {
    this.send({ type: 'fastForwardLocalBranch', payload: { remote, branch, setUpstream } });
  }

  copyToClipboard(text: string) {
    this.send({ type: 'copyToClipboard', payload: { text } });
  }

  openDiff(hash: string, filePath: string, parentHash?: string, status?: FileChangeStatus, isSubmodule?: boolean) {
    this.send({ type: 'openDiff', payload: { hash, filePath, parentHash, status, isSubmodule } });
  }

  /**
   * Dispatch a compare-refs RPC. The store's `beginCompare` MUST already have
   * been called with this `requestId` so the upcoming `compareResult` /
   * `error` response can be matched by id.
   */
  compareRefs(payload: { a: SlotValue; b: SlotValue; mode: CompareMode; requestId: string }) {
    this.send({ type: 'compareRefs', payload });
  }

  cancelCompare(requestId: string) {
    this.send({ type: 'cancelCompare', payload: { requestId } });
  }

  openCompareDiff(payload: { filePath: string; aHash: string | null; bHash: string | null; status: FileChangeStatus; title: string; isSubmodule?: boolean }) {
    this.send({ type: 'openCompareDiff', payload });
  }

  openMultiDiff(title: string, source: MultiDiffSource, files: MultiDiffFile[]) {
    this.send({
      type: 'openMultiDiff',
      // Only what the diff needs: a FileChange also carries counts and stage state.
      payload: { title, source, files: files.map(({ path, oldPath, status, isSubmodule }) => ({ path, oldPath, status, isSubmodule })) },
    });
  }

  openFile(hash: string, filePath: string) {
    this.send({ type: 'openFile', payload: { hash, filePath } });
  }

  openCurrentFile(filePath: string) {
    this.send({ type: 'openCurrentFile', payload: { filePath } });
  }

  refresh(filters?: Partial<{ branches?: string[]; author?: string; maxCount: number }>) {
    this.send({ type: 'refresh', payload: { filters } });
  }

  // Branch ops
  createBranch(name: string, startPoint?: string, checkout?: boolean) {
    this.send({ type: 'createBranch', payload: { name, startPoint, checkout } });
  }

  renameBranch(oldName: string, newName: string) {
    this.send({ type: 'renameBranch', payload: { oldName, newName } });
  }

  deleteBranch(name: string, force?: boolean, deleteRemote?: { remote: string; name: string }, expect?: RefExpectation) {
    this.send({ type: 'deleteBranch', payload: { name, force, deleteRemote, expect } });
  }

  deleteRemoteBranch(remote: string, name: string, expect?: RefExpectation) {
    this.send({ type: 'deleteRemoteBranch', payload: { remote, name, expect } });
  }

  mergeBranch(branch: string, options?: MergeOptions) {
    this.send({
      type: 'mergeBranch',
      payload: {
        branch,
        noFastForward: options?.noFastForward,
        noCommit: options?.noCommit,
        squash: options?.squash,
      },
    });
  }

  stashAndCheckoutCommit(hash: string) {
    this.send({ type: 'stashAndCheckoutCommit', payload: { hash } });
  }

  // Remote ops
  pushAsync(
    remote: string,
    branch: string,
    setUpstream?: boolean,
    forceMode?: PushForceMode,
    expect?: RefExpectation,
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      this.pendingPush = { resolve, reject };
      this.send({ type: 'push', payload: { remote, branch, setUpstream, forceMode, expect } });
    });
  }

  pull(remote?: string, branch?: string, rebase?: boolean) {
    this.send({ type: 'pull', payload: { remote, branch, rebase } });
  }

  getRemotes() {
    this.send({ type: 'getRemotes', payload: {} });
  }

  addRemote(name: string, url: string) {
    this.send({ type: 'addRemote', payload: { name, url } });
  }

  removeRemote(name: string) {
    this.send({ type: 'removeRemote', payload: { name } });
  }

  editRemote(name: string, newUrl: string) {
    this.send({ type: 'editRemote', payload: { name, newUrl } });
  }

  // Tag ops
  createTag(name: string, hash: string, message?: string, push?: { remote: string; force?: boolean }) {
    this.send({ type: 'createTag', payload: { name, hash, message, push } });
  }

  deleteTag(name: string, deleteRemote?: { remote: string }) {
    this.send({ type: 'deleteTag', payload: { name, deleteRemote } });
  }

  pushTag(name: string, remote?: string, force?: boolean) {
    this.send({ type: 'pushTag', payload: { name, remote, force } });
  }

  // Stash ops
  getStashes() {
    this.send({ type: 'getStashes', payload: {} });
  }

  applyStash(index: number) {
    this.send({ type: 'applyStash', payload: { index } });
  }

  popStash(index: number) {
    this.send({ type: 'popStash', payload: { index } });
  }

  dropStash(index: number) {
    this.send({ type: 'dropStash', payload: { index } });
  }

  // History ops
  resetBranch(hash: string, mode: ResetMode, expect?: RefExpectation) {
    this.send({ type: 'resetBranch', payload: { hash, mode, expect } });
  }

  // Cherry-pick ops
  cherryPick(hashes: string[], options: CherryPickOptions) {
    this.send({ type: 'cherryPick', payload: { hashes, options } });
  }

  abortCherryPick() {
    this.send({ type: 'abortCherryPick', payload: {} });
  }

  continueCherryPick() {
    this.send({ type: 'continueCherryPick', payload: {} });
  }

  revert(hash: string, options: RevertOptions) {
    this.send({ type: 'revert', payload: { hash, options } });
  }

  continueMerge() {
    this.send({ type: 'continueMerge', payload: {} });
  }

  abortMerge() {
    this.send({ type: 'abortMerge', payload: {} });
  }

  continueRevert() {
    this.send({ type: 'continueRevert', payload: {} });
  }

  abortRevert() {
    this.send({ type: 'abortRevert', payload: {} });
  }

  // Rebase ops
  rebase(
    targetRef: string,
    options: { ignoreDate: boolean; autosquash: boolean },
    expectations?: { expect?: RefExpectation; expectHead?: RefExpectation },
  ) {
    this.send({ type: 'rebase', payload: { targetRef, ...options, ...expectations } });
  }

  /** The commits a rebase onto `upstream` would replay, oldest first. */
  getRebaseRangeCommits(upstream: string): Promise<RebaseRangeCommit[]> {
    return new Promise((resolve, reject) => {
      this.pendingRebaseRanges.set(upstream, { resolve, reject });
      this.send({ type: 'getRebaseRangeCommits', payload: { upstream } });
    });
  }

  /** Ask for the installed git's version once per session; the answer lands in the store. */
  requestGitVersion() {
    if (this.gitVersionRequested) return;
    this.gitVersionRequested = true;
    this.send({ type: 'getGitVersion', payload: {} });
  }

  getRebaseCommits(baseHash: string) {
    this.send({ type: 'getRebaseCommits', payload: { baseHash } });
  }

  interactiveRebase(
    config: InteractiveRebaseConfig,
    expectations?: { expect?: RefExpectation; expectHead?: RefExpectation },
  ) {
    this.send({ type: 'interactiveRebase', payload: { config, ...expectations } });
  }

  abortRebase() {
    this.send({ type: 'abortRebase', payload: {} });
  }

  continueRebase() {
    this.send({ type: 'continueRebase', payload: {} });
  }

  getSignatureInfo(hash: string) {
    useGraphStore.getState().setSignatureLoading(hash, true);
    this.send({ type: 'getSignatureInfo', payload: { hash } });
  }

  detectSignaturePresence(hashes: string[]) {
    if (hashes.length === 0) return;
    useGraphStore.getState().setSignaturePresenceLoading(hashes, true);
    this.send({ type: 'detectSignaturePresence', payload: { hashes } });
  }

  verifySignatures(hashes: string[]) {
    if (hashes.length === 0) return;
    const store = useGraphStore.getState();
    for (const hash of hashes) store.setSignatureLoading(hash, true);
    this.send({ type: 'verifySignatures', payload: { hashes } });
  }

  openSignatureHelp() {
    this.send({ type: 'openSignatureHelp', payload: {} });
  }

  dropCommit(hash: string, expect?: RefExpectation) {
    this.send({ type: 'dropCommit', payload: { hash, expect } });
  }

  /** A commit's complete raw message, for prefilling the amend dialog. */
  getCommitMessage(hash: string): Promise<string> {
    return new Promise((resolve, reject) => {
      this.pendingCommitMessages.set(hash, { resolve, reject });
      this.send({ type: 'getCommitMessage', payload: { hash } });
    });
  }

  /**
   * Amend the tip commit, resolving when the backend answers.
   *
   * Rejects with the backend's own message on failure — the dialog shows it and
   * stays open, so the typed message survives a hook that rejects it.
   */
  amendCommit(message: string, includeStaged: boolean, expectedHead: string): Promise<void> {
    const done = this.awaitNextDialogAction();
    this.send({ type: 'amendCommit', payload: { message, includeStaged, expectedHead } });
    return done;
  }

  /** Stop waiting on a slow amend or fixup commit. Ends our wait; the hooks git spawned keep running. */
  cancelCommitWait() {
    this.send({ type: 'cancelCommitWait', payload: {} });
  }

  /**
   * Create a fixup/squash/amend! commit, resolving when the backend answers.
   * Rejects with the backend's own message, so the dialog can stay open.
   */
  createFixupCommit(payload: FixupCommitArgsOptions): Promise<void> {
    const done = this.awaitNextDialogAction();
    this.send({ type: 'createFixupCommit', payload });
    return done;
  }

  /** Follow the selection to the head row once the next reloaded commit list lands. */
  selectHeadAfterNextLoad() {
    this.selectHeadOnNextLoad = true;
  }

  private applyPendingHeadSelection() {
    if (!this.selectHeadOnNextLoad) return;
    this.selectHeadOnNextLoad = false;
    const store = useGraphStore.getState();
    const headHash = findHeadCommitHash(store.mergedCommits);
    if (headHash) {
      store.setSelectedCommit(headHash);
      if (store.detailsPanelOpen) {
        store.setCommitDetails(undefined);
        this.getCommitDetails(headHash);
      }
    }
  }

  isCommitPushed(hash: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.pendingPushedChecks.set(hash, { resolve, reject });
      this.send({ type: 'isCommitPushed', payload: { hash } });
    });
  }

  getCommitParents(hashes: string[]): Promise<CommitParentInfo[]> {
    const requestId = this.nextRequestId++;
    // Also map by original hashes so the response can find this request
    const originalKey = hashes.join(',');
    return new Promise((resolve, reject) => {
      this.pendingParentLookups.set(requestId, { resolve, reject });
      this.parentRequestIdByHash.set(originalKey, requestId);
      this.send({ type: 'getCommitParents', payload: { hashes } });
    });
  }

  private rejectPendingLookups(message: string) {
    const error = new Error(message);

    rejectAll(this.pendingPushedChecks, error);
    rejectAll(this.pendingCommitMessages, error);
    rejectAll(this.pendingRebaseRanges, error);
    rejectAll(this.pendingParentLookups, error);
    this.parentRequestIdByHash.clear();
  }

  // UI state persistence
  persistUIState(uiState: Partial<Omit<PersistedUIState, 'version'>>) {
    this.send({ type: 'updatePersistedUIState', payload: { uiState } });
  }

  // Settings
  /** Open another graph in its own editor tab. One-way: nothing comes back. */
  openNewGraphTab() {
    this.send({ type: 'openNewGraphTab', payload: {} });
  }

  openSettings(query?: string) {
    this.send({ type: 'openSettings', payload: { query } });
  }

  getSettings() {
    this.send({ type: 'getSettings', payload: {} });
  }

  getAvatarAuthState() {
    this.send({ type: 'getAvatarAuthState', payload: {} });
  }

  requestGitHubAuth() {
    this.send({ type: 'requestGitHubAuth', payload: {} });
  }

  removeGitHubAuth() {
    this.send({ type: 'removeGitHubAuth', payload: {} });
  }

  setAvatarRefreshDays(days: number) {
    this.send({ type: 'setAvatarRefreshDays', payload: { days } });
  }

  clearAvatarCache() {
    this.send({ type: 'clearAvatarCache', payload: {} });
  }

  setToolbarSetting(setting: ToolbarBooleanSetting, value: boolean) {
    this.send({ type: 'setToolbarSetting', payload: { setting, value } });
  }

  /** Resolves once the backend has written the setting, or with why it could not. */
  setCustomAutolinks(autolinks: CustomAutolink[]): Promise<SettingSaveOutcome> {
    return this.awaitSettingSave((requestId) => this.send({ type: 'setCustomAutolinks', payload: { autolinks, requestId } }));
  }

  /** `null` resets the setting to its default. Resolves once the backend has written it. */
  setGitTimeoutSeconds(seconds: number | null): Promise<SettingSaveOutcome> {
    return this.awaitSettingSave((requestId) => this.send({ type: 'setGitTimeoutSeconds', payload: { seconds, requestId } }));
  }

  /**
   * Send a settings write the Settings dialog waits on, and resolve with its
   * `settingSaveResult`. Every such write goes through here, so a new one is a
   * one-line method.
   */
  private awaitSettingSave(send: (requestId: number) => void): Promise<SettingSaveOutcome> {
    const requestId = this.nextRequestId++;
    return new Promise((resolve) => {
      this.pendingSettingSaves.set(requestId, resolve);
      send(requestId);
    });
  }

  setRemoteAutolinksEnabled(enabled: boolean) {
    this.send({ type: 'setRemoteAutolinksEnabled', payload: { enabled } });
  }

  /** Save the Create Worktree dialog's folder-style choice as the default. */
  setWorktreeFolderNameStyle(style: WorktreeFolderNameStyle) {
    this.send({ type: 'setWorktreeFolderNameStyle', payload: { style } });
  }

  getSubmodules() {
    this.send({ type: 'getSubmodules', payload: {} });
  }

  updateSubmodule(submodulePath: string) {
    this.send({ type: 'updateSubmodule', payload: { submodulePath } });
  }

  initSubmodule(submodulePath: string) {
    this.send({ type: 'initSubmodule', payload: { submodulePath } });
  }

  // Worktree ops
  getWorktreeList() {
    useGraphStore.getState().setWorktreeListLoading(true);
    this.send({ type: 'getWorktreeList', payload: {} });
  }

  /**
   * Ask the backend to compose a target path for a new worktree. Resolves with
   * the absolute path; rejects if a previous request is superseded or the backend
   * returns an error. Non-blocking — used to seed the dialog field.
   */
  resolveWorktreePath(payload: { ref: string; branchMode: WorktreeBranchMode; newBranchName?: string }): Promise<ResolvedWorktreePaths> {
    if (this.pendingWorktreePath) {
      this.pendingWorktreePath.reject(new Error('superseded'));
      this.pendingWorktreePath = null;
    }
    const requestId = this.nextRequestId++;
    return new Promise((resolve, reject) => {
      this.pendingWorktreePath = { requestId, resolve, reject };
      this.send({ type: 'resolveWorktreePath', payload: { ...payload, requestId } });
    });
  }

  /**
   * Ask the backend which gitignored `.env*` files could be copied into a new worktree.
   * Resolves with the ignored file names plus whether any `.env*` exists at all (to drive
   * an accurate disabled-checkbox hint). Rejects if superseded or the backend errors.
   */
  getWorktreeEnvFiles(): Promise<{ ignoredEnvFiles: string[]; envFilesPresent: boolean }> {
    if (this.pendingWorktreeEnvFiles) {
      this.pendingWorktreeEnvFiles.reject(new Error('superseded'));
      this.pendingWorktreeEnvFiles = null;
    }
    const requestId = this.nextRequestId++;
    return new Promise((resolve, reject) => {
      this.pendingWorktreeEnvFiles = { requestId, resolve, reject };
      this.send({ type: 'getWorktreeEnvFiles', payload: { requestId } });
    });
  }

  /** VS Code's `git.branchPrefix` for the displayed repo; `''` when unset. Never rejects. */
  getBranchPrefix(): Promise<string> {
    const requestId = this.nextRequestId++;
    return new Promise((resolve) => {
      this.pendingBranchPrefixes.set(requestId, resolve);
      this.send({ type: 'getBranchPrefix', payload: { requestId } });
    });
  }

  addWorktree(payload: { path: string; ref: string; branchMode: WorktreeBranchMode; newBranchName?: string; force?: boolean; copyEnvFiles?: boolean }) {
    this.send({ type: 'addWorktree', payload });
  }

  removeWorktree(path: string, force?: boolean) {
    this.send({ type: 'removeWorktree', payload: { path, force } });
  }

  pruneWorktree() {
    useGraphStore.getState().setWorktreeListLoading(true);
    this.send({ type: 'pruneWorktree', payload: {} });
  }

  openWorktree(path: string) {
    this.send({ type: 'openWorktree', payload: { path } });
  }

  revealWorktree(path: string) {
    this.send({ type: 'revealWorktree', payload: { path } });
  }

  // Containing branches
  getContainingBranches(hash: string) {
    this.send({ type: 'getContainingBranches', payload: { hash } });
  }

  // External browser
  openExternal(url: string) {
    this.send({ type: 'openExternal', payload: { url } });
  }

  dismissWhatsNew(entryVersion: string) {
    this.send({ type: 'dismissWhatsNew', payload: { version: entryVersion } });
  }

  // Pagination
  loadMoreCommits(skip: number, generation: number, filters: { branches?: string[]; author?: string; authors?: string[]; afterDate?: string; beforeDate?: string }, targetIndex?: number) {
    this.send({ type: 'loadMoreCommits', payload: { skip, generation, filters, targetIndex } });
  }

  // Go to HEAD (toolbar)
  goToHead() {
    const store = useGraphStore.getState();
    if (store.goToHeadState !== 'idle' || store.loading) return;
    this.activeNavigationFetch = null;
    store.setNavigationTarget('head');
    store.setGoToHeadState('locating');
    this.send({
      type: 'locateHead',
      payload: {
        filters: backendFilters(store.filters),
        // Lets the backend confirm an on-screen HEAD without walking the log.
        displayedHeadHash: findHeadCommitHash(store.mergedCommits),
      },
    });
  }

  /**
   * Details panel "Go to parent/child commit": the Go to HEAD navigation with a
   * known hash. A loaded row is decided here; only a commit deeper than the
   * loaded batches is located by the backend, then loaded like HEAD would be.
   */
  goToRelatedCommit(hash: string, target: 'parent' | 'child') {
    const store = useGraphStore.getState();
    if (store.goToHeadState !== 'idle' || store.loading) return;
    this.activeNavigationFetch = null;
    store.setNavigationTarget(target);
    const decision = decideLoadedCommitNavigation({
      mergedIndex: store.mergedCommits.findIndex((c) => c.hash === hash),
      isHiddenClientSide: store.hiddenCommitHashes.has(hash),
    });
    if (decision.kind !== 'locate') {
      this.applyHeadNavigation(decision, hash);
      return;
    }
    store.setGoToHeadState('locating');
    this.send({
      type: 'locateHead',
      payload: { filters: backendFilters(store.filters), displayedHeadHash: null, targetHash: hash },
    });
  }

  /**
   * Execute the decided next step of a Go to HEAD navigation — either half of
   * it: the initial `locateHead` answer and each follow-up batch produce the
   * same decision kinds, so they share one executor.
   */
  private applyHeadNavigation(
    decision: HeadNavigationDecision | HeadContinuationDecision | Exclude<LoadedCommitDecision, { kind: 'locate' }>,
    hash: string | null,
  ) {
    const store = useGraphStore.getState();
    switch (decision.kind) {
      case 'scrollTo':
        if (hash && store.navigateToCommit(hash)) {
          this.refreshDetailsPanelIfOpen(hash);
        }
        break;
      case 'reveal':
        if (hash) {
          store.revealCommit(hash);
          if (useGraphStore.getState().navigateToCommit(hash)) this.refreshDetailsPanelIfOpen(hash);
        }
        break;
      case 'fetchSingle': {
        if (!hash) break;
        // Stays busy until the reply lands, so a second click cannot start a parallel navigation.
        store.setGoToHeadState('loading');
        const requestId = this.nextRequestId++;
        this.activeNavigationFetch = { requestId, hash, revealGeneration: store.revealGeneration };
        this.send({ type: 'getCommitsByHash', payload: { requestId, hashes: [hash] } });
        break;
      }
      case 'loadMore': {
        if (!hash) break;
        store.setPendingHead({
          hash,
          targetIndex: decision.targetIndex,
          attempts: (store.pendingHead?.attempts ?? 0) + 1,
        });
        store.setGoToHeadState('loading');
        this.requestTargetedBatch(decision.targetIndex);
        break;
      }
      // notInView / unresolved / unreachable: each decision kind is also its
      // user-facing message key, so one branch handles all the terminal cases.
      default:
        store.resetGoToHead();
        store.setError(COMMIT_NAVIGATION_MESSAGES[store.navigationTarget][decision.kind]);
        break;
    }
  }

  /**
   * A refresh can rebase a revealed extra away or move its badges, so re-read
   * them all in one request. Revealed *loaded* commits need no check: a commit
   * that is gone is simply no longer loaded.
   */
  private revalidateRevealedExtras() {
    const { revealedExtraCommits, revealGeneration } = useGraphStore.getState();
    if (revealedExtraCommits.length === 0) return;
    const requestId = this.nextRequestId++;
    const hashes = revealedExtraCommits.map((commit) => commit.hash);
    this.pendingExtrasRevalidations.set(requestId, { hashes, revealGeneration });
    this.send({ type: 'getCommitsByHash', payload: { requestId, hashes } });
  }

  private handleCommitsByHash(requestId: number, commits: Commit[], failed: boolean) {
    const store = useGraphStore.getState();
    const revalidation = this.pendingExtrasRevalidations.get(requestId);
    if (revalidation) {
      this.pendingExtrasRevalidations.delete(requestId);
      // A read git could not do says nothing about whether the extras still exist: keep them.
      if (!failed && revalidation.revealGeneration === store.revealGeneration) {
        store.replaceRevealedExtraCommits(revalidation.hashes, commits);
      }
      return;
    }
    // A refresh mid-fetch already ended the navigation (and a later one may be
    // running now); a filter change voids it quietly.
    const request = this.activeNavigationFetch;
    if (request?.requestId !== requestId) return;
    this.activeNavigationFetch = null;
    if (store.goToHeadState === 'idle') return;
    if (request.revealGeneration !== store.revealGeneration) {
      store.resetGoToHead();
      return;
    }
    const commit = commits.find((candidate) => candidate.hash === request.hash);
    if (commit) {
      store.addRevealedExtraCommit(commit);
      if (useGraphStore.getState().navigateToCommit(request.hash)) {
        this.refreshDetailsPanelIfOpen(request.hash);
        return;
      }
    }
    // Gone from the repository since it was located: a genuinely stale view.
    store.resetGoToHead();
    store.setError(COMMIT_NAVIGATION_MESSAGES[store.navigationTarget].notInView);
  }

  /**
   * Refresh the details panel content after Go to HEAD lands on a row.
   * Navigation must never change the panel's visibility, and receiving
   * details force-opens it — so only fetch when the panel is already open.
   */
  private refreshDetailsPanelIfOpen(hash: string) {
    if (useGraphStore.getState().detailsPanelOpen) {
      this.getCommitDetails(hash);
    }
  }

  /**
   * Issue the next targeted `loadMoreCommits` batch for a Go to HEAD in flight.
   * No-op when a prefetch is already running — that batch's commitsAppended
   * response re-enters continueGoToHeadAfterAppend and drives the next step.
   */
  private requestTargetedBatch(targetIndex: number) {
    const store = useGraphStore.getState();
    if (store.prefetching) return;
    store.setPrefetching(true);
    this.loadMoreCommits(store.commits.length, store.fetchGeneration, backendFilters(store.filters), targetIndex);
  }

  /**
   * After each commitsAppended batch, finish (or keep driving) a pending
   * Go to HEAD navigation: navigate once the target row exists, otherwise
   * request the next targeted batch until found or capped.
   */
  private continueGoToHeadAfterAppend() {
    const store = useGraphStore.getState();
    const pending = store.pendingHead;
    if (store.goToHeadState !== 'loading' || !pending) return;

    const decision = decideHeadContinuation({
      isDisplayed: store.mergedCommits.some((c) => c.hash === pending.hash),
      isHiddenClientSide: store.hiddenCommitHashes.has(pending.hash),
      hasMore: store.hasMore,
      attempts: pending.attempts,
      targetIndex: pending.targetIndex,
      loadedCount: store.commits.length,
    });
    this.applyHeadNavigation(decision, pending.hash);
  }

  stageFiles(paths: string[]) {
    this.send({ type: 'stageFiles', payload: { paths } });
  }

  unstageFiles(paths: string[]) {
    this.send({ type: 'unstageFiles', payload: { paths } });
  }

  stageAll() {
    this.send({ type: 'stageAll', payload: {} });
  }

  unstageAll() {
    this.send({ type: 'unstageAll', payload: {} });
  }

  discardFiles(paths: string[], includeUntracked: boolean) {
    this.send({ type: 'discardFiles', payload: { paths, includeUntracked } });
  }

  discardAllUnstaged() {
    this.send({ type: 'discardAllUnstaged', payload: {} });
  }

  stashWithMessage(message?: string, paths?: string[]) {
    this.send({ type: 'stashWithMessage', payload: { message, paths } });
  }

  stashSelected(message: string, paths: string[], addUntrackedFirst: boolean) {
    this.send({ type: 'stashSelected', payload: { message, paths, addUntrackedFirst } });
  }

  /**
   * Install a one-shot promise that resolves on the next `success` response
   * or rejects on the next `error` response. Used by dialog flows
   * (FilePickerDialog) to lift a local busy state on the actual backend
   * response, not on unrelated store updates from file watchers etc.
   *
   * If a previous slot is still installed (e.g., the user rapid-clicked),
   * the previous one is rejected with `'superseded'` before the new slot is
   * installed.
   */
  awaitNextDialogAction(): Promise<void> {
    if (this.pendingDialogAction) {
      const { reject } = this.pendingDialogAction;
      this.pendingDialogAction = null;
      reject('superseded');
    }
    return new Promise<void>((resolve, reject) => {
      this.pendingDialogAction = { resolve, reject };
    });
  }

  /**
   * Clear any installed dialog-action promise slot by rejecting it with
   * `'dialog-closed'`. Called on dialog unmount/close to guarantee we do not
   * leak a hanging promise.
   */
  clearPendingDialogAction() {
    if (this.pendingDialogAction) {
      const { reject } = this.pendingDialogAction;
      this.pendingDialogAction = null;
      reject('dialog-closed');
    }
  }

  getConflictState() {
    this.send({ type: 'getConflictState', payload: {} });
  }

  openStagedDiff(filePath: string) {
    this.send({ type: 'openStagedDiff', payload: { filePath } });
  }

  getUncommittedChanges() {
    this.send({ type: 'getUncommittedChanges', payload: {} });
  }

  firePrefetch() {
    const store = useGraphStore.getState();
    if (!store.hasMore || store.prefetching) return;
    store.setPrefetching(true);
    this.loadMoreCommits(store.commits.length, store.fetchGeneration, backendFilters(store.filters));
  }
}

export const rpcClient = new RpcClient();
