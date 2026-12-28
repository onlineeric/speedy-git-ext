import { commit, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1100, height: 720 };

/** The screenshots in the repository's README. `tools/readme-images/README.md` says what to do with them. */
export default async function readme({ page, graph, camera }) {
  await useDarkTheme(page);
  const toolbarButton = (label) => graph.getByRole('button', { name: label, exact: true }).first();
  const shoot = async (name) => {
    await page.mouse.move(0, 0);
    await camera.graph(name);
  };
  await shoot('graph');

  const latest = commit(graph, 'Document newsletter settings');
  await logClickPoint(graph, 'details', latest);
  await latest.click();
  await graph.getByText('3 files changed').waitFor();
  await graph.getByText('Verified').first().waitFor();
  await shoot('details');
  await page.keyboard.press('Escape');

  const target = commit(graph, 'Cache product images for faster loading');
  await logClickPoint(graph, 'menu', target);
  await openMenu(graph, target);
  await camera.graph('menu');
  await dismiss(page, graph);

  await logClickPoint(graph, 'search', toolbarButton('Search'));
  await toolbarButton('Search').click();
  await graph.getByPlaceholder(/^Search commits/).fill('login');
  await shoot('search');
  await toolbarButton('Search').click();

  await logClickPoint(graph, 'compare', toolbarButton('Compare'));
  await toolbarButton('Compare').click();
  await pickRef(graph, 'base', 'v1.1.0');
  await pickRef(graph, 'target', 'main');
  await graph.getByRole('button', { name: 'Compare', exact: true }).last().click();
  await page.waitForTimeout(900);
  await shoot('compare');
  await graph.getByRole('button', { name: 'Reset', exact: true }).click();
  await toolbarButton('Compare').click();

  await logClickPoint(graph, 'worktrees', toolbarButton('Worktrees'));
  await toolbarButton('Worktrees').click();
  await shoot('worktrees');
}

export async function useDarkTheme(page) {
  await page.keyboard.press('Control+K');
  await page.keyboard.press('Control+T');
  await page.locator('.quick-input-widget input').first().fill('Dark Modern');
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1500);
}

/** Prints where the README's animated tour clicks, for `steps` in `tools/readme-images/build.mjs`. */
async function logClickPoint(graph, screenshot, locator) {
  const frame = await (await graph.parentFrame().frameElement()).boundingBox();
  const box = await locator.boundingBox();
  const x = Math.round(box.x + box.width / 2 - frame.x);
  const y = Math.round(box.y + box.height / 2 - frame.y);
  console.log(`  ${screenshot}: click [${x}, ${y}], screenshot width ${Math.round(frame.width)}`);
}

async function pickRef(graph, role, ref) {
  await graph.getByTitle(new RegExp(`^${role}: `, 'i')).click();
  await graph.getByPlaceholder(/^Type a ref/).fill(ref);
  await graph.locator('.flex-1.truncate.font-mono').getByText(ref, { exact: true }).last().click();
}
