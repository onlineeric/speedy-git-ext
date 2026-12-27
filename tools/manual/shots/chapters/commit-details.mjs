/** The details panel: a commit, a merge, uncommitted changes, and the diffs opened from it. */
import { commit } from '../lib/actions.mjs';

const LATEST = 'Document newsletter settings';

export const editor = { width: 1240, height: 820 };

export default async function commitDetails({ page, graph, camera }) {
  const titled = (title) => graph.getByTitle(title, { exact: true });

  await commit(graph, LATEST).click();
  await graph.getByText('3 files changed').waitFor();
  await graph.getByText('Verified').first().waitFor();
  await page.waitForTimeout(3000); // The background fetch ends, and its button is no longer highlighted.
  await camera.graph('overview');

  // On the right, each part of the panel is only as tall as its contents.
  await titled('Move panel to right').click();
  await camera.graph('right');

  const information = graph.locator('section', { hasText: 'Hash:' });
  const files = graph.locator('section', { hasText: 'files changed' });
  await camera.around('information', information, { padding: 0 });

  await files.getByTitle('docs/newsletter.md').hover();
  await camera.around('files-list', files, { padding: 0 });
  await titled('Tree view').click();
  await page.mouse.move(0, 0);
  await camera.around('files-tree', files, { padding: 0 });
  await titled('List view').click();

  await commit(graph, "Merge branch 'feature/search'").click();
  await graph.getByText('Parents:').waitFor();
  await graph.getByText('Verified').first().waitFor();
  await camera.around('merge', information, { padding: 0 });

  await graph.getByText(/^Uncommitted Changes/).first().click();
  await graph.getByRole('button', { name: /^Staged Changes/ }).waitFor();
  await camera.around('uncommitted', files, { padding: 0 });

  await commit(graph, LATEST).click();
  await graph.getByText('3 files changed').waitFor();
  await titled('Move panel to bottom').click();
  await titled('Open Changes').click();
  await page.waitForTimeout(2500);
  await camera.window('open-changes');
}
