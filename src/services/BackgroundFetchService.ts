import type { LogOutputChannel } from 'vscode';
import type { Result } from '../../shared/errors.js';
import type { GitRepoIdentityService } from './GitRepoIdentityService.js';

/** At most one background fetch per object store in this window of time. */
export const BACKGROUND_FETCH_MIN_INTERVAL_MS = 60_000;

/** How long a user's own remote operation waits for a background fetch before going ahead anyway. */
export const BACKGROUND_FETCH_MAX_WAIT_MS = 10_000;

export interface BackgroundFetchDependencies {
  readonly log: LogOutputChannel;
  readonly identities: Pick<GitRepoIdentityService, 'resolve' | 'peek'>;
  /** Whether a graph is running an operation on any working tree of this object store right now. */
  readonly isBusy: (commonGitDir: string) => boolean;
  /** Without a remote there is nothing to fetch, so nothing starts and no Fetch button moves. */
  readonly hasRemotes: (repoPath: string) => Promise<boolean>;
  /** Must never prompt: nobody asked for this fetch. */
  readonly fetch: (repoPath: string) => Promise<Result<{ changed: boolean }>>;
  /** Refreshes the graphs showing this repository. Skipped when nothing changed. */
  readonly onFetched: (repoPath: string) => void;
  /** A fetch started or ended: `isRunning` now answers differently for the graphs sharing its object store. */
  readonly onRunningChanged: () => void;
}

/**
 * Keeps remote branches current without a click: fetches when the user opens or
 * returns to a graph, never on a timer (`git.autofetch` already covers that).
 *
 * Extension-wide and keyed by object store, because a repo, its linked worktrees
 * and every tab on them share one set of remote refs. The interval runs from the
 * last *attempt*, so an unreachable remote is not retried on every focus change.
 */
export class BackgroundFetchService {
  private readonly lastStartedAt = new Map<string, number>();
  private readonly running = new Map<string, Promise<void>>();

  constructor(private readonly deps: BackgroundFetchDependencies) {}

  /** Fetch unless this repository was fetched recently or is busy. Never rejects. */
  async request(repoPath: string): Promise<void> {
    const resolved = await this.deps.identities.resolve(repoPath);
    if (!resolved.success) return;

    const { commonGitDir } = resolved.value;
    if (!this.mayStart(commonGitDir) || !(await this.deps.hasRemotes(repoPath))) return;
    // Asked again: another request or an operation may have started during the read.
    if (!this.mayStart(commonGitDir)) return;

    this.lastStartedAt.set(commonGitDir, Date.now());
    const run = this.run(repoPath).finally(() => {
      this.running.delete(commonGitDir);
      this.deps.onRunningChanged();
    });
    this.running.set(commonGitDir, run);
    this.deps.onRunningChanged();
    await run;
  }

  /** Whether a background fetch is updating the remote refs this repository shows. */
  isRunning(repoPath: string): boolean {
    return this.runningFetch(repoPath) !== undefined;
  }

  /**
   * Let a running background fetch finish before a user's own remote operation:
   * two git processes updating the same remote refs fail with "cannot lock ref",
   * and that error would land on the one the user asked for.
   */
  async waitUntilIdle(repoPath: string): Promise<void> {
    const run = this.runningFetch(repoPath);
    if (!run) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const maxWait = new Promise<void>((resolve) => {
      timer = setTimeout(resolve, BACKGROUND_FETCH_MAX_WAIT_MS);
    });
    await Promise.race([run, maxWait]);
    clearTimeout(timer);
  }

  private mayStart(commonGitDir: string): boolean {
    const lastStartedAt = this.lastStartedAt.get(commonGitDir);
    if (lastStartedAt !== undefined && Date.now() - lastStartedAt < BACKGROUND_FETCH_MIN_INTERVAL_MS) return false;
    // `running` outlives the interval when the remote is slow and the timeout is long or off.
    return !this.running.has(commonGitDir) && !this.deps.isBusy(commonGitDir);
  }

  private runningFetch(repoPath: string): Promise<void> | undefined {
    const identity = this.deps.identities.peek(repoPath);
    return identity ? this.running.get(identity.commonGitDir) : undefined;
  }

  private async run(repoPath: string): Promise<void> {
    try {
      const result = await this.deps.fetch(repoPath);
      if (!result.success) this.deps.log.info(`Background fetch failed: ${result.error.message}`);
      // A failure counts as a change: with several remotes, the reachable ones were updated.
      if (!result.success || result.value.changed) this.deps.onFetched(repoPath);
    } catch (error) {
      this.deps.log.warn(`Background fetch failed unexpectedly: ${error}`);
    }
  }
}
