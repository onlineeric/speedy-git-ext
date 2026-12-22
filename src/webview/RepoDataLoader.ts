import * as vscode from 'vscode';
import type { InitialDataPayload, ResponseMessage } from '../../shared/messages.js';
import type { AvatarUrlMap, Commit, GraphFilters, SubmoduleNavEntry, TagMetadata, UncommittedSummary, UserSettings } from '../../shared/types.js';
import { DEFAULT_USER_SETTINGS, worktreeBasePathOf } from '../../shared/types.js';
import { GitError, ok, type GitErrorCode, type Result } from '../../shared/errors.js';
import { toCommitCountBucket } from '../../shared/telemetry.js';
import { GitHubAvatarService } from '../services/GitHubAvatarService.js';
import type { AvatarCacheStore } from '../services/AvatarCacheStore.js';
import type { AvatarRefreshQueue } from '../services/AvatarRefreshQueue.js';
import { buildAvatarLookupCandidates, toDayNumber, type AvatarLookupTask } from '../services/avatarCachePolicy.js';
import type { CommitsResult } from '../services/GitLogService.js';
import type { TelemetryService } from '../services/TelemetryService.js';
import type { GitServiceRegistry } from './GitServiceRegistry.js';
import type { PersistedUIStateStore } from './PersistedUIStateStore.js';
import type { WebviewRuntime } from './WebviewRuntime.js';

/** A repository on github.com, as parsed from the `origin` remote. */
export interface GitHubRepoRef {
  owner: string;
  repo: string;
}

export interface RepoDataLoaderDependencies {
  readonly log: vscode.LogOutputChannel;
  readonly runtime: WebviewRuntime;
  readonly services: GitServiceRegistry;
  readonly uiStateStore: PersistedUIStateStore;
  readonly avatarCache: AvatarCacheStore;
  readonly avatarQueue: AvatarRefreshQueue;
  /** Whether GitHub lookups are authorized, for the orientation log line. */
  readonly isAvatarAuthorized: () => boolean;
  readonly postMessage: (message: ResponseMessage) => void;
  readonly getSettings: () => UserSettings | undefined;
  readonly getBatchSize: () => number;
  /** The breadcrumb the submodules payload carries; navigation itself is the handlers' job. */
  readonly getSubmoduleStack: () => SubmoduleNavEntry[];
  readonly telemetry: TelemetryService;
}

function emptyUncommittedSummary(): UncommittedSummary {
  return {
    stagedFiles: [],
    unstagedFiles: [],
    conflictFiles: [],
    stagedCount: 0,
    unstagedCount: 0,
    untrackedCount: 0,
  };
}

function unwrapSettledResult<T>(
  settled: PromiseSettledResult<Result<T>>,
  label: string,
  errors: string[],
  onError?: (code: GitErrorCode) => void,
): T | undefined {
  if (settled.status === 'rejected') {
    const reason = String(settled.reason);
    if (reason) errors.push(`${label}: ${reason}`);
    onError?.(settled.reason instanceof GitError ? settled.reason.code : 'UNKNOWN');
    return undefined;
  }
  if (settled.value.success) {
    return settled.value.value;
  }
  const reason = settled.value.error.message;
  if (reason) errors.push(`${label}: ${reason}`);
  onError?.(settled.value.error.code ?? 'UNKNOWN');
  return undefined;
}

/**
 * Identity of a posted avatar map, so an unchanged one can be skipped. Sorted
 * because the map is built from a `Map` whose key order follows whichever commit
 * was seen first, which a reordered batch would change without changing content.
 */
function avatarUrlsSignature(urls: AvatarUrlMap): string {
  return Object.entries(urls)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([email, url]) => `${email}=${url}`)
    .join(';');
}

interface LoadedPages extends CommitsResult {
  hasMore: boolean;
  /** More than the first page was reloaded. */
  keepsLoadedPages: boolean;
}

