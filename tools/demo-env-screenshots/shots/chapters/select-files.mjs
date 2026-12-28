/** Select files: the dialog with two chosen files, and with the stash action. */
import { chooseCommand, dialog, openMenu, uncommittedChangesRow } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function selectFiles({ graph, camera }) {
  await openMenu(graph, uncommittedChangesRow(graph));
  await chooseCommand(graph, 'Select files for...');
  const picker = dialog(graph);
  for (const file of ['email.js', 'roadmap.md']) {
    await picker.locator('label, div').filter({ hasText: file }).last().locator('xpath=ancestor-or-self::*[.//input[@type="checkbox"]][1]')
      .getByRole('checkbox').check();
  }
  await picker.getByRole('radio', { name: 'Stage', exact: true }).check();
  await camera.around('stage', picker);

  await picker.getByRole('radio', { name: 'Stash with message' }).check();
  await picker.getByPlaceholder('Stash message (optional)').fill('Try a new email layout');
  await camera.around('stash', picker);
}
