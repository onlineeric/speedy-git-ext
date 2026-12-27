/** The View tab of the settings dialog, and the Git tab with an unsaved change. */
import { dialog } from '../lib/actions.mjs';

export const editor = { width: 1440, height: 900 };

export default async function viewSettings({ page, graph, camera }) {
  await graph.getByTitle('Commit list settings').click();
  await dialog(graph).waitFor();
  await camera.around('view', dialog(graph));
  await dialog(graph).getByRole('tab', { name: /Git$/ }).click();
  await dialog(graph).getByLabel('Git command timeout in seconds').fill('300');
  await page.waitForTimeout(300);
  await camera.around('git', dialog(graph));
}
