import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GitError, err, ok, type Result } from '../../shared/errors.js';
import {
  BACKGROUND_FETCH_MAX_WAIT_MS,
  BACKGROUND_FETCH_MIN_INTERVAL_MS,
  BackgroundFetchService,
} from '../services/BackgroundFetchService.js';
import type { RepoIdentity } from '../utils/repoIdentity.js';

const REPO: RepoIdentity = {
  repoPath: '/repos/a', gitDir: '/repos/a/.git', commonGitDir: '/repos/a/.git', topLevel: '/repos/a',
};
const WORKTREE: RepoIdentity = {
  repoPath: '/repos/wt', gitDir: '/repos/a/.git/worktrees/wt', commonGitDir: '/repos/a/.git', topLevel: '/repos/wt',
};
const OTHER: RepoIdentity = {
  repoPath: '/repos/b', gitDir: '/repos/b/.git', commonGitDir: '/repos/b/.git', topLevel: '/repos/b',
};

function createService() {
  const byPath = new Map([REPO, WORKTREE, OTHER].map((identity) => [identity.repoPath, identity]));
  const fetch = vi.fn<(repoPath: string) => Promise<Result<{ changed: boolean }>>>().mockResolvedValue(ok({ changed: true }));
  const onFetched = vi.fn();
  const onRunningChanged = vi.fn();
  const isBusy = vi.fn(() => false);
  const hasRemotes = vi.fn().mockResolvedValue(true);
  const service = new BackgroundFetchService({
    log: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } as never,
    identities: {
      peek: (repoPath) => byPath.get(repoPath) ?? null,
      resolve: async (repoPath) => {
        const identity = byPath.get(repoPath);
        return identity ? ok(identity) : err(new GitError('Not a git repository', 'NOT_A_REPOSITORY'));
      },
    },
    isBusy,
    hasRemotes,
    fetch,
    onFetched,
    onRunningChanged,
  });
  return { service, fetch, onFetched, onRunningChanged, isBusy, hasRemotes };
}

/** A fetch that stays running until the returned function is called. */
function holdFetch(fetch: ReturnType<typeof createService>['fetch']): () => void {
  let finish!: () => void;
  fetch.mockReturnValueOnce(new Promise((resolve) => { finish = () => resolve(ok({ changed: true })); }));
  return finish;
}

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

describe('BackgroundFetchService.request', () => {
  it('fetches, then wakes the graphs', async () => {
    const { service, fetch, onFetched } = createService();
    await service.request('/repos/a');
    expect(fetch).toHaveBeenCalledWith('/repos/a');
    expect(onFetched).toHaveBeenCalledWith('/repos/a');
  });

  it('leaves the graphs alone when nothing changed', async () => {
    const { service, fetch, onFetched } = createService();
    fetch.mockResolvedValueOnce(ok({ changed: false }));
    await service.request('/repos/a');
    expect(onFetched).not.toHaveBeenCalled();
  });

  it('fetches one object store at most once per interval, worktrees included', async () => {
    const { service, fetch } = createService();
    await service.request('/repos/a');
    await service.request('/repos/a');
    await service.request('/repos/wt');
    expect(fetch).toHaveBeenCalledTimes(1);

    await service.request('/repos/b');
    expect(fetch).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(BACKGROUND_FETCH_MIN_INTERVAL_MS);
    await service.request('/repos/wt');
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it('never starts a second fetch beside a slow one', async () => {
    const { service, fetch } = createService();
    const finish = holdFetch(fetch);
    const first = service.request('/repos/a');
    await vi.advanceTimersByTimeAsync(BACKGROUND_FETCH_MIN_INTERVAL_MS * 2);
    await service.request('/repos/a');
    expect(fetch).toHaveBeenCalledTimes(1);
    finish();
    await first;
  });

  it('skips a busy repository without using up the interval', async () => {
    const { service, fetch, isBusy } = createService();
    isBusy.mockReturnValueOnce(true);
    await service.request('/repos/a');
    expect(fetch).not.toHaveBeenCalled();
    await service.request('/repos/a');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('starts nothing without a remote, and leaves the interval unused', async () => {
    const { service, fetch, onRunningChanged, hasRemotes } = createService();
    hasRemotes.mockResolvedValueOnce(false);
    await service.request('/repos/a');
    expect(fetch).not.toHaveBeenCalled();
    expect(onRunningChanged).not.toHaveBeenCalled();
    await service.request('/repos/a');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('starts one fetch for two requests at the same moment', async () => {
    const { service, fetch } = createService();
    await Promise.all([service.request('/repos/a'), service.request('/repos/wt')]);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('refreshes after a failure too, and does not retry inside the interval', async () => {
    const { service, fetch, onFetched } = createService();
    fetch.mockResolvedValueOnce(err(new GitError('one remote is unreachable', 'COMMAND_FAILED')));
    await service.request('/repos/a');
    await service.request('/repos/a');
    expect(onFetched).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('never rejects, and ignores a path that is not a repository', async () => {
    const { service, fetch } = createService();
    await expect(service.request('/nowhere')).resolves.toBeUndefined();
    expect(fetch).not.toHaveBeenCalled();
    fetch.mockRejectedValueOnce(new Error('spawn failed'));
    await expect(service.request('/repos/a')).resolves.toBeUndefined();
  });
});

describe('BackgroundFetchService.isRunning', () => {
  it('is announced from start to end, for every worktree of the object store', async () => {
    const { service, fetch, onRunningChanged } = createService();
    const answers: boolean[][] = [];
    onRunningChanged.mockImplementation(() => {
      answers.push(['/repos/a', '/repos/wt', '/repos/b'].map((path) => service.isRunning(path)));
    });
    const finish = holdFetch(fetch);
    const request = service.request('/repos/a');
    await vi.advanceTimersByTimeAsync(0);
    expect(answers).toEqual([[true, true, false]]);

    finish();
    await request;
    expect(answers).toEqual([[true, true, false], [false, false, false]]);
  });

  it('ends after a failure, and announces nothing for a skipped request', async () => {
    const { service, fetch, onRunningChanged } = createService();
    fetch.mockRejectedValueOnce(new Error('spawn failed'));
    await service.request('/repos/a');
    expect(service.isRunning('/repos/a')).toBe(false);
    expect(onRunningChanged).toHaveBeenCalledTimes(2);

    await service.request('/repos/a');
    expect(onRunningChanged).toHaveBeenCalledTimes(2);
  });
});

describe('BackgroundFetchService.waitUntilIdle', () => {
  it('returns at once when nothing is running', async () => {
    await expect(createService().service.waitUntilIdle('/repos/a')).resolves.toBeUndefined();
  });

  it('waits for the running fetch, but not beyond the limit', async () => {
    const { service, fetch } = createService();
    const finish = holdFetch(fetch);
    const request = service.request('/repos/a');
    await vi.advanceTimersByTimeAsync(0);

    let released = false;
    const waiting = service.waitUntilIdle('/repos/wt').then(() => { released = true; });
    await vi.advanceTimersByTimeAsync(BACKGROUND_FETCH_MAX_WAIT_MS - 1);
    expect(released).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(released).toBe(true);

    finish();
    await Promise.all([waiting, request]);
  });

  it('is released as soon as the fetch ends', async () => {
    const { service, fetch } = createService();
    const finish = holdFetch(fetch);
    const request = service.request('/repos/a');
    await vi.advanceTimersByTimeAsync(0);
    const waiting = service.waitUntilIdle('/repos/a');
    finish();
    await Promise.all([waiting, request]);
    expect(vi.getTimerCount()).toBe(0);
  });
});