export class RepoDataLoader {
  /** Once per loader, i.e. per tab — unlike `runtime.initialLoadSent`, never reset by a repo switch. */
  private initialDataPosted = false;
  private gitHubRepo: GitHubRepoRef | null = null;
  // In-flight init, so concurrent loads coalesce onto one attempt. Cleared once
  // settled; a failed attempt (null repo) is retried on the next load.
  private gitHubRepoInit: Promise<GitHubRepoRef | null> | null = null;
  /**
   * Which orientation line has already been logged for this repo, so it stays out
   * of every auto-refresh. Tracks the *state* rather than a plain "logged" flag:
   * the answer can change within one repo — adding an `origin` remote flips
   * "unavailable" to "enabled" — and that flip is precisely what the line exists
   * to report.
   */
  private loggedGitHubRepoState: 'none' | 'unavailable' | 'enabled' = 'none';
  /** Last `avatarUrls` payload posted, so an auto-refresh can skip an identical one. */
  private lastAvatarUrlsSignature: string | null = null;
  /** Bumped by every load, so one overtaken by a newer load posts nothing: its answer is older. */
  private loadSequence = 0;
  /**
   * The newest load whose deferred data has answered. An older one is dropped only once a newer one
   * *answered*, not merely started: on a large repo these outlast the gap between
   * auto-refreshes, and dropping each at the next start would leave nothing to post.
   */
  private answeredDeferredSequence = 0;
  /** Bumped on every repo switch, so an in-flight resolution can tell it is stale. */
  private repoGeneration = 0;

  constructor(private readonly deps: RepoDataLoaderDependencies) {}

  resetRepoScopedState(): void {
    // Only the owner/repo pair is repo-scoped. The avatar cache and its refresh
    // queue deliberately survive repo switches: an avatar belongs to an account,
    // not to a repository.
    this.repoGeneration += 1;
    this.gitHubRepo = null;
    this.gitHubRepoInit = null;
    this.loggedGitHubRepoState = 'none';
    // The cache survives the switch, but the posted map is what *this* repo's
    // authors need — clear it so the new repo's avatars are always sent.
    this.lastAvatarUrlsSignature = null;
  }

  /** Make a load still running post nothing. The caller must start another one. */
  discardRunningLoad(): void {
    this.loadSequence += 1;
  }

