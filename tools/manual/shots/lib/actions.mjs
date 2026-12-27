/** What a reader of the manual does in the graph. Commits are named by their subject. */

export function commit(graph, subject) {
  return graph.getByText(subject, { exact: true }).first();
}

/** A branch, tag or stash badge, by its visible text. A pushed branch also has a hidden "synced to 1 remote". */
export function badge(graph, text) {
  return graph.locator('span', { hasText: new RegExp(`^${escapeRegExp(text)}(synced to .*)?$`) }).first();
}

export async function openMenu(graph, target) {
  await target.click({ button: 'right' });
  await graph.getByRole('menu').first().waitFor();
}

/** Choose a command, going through submenus: `chooseCommand(graph, 'Copy', 'Copy Short Hash')`. */
export async function chooseCommand(graph, ...labels) {
  for (const label of labels) {
    await graph.getByRole('menuitem', { name: label, exact: true }).last().click();
  }
}

/** Show a column that is hidden by default, through the View dialog. */
export async function showColumn(page, graph, label) {
  await graph.getByTitle('Commit list settings').click();
  await graph.getByRole('button', { name: `Drag to reorder ${label}` }).locator('..').getByRole('checkbox').check();
  await page.keyboard.press('Escape');
  await dialog(graph).waitFor({ state: 'detached' });
}

export function dialog(graph) {
  return graph.locator('[role=dialog], [role=alertdialog]').last();
}

/** Close whatever is open, one layer at a time. */
export async function dismiss(page, graph) {
  const layers = graph.locator('[role=menu], [role=dialog], [role=alertdialog]');
  for (let i = 0; i < 5 && (await layers.count()) > 0; i++) {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
  }
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
