/** Resolve conflicts: a rebase that stopped, its files, and the menu of a merge that stopped. */
import { alice, carol } from '../../demo/people.mjs';
import { badge, chooseCommand, commit, dialog, dismiss, openMenu } from '../lib/actions.mjs';

const BRANCH = 'docs/setup-steps';
const FILE = 'README.md';
const readme = (command) => `# Test repo\n\nA small web shop.\n\n## Setup\n\nRun \`${command}\`.\n`;

export const editor = { width: 1240, height: 860 };

/** Both branches change the same line of the README, and add a file that does not conflict. */
export function prepare(repo) {
  repo.git('stash', 'push', '--include-untracked', '--message', 'Unfinished work');
  repo.createBranch(BRANCH);
  repo.write(FILE, readme('pnpm install'));
  repo.commit({ by: carol, hoursAgo: 2, message: 'Use pnpm in the setup steps', files: { 'docs/pnpm.md': '# pnpm\n' } });
  repo.switchTo('main');
  repo.write(FILE, readme('npm ci'));
  repo.commit({ by: alice, hoursAgo: 1, message: 'Use npm ci in the setup steps', files: { 'docs/npm.md': '# npm\n' } });
}

export default async function resolveConflicts({ page, graph, camera }) {
  await openMenu(graph, badge(graph, BRANCH));
  await chooseCommand(graph, 'Rebase Current Branch onto This');
  await dialog(graph).getByRole('button', { name: 'Rebase', exact: true }).click();
  await graph.getByText(/^Rebase paused due to conflict. Conflicting/).waitFor();
  await graph.getByText(/^Uncommitted Changes/).first().click();
  await graph.getByText(/^Rebase Conflicts/).first().waitFor();
  await page.waitForTimeout(5000);
  await camera.graph('rebase');

  await graph.getByRole('button', { name: 'Abort', exact: true }).click();
  await graph.getByRole('button', { name: 'Continue Rebase' }).waitFor({ state: 'detached' });
  await page.waitForTimeout(5000);
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, BRANCH));
  await chooseCommand(graph, 'Merge into Current Branch');
  await dialog(graph).getByRole('button', { name: 'Merge', exact: true }).click();
  await graph.getByText(/^Merge Conflicts/).first().waitFor();
  await page.waitForTimeout(5000);
  await openMenu(graph, commit(graph, 'Send welcome email after sign-up'));
  await camera.menu('merge');
}
