/** The ways to open a graph: the status bar button and the Source Control view. */
export const editor = { width: 1240, height: 760 };

export default async function gettingStarted({ page, camera }) {
  await camera.window('graph');

  await page.keyboard.press('Control+Shift+E'); // Leaves the graph, so that the side bar's keys work.
  await page.getByRole('tab', { name: /^Source Control/ }).first().click();
  const openButton = page.getByRole('button', { name: /Open in Speedy Git/ }).first();
  await openButton.waitFor();
  await openButton.hover();
  await camera.window('source-control');
}
