/** Fetch: the button, and the graph with commits that somebody else pushed. */
import { NEWEST } from './pull.mjs';

export { prepare } from './pull.mjs';
export const editor = { width: 1240, height: 860 };

export default async function fetch({ page, graph, camera }) {
  await graph.getByText(NEWEST).waitFor();
  await graph.getByTitle('Fetch all remotes', { exact: true }).hover();
  await page.waitForTimeout(300);
  await camera.graph('result', { height: 420 });
}
