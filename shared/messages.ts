import type { BranchCheckoutRequest, Commit, Branch, CommitDetails, GraphFilters, RemoteInfo, StashEntry, ResetMode, PushForceMode, CherryPickOptions, CherryPickState, RevertState, RevertOptions, MergeState, CommitSignatureInfo, SignaturePresence, CommitParentInfo, InteractiveRebaseConfig, RebaseState, RebaseConflictInfo, RebaseEntry, RebaseRangeCommit, RepoInfo, Submodule, UserSettings, SubmoduleNavEntry, AvatarUrlMap, AvatarAuthState, WorktreeInfo, WorktreeBranchMode, PersistedUIState, Author, FileChangeStatus, MultiDiffSource, MultiDiffFile, ConflictState, UncommittedSummary, SlotValue, CompareMode, CompareResult, TagMetadata, ToolbarBooleanSetting, WorktreeFolderNameStyle, ResolvedWorktreePaths } from './types.js';

/** Payload for the batched initial data message */
export interface InitialDataPayload {
  /** Commit list; null when fingerprint unchanged (auto-refresh optimization) */
  commits: Commit[] | null;
  /** Total commits loaded before client-side filtering */
  totalLoadedWithoutFilter: number;
  /** Whether more commits are available for pagination */
  hasMore: boolean;
  /** `commits` covers every page the graph had loaded, so its paging state still applies */
  keepsLoadedPages: boolean;
  /** Branch list */
  branches: Branch[];
  /** Stash entries */
  stashes: StashEntry[];
  /** Uncommitted changes summary */
  uncommittedChanges: UncommittedSummary;
  /** Remote repository info */
  remotes: RemoteInfo[];
  /** Commit authors for filter dropdown */
  authors: Author[];
  /** Worktree list */
  worktrees: WorktreeInfo[];
  /** Operation states */
  cherryPickState: CherryPickState;
  rebaseState: RebaseState;
  rebaseConflictInfo: RebaseConflictInfo | null;
  revertState: RevertState;
  mergeState: MergeState;
  /** Data source errors (empty if all succeeded) */
  errors: string[];
}
import type { GitError, GitErrorCode } from './errors.js';
import type { CustomAutolink } from './autolinks.js';
import type { FixupCommitArgsOptions } from './fixupCommit.js';
import type { GitVersion } from './gitVersion.js';
import type { UiTelemetryEvent } from './telemetry.js';
import type { RefExpectation } from './refRevalidation.js';
import type { WhatsNewPayload } from './whatsNew.js';

