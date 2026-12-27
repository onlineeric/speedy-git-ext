/** Copying: the Copy submenu of a branch, and the command preview of a dialog. */
import { badge, chooseCommand, dialog, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 900 };

export default async function copy({ page, graph, camera }) {
  await openMenu(graph, badge(graph, 'release/1.1'));
  await graph.getByRole('menuitem', { name: 'Copy', exact: true }).click();
  await graph.getByRole('menuitem', { name: 'Copy Branch Name' }).waitFor();
  await camera.menu('menu');
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, 'release/1.1'));
  await chooseCommand(graph, 'Merge into Current Branch');
  await dialog(graph).getByText('Command preview:').waitFor();
  await camera.around('command', dialog(graph));
}
