/** The home page's pictures, each in a dark and a light version that follow the site's theme. */
import { commit, dismiss, openMenu, pickRef, setTheme, toolbarButton } from '../lib/actions.mjs';

const THEMES = { dark: 'Dark Modern', light: 'Light Modern' };

export const editor = { width: 1240, height: 760 };

export default async function home({ page, graph, camera }) {
  for (const [name, colorTheme] of Object.entries(THEMES)) {
    await setTheme(page, colorTheme);
    await page.mouse.move(0, 0);
    await camera.graph(`graph-${name}`);

    await toolbarButton(graph, 'Search').click();
    await graph.getByPlaceholder(/^Search commits/).fill('login');
    await camera.graph(`search-${name}`, { height: 420 });
    await toolbarButton(graph, 'Search').click();

    await toolbarButton(graph, 'Worktrees').click();
    await camera.graph(`worktrees-${name}`, { height: 420 });
    await toolbarButton(graph, 'Worktrees').click();

    await toolbarButton(graph, 'Compare').click();
    await pickRef(graph, 'base', 'v1.1.0');
    await pickRef(graph, 'target', 'main');
    await graph.getByRole('button', { name: 'Compare', exact: true }).last().click();
    await page.waitForTimeout(800);
    await camera.graph(`compare-${name}`, { height: 420 });
    await graph.getByRole('button', { name: 'Reset', exact: true }).click();
    await toolbarButton(graph, 'Compare').click();

    await openMenu(graph, commit(graph, 'Cache product images for faster loading'));
    await camera.menu(`history-menu-${name}`);
    await dismiss(page, graph);
  }
}
