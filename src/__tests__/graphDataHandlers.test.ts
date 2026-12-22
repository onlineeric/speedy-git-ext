import { describe, expect, it, vi } from 'vitest';
import { graphDataHandlers } from '../webview/handlers/graphDataHandlers.js';
import { WebviewRuntime } from '../webview/WebviewRuntime.js';
import type { WebviewRequestContext } from '../webview/WebviewRequestContext.js';
import type { GitLogService } from '../services/GitLogService.js';
import { ok, err, GitError } from '../../shared/errors.js';

vi.mock('vscode', () => ({
  window: { showErrorMessage: vi.fn(() => Promise.resolve(undefined)) },
}));

interface LogServiceMock {
  getHeadCommitHash: ReturnType<typeof vi.fn>;
  getCommitPosition: ReturnType<typeof vi.fn>;
  getContainingBranches: ReturnType<typeof vi.fn>;
}

function makeContext(gitLogService: Partial<LogServiceMock> = {}) {
  const postMessage = vi.fn();
  const context = {
    services: { current: () => ({ gitLogService }) },
    postMessage,
    runtime: { currentRepoPath: '/repo' },
    log: {},
  } as unknown as WebviewRequestContext;
  return { context, postMessage };
}

function locateHeadMessage(displayedHeadHash: string | null) {
  return { type: 'locateHead' as const, payload: { filters: {}, displayedHeadHash } };
}

describe('graphDataHandlers.locateHead', () => {
  it('locates a given target hash without resolving HEAD', async () => {
    const gitLogService: Partial<LogServiceMock> = {
      getHeadCommitHash: vi.fn(),
      getCommitPosition: vi.fn().mockResolvedValue(ok(7000)),
    };
    const { context, postMessage } = makeContext(gitLogService);

    await graphDataHandlers.locateHead(
      { type: 'locateHead', payload: { filters: {}, displayedHeadHash: null, targetHash: 'parent1' } },
      context,
    );

    expect(gitLogService.getHeadCommitHash).not.toHaveBeenCalled();
    expect(gitLogService.getCommitPosition).toHaveBeenCalledWith('parent1', {});
    expect(postMessage).toHaveBeenCalledWith({ type: 'headLocation', payload: { hash: 'parent1', index: 7000 } });
  });

  it('answers headLocationFailed when locating a target hash fails', async () => {
    const error = new GitError('boom', 'COMMAND_FAILED');
    const gitLogService: Partial<LogServiceMock> = {
      getCommitPosition: vi.fn().mockResolvedValue(err(error)),
    };
    const { context, postMessage } = makeContext(gitLogService);

    await graphDataHandlers.locateHead(
      { type: 'locateHead', payload: { filters: {}, displayedHeadHash: null, targetHash: 'parent1' } },
      context,
    );

    expect(postMessage).toHaveBeenCalledWith({ type: 'headLocationFailed', payload: { error } });
  });

  it('confirms a displayed HEAD without walking the log', async () => {
    const gitLogService: Partial<LogServiceMock> = {
      getHeadCommitHash: vi.fn().mockResolvedValue(ok('abc123')),
      getCommitPosition: vi.fn(),
    };
    const { context, postMessage } = makeContext(gitLogService);

    await graphDataHandlers.locateHead(locateHeadMessage('abc123'), context);

    expect(gitLogService.getCommitPosition).not.toHaveBeenCalled();
    expect(postMessage).toHaveBeenCalledWith({
      type: 'headLocation',
      payload: { hash: 'abc123', index: null },
    });
  });

  it('walks the log when the displayed HEAD is stale', async () => {
    const gitLogService: Partial<LogServiceMock> = {
      getHeadCommitHash: vi.fn().mockResolvedValue(ok('abc123')),
      getCommitPosition: vi.fn().mockResolvedValue(ok(4200)),
    };
    const { context, postMessage } = makeContext(gitLogService);

    await graphDataHandlers.locateHead(locateHeadMessage('oldhead'), context);

    expect(gitLogService.getCommitPosition).toHaveBeenCalledWith('abc123', {});
    expect(postMessage).toHaveBeenCalledWith({
      type: 'headLocation',
      payload: { hash: 'abc123', index: 4200 },
    });
  });

  it('walks the log when HEAD is not displayed at all', async () => {
    const gitLogService: Partial<LogServiceMock> = {
      getHeadCommitHash: vi.fn().mockResolvedValue(ok('abc123')),
      getCommitPosition: vi.fn().mockResolvedValue(ok(-1)),
    };
    const { context, postMessage } = makeContext(gitLogService);

    await graphDataHandlers.locateHead(locateHeadMessage(null), context);

    expect(gitLogService.getCommitPosition).toHaveBeenCalledTimes(1);
    expect(postMessage).toHaveBeenCalledWith({
      type: 'headLocation',
      payload: { hash: 'abc123', index: -1 },
    });
  });

  it('reports an unresolvable HEAD as a normal empty location, not an error', async () => {
    const gitLogService: Partial<LogServiceMock> = {
      getHeadCommitHash: vi.fn().mockResolvedValue(err(new GitError('bad revision', 'UNKNOWN'))),
    };
    const { context, postMessage } = makeContext(gitLogService);

    await graphDataHandlers.locateHead(locateHeadMessage(null), context);

    expect(postMessage).toHaveBeenCalledWith({
      type: 'headLocation',
      payload: { hash: null, index: -1 },
    });
  });

  it('reports a failed position walk on its own channel, not the generic error', async () => {
    const error = new GitError('git log failed', 'UNKNOWN');
    const gitLogService: Partial<LogServiceMock> = {
      getHeadCommitHash: vi.fn().mockResolvedValue(ok('abc123')),
      getCommitPosition: vi.fn().mockResolvedValue(err(error)),
    };
    const { context, postMessage } = makeContext(gitLogService);

    await graphDataHandlers.locateHead(locateHeadMessage(null), context);

    expect(postMessage).toHaveBeenCalledWith({ type: 'headLocationFailed', payload: { error } });
  });
});

