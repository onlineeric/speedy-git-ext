/** Interactive rebase: the three steps, with a fixup commit that is placed automatically. */
import { alice } from '../../demo/people.mjs';
import { chooseCommand, commit, dialog, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

/** Clean files, and a small fix for the oldest of the three local commits. */
export function prepare(repo) {
  repo.stashUnfinishedWork();
  repo.commit({
    by: alice,
    hoursAgo: 1,
    message: 'fixup! Add newsletter sign-up form',
    files: { 'src/newsletter/form.js': '// Trim the email address before sending.\n' },
  });
}

export async function openInteractiveRebase(page, graph) {
  await openMenu(graph, commit(graph, 'Cache product images for faster loading'));
  await chooseCommand(graph, 'Interactive Rebase onto This Commit');
  await dialog(graph).getByText('Interactive Rebase', { exact: true }).waitFor();
  await page.waitForTimeout(800);
}

export default async function interactiveRebase({ page, graph, camera }) {
  await openInteractiveRebase(page, graph);
  await camera.around('edit', dialog(graph));
  await dialog(graph).getByRole('combobox').last().selectOption('squash');
  await dialog(graph).getByRole('button', { name: 'Next' }).click();
  await camera.around('messages', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Next' }).click();
  await camera.around('confirm', dialog(graph));
}
