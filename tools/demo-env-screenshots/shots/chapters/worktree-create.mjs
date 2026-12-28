/** Create a worktree: the command, and the dialog for a new and for an existing branch. */
import { badge, chooseCommand, commit, dialog, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function worktreeCreate({ page, graph, camera }) {
  await openMenu(graph, commit(graph, 'Send welcome email after sign-up'));
  await camera.menu('menu');
  await chooseCommand(graph, 'Create worktree…');
  await dialog(graph).getByPlaceholder('my-feature').fill('feature/welcome-email');
  await dialog(graph).getByText(/^\(\.env/).waitFor();
  await page.waitForTimeout(500);
  await dialog(graph).getByRole('checkbox').check();
  await camera.around('new-branch', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Cancel' }).click();
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, 'feature/checkout-flow'));
  await chooseCommand(graph, 'Create worktree…');
  await dialog(graph).getByRole('radio').nth(4).waitFor();
  await dialog(graph).getByRole('radio').nth(4).click();
  await camera.around('existing-branch', dialog(graph));
}
