/** The third dropdown, and adding a branch from its badge. */
import { badge, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function filterBranches({ page, graph, camera }) {
  const option = (name) => graph.getByRole('option', { name, exact: true });

  await graph.getByTitle('All Branches').click();
  await camera.graph('list', { height: 420 });
  await graph.getByPlaceholder('Filter branches...').fill('feature');
  await option('feature/checkout-flow').click();
  await page.waitForTimeout(800);
  await camera.graph('chosen', { height: 420 });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(800);
  await page.mouse.move(0, 0);
  await camera.graph('one-branch', { height: 330 });

  await graph.getByRole('button', { name: 'feature/checkout-flow', exact: true }).click();
  await option('All Branches').click();
  await graph.getByTitle('All Branches').waitFor();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(800);
  await openMenu(graph, badge(graph, 'fix/login-redirect'));
  await graph.getByRole('menuitem', { name: 'Add branch to filter' }).hover();
  await camera.menu('badge-menu');
  await dismiss(page, graph);
}
