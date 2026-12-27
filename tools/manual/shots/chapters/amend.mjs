/** Amend: the last commit with staged files, and one that is already on a remote. */
import { chooseCommand, commit, dialog, openMenu } from '../lib/actions.mjs';

const LATEST = 'Document newsletter settings';

export const editor = { width: 1240, height: 900 };

/** Push the branch, so the dialog also shows what a published commit needs. */
export function prepare(repo) {
  repo.git('push', '--quiet', 'origin', 'main');
}

export default async function amend({ page, graph, camera }) {
  await openMenu(graph, commit(graph, LATEST));
  await chooseCommand(graph, 'Amend Last Commit...');
  await dialog(graph).getByText(/already exists on a remote/).waitFor();
  await page.waitForTimeout(500);
  await dialog(graph).getByText(/^Include 1 staged file/).click();
  await camera.around('dialog', dialog(graph));
}
