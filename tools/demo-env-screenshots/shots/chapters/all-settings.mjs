/** The Speedy Git section of the editor's settings. */
export const editor = { width: 1280, height: 860 };

export default async function allSettings({ page, graph, camera }) {
  await graph.getByRole('button', { name: 'More options' }).click();
  await graph.getByTitle('Extension settings').click();
  await page.getByRole('dialog').getByText(/^\d+ Settings Found$/).waitFor();
  await page.waitForTimeout(1500);
  await camera.window('settings');
}
