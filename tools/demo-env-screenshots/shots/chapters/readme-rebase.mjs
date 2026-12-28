import { chooseCommand, commit, dialog, openMenu } from '../lib/actions.mjs';
import { useDarkTheme } from './readme.mjs';

export { prepare } from './interactive-rebase.mjs';
export const editor = { width: 1100, height: 720 };

/** The README's rebase screenshot. Separate from `readme.mjs` because it needs its own commits. */
export default async function readmeRebase({ page, graph, camera }) {
  await useDarkTheme(page);
  await openMenu(graph, commit(graph, 'Cache product images for faster loading'));
  await chooseCommand(graph, 'Interactive Rebase onto This Commit');
  await dialog(graph).getByText('Interactive Rebase', { exact: true }).waitFor();
  await page.waitForTimeout(800);
  await camera.graph('rebase');
}
