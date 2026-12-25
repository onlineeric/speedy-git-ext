import { afterEach, describe, expect, it, vi } from 'vitest';
import { rpcClient } from '../rpcClient';
import { useGraphStore } from '../../stores/graphStore';

afterEach(() => {
  vi.restoreAllMocks();
  useGraphStore.setState({ fetchInProgress: false, backgroundFetchRunning: false });
});

describe('the Fetch button state', () => {
  it('stays busy from the click until the backend says the fetch ended', () => {
    vi.spyOn(rpcClient, 'send').mockImplementation(() => {});
    rpcClient.fetch(undefined, true);
    expect(useGraphStore.getState().fetchInProgress).toBe(true);

    // An unrelated operation's toast must not release it.
    rpcClient['handleMessage']({ type: 'success', payload: { message: 'Tag created' } });
    expect(useGraphStore.getState().fetchInProgress).toBe(true);

    rpcClient['handleMessage']({ type: 'fetchFinished' });
    expect(useGraphStore.getState().fetchInProgress).toBe(false);
  });

  it('follows a background fetch without touching the view\'s own', () => {
    rpcClient['handleMessage']({ type: 'backgroundFetchState', payload: { running: true } });
    expect(useGraphStore.getState()).toMatchObject({ backgroundFetchRunning: true, fetchInProgress: false });
    rpcClient['handleMessage']({ type: 'backgroundFetchState', payload: { running: false } });
    expect(useGraphStore.getState().backgroundFetchRunning).toBe(false);
  });
});