// Ref-name parsing itself is GitLogService's job and is covered there; this only
// pins how the handler turns the service's Result into a webview message.
describe('graphDataHandlers.getContainingBranches', () => {
  async function run(result: Awaited<ReturnType<GitLogService['getContainingBranches']>>) {
    const { context, postMessage } = makeContext({
      getContainingBranches: vi.fn().mockResolvedValue(result),
    });
    await graphDataHandlers.getContainingBranches(
      { type: 'getContainingBranches', payload: { hash: 'abc123' } },
      context,
    );
    return postMessage;
  }

  it('forwards the branches the service resolved', async () => {
    const postMessage = await run(ok(['main', 'origin/main']));

    expect(postMessage).toHaveBeenCalledWith({
      type: 'containingBranches',
      payload: { hash: 'abc123', branches: ['main', 'origin/main'], status: 'loaded' },
    });
  });

  it('reports an error status when the service fails', async () => {
    const postMessage = await run(err(new GitError('boom', 'UNKNOWN')));

    expect(postMessage).toHaveBeenCalledWith({
      type: 'containingBranches',
      payload: { hash: 'abc123', branches: [], status: 'error' },
    });
  });
});

describe('graphDataHandlers and the loaded commits a refresh must keep', () => {
  const page = (...hashes: string[]) => ok({ commits: hashes.map((hash) => ({ hash, refs: [] })) });

  function makePagingContext(getCommits: ReturnType<typeof vi.fn>) {
    const { context } = makeContext({ getCommits } as never);
    const runtime = new WebviewRuntime('/repo');
    Object.assign(context, { runtime, getBatchSize: () => 2, refreshCoordinator: { onFiltersChanged: vi.fn() } });
    return { context, runtime };
  }
  const loadMore = (skip: number) => ({ type: 'loadMoreCommits' as const, payload: { skip, generation: 0, filters: {} } });

  it('records the first page and every page after it', async () => {
    const getCommits = vi.fn().mockResolvedValueOnce(page('a', 'b')).mockResolvedValueOnce(page('c', 'd'));
    const { context, runtime } = makePagingContext(getCommits);

    await graphDataHandlers.getCommits({ type: 'getCommits', payload: { filters: {} } }, context);
    await graphDataHandlers.loadMoreCommits(loadMore(2), context);

    expect(runtime.loadedCommits.count({})).toBe(4);
  });

  it('does not record a page of the repository the user just left', async () => {
    const { context, runtime } = makePagingContext(vi.fn(async () => {
      runtime.beginNavigation();
      return page('a', 'b');
    }));

    await graphDataHandlers.loadMoreCommits(loadMore(0), context);

    expect(runtime.loadedCommits.count({})).toBe(0);
  });
});
