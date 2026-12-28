import { createRequire } from 'node:module';

// The image provides Playwright, so the repository does not depend on it.
const { chromium } = createRequire(`${process.env.TOOLS_DIR}/`)('playwright-core');

const EDITOR_URL = 'http://127.0.0.1:8080';
const PROJECTS_DIR = '/home/demo/projects';
/** In every demo, also when a chapter has cleaned the uncommitted changes away. */
const PUSHED_COMMIT = 'Cache product images for faster loading';
const MAIN_REPO = 'test-repo';
const LOAD_TIMEOUT_MS = 60_000;

/** Open the demo projects in the editor, with the graph of `test-repo` loaded. */
export async function openGraph({ width = 1280, height = 800 } = {}) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    args: ['--no-sandbox', '--no-proxy-server'],
  });
  try {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1.5, locale: 'en-US' });
    page.setDefaultTimeout(10_000);
    await page.goto(`${EDITOR_URL}/?folder=${PROJECTS_DIR}`);

    const statusBarButton = page.locator('.statusbar-item', { hasText: 'Speedy Git' });
    await statusBarButton.waitFor({ timeout: LOAD_TIMEOUT_MS });
    await hideSideBar(page);
    await statusBarButton.click();
    const graph = await waitForGraph(page);
    await closeWhatsNew(graph);
    await showTestRepo(page, graph);
    return { page, graph, close: () => browser.close() };
  } catch (error) {
    await browser.close();
    throw error;
  }
}

async function hideSideBar(page) {
  const activeView = page.locator('.activitybar .action-item.checked').first();
  if (await activeView.isVisible()) await activeView.click();
}

/** A version with release notes shows them over its first graph; Close works after a short countdown. */
async function closeWhatsNew(graph) {
  const notes = graph.getByRole('dialog', { name: /^What’s new/ });
  // They can appear just after the graph, and a version without notes shows nothing.
  const isShown = await notes.waitFor({ timeout: 3000 }).then(() => true, () => false);
  if (!isShown) return;
  await notes.getByRole('button', { name: 'Close', exact: true }).click();
  await notes.waitFor({ state: 'hidden' });
}

/** VS Code finds the repositories in any order, and the graph opens the first. */
async function showTestRepo(page, graph) {
  const repositories = graph.getByRole('button', { name: 'Select repository' });
  await repositories.waitFor();
  if ((await repositories.innerText()) !== MAIN_REPO) {
    await repositories.click();
    await graph.getByRole('option', { name: MAIN_REPO, exact: true }).click();
  }
  await graph.getByRole('button', { name: 'Select submodule' }).waitFor();
  await graph.getByText(PUSHED_COMMIT).first().waitFor();
  // Opening a graph starts a background fetch, which highlights the Fetch button until it ends.
  await page.waitForTimeout(1500);
  await graph.getByTitle('Fetch all remotes', { exact: true }).waitFor();
  await page.mouse.move(0, 0);
}

async function waitForGraph(page) {
  const [graph] = await waitForGraphs(page, 1);
  return graph;
}

/** Wait until `count` graphs have loaded. A graph is a frame inside VS Code's webview frame. */
export async function waitForGraphs(page, count) {
  const deadline = Date.now() + LOAD_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const loaded = [];
    for (const frame of page.frames()) {
      const isLoaded = await frame.getByText(/^\d+ loaded$/).first().isVisible().catch(() => false);
      if (isLoaded) loaded.push(frame);
    }
    if (loaded.length >= count) {
      await Promise.all(loaded.map((frame) => frame.locator('svg circle').first().waitFor()));
      return loaded;
    }
    await page.waitForTimeout(250);
  }
  throw new Error(`${count} graph(s) did not load.`);
}