  async sendInitialData(filters?: Partial<GraphFilters>, isAutoRefresh = false): Promise<void> {
    const { log, runtime } = this.deps;
    const loadLabel = isAutoRefresh ? 'auto-refresh' : runtime.initialLoadSent ? 'refresh' : 'initial';
    log.info(`Loading repo data (${loadLabel})`);
    this.loadSequence += 1;
    const sequence = this.loadSequence;
    const generation = runtime.fetchGeneration;
    // A newer load, or a repo switch (which always starts one), answers instead.
    const isOvertaken = () => {
      const overtaken = sequence !== this.loadSequence || generation !== runtime.fetchGeneration;
      if (overtaken) log.debug(`Dropped overtaken load (${loadLabel})`);
      return overtaken;
    };

    if (!isAutoRefresh && runtime.initialLoadSent) {
      this.refreshVSCodeSourceControl();
    }

    this.deps.postMessage({
      type: 'persistedUIState',
      payload: { uiState: this.deps.uiStateStore.loadPersistedUIState() },
    });

    let effectiveFilters = filters ?? runtime.currentFilters;
    const settings = this.deps.getSettings();
    if (settings) {
      this.deps.postMessage({ type: 'settingsData', payload: { settings } });
    }

    // Before a deleted branch is dropped from them below: the graph still shows this stream.
    const shownFilters = effectiveFilters;
    const services = this.deps.services.current();
    if (effectiveFilters.branches && effectiveFilters.branches.length > 0) {
      const branchResult = await services.gitLogService.getBranches();
      // Before the writes below, which would put this load's old filters back.
      if (isOvertaken()) return;
      if (branchResult.success) {
        const branchNames = new Set(
          branchResult.value.flatMap((branch) => [
            branch.name,
            ...(branch.remote ? [`${branch.remote}/${branch.name}`] : []),
          ]),
        );
        const validBranches = effectiveFilters.branches.filter((name) => branchNames.has(name));
        if (validBranches.length !== effectiveFilters.branches.length) {
          runtime.currentFilters = {
            ...runtime.currentFilters,
            branches: validBranches.length > 0 ? validBranches : undefined,
          };
          effectiveFilters = runtime.currentFilters;
        }
      }
    }

    if (effectiveFilters) {
      runtime.currentFilters = { ...runtime.currentFilters, ...effectiveFilters };
    }

    const isInitialLoad = !runtime.initialLoadSent;
    if (isInitialLoad) {
      this.deps.postMessage({ type: 'loading', payload: { loading: true } });
    }

    const batchSize = this.deps.getBatchSize();
    const errors: string[] = [];
    const loadStart = performance.now();
    const readAll = (count: number) => Promise.allSettled([
      this.readLoadedPages(effectiveFilters, count, batchSize),
      services.gitLogService.getBranches(),
    ]);
    const countToKeep = () => Math.max(batchSize, runtime.loadedCommits.count(shownFilters));
    let count: number;
    let settled: Awaited<ReturnType<typeof readAll>>;
    do {
      count = countToKeep();
      settled = await readAll(count);
      // Again when the user scrolled another page in meanwhile, which this answer would drop.
    } while (countToKeep() > count && !isOvertaken());
    const [commitsSettled, branchesSettled] = settled;

    if (isOvertaken()) return;

    // Untracked-path failures (FR-014): area + standardized code only.
    const reportLoadError = isAutoRefresh
      ? undefined
      : (code: GitErrorCode) => this.deps.telemetry.sendError('dataLoader', code);

    const commitsValue = unwrapSettledResult(commitsSettled, 'commits', errors, reportLoadError);
    let fetchedCommits: Commit[] = [];
    let commitsForPayload: Commit[] | null = [];
    let totalLoadedWithoutFilter = 0;
    let hasMore = true;
    let keepsLoadedPages = false;
    if (commitsValue) {
      fetchedCommits = commitsValue.commits;
      totalLoadedWithoutFilter = commitsValue.totalLoadedWithoutFilter ?? 0;
      hasMore = commitsValue.hasMore;
      keepsLoadedPages = commitsValue.keepsLoadedPages;

      const commitsUnchanged = isAutoRefresh && runtime.loadedCommits.equals(effectiveFilters, fetchedCommits);
      runtime.loadedCommits.replace(effectiveFilters, fetchedCommits);

      commitsForPayload = commitsUnchanged ? null : fetchedCommits;
    } else {
      commitsForPayload = [];
      hasMore = false;
    }

    const branches = unwrapSettledResult(branchesSettled, 'branches', errors, reportLoadError) ?? [];

    const payload: InitialDataPayload = {
      commits: commitsForPayload,
      totalLoadedWithoutFilter,
      hasMore,
      keepsLoadedPages,
      branches,
      stashes: [],
      uncommittedChanges: emptyUncommittedSummary(),
      remotes: [],
      authors: [],
      worktrees: [],
      cherryPickState: 'idle',
      rebaseState: 'idle',
      rebaseConflictInfo: null,
      revertState: 'idle',
      mergeState: 'idle',
      errors,
    };

    const isFirstOfTab = !this.initialDataPosted;
    this.initialDataPosted = true;
    this.deps.postMessage({ type: 'initialData', payload });

    if (isInitialLoad && isFirstOfTab) {
      // Once per tab (US5): duration of the first data load with the
      // commit count expressed only as a coarse bucket (FR-013).
      this.deps.telemetry.sendPerfInitialLoad(
        performance.now() - loadStart,
        toCommitCountBucket(fetchedCommits.length),
      );
    }

    if (isInitialLoad) {
      this.deps.postMessage({ type: 'loading', payload: { loading: false } });
      runtime.initialLoadSent = true;
    }

    void this.sendDeferredRepoData(sequence, !isAutoRefresh);

    if (!runtime.isDisplayingSubmodule) {
      void this.sendSubmodulesData(!isAutoRefresh);
    }

    if ((settings ?? DEFAULT_USER_SETTINGS).avatarsEnabled !== false && fetchedCommits.length > 0) {
      void this.hydrateAndQueueAvatars(fetchedCommits, isAutoRefresh);
    }
  }

