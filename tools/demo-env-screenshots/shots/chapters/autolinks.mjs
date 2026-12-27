/** Autolinks: a linked reference in a row, and a rule being added. */
import { dialog } from '../lib/actions.mjs';

export const editor = { width: 1440, height: 900 };

export default async function autolinks({ page, graph, camera }) {
  await camera.graph('links', { height: 420 });
  await graph.getByTitle('Commit list settings').click();
  await dialog(graph).getByRole('tab', { name: /AutoLinks/ }).click();
  await dialog(graph).getByRole('button', { name: 'Add autolink' }).click();
  await dialog(graph).getByLabel('Autolink prefix').last().fill('BUG-');
  await dialog(graph).getByLabel('Autolink URL').last().fill('https://bugs.example.com/view?id=<num>');
  await page.waitForTimeout(300);
  await camera.around('add', dialog(graph));
}
