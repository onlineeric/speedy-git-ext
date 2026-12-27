/** Open a worktree: the panel, the badge's menu, and a worktree without a branch. */
import { badge, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

/** A second worktree, with a tag instead of a branch checked out. */
export function prepare(repo) {
  repo.git('worktree', 'add', '--quiet', '--detach', `${repo.path}.worktrees/v1.1.0`, 'v1.1.0');
}

export default async function worktreeOpen({ page, graph, camera }) {
  await openMenu(graph, badge(graph, 'fix/login-redirect'));
  await camera.menu('menu');
  await dismiss(page, graph);

  await graph.getByTitle('Worktrees').first().click();
  await graph.getByText('YOU ARE HERE').waitFor();
  await camera.graph('panel', { height: 620 });
}
