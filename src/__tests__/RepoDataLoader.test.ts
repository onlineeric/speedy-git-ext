import { describe, expect, it, vi } from 'vitest';
import type { Commit } from '../../shared/types.js';
import { DEFAULT_USER_SETTINGS } from '../../shared/types.js';
import { GitServiceRegistry } from '../webview/GitServiceRegistry.js';
import { PersistedUIStateStore } from '../webview/PersistedUIStateStore.js';
import { RepoDataLoader } from '../webview/RepoDataLoader.js';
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
    getCommitPosition: vi.fn().mockResolvedValue({ success: true, value: -1 }),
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

  it('uses commits=null on auto-refresh when fingerprint is unchanged', async () => {
    const commit = makeCommit('aaa1111');
    const runtime = new WebviewRuntime('/repo-a');
    runtime.initialLoadSent = true;
    runtime.loadedCommits.replace({}, [commit]);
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

    expect(deferredLoad).toHaveBeenCalledWith(1, false);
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

    expect(deferredLoad).toHaveBeenCalledWith(1, true);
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

  it('drops a load that a newer one overtook, so an older answer never replaces it', async () => {
    const { dataLoader, gitLogService, postMessage } = createLoaderFixture();
    const answer = (hash: string) => ({
      success: true,
      value: { commits: [makeCommit(hash)], totalLoadedWithoutFilter: 1 },
    });
    let finishOldLoad!: (value: unknown) => void;
    gitLogService.getCommits
      .mockReturnValueOnce(new Promise((resolve) => { finishOldLoad = resolve; }))
      .mockResolvedValueOnce(answer('new2222'));

    const oldLoad = dataLoader.sendInitialData(undefined, true);
    await dataLoader.sendInitialData();
    finishOldLoad(answer('old1111'));
    await oldLoad;

    const posted = postMessage.mock.calls
      .map(([message]) => message)
      .filter((message) => message.type === 'initialData')
      .map((message) => message.payload.commits[0].hash);
    expect(posted).toEqual(['new2222']);
  });

  it('drops a load of the previous repository after a switch', async () => {
    const { dataLoader, runtime, postMessage } = createLoaderFixture();

    const load = dataLoader.sendInitialData();
    runtime.beginNavigation();
    await load;

    expect(postMessage).not.toHaveBeenCalledWith(expect.objectContaining({ type: 'initialData' }));
  });

  it('leaves newer filters alone when a load is overtaken while checking its branches', async () => {
    const { dataLoader, runtime, gitLogService, postMessage } = createLoaderFixture();
    runtime.currentFilters = { branches: ['old'] };
    let finishBranches!: (value: unknown) => void;
    gitLogService.getBranches.mockReturnValueOnce(new Promise((resolve) => { finishBranches = resolve; }));

    const load = dataLoader.sendInitialData(undefined, true);
    runtime.currentFilters = { branches: ['new'] };
    dataLoader.discardRunningLoad();
    finishBranches({ success: true, value: [{ name: 'old', current: true, hash: 'aaa1111' }] });
    await load;

    expect(runtime.currentFilters).toEqual({ branches: ['new'] });
    expect(postMessage).not.toHaveBeenCalledWith(expect.objectContaining({ type: 'initialData' }));
  });

  it('posts deferred data unless a newer deferred load has already answered', async () => {
    const { dataLoader, services, postMessage } = createLoaderFixture();
    const finish: Array<() => void> = [];
    const summary = await services.current().gitDiffService.getUncommittedSummary();
    vi.mocked(services.current().gitDiffService.getUncommittedSummary)
      .mockImplementation(() => new Promise((resolve) => { finish.push(() => resolve(summary)); }));
    const answers = () => postMessage.mock.calls.filter(([message]) => message.type === 'uncommittedChanges').length;

    const loads = [1, 2, 3].map((sequence) => dataLoader.sendDeferredRepoData(sequence));
    finish[0]();
    await loads[0];
    expect(answers()).toBe(1);

    finish[2]();
    await loads[2];
    finish[1]();
    await loads[1];
    expect(answers()).toBe(2);
  });

  describe('reloading what the graph has loaded', () => {
    /** 500 per page, as the fixture's batch size; `history` is newest first. */
    function createPagedFixture(initial: string[]) {
      const fixture = createLoaderFixture();
      const repo = { history: initial };
      fixture.gitLogService.getCommits.mockImplementation(async ({ maxCount, skip = 0 }: { maxCount: number; skip?: number }) => {
        const commits = repo.history.slice(skip, skip + maxCount).map((hash) => makeCommit(hash));
        return { success: true, value: { commits, totalLoadedWithoutFilter: commits.length } };
      });
      fixture.gitLogService.getCommitPosition.mockImplementation(async (hash: string) => (
        { success: true, value: repo.history.indexOf(hash) }
      ));
      const lastPayload = () => fixture.postMessage.mock.calls
        .map(([message]) => message).filter((message) => message.type === 'initialData').at(-1).payload;
      const show = (count: number) => fixture.runtime.loadedCommits
        .replace({}, repo.history.slice(0, count).map((hash) => makeCommit(hash)));
      return { ...fixture, repo, lastPayload, show };
    }
    const history = Array.from({ length: 3000 }, (_, index) => `c${index}`);

    it('keeps every loaded commit when a new one arrives, in one read', async () => {
      const { dataLoader, gitLogService, repo, lastPayload, show } = createPagedFixture(history);
      show(1500);
      repo.history = ['new', ...history];

      await dataLoader.sendInitialData(undefined, true);

      const hashes = lastPayload().commits.map((commit: Commit) => commit.hash);
      expect(hashes).toEqual(['new', ...history.slice(0, 1500)]);
      expect(lastPayload()).toMatchObject({ keepsLoadedPages: true, hasMore: true, totalLoadedWithoutFilter: 1501 });
      expect(gitLogService.getCommits).toHaveBeenCalledTimes(1);
    });

    it('knows the history has ended when every commit is loaded', async () => {
      const { dataLoader, lastPayload, show } = createPagedFixture(history.slice(0, 1200));
      show(1200);
      await dataLoader.sendInitialData();
      expect(lastPayload().commits).toHaveLength(1200);
      expect(lastPayload().hasMore).toBe(false);
    });

    it.each([
      ['more arrive than were loaded', [...Array.from({ length: 1200 }, (_, index) => `new${index}`), ...history]],
      ['new ones are dated among the oldest loaded', ['new0', ...history.slice(0, 999), 'new1', ...history.slice(999)]],
    ])('keeps every loaded commit when %s', async (_case, newHistory) => {
      const { dataLoader, repo, lastPayload, show } = createPagedFixture(history);
      show(1000);
      repo.history = newHistory;

      await dataLoader.sendInitialData(undefined, true);

      const hashes = lastPayload().commits.map((commit: Commit) => commit.hash);
      expect(hashes).toEqual(newHistory.slice(0, newHistory.indexOf('c999') + 1));
    });

    it('keeps a page the user loaded while the branches were still being read', async () => {
      const { dataLoader, runtime, gitLogService, lastPayload, show } = createPagedFixture(history);
      show(1000);
      gitLogService.getBranches.mockImplementationOnce(async () => {
        await new Promise((resolve) => setTimeout(resolve, 5));
        runtime.loadedCommits.append({}, 1000, history.slice(1000, 1500).map((hash) => makeCommit(hash)));
        return { success: true, value: [] };
      });
      await dataLoader.sendInitialData();
      expect(lastPayload().commits).toHaveLength(1500);
    });

    it('sends nothing when no loaded commit changed, pages included', async () => {
      const { dataLoader, lastPayload, show } = createPagedFixture(history);
      show(1500);
      await dataLoader.sendInitialData(undefined, true);
      expect(lastPayload().commits).toBeNull();
    });

    it('does not grow the list when its last commit is gone', async () => {
      const { dataLoader, repo, lastPayload, show } = createPagedFixture(history);
      show(1000);
      repo.history = ['rewritten', ...history.filter((hash) => hash !== 'c999')];
      await dataLoader.sendInitialData(undefined, true);
      expect(lastPayload().commits).toHaveLength(1000);
    });

    it('reads again when the user loaded another page meanwhile', async () => {
      const { dataLoader, runtime, gitLogService, lastPayload, show } = createPagedFixture(history);
      show(1000);
      const read = gitLogService.getCommits.getMockImplementation()!;
      gitLogService.getCommits.mockImplementationOnce(async (options: never) => {
        runtime.loadedCommits.append({}, 1000, history.slice(1000, 1500).map((hash) => makeCommit(hash)));
        return read(options);
      });
      await dataLoader.sendInitialData();
      expect(lastPayload().commits).toHaveLength(1500);
    });

    it('starts at the first page again for other filters', async () => {
      const { dataLoader, lastPayload, show } = createPagedFixture(history);
      show(1500);
      await dataLoader.sendInitialData({ afterDate: '2026-01-01' });
      expect(lastPayload().commits).toHaveLength(500);
      expect(lastPayload().keepsLoadedPages).toBe(false);
    });
  });
});