export type RequestMessage =
  | { type: 'getCommits'; payload: { filters?: Partial<GraphFilters> } }
  | { type: 'getBranches'; payload: Record<string, never> }
  | { type: 'getCommitDetails'; payload: { hash: string } }
  | { type: 'checkoutBranch'; payload: BranchCheckoutRequest }
  | { type: 'checkoutCommit'; payload: { hash: string } }
  | { type: 'fetch'; payload: { repoPath: string; remote?: string; prune?: boolean; filters?: Partial<GraphFilters> } }
  | { type: 'copyToClipboard'; payload: { text: string } }
  | { type: 'openDiff'; payload: { hash: string; filePath: string; parentHash?: string; status?: FileChangeStatus; isSubmodule?: boolean } }
  | { type: 'openFile'; payload: { hash: string; filePath: string } }
  | { type: 'refresh'; payload: { filters?: Partial<GraphFilters> } }
  // Branch ops
  | { type: 'createBranch'; payload: { name: string; startPoint?: string; checkout?: boolean } }
  /** VS Code's `git.branchPrefix` for the displayed repo, prefilled into new-branch name fields. Answered with `branchPrefix`. */
  | { type: 'getBranchPrefix'; payload: { requestId: number } }
  | { type: 'renameBranch'; payload: { oldName: string; newName: string } }
  | { type: 'deleteBranch'; payload: { name: string; force?: boolean; deleteRemote?: { remote: string; name: string }; expect?: RefExpectation } }
  | { type: 'deleteRemoteBranch'; payload: { remote: string; name: string; expect?: RefExpectation } }
  | { type: 'mergeBranch'; payload: { branch: string; noFastForward?: boolean; squash?: boolean; noCommit?: boolean } }
  | { type: 'continueMerge'; payload: Record<string, never> }
  | { type: 'abortMerge'; payload: Record<string, never> }
  // Remote ops
  | { type: 'push'; payload: { remote: string; branch: string; setUpstream?: boolean; forceMode?: PushForceMode; expect?: RefExpectation } }
  | { type: 'pull'; payload: { remote?: string; branch?: string; rebase?: boolean } }
  | { type: 'fastForwardLocalBranch'; payload: { remote: string; branch: string; setUpstream?: boolean } }
  | { type: 'getRemotes'; payload: Record<string, never> }
  | { type: 'addRemote'; payload: { name: string; url: string } }
  | { type: 'removeRemote'; payload: { name: string } }
  | { type: 'editRemote'; payload: { name: string; newUrl: string } }
  // Tag ops
  | { type: 'createTag'; payload: { name: string; hash: string; message?: string; push?: { remote: string; force?: boolean } } }
  | { type: 'deleteTag'; payload: { name: string; deleteRemote?: { remote: string } } }
  | { type: 'pushTag'; payload: { name: string; remote?: string; force?: boolean } }
  // Stash ops
  | { type: 'getStashes'; payload: Record<string, never> }
  | { type: 'applyStash'; payload: { index: number } }
  | { type: 'popStash'; payload: { index: number } }
  | { type: 'dropStash'; payload: { index: number } }
  // History ops
  | { type: 'resetBranch'; payload: { hash: string; mode: ResetMode; expect?: RefExpectation } }
  // Cherry-pick ops
  | { type: 'cherryPick'; payload: { hashes: string[]; options: CherryPickOptions } }
  | { type: 'abortCherryPick'; payload: Record<string, never> }
  | { type: 'continueCherryPick'; payload: Record<string, never> }
  | { type: 'revert'; payload: { hash: string; options: RevertOptions } }
  | { type: 'continueRevert'; payload: Record<string, never> }
  | { type: 'abortRevert'; payload: Record<string, never> }
  // Rebase ops
  | { type: 'rebase'; payload: { targetRef: string; ignoreDate?: boolean; autosquash?: boolean; expect?: RefExpectation; expectHead?: RefExpectation } }
  | { type: 'interactiveRebase'; payload: { config: InteractiveRebaseConfig; expect?: RefExpectation; expectHead?: RefExpectation } }
  | { type: 'getRebaseCommits'; payload: { baseHash: string } }
  /** The commits `git rebase <upstream>` would replay, for the rebase dialog's autosquash summary. */
  | { type: 'getRebaseRangeCommits'; payload: { upstream: string } }
  | { type: 'abortRebase'; payload: Record<string, never> }
  | { type: 'continueRebase'; payload: Record<string, never> }
  | { type: 'getSignatureInfo'; payload: { hash: string } }
  // Signature history column (047-signing-verification)
  | { type: 'detectSignaturePresence'; payload: { hashes: string[] } }
  | { type: 'verifySignatures'; payload: { hashes: string[] } }
  | { type: 'openSignatureHelp'; payload: Record<string, never> }
  | { type: 'dropCommit'; payload: { hash: string; expect?: RefExpectation } }
  // Commit ops (amend)
  /** Read a commit's complete raw message, to prefill the amend dialog. */
  | { type: 'getCommitMessage'; payload: { hash: string } }
  /**
   * Rewrite the tip commit. `expectedHead` is the hash the dialog was opened
   * against — the amend is refused rather than re-targeted if HEAD has moved,
   * because `git commit --amend` rewrites whatever HEAD is when it runs.
   */
  | { type: 'amendCommit'; payload: { message: string; includeStaged: boolean; expectedHead: string } }
  /**
   * `git commit --fixup` / `--squash` targeting `targetHash` (always the full
   * hash). `message` is the squash `-m` text, or the amend/reword replacement
   * message supplied through git's editor.
   */
  | { type: 'createFixupCommit'; payload: FixupCommitArgsOptions }
  /** Stop waiting on the running amend or fixup commit (its hooks may be slow). Ends the wait, not the hooks. */
  | { type: 'cancelCommitWait'; payload: Record<string, never> }
  /** The installed git's version, read once per window. Answered with `gitVersion`. */
  | { type: 'getGitVersion'; payload: Record<string, never> }
  | { type: 'isCommitPushed'; payload: { hash: string } }
  | { type: 'getCommitParents'; payload: { hashes: string[] } }
  // Authors
  /** `repoPath` is the displayed repo the scan is for; the backend refuses it once that is no longer what it shows. */
  | { type: 'getAuthors'; payload: { repoPath: string } }
  /** `git config user.email` of `repoPath`, for the Filter panel's "Me" button. Unanswered once that repo is no longer displayed. */
  | { type: 'getCurrentUserEmail'; payload: { repoPath: string } }
  // Pagination & settings
  | { type: 'loadMoreCommits'; payload: { skip: number; generation: number; filters: { branches?: string[]; author?: string; authors?: string[]; afterDate?: string; beforeDate?: string }; targetIndex?: number } }
  /**
   * Resolve the HEAD commit hash and, when needed, its position in the
   * paginated log stream under the given backend filters. Answered with a
   * `headLocation` (or `headLocationFailed`) response; used by the toolbar
   * "Go to HEAD" navigation.
   *
   * `targetHash` locates that commit instead of HEAD — the details panel's
   * "Go to parent commit" for a parent deeper than the loaded batches. It is
   * the same navigation with a known hash, so it shares this request and its
   * responses rather than duplicating them.
   *
   * `displayedHeadHash` is the commit the webview currently shows as HEAD, or
   * null when HEAD is not on screen. When it matches the repository's actual
   * HEAD the backend skips the position walk entirely — the webview can scroll
   * to a row it already holds — which keeps the common case a single
   * `rev-parse` instead of a full log traversal.
   */
  | { type: 'locateHead'; payload: { filters: { branches?: string[]; afterDate?: string; beforeDate?: string }; displayedHeadHash: string | null; targetHash?: string } }
  /**
   * Read specific commits by hash, ignoring every filter — answered with
   * `commitsByHash`. Serves a navigation to a commit outside the filtered log
   * stream (GH #214) and the refresh re-validation of commits revealed that way.
   * `requestId` pairs the answer with its request.
   */
  | { type: 'getCommitsByHash'; payload: { requestId: number; hashes: string[] } }
  | { type: 'openSettings'; payload: { query?: string } }
  /**
   * Current avatar authorization state, answered with `avatarAuthState`. Sent
   * on webview init so the Avatars section and the Author-header shortcut can
   * render the right variant without flashing the wrong one.
   */
  | { type: 'getAvatarAuthState'; payload: Record<string, never> }
  /**
   * User clicked "Allow avatar lookup": prompts for a GitHub session
   * (`createIfNone`) and records the opt-in. Answered with `avatarAuthState`
   * whether the user granted or declined.
   */
  | { type: 'requestGitHubAuth'; payload: Record<string, never> }
  /**
   * User clicked "Remove token": Speedy Git stops using the GitHub session and
   * reverts to unauthenticated lookups. VS Code exposes no API for an extension
   * to revoke its own grant, so the underlying session is left to the Accounts
   * menu — only our opt-in is cleared.
   */
  | { type: 'removeGitHubAuth'; payload: Record<string, never> }
  | { type: 'setAvatarRefreshDays'; payload: { days: number } }
  /**
   * Drop every cached avatar and everything queued, then reload so the cache
   * refills from scratch. Answered with `avatarCacheCleared` so the webview can
   * forget the URLs it is already showing.
   */
  | { type: 'clearAvatarCache'; payload: Record<string, never> }
  | { type: 'switchRepo'; payload: { repoPath: string } }
  /**
   * Show a different repository in the graph WITHOUT changing the workspace's
   * active repo. Used by the submodule selector: navigates among the parent's
   * submodules (or back to the parent) while leaving the repo selector visibly
   * fixed on the parent (FR-017).
   *
   * `repoPath` is an absolute filesystem path. It is NOT validated against the
   * workspace `repos` list — submodule paths typically aren't in that list.
   */
  | { type: 'displayRepo'; payload: { repoPath: string } }
  | { type: 'getSettings'; payload: Record<string, never> }
  /** Persist a `speedyGit.toolbar.*` boolean setting from the webview (toolbar right-click menu). */
  | { type: 'setToolbarSetting'; payload: { setting: ToolbarBooleanSetting; value: boolean } }
  | { type: 'setWorktreeFolderNameStyle'; payload: { style: WorktreeFolderNameStyle } }
  /**
   * Save the Settings dialog's custom autolinks list. Re-validated by the
   * backend: an invalid list is refused and nothing is written. Answered by
   * `settingSaveResult` with the same `requestId`, so the dialog can wait for the write.
   */
  | { type: 'setCustomAutolinks'; payload: { autolinks: CustomAutolink[]; requestId: number } }
  /** `seconds: null` clears the setting, so it falls back to the default. */
  | { type: 'setGitTimeoutSeconds'; payload: { seconds: number | null; requestId: number } }
  | { type: 'setRemoteAutolinksEnabled'; payload: { enabled: boolean } }
  | { type: 'getSubmodules'; payload: Record<string, never> }
  /** @deprecated since 041-submodule-selector — selector navigation uses switchRepo. Handler kept for legacy compatibility; will be removed in a follow-up. */
  | { type: 'openSubmodule'; payload: { submodulePath: string } }
  /** @deprecated since 041-submodule-selector — selector navigation uses switchRepo. Handler kept for legacy compatibility; will be removed in a follow-up. */
  | { type: 'backToParentRepo'; payload: Record<string, never> }
  | { type: 'updateSubmodule'; payload: { submodulePath: string } }
  | { type: 'initSubmodule'; payload: { submodulePath: string } }
  // Stash-and-checkout flow
  | { type: 'stashAndCheckout'; payload: BranchCheckoutRequest }
  | { type: 'stashAndCheckoutCommit'; payload: { hash: string } }
  // Worktree ops
  | { type: 'getWorktreeList'; payload: Record<string, never> }
  | { type: 'resolveWorktreePath'; payload: { ref: string; branchMode: WorktreeBranchMode; newBranchName?: string; requestId: number } }
  /** Detect gitignored `.env*` files in the current repo to drive the "copy env files" checkbox. */
  | { type: 'getWorktreeEnvFiles'; payload: { requestId: number } }
  | { type: 'addWorktree'; payload: { path: string; ref: string; branchMode: WorktreeBranchMode; newBranchName?: string; force?: boolean; copyEnvFiles?: boolean } }
  | { type: 'removeWorktree'; payload: { path: string; force?: boolean } }
  | { type: 'pruneWorktree'; payload: Record<string, never> }
  | { type: 'openWorktree'; payload: { path: string } }
  | { type: 'revealWorktree'; payload: { path: string } }
  // Containing branches
  | { type: 'getContainingBranches'; payload: { hash: string } }
  // External browser
  | { type: 'openExternal'; payload: { url: string } }
  /** User closed the "What's new" dialog; records the *entry* version shown, so it does not reappear for it. */
  | { type: 'dismissWhatsNew'; payload: { version: string } }
  // File actions
  | { type: 'openCurrentFile'; payload: { filePath: string } }
  // UI state persistence
  | { type: 'updatePersistedUIState'; payload: { uiState: Partial<Omit<PersistedUIState, 'version'>> } }
  | { type: 'getUncommittedChanges'; payload: Record<string, never> }
  // Staging ops
  | { type: 'stageFiles'; payload: { paths: string[] } }
  | { type: 'unstageFiles'; payload: { paths: string[] } }
  | { type: 'stageAll'; payload: Record<string, never> }
  | { type: 'unstageAll'; payload: Record<string, never> }
  | { type: 'discardFiles'; payload: { paths: string[]; includeUntracked: boolean } }
  | { type: 'discardAllUnstaged'; payload: Record<string, never> }
  | { type: 'stashWithMessage'; payload: { message?: string; paths?: string[] } }
  | { type: 'stashSelected'; payload: { message: string; paths: string[]; addUntrackedFirst: boolean } }
  | { type: 'getConflictState'; payload: Record<string, never> }
  | { type: 'openStagedDiff'; payload: { filePath: string } }
  // Compare refs (042-compare-refs)
  | { type: 'compareRefs'; payload: { a: SlotValue; b: SlotValue; mode: CompareMode; requestId: string } }
  | { type: 'cancelCompare'; payload: { requestId: string } }
  | { type: 'openCompareDiff'; payload: { filePath: string; aHash: string | null; bHash: string | null; status: FileChangeStatus; title: string; isSubmodule?: boolean } }
  // "Open Changes": every file of one list in VS Code's multi-file diff editor (#217)
  | { type: 'openMultiDiff'; payload: { source: MultiDiffSource; files: MultiDiffFile[]; title: string } }
  /**
   * Fire-and-forget UI telemetry report (049-usage-telemetry). One-way by
   * contract: the webview never awaits it and the handler never posts a
   * response. The payload is re-validated against the closed catalog in
   * `shared/telemetry.ts` before anything is recorded.
   */
  | { type: 'openNewGraphTab'; payload: Record<string, never> }
  | { type: 'trackUiEvent'; payload: { event: UiTelemetryEvent } };

