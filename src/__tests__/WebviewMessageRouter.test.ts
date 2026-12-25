import { describe, expect, it, vi } from 'vitest';
import { GitServiceRegistry } from '../webview/GitServiceRegistry.js';
import { WebviewMessageRouter, requestHandlers } from '../webview/WebviewMessageRouter.js';

vi.mock('vscode', () => ({
  window: {
    showErrorMessage: vi.fn(),
  },
  env: {
    clipboard: { writeText: vi.fn() },
    openExternal: vi.fn(),
  },
  commands: {
    executeCommand: vi.fn(),
  },
  Uri: {
    parse: vi.fn((value: string) => ({ value })),
    file: vi.fn((fsPath: string) => ({ fsPath })),
    joinPath: vi.fn(),
  },
}));

const testLog = { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() } as never;

function createTrackedTestSetup(serviceOverrides: Record<string, unknown>) {
  const services = new GitServiceRegistry(serviceOverrides as never);
  const postMessage = vi.fn();
  const sendOperation = vi.fn();
  const activityReleases: string[] = [];
  const beginRepoActivity = vi.fn((operation: string) => ({
    dispose: () => activityReleases.push(operation),
  }));
  const waitForBackgroundFetch = vi.fn().mockResolvedValue(undefined);
  const context = {
    services,
    postMessage,
    log: {},
    runtime: { activeCompareController: null, currentRepoPath: '/repo', fetchGeneration: 0 },
    operationGuard: { getOperationInProgressError: vi.fn().mockResolvedValue(null) },
    refreshCoordinator: { reload: vi.fn().mockResolvedValue(undefined) },
    telemetry: { sendOperation },
    beginRepoActivity,
    waitForBackgroundFetch,
  } as never;
  const router = new WebviewMessageRouter(testLog, context);
  return { router, postMessage, sendOperation, beginRepoActivity, activityReleases, waitForBackgroundFetch, services };
}

