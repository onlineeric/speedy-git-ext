/** The home page's pictures, each in a dark and a light version that follow the site's theme. */
import { commit, dismiss, openMenu } from '../lib/actions.mjs';

const THEMES = { dark: 'Dark Modern', light: 'Light Modern' };

export const editor = { width: 1240, height: 760 };

export default async function home({ page, graph, camera }) {
  for (const [name, colorTheme] of Object.entries(THEMES)) {
    await setTheme(page, colorTheme);
    await page.mouse.move(0, 0);
    await camera.graph(`graph-${name}`);

    await openToolbar(graph, 'Search');
    await graph.getByPlaceholder(/^Search commits/).fill('login');
    await camera.graph(`search-${name}`, { height: 420 });
    await openToolbar(graph, 'Search');

    await openToolbar(graph, 'Worktrees');
    await camera.graph(`worktrees-${name}`, { height: 420 });
    await openToolbar(graph, 'Worktrees');

    await openToolbar(graph, 'Compare');
    await pickRef(graph, 'base', 'v1.1.0');
    await pickRef(graph, 'target', 'main');
    await graph.getByRole('button', { name: 'Compare', exact: true }).last().click();
    await page.waitForTimeout(800);
    await camera.graph(`compare-${name}`, { height: 420 });
    await graph.getByRole('button', { name: 'Reset', exact: true }).click();
    await openToolbar(graph, 'Compare');

    await openMenu(graph, commit(graph, 'Cache product images for faster loading'));
    await camera.menu(`history-menu-${name}`);
    await dismiss(page, graph);
  }
}

function openToolbar(graph, label) {
  return graph.getByRole('button', { name: label, exact: true }).first().click();
}

async function pickRef(graph, role, ref) {
  await graph.getByTitle(new RegExp(`^${role}: `, 'i')).click();
  await graph.getByPlaceholder(/^Type a ref/).fill(ref);
  await graph.locator('.flex-1.truncate.font-mono').getByText(ref, { exact: true }).last().click();
}

async function setTheme(page, colorTheme) {
  await page.keyboard.press('Control+K');
  await page.keyboard.press('Control+T');
  await page.locator('.quick-input-widget input').first().fill(colorTheme);
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1500);
}
