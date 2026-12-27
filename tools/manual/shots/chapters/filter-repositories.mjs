/** The first dropdown: the repositories in the open folder. */
export const editor = { width: 1240, height: 760 };

export default async function filterRepositories({ page, graph, camera }) {
  const repositories = graph.getByRole('button', { name: 'Select repository' });
  await repositories.click();
  await camera.graph('list', { height: 330 });

  await graph.getByRole('option', { name: 'user-docs', exact: true }).click();
  await graph.getByText('Add contact page').waitFor();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1500);
  await camera.graph('switched', { height: 330 });
}
