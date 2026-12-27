/** Drop: removing a commit that only exists here. */
import { chooseCommand, commit, dialog, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

/** Dropping needs clean files. */
export function prepare(repo) {
  repo.git('stash', 'push', '--include-untracked', '--message', 'Unfinished work');
}

export default async function drop({ graph, camera }) {
  await openMenu(graph, commit(graph, 'Send welcome email after sign-up'));
  await camera.menu('menu');
  await chooseCommand(graph, 'Drop Commit');
  // Opening the dialog selects the command; a click on its title clears that.
  await dialog(graph).getByText('Drop Commit').first().click();
  await camera.around('dialog', dialog(graph));
}