export type ResponseMessage =
  | { type: 'commits'; payload: { commits: Commit[]; branches?: Branch[]; hasMore?: boolean; totalLoadedWithoutFilter?: number } }
  | { type: 'branches'; payload: { branches: Branch[] } }
  | { type: 'commitDetails'; payload: { details: CommitDetails } }
  | { type: 'error'; payload: { error: GitError | { message: string } } }
  | { type: 'loading'; payload: { loading: boolean } }
  | { type: 'success'; payload: { message: string } }
  | { type: 'remotes'; payload: { remotes: RemoteInfo[] } }
  | { type: 'stashes'; payload: { stashes: StashEntry[] } }
  | { type: 'cherryPickState'; payload: { state: CherryPickState } }
  | { type: 'revertState'; payload: { state: RevertState } }
  | { type: 'mergeState'; payload: { state: MergeState } }
  | { type: 'rebaseState'; payload: { state: RebaseState; conflictInfo?: RebaseConflictInfo } }
  | { type: 'rebaseCommits'; payload: { entries: RebaseEntry[] } }
  /** Echoes `upstream` so a dialog can ignore a reply to a request it no longer cares about. */
  | { type: 'rebaseRangeCommits'; payload: { upstream: string; commits: RebaseRangeCommit[] } }
  /** `version` is null when the lookup failed or its output could not be parsed. */
  | { type: 'gitVersion'; payload: { version: GitVersion | null } }
  | { type: 'signatureInfo'; payload: { hash: string; signature: CommitSignatureInfo | null } }
  // Signature history column (047-signing-verification)
  | { type: 'signaturePresence'; payload: { presence: Record<string, SignaturePresence> } }
  | { type: 'signaturePresenceFailed'; payload: { hashes: string[] } }
  | { type: 'signaturesVerified'; payload: { results: Record<string, CommitSignatureInfo | null> } }
  | { type: 'commitPushedResult'; payload: { hash: string; pushed: boolean } }
  | { type: 'commitParents'; payload: { parents: CommitParentInfo[] } }
  | { type: 'commitMessage'; payload: { hash: string; message: string } }
  | { type: 'commitsAppended'; payload: { commits: Commit[]; hasMore: boolean; generation: number; totalLoadedWithoutFilter?: number } }
  | { type: 'prefetchError'; payload: { error: GitError | { message: string } } }
  /**
   * Answer to `locateHead`. `hash` is null when HEAD cannot be resolved (e.g.
   * unborn branch in a fresh repo); `index` is HEAD's 0-based position in the
   * filtered log stream, -1 when HEAD is not part of that stream, and null when
   * the position is unknown: not computed because the webview's displayed HEAD
   * was confirmed to be current (it already knows where the row is), or deeper
   * than the position search reaches — so -1 always means "outside the filters".
   */
  | { type: 'headLocation'; payload: { hash: string | null; index: number | null } }
  /**
   * `locateHead` failed in git. Separate from the generic `error` response so
   * the webview can end the Go to HEAD flow on its own failures only, and never
   * on an unrelated request's error that happens to arrive mid-navigation.
   */
  | { type: 'headLocationFailed'; payload: { error: GitError | { message: string } } }
  /**
   * Answer to `getCommitsByHash`: the requested commits that exist; never an
   * error. `failed` means git could not read them at all, which is not the same
   * as "they no longer exist" — a refresh's re-read keeps its extras then.
   */
  | { type: 'commitsByHash'; payload: { requestId: number; commits: Commit[]; failed?: boolean } }
  | { type: 'repoList'; payload: { repos: RepoInfo[]; activeRepoPath: string } }
  | { type: 'checkoutNeedsStash'; payload: BranchCheckoutRequest }
  | { type: 'branchCheckoutFinished'; payload: { requestId: number } }
  | { type: 'checkoutCommitNeedsStash'; payload: { hash: string } }
  | { type: 'deleteBranchNeedsForce'; payload: { name: string; deleteRemote?: { remote: string; name: string } } }
  | { type: 'checkoutPullFailed'; payload: { branch: string; error: { message: string; code: GitErrorCode } } }
  | { type: 'settingsData'; payload: { settings: UserSettings } }
  /**
   * The outcome of a Settings dialog save. `error` is set only on failure. The
   * new value itself still arrives as `settingsData`, like every settings write.
   */
  | { type: 'settingSaveResult'; payload: { requestId: number; error?: string } }
  | { type: 'submodulesData'; payload: { submodules: Submodule[]; stack: SubmoduleNavEntry[] } }
  | { type: 'submoduleOperationResult'; payload: { success: boolean; error?: string } }
  | {
      type: 'pushResult';
      payload:
        | { success: true; message: string }
        | { success: false; message: string; errorCode: GitErrorCode };
    }
  | { type: 'avatarUrls'; payload: { urls: AvatarUrlMap } }
  | { type: 'avatarAuthState'; payload: AvatarAuthState }
  | { type: 'avatarCacheCleared'; payload: Record<string, never> }
  | { type: 'tagMetadata'; payload: { metadata: Record<string, TagMetadata> } }
  | { type: 'worktreeList'; payload: { worktrees: WorktreeInfo[]; baseDir: string | null } }
  | { type: 'worktreePathResolved'; payload: ResolvedWorktreePaths & { requestId: number } }
  | { type: 'worktreeEnvFiles'; payload: { requestId: number; ignoredEnvFiles: string[]; envFilesPresent: boolean } }
  | { type: 'branchPrefix'; payload: { requestId: number; prefix: string } }
  | { type: 'containingBranches'; payload: { hash: string; branches: string[]; status: 'loaded' | 'error' } }
  | { type: 'persistedUIState'; payload: { uiState: PersistedUIState } }
  /**
   * Sent to the first graph of a session. The webview resolves `version` to its
   * series' entry and stays silent when there is none or it equals `lastShownVersion`.
   */
  | { type: 'whatsNew'; payload: WhatsNewPayload }
  | { type: 'authorList'; payload: { repoPath: string; authors: Author[] } }
  /** `email` is null when `user.email` is not set. */
  | { type: 'currentUserEmail'; payload: { repoPath: string; email: string | null } }
  /**
   * A `getAuthors` for `repoPath` ended without a list. `error` is set when git
   * failed and absent when the scan was refused (the repo was no longer
   * displayed). Never sent as the generic `error`: the scan usually runs as a
   * background prefetch, and that channel rejects whatever unrelated request is
   * pending.
   */
  | { type: 'authorListFailed'; payload: { repoPath: string; error?: GitError | { message: string } } }
  | { type: 'uncommittedChanges'; payload: UncommittedSummary }
  | { type: 'conflictState'; payload: ConflictState }
  | { type: 'initialData'; payload: InitialDataPayload }
  // Compare refs (042-compare-refs)
  | { type: 'compareResult'; payload: { requestId: string; result: CompareResult } }
  | { type: 'compareError'; payload: { requestId: string; error: GitError | { message: string } } }
  /**
   * Another Speedy Git view on THIS working tree is running a git operation.
   * A notice only — it never disables a control. See `RepoActivityRegistry`.
   */
  | { type: 'peerActivity'; payload: { busy: boolean } }
  /** Whether a background fetch of the displayed repository is running. Drives the Fetch button. */
  | { type: 'backgroundFetchState'; payload: { running: boolean } }
  /**
   * This view's own `fetch` request ended, whatever the outcome; that arrives as `success` or `error`.
   * `repoPath` echoes the request, since the view may show another repository by now.
   */
  | { type: 'fetchFinished'; payload: { repoPath: string } };

