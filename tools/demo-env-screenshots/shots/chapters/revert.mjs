/** Revert: a normal commit with an edited message, and a merge commit. */
import { chooseCommand, commit, dialog, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function revert({ page, graph, camera }) {
  await openMenu(graph, commit(graph, 'Send welcome email after sign-up'));
  await chooseCommand(graph, 'Revert Commit');
  await camera.around('dialog', dialog(graph));
  await dialog(graph).getByRole('radio', { name: /^Edit message/ }).check();
  await camera.around('message', dialog(graph));
  await dismiss(page, graph);

  await openMenu(graph, commit(graph, "Merge branch 'feature/search'"));
  await chooseCommand(graph, 'Revert Commit');
  await dialog(graph).getByRole('radio', { name: /^Commit now/ }).check();
  await camera.around('merge', dialog(graph));
}
