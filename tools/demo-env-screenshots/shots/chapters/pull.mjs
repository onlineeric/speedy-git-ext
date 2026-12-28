/** Pull: a branch that is behind, the command, and the graph afterwards. */
import { carol, david } from '../../demo/people.mjs';
import { badge, chooseCommand, dismiss, openMenu } from '../lib/actions.mjs';

export const NEWEST = 'Fix cart badge on small screens';

export const editor = { width: 1240, height: 860 };

/** `main` has nothing of its own, and is two commits behind the remote. */
export function prepare(repo) {
  repo.git('reset', '--quiet', '--hard', 'origin/main');
  repo.git('clean', '--quiet', '-fd');
  repo.git('stash', 'clear');
  repo.commitToRemote('main', [
    { by: carol, hoursAgo: 2, message: 'Show sale prices in the cart' },
    { by: david, hoursAgo: 1, message: NEWEST },
  ]);
}

export default async function pull({ page, graph, camera }) {
  await graph.getByText(NEWEST).waitFor();
  await camera.graph('before', { height: 300 });
  await openMenu(graph, badge(graph, 'main'));
  await camera.menu('menu');
  await chooseCommand(graph, 'Pull Branch');
  await dismiss(page, graph);
  await page.waitForTimeout(8000);
  await camera.graph('after', { height: 300 });
}
