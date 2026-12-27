/** The Help dialog with its badge legend, and the release notes. */
import { dialog, dismiss } from '../lib/actions.mjs';

export const editor = { width: 1440, height: 860 };

export default async function helpAndNews({ page, graph, camera }) {
  await graph.getByRole('button', { name: 'Help and feedback' }).click();
  await camera.around('help', dialog(graph), { padding: 8 });
  await graph.getByText('Rate & review on the Marketplace').scrollIntoViewIfNeeded();
  await camera.around('links', dialog(graph), { padding: 8 });
  await dismiss(page, graph);

  await graph.getByRole('button', { name: "What's new in Speedy Git" }).click();
  // Newer notes thank people by their account name, which the website must not show.
  while (!(await graph.getByText('v5.12.0', { exact: true }).isVisible())) {
    await graph.getByRole('button', { name: /^Show v/ }).first().click();
  }
  await page.mouse.move(0, 0);
  await camera.around('news', dialog(graph), { padding: 8 });
}
