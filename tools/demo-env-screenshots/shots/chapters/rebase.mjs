/** Rebase: the dialog, and the graph before and after. */
import { badge, chooseCommand, dialog, openMenu } from '../lib/actions.mjs';

const TARGET = 'origin/feature/wishlist';

export const editor = { width: 1240, height: 860 };

/** Clean files, and no stash: a stash would keep the old commits in the graph after the rebase. */
export function prepare(repo) {
  repo.git('stash', 'push', '--include-untracked');
  repo.git('stash', 'clear');
}

export default async function rebase({ page, graph, camera }) {
  await camera.graph('before', { height: 420 });
  await openMenu(graph, badge(graph, TARGET));
  await chooseCommand(graph, 'Rebase Current Branch onto This');
  await page.waitForTimeout(800);
  await camera.around('dialog', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Rebase', exact: true }).click();
  await page.waitForTimeout(8000);
  await camera.graph('after', { height: 420 });
}