  /**
   * Read every commit the graph has loaded (`count` of them), not just the first
   * page: going back to one page would drop the rows and the selection the user
   * scrolled down to. New commits push the oldest loaded one further down, so this
   * reads one page past `count` and keeps everything up to that commit.
   */
  private async readLoadedPages(
    filters: Partial<GraphFilters>,
    count: number,
    batchSize: number,
  ): Promise<Result<LoadedPages>> {
    const { gitLogService } = this.deps.services.current();
    const keepsLoadedPages = count > batchSize;
    const lastHash = keepsLoadedPages ? this.deps.runtime.loadedCommits.lastHash : undefined;
    const maxCount = keepsLoadedPages ? count + batchSize : count;
    const result = await gitLogService.getCommits({ ...filters, maxCount });
    if (!result.success) return result;

    const { commits: read, totalLoadedWithoutFilter } = result.value;
    const mayHaveMore = read.length >= maxCount;
    const lastIndex = lastHash === undefined ? -1 : read.findIndex(({ hash }) => hash === lastHash);
    const rest = lastHash !== undefined && lastIndex < 0 && mayHaveMore
      ? await this.readUpTo(lastHash, filters, read.length)
      : [];
    const commits = rest.length > 0 ? [...read, ...rest] : read.slice(0, Math.max(count, lastIndex + 1));

    return ok({
      commits,
      totalLoadedWithoutFilter: totalLoadedWithoutFilter === undefined ? undefined : commits.length,
      hasMore: mayHaveMore || read.length > commits.length,
      keepsLoadedPages,
    });
  }

  /** The commits from `skip` up to and including `lastHash`; none when it is gone (a rebase, a deleted branch). */
  private async readUpTo(lastHash: string, filters: Partial<GraphFilters>, skip: number): Promise<Commit[]> {
    const { gitLogService } = this.deps.services.current();
    const position = await gitLogService.getCommitPosition(lastHash, filters);
    if (!position.success || position.value === null || position.value < skip) return [];
    const rest = await gitLogService.getCommits({ ...filters, maxCount: position.value - skip + 1, skip });
    return rest.success ? rest.value.commits : [];
  }

  /** `sequence` is the load this data belongs to. */
  async sendDeferredRepoData(sequence: number, reportTelemetryErrors = true): Promise<void> {
    const generation = this.deps.runtime.fetchGeneration;
    const isOvertaken = () =>
      sequence < this.answeredDeferredSequence || generation !== this.deps.runtime.fetchGeneration;
    const services = this.deps.services.current();
    const [
      uncommittedSettled,
      remotesSettled,
      worktreesSettled,
      stashesSettled,
      revertStateSettled,
      mergeStateSettled,
      tagMetadataSettled,
    ] = await Promise.allSettled([
      services.gitDiffService.getUncommittedSummary(),
      services.gitRemoteService.getRemotes(),
      services.gitWorktreeService.listWorktrees(),
      services.gitStashService.getStashes(),
      services.gitRevertService.getRevertState(),
      services.gitBranchService.getMergeState(),
      services.gitTagService.getTagMetadata(),
    ]);

    if (isOvertaken()) return;
    this.answeredDeferredSequence = sequence;

    const errors: string[] = [];
    // Untracked-path failures (FR-014): area + standardized code only.
    const reportLoadError = reportTelemetryErrors
      ? (code: GitErrorCode) => this.deps.telemetry.sendError('dataLoader', code)
      : undefined;
    const uncommittedChanges = unwrapSettledResult(uncommittedSettled, 'uncommittedChanges', errors, reportLoadError);
    const remotes = unwrapSettledResult(remotesSettled, 'remotes', errors, reportLoadError);
    const worktrees = unwrapSettledResult(worktreesSettled, 'worktrees', errors, reportLoadError);
    const stashes = unwrapSettledResult(stashesSettled, 'stashes', errors, reportLoadError);
    const revertState = unwrapSettledResult(revertStateSettled, 'revertState', errors, reportLoadError);
    const mergeState = unwrapSettledResult(mergeStateSettled, 'mergeState', errors, reportLoadError);
    const tagMetadata = unwrapSettledResult(tagMetadataSettled, 'tagMetadata', errors, reportLoadError);

    if (uncommittedChanges) {
      this.deps.postMessage({ type: 'uncommittedChanges', payload: uncommittedChanges });
    }
    if (remotes) {
      this.deps.postMessage({ type: 'remotes', payload: { remotes } });
    }
    if (worktrees) {
      this.deps.postMessage({
        type: 'worktreeList',
        payload: {
          worktrees,
          baseDir: services.gitWorktreeService.resolveBaseDir(
            worktrees,
            worktreeBasePathOf(this.deps.getSettings()),
          ),
        },
      });
    }
    if (stashes) {
      this.deps.postMessage({ type: 'stashes', payload: { stashes } });
    }
    if (revertState) {
      this.deps.postMessage({ type: 'revertState', payload: { state: revertState } });
    }
    if (mergeState) {
      this.deps.postMessage({ type: 'mergeState', payload: { state: mergeState } });
    }
    if (tagMetadata) {
      const metadata: Record<string, TagMetadata> = {};
      for (const tag of tagMetadata) metadata[tag.name] = tag;
      this.deps.postMessage({ type: 'tagMetadata', payload: { metadata } });
    }

    const cherryPickStateResult = services.gitCherryPickService.getCherryPickState();
    if (cherryPickStateResult.success) {
      this.deps.postMessage({ type: 'cherryPickState', payload: { state: cherryPickStateResult.value } });
    }

    const rebaseStateResult = services.gitRebaseService.getRebaseState();
    if (rebaseStateResult.success) {
      let conflictInfo = rebaseStateResult.value.conflictInfo ?? undefined;
      if (rebaseStateResult.value.state === 'in-progress') {
        const conflictResult = await services.gitRebaseService.getConflictInfo();
        if (isOvertaken()) return;
        conflictInfo = conflictResult.success ? conflictResult.value : conflictInfo;
      }
      this.deps.postMessage({
        type: 'rebaseState',
        payload: { state: rebaseStateResult.value.state, conflictInfo },
      });
    }

    if (errors.length > 0) {
      this.deps.log.warn(`Deferred repo data failed: ${errors.join('; ')}`);
    }
  }

