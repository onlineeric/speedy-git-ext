import { describe, expect, it, vi } from 'vitest';
import type { Commit } from '../../shared/types.js';
import { DEFAULT_USER_SETTINGS } from '../../shared/types.js';
import { GitServiceRegistry } from '../webview/GitServiceRegistry.js';
import { PersistedUIStateStore } from '../webview/PersistedUIStateStore.js';
import { RepoDataLoader, computeCommitFingerprint } from '../webview/RepoDataLoader.js';
import { WebviewRuntime } from '../webview/WebviewRuntime.js';
import { createTelemetryStub } from './telemetryTestStub.js';
import { createAvatarCacheStub, createAvatarQueueStub } from './avatarTestStubs.js';

vi.mock('vscode', () => ({
  Uri: {
    file: vi.fn((fsPath: string) => ({ fsPath })),
  },
  extensions: {
    getExtension: vi.fn(),
  },
}));

function makeCommit(hash: string, refs: Commit['refs'] = []): Commit {
  return {
    hash,
    abbreviatedHash: hash.slice(0, 7),
    parents: [],
    author: 'Test',
    authorEmail: 'test@example.com',
    authorDate: 0, committerDate: 0,
    subject: `commit ${hash}`,
    refs,
  };
}

function createLoaderFixture(options: {
  runtime?: WebviewRuntime;
  commits?: Commit[];
  branches?: Array<{ name: string; remote?: string; current: boolean; hash: string }>;
  commitsResult?: unknown;
  deferredUncommitted?: Promise<unknown>;
} = {}) {
  const runtime = options.runtime ?? new WebviewRuntime('/repo-a');
  const commits = options.commits ?? [makeCommit('aaa1111')];
  const branches = options.branches ?? [];
  const postMessage = vi.fn();
  const gitLogService = {
    getCommits: vi.fn().mockResolvedValue(options.commitsResult ?? {
      success: true,
      value: { commits, totalLoadedWithoutFilter: commits.length },
    }),
    getBranches: vi.fn().mockResolvedValue({ success: true, value: branches }),
    getAuthors: vi.fn().mockResolvedValue({ success: true, value: [] }),
  };
  const services = new GitServiceRegistry({
    gitLogService,
    gitDiffService: {
      getUncommittedSummary: vi.fn(() => options.deferredUncommitted ?? Promise.resolve({
        success: true,
        value: {
          stagedFiles: [],
          unstagedFiles: [],
          conflictFiles: [],
          stagedCount: 0,
          unstagedCount: 0,
          untrackedCount: 0,
        },
      })),
    },
    gitRemoteService: { getRemotes: vi.fn().mockResolvedValue({ success: true, value: [] }) },
    gitWorktreeService: {
      listWorktrees: vi.fn().mockResolvedValue({ success: true, value: [] }),
      resolveBaseDir: vi.fn().mockReturnValue(null),
    },
    gitStashService: { getStashes: vi.fn().mockResolvedValue({ success: true, value: [] }) },
    gitRevertService: { getRevertState: vi.fn().mockResolvedValue({ success: true, value: 'idle' }) },
    gitBranchService: { getMergeState: vi.fn().mockResolvedValue({ success: true, value: 'idle' }) },
    gitTagService: { getTagMetadata: vi.fn().mockResolvedValue({ success: true, value: [] }) },
    gitCherryPickService: { getCherryPickState: vi.fn(() => ({ success: true, value: 'idle' })) },
    gitRebaseService: {
      getRebaseState: vi.fn(() => ({ success: true, value: { state: 'idle' } })),
      getConflictInfo: vi.fn(),
    },
    gitSubmoduleService: { getSubmodules: vi.fn().mockResolvedValue({ success: true, value: [] }) },
  } as never);
  const telemetry = createTelemetryStub();
  const uiStateStore = new PersistedUIStateStore({
    globalState: {
      get: vi.fn(),
      update: vi.fn(),
    },
  } as never, () => runtime.currentRepoPath);
  const dataLoader = new RepoDataLoader({
    log: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } as never,
    runtime,
    services,
    uiStateStore,
    avatarCache: createAvatarCacheStub(),
    avatarQueue: createAvatarQueueStub(),
    isAvatarAuthorized: () => false,
    postMessage,
    getSettings: () => ({ ...DEFAULT_USER_SETTINGS, avatarsEnabled: false }),
    getBatchSize: () => 500,
    getSubmoduleStack: () => [],
    beforeFirstInitialData: () => postMessage({ type: 'repoList', payload: { repos: [], activeRepoPath: runtime.topLevelRepoPath } }),
    telemetry,
  });

  return { dataLoader, runtime, services, postMessage, gitLogService, telemetry };
}

