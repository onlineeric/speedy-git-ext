import * as vscode from 'vscode';
import type { TrackedOperation } from '../shared/telemetry.js';
import { pathsEqual, type RepoIdentity } from './utils/repoIdentity.js';

type WorkingTree = Pick<RepoIdentity, 'gitDir' | 'commonGitDir'>;

/**
 * Which working trees currently have a git operation running, and which tab
 * started it.
 *
 * This is a **coarse mirror, not a lock**. Peers are told so they can show a
 * notice; nothing here refuses, queues or serialises anything. Colliding
 * operations remain git's to refuse — `index.lock` and the existing
 * `OperationGuard` already report them clearly, and adding a second gate would
 * be a lock by another name.
 *
 * The key is the per-working-tree git dir, which is precisely "the same
 * checkout": a linked worktree has its own git dir, so an operation there
 * correctly does not mark a tab on the main repo busy, while a second tab on
 * the same checkout does.
 */
export class RepoActivityRegistry implements vscode.Disposable {
  private readonly activities = new Map<string, { commonGitDir: string; owners: string[] }>();
  private readonly _onDidChange = new vscode.EventEmitter<{ workingTreeKey: string }>();
  readonly onDidChange = this._onDidChange.event;

  /**
   * Record that `tabId` started `operation` on this working tree. Dispose the
   * returned token when the operation finishes — callers do that in a `finally`,
   * so a throwing handler and a closed tab both release.
   */
  begin(identity: WorkingTree | null, tabId: string, operation: TrackedOperation): vscode.Disposable {
    if (!identity) return new vscode.Disposable(() => {});
    void operation;

    const { gitDir: workingTreeKey, commonGitDir } = identity;
    const activity = this.activities.get(workingTreeKey) ?? { commonGitDir, owners: [] };
    activity.owners.push(tabId);
    this.activities.set(workingTreeKey, activity);
    this._onDidChange.fire({ workingTreeKey });

    let released = false;
    return new vscode.Disposable(() => {
      if (released) return;
      released = true;
      this.release(workingTreeKey, tabId);
    });
  }

  /** Whether anyone *other than* `exceptTabId` is running an operation here. */
  isBusy(workingTreeKey: string, exceptTabId: string): boolean {
    return this.activities.get(workingTreeKey)?.owners.some((owner) => owner !== exceptTabId) ?? false;
  }

  /** Whether any tab is running an operation on any working tree of this object store. */
  isStoreBusy(commonGitDir: string): boolean {
    return [...this.activities.values()].some((activity) => pathsEqual(activity.commonGitDir, commonGitDir));
  }

  private release(workingTreeKey: string, tabId: string): void {
    const owners = this.activities.get(workingTreeKey)?.owners;
    if (!owners) return;
    // Nested/concurrent operations from one tab are counted, not booleaned, so
    // remove exactly one entry rather than every entry for this tab.
    const index = owners.indexOf(tabId);
    if (index === -1) return;
    owners.splice(index, 1);
    if (owners.length === 0) this.activities.delete(workingTreeKey);
    this._onDidChange.fire({ workingTreeKey });
  }

  dispose(): void {
    this.activities.clear();
    this._onDidChange.dispose();
  }
}
