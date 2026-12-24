import { createRequire } from 'node:module';

// The image provides Playwright, so the repository does not depend on it.
const { chromium } = createRequire(`${process.env.TOOLS_DIR}/`)('playwright-core');

const EDITOR_URL = 'http://127.0.0.1:8080';
const PROJECTS_DIR = '/home/demo/projects';
const LOAD_TIMEOUT_MS = 60_000;

/** Open a demo project in the editor with its graph loaded. */
export async function openGraph({ project = 'acme-shop', width = 1280, height = 800 } = {}) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    args: ['--no-sandbox', '--no-proxy-server'],
  });
  try {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1.5, locale: 'en-US' });
    page.setDefaultTimeout(10_000);
    await page.goto(`${EDITOR_URL}/?folder=${PROJECTS_DIR}/${project}`);

    const statusBarButton = page.locator('.statusbar-item', { hasText: 'Speedy Git' });
    await statusBarButton.waitFor({ timeout: LOAD_TIMEOUT_MS });
    await hideSideBar(page);
    await statusBarButton.click();
    const graph = await waitForGraph(page);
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

/** The graph is a frame inside VS Code's webview frame. */
async function waitForGraph(page) {
  const deadline = Date.now() + LOAD_TIMEOUT_MS;
  while (Date.now() < deadline) {
    for (const frame of page.frames()) {
      const loaded = await frame.getByText(/^\d+ loaded$/).first().isVisible().catch(() => false);
      if (loaded) {
        await frame.locator('svg circle').first().waitFor();
        return frame;
      }
    }
    await page.waitForTimeout(250);
  }
  throw new Error('The graph did not load.');
}