describe('RepoDataLoader', () => {
  it('posts initialData before unresolved deferred data', async () => {
    const deferredUncommitted = new Promise<never>(() => undefined);
    const commit = makeCommit('aaa1111');
    const { dataLoader, services, postMessage, gitLogService } = createLoaderFixture({
      commits: [commit],
      deferredUncommitted,
    });

    await dataLoader.sendInitialData();

    expect(gitLogService.getAuthors).not.toHaveBeenCalled();
    expect(services.current().gitDiffService.getUncommittedSummary).toHaveBeenCalledTimes(1);
    expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
      type: 'initialData',
      payload: expect.objectContaining({ commits: [commit] }),
    }));
  });

  it('runs beforeFirstInitialData once per tab, immediately before the first initialData (#221)', async () => {
    const { dataLoader, postMessage } = createLoaderFixture();

    await dataLoader.sendInitialData();
    const first = postedTypes();
    expect(first.filter((type) => type === 'repoList')).toHaveLength(1);
    expect(first.indexOf('repoList')).toBe(first.indexOf('initialData') - 1);

    postMessage.mockClear();
    await dataLoader.sendInitialData();
    await dataLoader.sendInitialData(undefined, true);
    expect(postedTypes()).not.toContain('repoList');

    function postedTypes() {
      return postMessage.mock.calls.map(([message]) => message.type as string);
    }
  });

  it('reports the initial-load perf event once per tab, not again after a repo switch', async () => {
    const runtime = new WebviewRuntime('/repo-a');
    const { dataLoader, telemetry } = createLoaderFixture({ runtime });
    await dataLoader.sendInitialData();
    await dataLoader.sendInitialData();
    runtime.resetRepoScopedState('/repo-b');
    dataLoader.resetRepoScopedState();
    await dataLoader.sendInitialData();

    expect(telemetry.sendPerfInitialLoad).toHaveBeenCalledTimes(1);
  });

  it('does not run beforeFirstInitialData again on the first load after a repo switch', async () => {
    const runtime = new WebviewRuntime('/repo-a');
    const { dataLoader, postMessage } = createLoaderFixture({ runtime });
    await dataLoader.sendInitialData();
    postMessage.mockClear();

    runtime.resetRepoScopedState('/repo-b');
    dataLoader.resetRepoScopedState();
    expect(runtime.initialLoadSent).toBe(false);
    await dataLoader.sendInitialData();

    const postedTypes = postMessage.mock.calls.map(([message]) => message.type as string);
    expect(postedTypes).toContain('initialData');
    expect(postedTypes).not.toContain('repoList');
  });

  it('uses commits=null on auto-refresh when fingerprint is unchanged', async () => {
    const commit = makeCommit('aaa1111');
    const runtime = new WebviewRuntime('/repo-a');
    runtime.initialLoadSent = true;
    runtime.lastCommitFingerprint = computeCommitFingerprint([commit]);
    runtime.isDisplayingSubmodule = true;
    const { dataLoader, postMessage } = createLoaderFixture({ runtime, commits: [commit] });

    await dataLoader.sendInitialData(undefined, true);

    expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
      type: 'initialData',
      payload: expect.objectContaining({ commits: null }),
    }));
  });

  it('suppresses initial and deferred data-loader telemetry errors during auto-refresh', async () => {
    const runtime = new WebviewRuntime('/repo-a');
    runtime.initialLoadSent = true;
    runtime.isDisplayingSubmodule = true;
    const loadFailure = {
      success: false,
      error: { code: 'COMMAND_FAILED', message: 'persistent read failure' },
    };
    const { dataLoader, telemetry } = createLoaderFixture({
      runtime,
      commitsResult: loadFailure,
      deferredUncommitted: Promise.resolve(loadFailure),
    });
    const deferredLoad = vi.spyOn(dataLoader, 'sendDeferredRepoData');

    await dataLoader.sendInitialData(undefined, true);
    await deferredLoad.mock.results[0]?.value;

    expect(deferredLoad).toHaveBeenCalledWith(runtime.fetchGeneration, false);
    expect(telemetry.sendError).not.toHaveBeenCalled();
  });

  it('continues reporting data-loader telemetry errors for user-initiated loads', async () => {
    const runtime = new WebviewRuntime('/repo-a');
    runtime.initialLoadSent = true;
    runtime.isDisplayingSubmodule = true;
    const loadFailure = {
      success: false,
      error: { code: 'COMMAND_FAILED', message: 'read failure' },
    };
    const { dataLoader, telemetry } = createLoaderFixture({
      runtime,
      commitsResult: loadFailure,
      deferredUncommitted: Promise.resolve(loadFailure),
    });
    const deferredLoad = vi.spyOn(dataLoader, 'sendDeferredRepoData');

    await dataLoader.sendInitialData();
    await deferredLoad.mock.results[0]?.value;

    expect(deferredLoad).toHaveBeenCalledWith(runtime.fetchGeneration, true);
    expect(telemetry.sendError).toHaveBeenCalledTimes(2);
    expect(telemetry.sendError).toHaveBeenCalledWith('dataLoader', 'COMMAND_FAILED');
  });

  it('removes stale branch filters before fetching commits', async () => {
    const runtime = new WebviewRuntime('/repo-a');
    runtime.currentFilters = { branches: ['main', 'missing'], maxCount: 250 };
    runtime.isDisplayingSubmodule = true;
    const { dataLoader, gitLogService } = createLoaderFixture({
      runtime,
      branches: [{ name: 'main', current: true, hash: 'aaa1111' }],
    });

    await dataLoader.sendInitialData();

    expect(gitLogService.getCommits).toHaveBeenCalledWith(expect.objectContaining({
      branches: ['main'],
      maxCount: 500,
    }));
    expect(runtime.currentFilters.branches).toEqual(['main']);
  });

  it('skips background submodule refresh while displaying a submodule', async () => {
    const runtime = new WebviewRuntime('/repo-a/submodule');
    runtime.isDisplayingSubmodule = true;
    const { dataLoader, services } = createLoaderFixture({ runtime });

    await dataLoader.sendInitialData();

    expect(services.current().gitSubmoduleService.getSubmodules).not.toHaveBeenCalled();
  });
});
