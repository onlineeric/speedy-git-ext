/** Merge: the dialog, and the graph after the merge. */
import { badge, chooseCommand, dialog, openMenu } from '../lib/actions.mjs';

const BRANCH = 'release/1.1';

export const editor = { width: 1240, height: 860 };

/** Clean files keep the picture simple. */
export function prepare(repo) {
  repo.git('stash', 'push', '--include-untracked', '--message', 'Unfinished work');
}

export default async function merge({ page, graph, camera }) {
  await openMenu(graph, badge(graph, BRANCH));
  await chooseCommand(graph, 'Merge into Current Branch');
  await camera.around('dialog', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Merge', exact: true }).click();
  await graph.getByText(`Merge branch '${BRANCH}'`).first().waitFor();
  await page.waitForTimeout(5000);
  await camera.graph('result', { height: 480 });
}
