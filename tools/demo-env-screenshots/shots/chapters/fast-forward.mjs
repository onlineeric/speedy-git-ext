/** Fast-forward: a branch that is behind while another one is checked out. */
import { bob, david } from '../../demo/people.mjs';
import { badge, chooseCommand, dialog, openMenu } from '../lib/actions.mjs';

const BRANCH = 'release/1.1';
const COMMAND = 'Fast-forward Local Branch from Remote';
const NEWEST = 'Set version to 1.1.1';

export const editor = { width: 1240, height: 860 };

export function prepare(repo) {
  repo.git('stash', 'push', '--include-untracked', '--message', 'Unfinished work');
  repo.commitToRemote(BRANCH, [
    { by: bob, hoursAgo: 60, message: 'Fix rounding of shipping costs' },
    { by: david, hoursAgo: 56, message: NEWEST },
  ]);
}

export default async function fastForward({ page, graph, camera }) {
  await graph.getByText(NEWEST).waitFor();
  await openMenu(graph, badge(graph, BRANCH));
  await camera.menu('menu');
  await chooseCommand(graph, COMMAND);
  await camera.around('dialog', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Fast-forward', exact: true }).click();
  await page.waitForTimeout(7000);
  await camera.graph('after', { height: 560 });
}
