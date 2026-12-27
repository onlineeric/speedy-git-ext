/** Fetch: the button, and the graph with commits that somebody else pushed. */
import { carol, david } from '../../demo/people.mjs';

export const editor = { width: 1240, height: 860 };

/** `main` has nothing of its own, so it is only behind. */
export function prepare(repo) {
  repo.git('reset', '--quiet', '--hard', 'origin/main');
  repo.git('clean', '--quiet', '-fd');
  repo.git('stash', 'clear');
  repo.commitToRemote('main', [
    { by: carol, hoursAgo: 2, message: 'Show sale prices in the cart' },
    { by: david, hoursAgo: 1, message: 'Fix cart badge on small screens' },
  ]);
}

export default async function fetch({ page, graph, camera }) {
  await graph.getByText('Fix cart badge on small screens').waitFor();
  await graph.getByTitle('Fetch all remotes', { exact: true }).hover();
  await page.waitForTimeout(300);
  await camera.graph('result', { height: 420 });
}