describe('WebviewMessageRouter operation telemetry middleware', () => {
  it('reports success with a duration for tracked operations', async () => {
    const { router, postMessage, sendOperation } = createTrackedTestSetup({
      gitStashService: { applyStash: vi.fn().mockResolvedValue({ success: true, value: 'Applied' }) },
    });

    await router.dispatch({ type: 'applyStash', payload: { index: 0 } });

    expect(sendOperation).toHaveBeenCalledTimes(1);
    expect(sendOperation).toHaveBeenCalledWith('applyStash', 'success', expect.any(Number), undefined);
    expect(postMessage).toHaveBeenCalledWith({ type: 'success', payload: { message: 'Applied' } });
  });

  it('reports error with the standardized code when the handler posts an error response', async () => {
    const { router, sendOperation } = createTrackedTestSetup({
      gitStashService: {
        applyStash: vi.fn().mockResolvedValue({
          success: false,
          error: { code: 'COMMAND_FAILED', message: 'stash apply failed on /home/user/repo' },
        }),
      },
    });

    await router.dispatch({ type: 'applyStash', payload: { index: 0 } });

    expect(sendOperation).toHaveBeenCalledWith('applyStash', 'error', expect.any(Number), 'COMMAND_FAILED');
  });

  it('maps out-of-set error codes to UNKNOWN (never free text)', async () => {
    const { router, sendOperation } = createTrackedTestSetup({
      gitStashService: {
        applyStash: vi.fn().mockResolvedValue({
          success: false,
          error: { code: 'branch "secret" not found', message: 'oops' },
        }),
      },
    });

    await router.dispatch({ type: 'applyStash', payload: { index: 0 } });

    expect(sendOperation).toHaveBeenCalledWith('applyStash', 'error', expect.any(Number), 'UNKNOWN');
  });

  it('reports a failed pushResult as an error with its standardized code', async () => {
    const { router, sendOperation } = createTrackedTestSetup({
      gitRemoteService: {
        push: vi.fn().mockResolvedValue({
          success: false,
          error: { code: 'TIMEOUT', message: 'push timed out' },
        }),
      },
    });

    await router.dispatch({
      type: 'push',
      payload: { remote: 'origin', branch: 'main', setUpstream: false, forceMode: 'none' },
    });

    expect(sendOperation).toHaveBeenCalledWith('push', 'error', expect.any(Number), 'TIMEOUT');
  });

  it('reports compareError as an error with its standardized code', async () => {
    const { router, sendOperation } = createTrackedTestSetup({
      gitDiffService: {
        compareRefs: vi.fn().mockResolvedValue({
          success: false,
          error: { code: 'COMMAND_FAILED', message: 'compare failed' },
        }),
      },
    });

    await router.dispatch({
      type: 'compareRefs',
      payload: { a: { kind: 'head' }, b: { kind: 'workingTree' }, mode: 'two-dot', requestId: 'request-1' },
    });

    expect(sendOperation).toHaveBeenCalledWith('compareRefs', 'error', expect.any(Number), 'COMMAND_FAILED');
  });

  it('reports checkoutPullFailed as an error with its standardized code', async () => {
    const { router, sendOperation } = createTrackedTestSetup({
      gitBranchService: {
        checkout: vi.fn().mockResolvedValue({ success: true, value: 'checked out' }),
      },
      gitRemoteService: {
        pull: vi.fn().mockResolvedValue({
          success: false,
          error: { code: 'COMMAND_FAILED', message: 'pull failed' },
        }),
      },
    });

    await router.dispatch({
      type: 'checkoutBranch',
      payload: { name: 'main', pull: true, repoPath: '/repo', requestId: 1 },
    });

    expect(sendOperation).toHaveBeenCalledWith('checkoutBranch', 'error', expect.any(Number), 'COMMAND_FAILED');
  });

  it('reports error UNKNOWN and rethrows when the handler throws', async () => {
    const { router, sendOperation } = createTrackedTestSetup({
      gitStashService: { applyStash: vi.fn().mockRejectedValue(new Error('boom')) },
    });

    await expect(router.dispatch({ type: 'applyStash', payload: { index: 0 } })).rejects.toThrow('boom');
    expect(sendOperation).toHaveBeenCalledWith('applyStash', 'error', expect.any(Number), 'UNKNOWN');
  });

  it('counts interim domain responses (deleteBranchNeedsForce) as success', async () => {
    const { router, postMessage, sendOperation } = createTrackedTestSetup({
      gitBranchService: {
        deleteBranch: vi.fn().mockResolvedValue({
          success: false,
          error: { code: 'BRANCH_NOT_FULLY_MERGED', message: 'not merged' },
        }),
      },
    });

    await router.dispatch({ type: 'deleteBranch', payload: { name: 'feature' } });

    expect(postMessage).toHaveBeenCalledWith({
      type: 'deleteBranchNeedsForce',
      payload: { name: 'feature', deleteRemote: undefined },
    });
    expect(sendOperation).toHaveBeenCalledWith('deleteBranch', 'success', expect.any(Number), undefined);
  });

  it('sends nothing for untracked request types', async () => {
    const { router, sendOperation } = createTrackedTestSetup({
      gitLogService: {
        getAuthors: vi.fn().mockResolvedValue({ success: true, value: [] }),
        getCurrentUserEmail: vi.fn().mockResolvedValue({ success: true, value: null }),
      },
    });

    await router.dispatch({ type: 'getAuthors', payload: { repoPath: '/repo' } });

    expect(sendOperation).not.toHaveBeenCalled();
  });

  it('does not cross-attribute errors between concurrent dispatches', async () => {
    let resolveSlow: (value: unknown) => void = () => {};
    const slowSuccess = new Promise((resolve) => { resolveSlow = resolve; });
    const applyStash = vi.fn()
      .mockImplementationOnce(() => slowSuccess)
      .mockImplementationOnce(() =>
        Promise.resolve({ success: false, error: { code: 'TIMEOUT', message: 'timed out' } }));
    const { router, sendOperation } = createTrackedTestSetup({ gitStashService: { applyStash } });

    const first = router.dispatch({ type: 'applyStash', payload: { index: 0 } });
    const second = router.dispatch({ type: 'applyStash', payload: { index: 1 } });
    await second;
    resolveSlow({ success: true, value: 'Applied' });
    await first;

    const outcomes = sendOperation.mock.calls.map(([, outcome, , code]) => [outcome, code]);
    expect(outcomes).toContainEqual(['error', 'TIMEOUT']);
    expect(outcomes).toContainEqual(['success', undefined]);
    expect(sendOperation).toHaveBeenCalledTimes(2);
  });
});

