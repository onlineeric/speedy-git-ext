/** Tags: creating, reading, pushing and deleting one. */
import { badge, chooseCommand, commit, dialog, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function tags({ page, graph, camera }) {
  await openMenu(graph, commit(graph, 'Cache product images for faster loading'));
  await chooseCommand(graph, 'Create Tag Here...');
  await dialog(graph).getByPlaceholder('v1.0.0').fill('v1.2.0');
  await dialog(graph).getByPlaceholder('Release notes or description...').fill('Faster product pages');
  await camera.around('create', dialog(graph));
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, 'v1.1.0'));
  await chooseCommand(graph, 'Push Tag');
  await camera.around('push', dialog(graph));
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, 'v1.1.0'));
  await chooseCommand(graph, 'Delete Tag');
  await camera.around('delete', dialog(graph));
}
