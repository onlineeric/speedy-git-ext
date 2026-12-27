/** Checkout: the command, and every question that Speedy Git can ask before it switches. */
import { badge, chooseCommand, commit, dialog, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function checkout({ page, graph, camera }) {
  await openMenu(graph, badge(graph, 'feature/checkout-flow'));
  await camera.menu('menu');
  await chooseCommand(graph, 'Checkout feature/checkout-flow');
  await camera.around('pull', dialog(graph));

  // The branch has no newsletter files, so the changes in them would be lost.
  await dialog(graph).getByRole('radio', { name: /^No pull/ }).check();
  await dialog(graph).getByRole('button', { name: 'Checkout', exact: true }).click();
  await graph.getByText('Stash Changes', { exact: true }).waitFor();
  await camera.around('stash', dialog(graph));
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, 'fix/login-redirect'));
  await chooseCommand(graph, 'Checkout fix/login-redirect');
  await camera.around('worktree', dialog(graph));
  await dismiss(page, graph);

  await openMenu(graph, commit(graph, 'Cache product images for faster loading'));
  await chooseCommand(graph, 'Checkout this commit');
  await camera.around('commit', dialog(graph));
}