export type Message = RequestMessage | ResponseMessage;

/** Compile-time exhaustive maps — adding a union member without updating these causes a TS error. */
const REQUEST_TYPES: Record<RequestMessage['type'], true> = {
  getCommits: true, getBranches: true, getCommitDetails: true,
  checkoutBranch: true, checkoutCommit: true, fetch: true, copyToClipboard: true,
  openDiff: true, openFile: true, refresh: true,
  createBranch: true, getBranchPrefix: true, renameBranch: true, deleteBranch: true,
  deleteRemoteBranch: true, mergeBranch: true, continueMerge: true, abortMerge: true,
  push: true, pull: true, fastForwardLocalBranch: true, getRemotes: true, addRemote: true,
  removeRemote: true, editRemote: true,
  createTag: true, deleteTag: true, pushTag: true,
  getStashes: true, applyStash: true, popStash: true, dropStash: true,
  resetBranch: true,
  cherryPick: true, abortCherryPick: true, continueCherryPick: true,
  revert: true, continueRevert: true, abortRevert: true,
  rebase: true, interactiveRebase: true, getRebaseCommits: true, getRebaseRangeCommits: true,
  abortRebase: true, continueRebase: true,
  getSignatureInfo: true, detectSignaturePresence: true, verifySignatures: true, openSignatureHelp: true,
  dropCommit: true, isCommitPushed: true, getCommitParents: true,
  getCommitMessage: true, amendCommit: true,
  createFixupCommit: true, cancelCommitWait: true, getGitVersion: true,
  loadMoreCommits: true, locateHead: true, getCommitsByHash: true, openSettings: true, switchRepo: true, displayRepo: true,
  getSettings: true, setToolbarSetting: true, setWorktreeFolderNameStyle: true,
  setCustomAutolinks: true, setRemoteAutolinksEnabled: true, setGitTimeoutSeconds: true, getSubmodules: true, openSubmodule: true, backToParentRepo: true,
  getAvatarAuthState: true, requestGitHubAuth: true, removeGitHubAuth: true, setAvatarRefreshDays: true,
  clearAvatarCache: true,
  updateSubmodule: true, initSubmodule: true,
  stashAndCheckout: true, stashAndCheckoutCommit: true,
  getWorktreeList: true, resolveWorktreePath: true, getWorktreeEnvFiles: true, addWorktree: true,
  removeWorktree: true, pruneWorktree: true, openWorktree: true, revealWorktree: true,
  getContainingBranches: true, openExternal: true, dismissWhatsNew: true,
  openCurrentFile: true, updatePersistedUIState: true, getAuthors: true, getCurrentUserEmail: true,
  getUncommittedChanges: true,
  stageFiles: true, unstageFiles: true, stageAll: true, unstageAll: true,
  discardFiles: true, discardAllUnstaged: true, stashWithMessage: true, stashSelected: true,
  getConflictState: true, openStagedDiff: true,
  compareRefs: true, cancelCompare: true, openCompareDiff: true, openMultiDiff: true,
  trackUiEvent: true,
  openNewGraphTab: true,
};

