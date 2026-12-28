/** Push: the dialog, a force push, and the graph after a push. */
import { badge, chooseCommand, dialog, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function push({ page, graph, camera }) {
  await openMenu(graph, badge(graph, 'main'));
  await camera.menu('menu');
  await chooseCommand(graph, 'Push Branch');
  await camera.around('dialog', dialog(graph));
  await dialog(graph).getByRole('radio').nth(1).check();
  await camera.around('force', dialog(graph));
  await dialog(graph).getByRole('radio').first().check();
  await dialog(graph).getByRole('button', { name: 'Execute' }).click();
  await dialog(graph).waitFor({ state: 'detached' });
  await page.waitForTimeout(6000);
  await camera.graph('after', { height: 300 });
}