  async sendSubmodulesData(reportTelemetryErrors = true): Promise<void> {
    const generation = this.deps.runtime.fetchGeneration;
    const result = await this.deps.services.current().gitSubmoduleService.getSubmodules();
    if (generation !== this.deps.runtime.fetchGeneration) return;
    if (result.success) {
      this.deps.postMessage({
        type: 'submodulesData',
        payload: {
          submodules: result.value,
          stack: this.deps.getSubmoduleStack(),
        },
      });
    } else {
      // Untracked-path failure (FR-014): area + standardized code only.
      if (reportTelemetryErrors) {
        this.deps.telemetry.sendError('dataLoader', result.error.code ?? 'UNKNOWN');
      }
      this.deps.postMessage({ type: 'error', payload: { error: result.error } });
    }
  }

  /**
   * Hydrate avatars for a freshly loaded commit batch.
   *
   * Cheap and synchronous on the load path: dedupe emails, read what the cache
   * already holds, post it in one message. Anything missing or past its refresh
   * window is handed to the background queue, which trickles through it at its
   * own pace — nothing here waits on the network.
   */
  private async hydrateAndQueueAvatars(commits: Commit[], isAutoRefresh = false): Promise<void> {
    const repo = await this.ensureGitHubRepo();
    if (!repo) {
      // Log once per repo, not per load: without this the feature simply does
      // nothing and there is no way to tell whether it is broken or just not
      // applicable here.
      if (this.loggedGitHubRepoState !== 'unavailable') {
        this.loggedGitHubRepoState = 'unavailable';
        this.deps.log.info(
          'GitHub avatars unavailable: no `origin` remote pointing at github.com. '
          + 'Falling back to Gravatar and initials.',
        );
      }
      return;
    }

    const today = toDayNumber(Date.now());
    const refreshDays = (this.deps.getSettings() ?? DEFAULT_USER_SETTINGS).avatarRefreshDays;

    const candidates = buildAvatarLookupCandidates(commits);
    const urls: AvatarUrlMap = {};
    const sightings: AvatarLookupTask[] = [];

    for (const { email, hashes } of candidates) {
      // Free path: a GitHub no-reply email carries the account id, so it never
      // needs an API call and never enters the queue.
      const noreplyUrl = GitHubAvatarService.resolveNoreplyAvatarUrl(email);
      if (noreplyUrl) {
        urls[email] = noreplyUrl;
        continue;
      }

      // Show whatever we have straight away, even if it is past its window —
      // the refresh happens behind the picture that is already on screen.
      const cached = this.deps.avatarCache.get(email);
      if (cached?.avatarUrl) urls[email] = cached.avatarUrl;

      sightings.push({ email, owner: repo.owner, repo: repo.repo, hashes });
    }

    if (this.loggedGitHubRepoState !== 'enabled') {
      this.loggedGitHubRepoState = 'enabled';
      this.deps.log.info(
        `GitHub avatars enabled for ${repo.owner}/${repo.repo} `
        + `(${this.deps.isAvatarAuthorized() ? 'authorized, 5000 lookups/hr' : 'not authorized, 60 lookups/hr shared per IP'}), `
        + `refresh window ${refreshDays} day(s)`,
      );
    }

    // On a steady repo an auto-refresh rebuilds a byte-identical map every
    // cycle, and posting it re-`set`s the store — which notifies every
    // subscriber. Gate the resend the same way the commit payload above is
    // gated; a manual refresh still always posts.
    const signature = avatarUrlsSignature(urls);
    const urlsUnchanged = isAutoRefresh && signature === this.lastAvatarUrlsSignature;
    this.lastAvatarUrlsSignature = signature;

    if (Object.keys(urls).length > 0 && !urlsUnchanged) {
      this.deps.postMessage({ type: 'avatarUrls', payload: { urls } });
    }

    const due = this.deps.avatarCache.touch(sightings, refreshDays, today);

    // Per-load accounting, at debug so auto-refresh does not flood the channel.
    const noreplyCount = candidates.length - sightings.length;
    this.deps.log.debug(
      `GitHub avatars: ${candidates.length} unique author(s) — `
      + `${Object.keys(urls).length} shown now (${noreplyCount} free no-reply), ${due.length} queued for lookup`,
    );

    if (due.length > 0) {
      this.deps.avatarQueue.enqueue(due);
    }
  }