describe('WebviewMessageRouter', () => {
  it('has a handler for known request types', () => {
    expect(requestHandlers.getAuthors).toBeTypeOf('function');
    expect(requestHandlers.switchRepo).toBeTypeOf('function');
    expect(requestHandlers.openCompareDiff).toBeTypeOf('function');
  });

  it('dispatches through the current service registry entry at request time', async () => {
    const oldGetAuthors = vi.fn().mockResolvedValue({ success: true, value: [] });
    const newGetAuthors = vi.fn().mockResolvedValue({
      success: true,
      value: [{ name: 'Alice', email: 'a@example.com' }],
    });
    const services = new GitServiceRegistry({
      gitLogService: { getAuthors: oldGetAuthors, getCurrentUserEmail: vi.fn() },
    } as never);
    const postMessage = vi.fn();
    const router = new WebviewMessageRouter(
      { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() } as never,
      { services, postMessage, log: {}, runtime: { currentRepoPath: '/repo' } } as never,
    );

    const newGetCurrentUserEmail = vi.fn();
    services.update({
      gitLogService: { getAuthors: newGetAuthors, getCurrentUserEmail: newGetCurrentUserEmail },
    } as never);

    await router.dispatch({ type: 'getAuthors', payload: { repoPath: '/repo' } });

    expect(oldGetAuthors).not.toHaveBeenCalled();
    expect(newGetAuthors).toHaveBeenCalledTimes(1);
    // user.email has its own request, so the scan never waits on or carries it.
    expect(newGetCurrentUserEmail).not.toHaveBeenCalled();
    expect(postMessage).toHaveBeenCalledWith({
      type: 'authorList',
      payload: { repoPath: '/repo', authors: [{ name: 'Alice', email: 'a@example.com' }] },
    });
  });

  it('answers getCurrentUserEmail for the displayed repo, null when user.email is not set', async () => {
    const getCurrentUserEmail = vi.fn()
      .mockResolvedValueOnce({ success: true, value: 'me@example.com' })
      .mockResolvedValueOnce({ success: true, value: null });
    const services = new GitServiceRegistry({ gitLogService: { getAuthors: vi.fn(), getCurrentUserEmail } } as never);
    const postMessage = vi.fn();
    const router = new WebviewMessageRouter(
      { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() } as never,
      { services, postMessage, log: {}, runtime: { currentRepoPath: '/repo' } } as never,
    );

    await router.dispatch({ type: 'getCurrentUserEmail', payload: { repoPath: '/repo' } });
    await router.dispatch({ type: 'getCurrentUserEmail', payload: { repoPath: '/repo' } });

    expect(postMessage.mock.calls.map(([message]) => message)).toEqual([
      { type: 'currentUserEmail', payload: { repoPath: '/repo', email: 'me@example.com' } },
      { type: 'currentUserEmail', payload: { repoPath: '/repo', email: null } },
    ]);
  });

  it('does not answer getCurrentUserEmail for a repo the tab no longer displays', async () => {
    const getCurrentUserEmail = vi.fn();
    const services = new GitServiceRegistry({ gitLogService: { getAuthors: vi.fn(), getCurrentUserEmail } } as never);
    const postMessage = vi.fn();
    const router = new WebviewMessageRouter(
      { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() } as never,
      { services, postMessage, log: {}, runtime: { currentRepoPath: '/repo-b' } } as never,
    );

    await router.dispatch({ type: 'getCurrentUserEmail', payload: { repoPath: '/repo-a' } });

    expect(getCurrentUserEmail).not.toHaveBeenCalled();
    expect(postMessage).not.toHaveBeenCalled();
  });

  it('refuses an author scan for a repo the tab no longer displays, without running git', async () => {
    const getAuthors = vi.fn();
    const services = new GitServiceRegistry({ gitLogService: { getAuthors, getCurrentUserEmail: vi.fn() } } as never);
    const postMessage = vi.fn();
    const router = new WebviewMessageRouter(
      { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() } as never,
      { services, postMessage, log: {}, runtime: { currentRepoPath: '/repo-b' } } as never,
    );

    await router.dispatch({ type: 'getAuthors', payload: { repoPath: '/repo-a' } });

    expect(getAuthors).not.toHaveBeenCalled();
    expect(postMessage).toHaveBeenCalledWith({ type: 'authorListFailed', payload: { repoPath: '/repo-a' } });
  });

  it('reports a failed author scan as a failure for its repo, never as the generic error', async () => {
    const error = { code: 'TIMEOUT', message: 'timed out' };
    const services = new GitServiceRegistry({
      gitLogService: {
        getAuthors: vi.fn().mockResolvedValue({ success: false, error }),
        getCurrentUserEmail: vi.fn().mockResolvedValue({ success: true, value: null }),
      },
    } as never);
    const postMessage = vi.fn();
    const router = new WebviewMessageRouter(
      { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() } as never,
      { services, postMessage, log: {}, runtime: { currentRepoPath: '/repo' } } as never,
    );

    await router.dispatch({ type: 'getAuthors', payload: { repoPath: '/repo' } });

    expect(postMessage).toHaveBeenCalledTimes(1);
    expect(postMessage).toHaveBeenCalledWith({ type: 'authorListFailed', payload: { repoPath: '/repo', error } });
  });

  it('ends the webview\'s in-flight mark when the author scan throws', async () => {
    const services = new GitServiceRegistry({
      gitLogService: {
        getAuthors: vi.fn().mockRejectedValue(new Error('boom')),
        getCurrentUserEmail: vi.fn().mockResolvedValue({ success: true, value: null }),
      },
    } as never);
    const postMessage = vi.fn();
    const router = new WebviewMessageRouter(
      { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() } as never,
      { services, postMessage, log: {}, runtime: { currentRepoPath: '/repo' } } as never,
    );

    await expect(router.dispatch({ type: 'getAuthors', payload: { repoPath: '/repo' } })).rejects.toThrow('boom');
    expect(postMessage).toHaveBeenCalledWith({ type: 'authorListFailed', payload: { repoPath: '/repo' } });
  });

  it('mirrors a mutating operation to peers, and releases it when the handler returns', async () => {
    const { router, beginRepoActivity, activityReleases } = createTrackedTestSetup({
      gitStashService: { applyStash: vi.fn().mockResolvedValue({ success: true, value: 'Applied' }) },
    });

    await router.dispatch({ type: 'applyStash', payload: { index: 0 } });

    expect(beginRepoActivity).toHaveBeenCalledExactlyOnceWith('applyStash');
    expect(activityReleases).toEqual(['applyStash']);
  });

  it('releases the activity token when the handler throws', async () => {
    const { router, activityReleases } = createTrackedTestSetup({
      gitStashService: { applyStash: vi.fn().mockRejectedValue(new Error('boom')) },
    });

    await expect(router.dispatch({ type: 'applyStash', payload: { index: 0 } })).rejects.toThrow('boom');
    expect(activityReleases).toEqual(['applyStash']);
  });

  it('does not mirror a read-only tracked operation — a peer has no business knowing', async () => {
    const { router, beginRepoActivity } = createTrackedTestSetup({
      gitDiffService: { compareRefs: vi.fn().mockResolvedValue({ success: true, value: { files: [] } }) },
    });

    await router.dispatch({
      type: 'compareRefs',
      payload: { a: { kind: 'branch', name: 'main' }, b: { kind: 'branch', name: 'dev' }, mode: 'two-dot', requestId: 'r1' },
    }).catch(() => {});

    expect(beginRepoActivity).not.toHaveBeenCalled();
  });

  it('does not mirror an untracked operation', async () => {
    const { router, beginRepoActivity } = createTrackedTestSetup({
      gitStashService: { getStashes: vi.fn().mockResolvedValue({ success: true, value: [] }) },
    });

    await router.dispatch({ type: 'getStashes', payload: {} });

    expect(beginRepoActivity).not.toHaveBeenCalled();
  });
});

