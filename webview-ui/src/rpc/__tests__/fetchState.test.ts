import { afterEach, describe, expect, it, vi } from 'vitest';
import { rpcClient } from '../rpcClient';
import { isDisplayedRepoFetching } from '../../stores/graphSelectors';
import { useGraphStore } from '../../stores/graphStore';

afterEach(() => {
  vi.restoreAllMocks();
  useGraphStore.setState({ displayedRepoPath: '', fetchingRepoPaths: new Set(), backgroundFetchRunning: false });
});

function isFetchInProgress(): boolean {
  return isDisplayedRepoFetching(useGraphStore.getState());
}

describe('the Fetch button state', () => {
  it('stays busy from the click until the backend says the fetch ended', () => {
    vi.spyOn(rpcClient, 'send').mockImplementation(() => {});
    useGraphStore.setState({ displayedRepoPath: '/repos/a' });
    rpcClient.fetch(undefined, true);
    expect(isFetchInProgress()).toBe(true);

    // An unrelated operation's toast must not release it.
    rpcClient['handleMessage']({ type: 'success', payload: { message: 'Tag created' } });
    expect(isFetchInProgress()).toBe(true);

    rpcClient['handleMessage']({ type: 'fetchFinished', payload: { repoPath: '/repos/a' } });
    expect(isFetchInProgress()).toBe(false);
  });

  it('belongs to the repository it was clicked on, across a switch', () => {
    vi.spyOn(rpcClient, 'send').mockImplementation(() => {});
    useGraphStore.setState({ displayedRepoPath: '/repos/a' });
    rpcClient.fetch(undefined, true);

    useGraphStore.setState({ displayedRepoPath: '/repos/b' });
    expect(isFetchInProgress()).toBe(false);
    rpcClient.fetch(undefined, true);

    // The first repository's fetch ending must not release this one's button.
    rpcClient['handleMessage']({ type: 'fetchFinished', payload: { repoPath: '/repos/a' } });
    expect(isFetchInProgress()).toBe(true);
    rpcClient['handleMessage']({ type: 'fetchFinished', payload: { repoPath: '/repos/b' } });
    expect(isFetchInProgress()).toBe(false);
  });

  it('follows a background fetch without touching the view\'s own', () => {
    rpcClient['handleMessage']({ type: 'backgroundFetchState', payload: { running: true } });
    expect(useGraphStore.getState().backgroundFetchRunning).toBe(true);
    expect(isFetchInProgress()).toBe(false);
    rpcClient['handleMessage']({ type: 'backgroundFetchState', payload: { running: false } });
    expect(useGraphStore.getState().backgroundFetchRunning).toBe(false);
  });
});
