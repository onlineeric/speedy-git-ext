/** Every toolbar button, then what a narrow window does with them. */
import { dismiss } from '../lib/actions.mjs';

const PADDING = 8;

export const editor = { width: 1240, height: 760 };

export default async function toolbar({ page, graph, camera }) {
  const button = (label) => graph.getByRole('button', { name: label, exact: true }).first();
  const branches = graph.getByTitle('All Branches');

  // Opening the graph starts a background fetch, which highlights the Fetch button.
  await page.waitForTimeout(3000);
  await graph.getByTitle('Fetch all remotes', { exact: true }).waitFor();
  await camera.graph('overview', { height: 330 });
  await camera.around('views', [branches, button('Worktrees')], { padding: PADDING });
  await camera.around('actions', [button('Refresh'), button('Open New Graph Tab')], { padding: PADDING });
  await camera.around('options', [
    graph.getByText(/^\d+ loaded$/), button('Commit list settings'), button('Help and feedback'),
  ], { padding: PADDING });

  await branches.click();
  await camera.graph('branch-list', { height: 420 });
  await page.keyboard.press('Escape');

  await button('Refresh').click({ button: 'right' });
  await graph.getByRole('menuitem', { name: 'Hide Labels' }).waitFor();
  await camera.around('labels-menu', [graph.getByTitle('Refresh', { exact: true }), graph.getByTitle('Open New Graph Tab'), graph.getByRole('menu')], { padding: PADDING });
  await dismiss(page, graph);

  await page.setViewportSize({ width: 640, height: 760 });
  await button('More actions').click();
  await camera.graph('narrow', { height: 330 });
}
