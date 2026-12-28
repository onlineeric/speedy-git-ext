/** The Filter panel: every row, badged commits, and filtering from a cell. */
import { dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 800 };

export default async function filterPanel({ page, graph, camera }) {
  const authors = graph.getByTitle('All Authors');

  await graph.getByRole('button', { name: 'Filter', exact: true }).first().click();
  await page.waitForTimeout(1500);
  await camera.graph('panel', { height: 420 });

  await authors.click();
  await camera.graph('authors', { height: 480 });
  await graph.getByRole('option', { name: /Carol Johnson/ }).click();
  await page.keyboard.press('Escape');
  await camera.graph('one-author', { height: 520 });

  await graph.getByLabel('Always show badged commits').check();
  await camera.graph('badged', { height: 520 });
  await graph.getByLabel('Always show badged commits').uncheck();
  await graph.getByRole('button', { name: 'Reset All' }).click();

  await graph.getByPlaceholder('YYYY-MM-DD HH:mm').first().click();
  await camera.graph('date', { height: 560 });
  await page.keyboard.press('Escape'); // Closes the calendar and the panel.
  await graph.getByText('Filters', { exact: true }).waitFor({ state: 'detached' });

  await openMenu(graph, graph.getByText('Bob Martinez').first());
  await camera.graph('author-menu', { height: 420 });
  await dismiss(page, graph);
}
