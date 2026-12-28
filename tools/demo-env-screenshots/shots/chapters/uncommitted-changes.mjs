/** Uncommitted changes: the panel with its file buttons, the row's menu, and the two discard dialogs. */
import { chooseCommand, dialog, dismiss, openMenu, uncommittedChangesRow } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 820 };

export default async function uncommittedChanges({ page, graph, camera }) {
  const row = uncommittedChangesRow(graph);
  await row.click();
  await graph.getByRole('button', { name: /^Staged Changes/ }).waitFor();
  await graph.getByTitle('src/styles/base.css').hover();
  await camera.graph('overview');

  await graph.getByTitle('src/styles/base.css').locator('xpath=ancestor-or-self::*[.//button[@title="Discard changes"]][1]')
    .getByTitle('Discard changes').click();
  await camera.around('discard', dialog(graph));
  await dismiss(page, graph);
  await graph.getByTitle('Close panel').click();

  await openMenu(graph, row);
  await camera.menu('menu');
  await chooseCommand(graph, 'Discard All Unstaged Changes');
  await camera.around('discard-all', dialog(graph));
}
