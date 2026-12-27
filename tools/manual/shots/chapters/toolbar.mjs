/** Every toolbar button, then what a narrow window does with them. */
import { dismiss } from '../lib/actions.mjs';

const PADDING = 8;

export const editor = { width: 1440, height: 760 };

export default async function toolbar({ page, graph, camera }) {
  const button = (label) => graph.getByRole('button', { name: label, exact: true }).first();

  await camera.graph('overview', { height: 330 });
  await camera.around('views', [graph.getByRole('button', { name: 'Select repository' }), button('Worktrees')], { padding: PADDING });
  await camera.around('actions', [button('Refresh'), button('Open New Graph Tab')], { padding: PADDING });
  await camera.around('options', [
    graph.getByText(/^\d+ loaded$/), button('Commit list settings'), button('Help and feedback'),
  ], { padding: PADDING });

  await button('Refresh').click({ button: 'right' });
  await graph.getByRole('menuitem', { name: 'Hide Labels' }).waitFor();
  await camera.around('labels-menu', [graph.getByTitle('Refresh', { exact: true }), graph.getByTitle('Open New Graph Tab'), graph.getByRole('menu')], { padding: PADDING });
  await dismiss(page, graph);

  await page.setViewportSize({ width: 860, height: 760 });
  await button('More actions').click();
  await camera.graph('narrow', { height: 420 });
}
