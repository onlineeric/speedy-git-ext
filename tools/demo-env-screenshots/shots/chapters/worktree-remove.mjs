/** Remove a worktree: the dialog, also with its branch. */
import { dialog } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function worktreeRemove({ graph, camera }) {
  await graph.getByTitle('Worktrees').first().click();
  await graph.getByRole('button', { name: 'Remove', exact: true }).first().click();
  await camera.around('dialog', dialog(graph));
  await dialog(graph).getByRole('checkbox').nth(1).check();
  await camera.around('with-branch', dialog(graph));
}
