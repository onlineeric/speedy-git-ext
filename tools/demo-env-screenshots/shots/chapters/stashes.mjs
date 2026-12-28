/** Stashes: creating one, its details, its menu, and dropping it. */
import { badge, chooseCommand, dialog, openMenu, uncommittedChangesRow } from '../lib/actions.mjs';

const MESSAGE = 'Start on the roadmap';

export const editor = { width: 1240, height: 820 };

export default async function stashes({ page, graph, camera }) {
  await openMenu(graph, uncommittedChangesRow(graph));
  await chooseCommand(graph, 'Stash Everything…');
  await graph.getByPlaceholder('Stash message...').fill(MESSAGE);
  await camera.around('create', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Stash', exact: true }).click();

  const created = graph.getByText(`On main: ${MESSAGE}`).first();
  await created.click();
  await graph.getByText(/^Untracked Files/).waitFor();
  await page.waitForTimeout(5000);
  await camera.graph('details');
  await graph.getByTitle('Close panel').click();

  await openMenu(graph, badge(graph, 'stash@{1}'));
  await camera.menu('menu');
  await chooseCommand(graph, 'Drop Stash');
  await camera.around('drop', dialog(graph));
}
