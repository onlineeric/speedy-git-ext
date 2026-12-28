/** One menu for each kind of thing in the graph. */
import { badge, commit, dismiss, openMenu, uncommittedChangesRow } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function rightClickMenus({ page, graph, camera }) {
  const targets = {
    commit: commit(graph, 'Cache product images for faster loading'),
    branch: badge(graph, 'fix/login-redirect'),
    tag: badge(graph, 'v1.1.0'),
    stash: badge(graph, 'stash@{0}'),
    uncommitted: uncommittedChangesRow(graph),
  };
  for (const [name, target] of Object.entries(targets)) {
    await openMenu(graph, target);
    await camera.menu(name);
    await dismiss(page, graph);
  }
}
