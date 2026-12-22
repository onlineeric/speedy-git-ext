import { describe, expect, it, vi } from 'vitest';
import { RefreshCoordinator } from '../webview/RefreshCoordinator.js';

function createCoordinator(dataLoader: object): RefreshCoordinator {
  return new RefreshCoordinator(
    { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } as never,
    dataLoader as never,
  );
}

describe('RefreshCoordinator', () => {
  it('defers auto-refresh while hidden and runs it when visible', async () => {
    const dataLoader = { sendInitialData: vi.fn().mockResolvedValue(undefined) };
    const coordinator = createCoordinator(dataLoader);

    await coordinator.triggerAutoRefresh();
    expect(dataLoader.sendInitialData).not.toHaveBeenCalled();

    coordinator.setPanelVisible(true);
    await vi.waitFor(() => {
      expect(dataLoader.sendInitialData).toHaveBeenCalledWith(undefined, true);
    });
  });

  it('queues an auto-refresh while another refresh is running', async () => {
    let finishFirstRefresh!: () => void;
    const firstRefresh = new Promise<void>((resolve) => {
      finishFirstRefresh = resolve;
    });
    const dataLoader = {
      sendInitialData: vi.fn()
        .mockReturnValueOnce(firstRefresh)
        .mockResolvedValueOnce(undefined),
    };
    const coordinator = createCoordinator(dataLoader);
    coordinator.setPanelVisible(true);

    const first = coordinator.triggerAutoRefresh();
    await coordinator.triggerAutoRefresh();
    expect(dataLoader.sendInitialData).toHaveBeenCalledTimes(1);

    finishFirstRefresh();
    await first;

    await vi.waitFor(() => {
      expect(dataLoader.sendInitialData).toHaveBeenCalledTimes(2);
    });
  });

  it('holds an auto-refresh until every overlapping reload has finished', async () => {
    const finish: Array<() => void> = [];
    const dataLoader = {
      sendInitialData: vi.fn(() => new Promise<void>((resolve) => { finish.push(resolve); })),
    };
    const coordinator = createCoordinator(dataLoader);
    coordinator.setPanelVisible(true);

    const first = coordinator.reload();
    const second = coordinator.reload();
    await coordinator.triggerAutoRefresh();

    finish[0]();
    await first;
    expect(dataLoader.sendInitialData).toHaveBeenCalledTimes(2);

    finish[1]();
    await second;
    expect(dataLoader.sendInitialData).toHaveBeenCalledTimes(3);
  });

  it('replaces a running load when the filters change, and does nothing when idle', async () => {
    let finish!: () => void;
    const dataLoader = {
      sendInitialData: vi.fn().mockResolvedValue(undefined)
        .mockReturnValueOnce(new Promise<void>((resolve) => { finish = resolve; })),
      discardRunningLoad: vi.fn(),
    };
    const coordinator = createCoordinator(dataLoader);
    coordinator.setPanelVisible(true);

    coordinator.onFiltersChanged();
    expect(dataLoader.discardRunningLoad).not.toHaveBeenCalled();

    const running = coordinator.triggerAutoRefresh();
    coordinator.onFiltersChanged();
    expect(dataLoader.discardRunningLoad).toHaveBeenCalledTimes(1);
    finish();
    await running;
    expect(dataLoader.sendInitialData).toHaveBeenCalledTimes(2);
  });
});
