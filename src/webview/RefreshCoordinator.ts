import * as vscode from 'vscode';
import type { GraphFilters } from '../../shared/types.js';
import type { RepoDataLoader } from './RepoDataLoader.js';

export class RefreshCoordinator {
  /** A count, not a flag: a reload may start while another load is still running. */
  private runningRefreshes = 0;
  private pendingRefresh = false;
  private deferredRefresh = false;
  private isPanelVisible = false;

  constructor(
    private readonly log: vscode.LogOutputChannel,
    private readonly dataLoader: RepoDataLoader,
  ) {}

  setPanelVisible(visible: boolean): void {
    this.isPanelVisible = visible;
    if (this.isPanelVisible && this.deferredRefresh) {
      this.deferredRefresh = false;
      void this.triggerAutoRefresh();
    }
  }

  async reload(filters?: Partial<GraphFilters>): Promise<void> {
    await this.runRefresh(() => this.dataLoader.sendInitialData(filters));
  }

  /**
   * The filters changed outside a load. One still running was started with the old
   * ones, so its commits would replace the newly filtered graph: drop it, and
   * refresh once it ends, since it may carry changes nothing else will report.
   */
  onFiltersChanged(): void {
    if (this.runningRefreshes === 0) return;
    this.dataLoader.discardRunningLoad();
    this.pendingRefresh = true;
  }

  async triggerAutoRefresh(): Promise<void> {
    if (!this.isPanelVisible) {
      this.log.info('Auto-refresh deferred (panel hidden)');
      this.deferredRefresh = true;
      return;
    }
    if (this.runningRefreshes > 0) {
      this.log.info('Auto-refresh queued (already refreshing)');
      this.pendingRefresh = true;
      return;
    }
    this.log.info('Auto-refresh triggered');
    await this.runRefresh(() => this.dataLoader.sendInitialData(undefined, true));
  }

  private async runRefresh(run: () => Promise<void>): Promise<void> {
    this.runningRefreshes += 1;
    try {
      await run();
    } finally {
      this.runningRefreshes -= 1;
      if (this.runningRefreshes === 0 && this.pendingRefresh) {
        this.pendingRefresh = false;
        void this.triggerAutoRefresh();
      }
    }
  }
}