  /**
   * Resolve the current repo's GitHub owner/name, once per repo. A failed
   * attempt clears the latch so a later load retries it (e.g. once `origin` is
   * added, or after a transient `getRemotes` failure).
   */
  private ensureGitHubRepo(): Promise<GitHubRepoRef | null> {
    if (this.gitHubRepo) return Promise.resolve(this.gitHubRepo);
    if (!this.gitHubRepoInit) {
      const generation = this.repoGeneration;
      this.gitHubRepoInit = this.resolveGitHubRepo().then((repo) => {
        // A repo switch while `getRemotes` was in flight makes this the previous
        // repository's answer. Caching it would point every avatar lookup at the
        // wrong repo, where the commits do not exist — 404s all round, each one
        // stamped as "no account" for a full refresh window.
        if (generation !== this.repoGeneration) return null;
        this.gitHubRepo = repo;
        this.gitHubRepoInit = null;
        return repo;
      });
    }
    return this.gitHubRepoInit;
  }

  /** Parse the `origin` remote into a GitHub owner/repo pair, or null. */
  private async resolveGitHubRepo(): Promise<GitHubRepoRef | null> {
    const remotesResult = await this.deps.services.current().gitRemoteService.getRemotes();
    if (!remotesResult.success) return null;

    const origin = remotesResult.value.find((remote) => remote.name === 'origin');
    if (!origin) return null;

    return GitHubAvatarService.parseGitHubRemote(origin.fetchUrl);
  }

  private refreshVSCodeSourceControl(): void {
    try {
      const ext = vscode.extensions.getExtension('vscode.git');
      if (!ext?.isActive) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const gitApi: any = ext.exports.getAPI(1);
      const repo = gitApi?.getRepository(vscode.Uri.file(this.deps.runtime.currentRepoPath));
      if (repo) {
        (repo.status() as Promise<void>).then(undefined, (err: unknown) => {
          this.deps.log.debug(`VS Code git repo.status() failed: ${err}`);
        });
      }
    } catch (err) {
      this.deps.log.debug(`VS Code git refresh failed: ${err}`);
    }
  }
}
