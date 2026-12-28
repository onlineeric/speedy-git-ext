/** What a reader of the manual does in the graph. Commits are named by their subject. */

export function commit(graph, subject) {
  return graph.getByText(subject, { exact: true }).first();
}

/** A branch, tag or stash badge, by its visible text. A pushed branch also has a hidden "synced to 1 remote". */
export function badge(graph, text) {
  return graph.locator('span', { hasText: new RegExp(`^${escapeRegExp(text)}(synced to .*)?$`) }).first();
}

export function uncommittedChangesRow(graph) {
  return graph.getByText(/^Uncommitted Changes/).first();
}

export function toolbarButton(graph, label) {
  return graph.getByRole('button', { name: label, exact: true }).first();
}

export async function openMenu(graph, target) {
  await target.click({ button: 'right' });
  await graph.getByRole('menu').first().waitFor();
}

export async function chooseCommand(graph, label) {
  await graph.getByRole('menuitem', { name: label, exact: true }).last().click();
}

/** Choose what the open Compare panel compares. `role` is `base` or `target`. */
export async function pickRef(graph, role, ref) {
  await graph.getByTitle(new RegExp(`^${role}: `, 'i')).click();
  await graph.getByPlaceholder(/^Type a ref/).fill(ref);
  await graph.locator('.flex-1.truncate.font-mono').getByText(ref, { exact: true }).last().click();
}

/** Switch the editor's color theme, by its name in the theme list. */
export async function setTheme(page, colorTheme) {
  await page.keyboard.press('Control+K');
  await page.keyboard.press('Control+T');
  await page.locator('.quick-input-widget input').first().fill(colorTheme);
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1500);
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
