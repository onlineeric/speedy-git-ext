/** Prune worktrees: a worktree whose folder is gone, and the dialog. */
import { rmSync } from 'node:fs';
import { dialog } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

/** The worktree's folder is deleted without telling Git. */
export function prepare(repo) {
  rmSync(`${repo.path}.worktrees/fix`, { recursive: true });
}

export default async function worktreePrune({ graph, camera }) {
  await graph.getByTitle('Worktrees').first().click();
  await graph.getByText('stale', { exact: true }).waitFor();
  await camera.graph('stale', { height: 560 });
  await graph.getByRole('button', { name: 'Prune', exact: true }).click();
  await camera.around('dialog', dialog(graph));
}