describe('WebviewMessageRouter and the background fetch', () => {
  it('lets a background fetch finish before an operation that writes remote refs', async () => {
    const fetch = vi.fn().mockResolvedValue({ success: true, value: 'Fetch completed' });
    const { router, waitForBackgroundFetch } = createTrackedTestSetup({ gitBranchService: { fetch } });
    let finishBackgroundFetch!: () => void;
    waitForBackgroundFetch.mockReturnValueOnce(new Promise<void>((resolve) => { finishBackgroundFetch = resolve; }));

    const dispatched = router.dispatch({ type: 'fetch', payload: { repoPath: '/repo' } });
    await Promise.resolve();
    expect(fetch).not.toHaveBeenCalled();

    finishBackgroundFetch();
    await dispatched;
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('answers every fetch with `fetchFinished`, even one refused or thrown', async () => {
    const finished = { type: 'fetchFinished', payload: { repoPath: '/repo' } };

    const done = createTrackedTestSetup({
      gitBranchService: { fetch: vi.fn().mockResolvedValue({ success: true, value: 'Fetch completed' }) },
    });
    await done.router.dispatch({ type: 'fetch', payload: { repoPath: '/repo' } });
    expect(done.postMessage).toHaveBeenLastCalledWith(finished);

    const refused = createTrackedTestSetup({});
    refused.waitForBackgroundFetch.mockImplementationOnce(async () => { refused.services.update({} as never); });
    await refused.router.dispatch({ type: 'fetch', payload: { repoPath: '/repo' } });
    expect(refused.postMessage).toHaveBeenLastCalledWith(finished);

    const thrown = createTrackedTestSetup({
      gitBranchService: { fetch: vi.fn().mockRejectedValue(new Error('spawn failed')) },
    });
    await expect(thrown.router.dispatch({ type: 'fetch', payload: { repoPath: '/repo' } })).rejects.toThrow('spawn failed');
    expect(thrown.postMessage).toHaveBeenLastCalledWith(finished);
  });

  it('refuses rather than push from a repository switched to during the wait', async () => {
    const push = vi.fn();
    const { router, waitForBackgroundFetch, services, postMessage, sendOperation } = createTrackedTestSetup({});
    waitForBackgroundFetch.mockImplementationOnce(async () => {
      services.update({ gitRemoteService: { push } } as never);
    });

    await router.dispatch({ type: 'push', payload: { remote: 'origin', branch: 'main' } });

    expect(push).not.toHaveBeenCalled();
    expect(postMessage).toHaveBeenCalledWith({
      type: 'pushResult', payload: expect.objectContaining({ success: false }),
    });
    expect(sendOperation).toHaveBeenCalledWith('push', 'error', expect.any(Number), 'OPERATION_IN_PROGRESS');
  });

  it('waits before deleting a branch only when its remote branch goes too', async () => {
    const succeed = () => vi.fn().mockResolvedValue({ success: true, value: 'Deleted' });
    const { router, waitForBackgroundFetch } = createTrackedTestSetup({
      gitBranchService: { deleteBranch: succeed(), deleteRemoteBranch: succeed() },
    });

    await router.dispatch({ type: 'deleteBranch', payload: { name: 'feat' } });
    expect(waitForBackgroundFetch).not.toHaveBeenCalled();

    await router.dispatch({
      type: 'deleteBranch', payload: { name: 'feat', deleteRemote: { remote: 'origin', name: 'feat' } },
    });
    expect(waitForBackgroundFetch).toHaveBeenCalledTimes(1);
  });

  it('does not hold up a purely local operation', async () => {
    const { router, waitForBackgroundFetch } = createTrackedTestSetup({
      gitStashService: { applyStash: vi.fn().mockResolvedValue({ success: true, value: 'Applied' }) },
    });

    await router.dispatch({ type: 'applyStash', payload: { index: 0 } });

    expect(waitForBackgroundFetch).not.toHaveBeenCalled();
  });
});
