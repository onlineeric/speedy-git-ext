/** Two graphs: as tabs, then side by side. */
import { waitForGraphs } from '../lib/editor.mjs';

export const editor = { width: 1440, height: 760 };

export default async function graphTabs({ page, graph, camera }) {
  await graph.getByTitle('Open New Graph Tab').click();
  const [first, second] = await waitForGraphs(page, 2);
  const added = first === graph ? second : first;
  await added.getByRole('button', { name: 'Select repository' }).click();
  await added.getByRole('option', { name: 'user-docs', exact: true }).click();
  await added.getByText('Add contact page').waitFor();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1500);
  await camera.window('tabs');

  await page.getByRole('tab', { name: /^test-repo/ }).click();
  await page.keyboard.press('Control+\\');
  await waitForGraphs(page, 2);
  await page.mouse.move(0, 0);
  await page.waitForTimeout(3000);
  await camera.window('side-by-side');
}
