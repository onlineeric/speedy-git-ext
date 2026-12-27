/** Fixup: the dialog for a fixup and for a reword. */
import { chooseCommand, commit, dialog, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 900 };

export default async function fixup({ graph, camera }) {
  await openMenu(graph, commit(graph, 'Add newsletter sign-up form'));
  await camera.menu('menu');
  await chooseCommand(graph, 'Create Fixup Commit...');
  await camera.around('dialog', dialog(graph));
  await dialog(graph).getByRole('radio', { name: /^Reword/ }).check();
  await camera.around('reword', dialog(graph));
}
