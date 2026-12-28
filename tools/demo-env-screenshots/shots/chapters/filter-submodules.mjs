/** The second dropdown: a repository and its submodules. */
export const editor = { width: 1240, height: 760 };

export default async function filterSubmodules({ page, graph, camera }) {
  const submodules = graph.getByRole('button', { name: 'Select submodule' });
  await submodules.click();
  await camera.graph('list', { height: 330 });

  await graph.getByRole('option', { name: 'repo-a', exact: true }).click();
  await graph.getByText('Final merge of dev into main').waitFor();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1500);
  await camera.graph('submodule', { height: 330 });
}
