/** Cherry-pick: one commit, several commits, and a merge commit. */
import { chooseCommand, commit, dialog, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function cherryPick({ page, graph, camera }) {
  const first = commit(graph, 'Add checkout address form');
  await openMenu(graph, first);
  await chooseCommand(graph, 'Cherry-Pick Commit');
  await camera.around('dialog', dialog(graph));
  await dismiss(page, graph);

  await first.click({ modifiers: ['Control'] });
  await commit(graph, 'Add payment summary step').click({ modifiers: ['Control'] });
  await openMenu(graph, first);
  await camera.menu('several');
  await dismiss(page, graph);

  await page.keyboard.press('Escape');
  await commit(graph, "Merge branch 'feature/search'").click();
  await openMenu(graph, commit(graph, "Merge branch 'feature/search'"));
  await chooseCommand(graph, 'Cherry-Pick Commit');
  await camera.around('merge', dialog(graph));
}