const RESPONSE_TYPES: Record<ResponseMessage['type'], true> = {
  commits: true, branches: true, commitDetails: true,
  error: true, loading: true, success: true,
  remotes: true, stashes: true, cherryPickState: true, revertState: true, mergeState: true,
  rebaseState: true, rebaseCommits: true, rebaseRangeCommits: true, gitVersion: true, signatureInfo: true,
  signaturePresence: true, signaturePresenceFailed: true, signaturesVerified: true,
  commitPushedResult: true, commitParents: true, commitMessage: true,
  commitsAppended: true, prefetchError: true, headLocation: true, headLocationFailed: true, commitsByHash: true, repoList: true,
  checkoutNeedsStash: true, branchCheckoutFinished: true, checkoutCommitNeedsStash: true, deleteBranchNeedsForce: true, checkoutPullFailed: true,
  settingsData: true, settingSaveResult: true, submodulesData: true, submoduleOperationResult: true,
  pushResult: true, avatarUrls: true, avatarAuthState: true, avatarCacheCleared: true, tagMetadata: true, worktreeList: true, worktreePathResolved: true, worktreeEnvFiles: true, branchPrefix: true, containingBranches: true,
  persistedUIState: true, authorList: true, authorListFailed: true, currentUserEmail: true, uncommittedChanges: true, conflictState: true,
  whatsNew: true,
  initialData: true,
  compareResult: true, compareError: true,
  peerActivity: true, backgroundFetchState: true, fetchFinished: true,
};

export function isRequestMessage(msg: Message): msg is RequestMessage {
  return msg.type in REQUEST_TYPES;
}

export function isResponseMessage(msg: Message): msg is ResponseMessage {
  return msg.type in RESPONSE_TYPES;
}

export function isAvatarUrlsMessage(msg: ResponseMessage): msg is Extract<ResponseMessage, { type: 'avatarUrls' }> {
  return msg.type === 'avatarUrls';
}
