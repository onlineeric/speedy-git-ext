/** The Compare panel: choosing the two sides, the result, and comparing from a menu. */
import { badge, chooseCommand, dismiss, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 820 };

export default async function compare({ page, graph, camera }) {
  const choose = async (side, name) => {
    await graph.getByTitle(new RegExp(`^${side}: `)).first().click();
    await graph.getByPlaceholder(/^Type a ref/).fill(name);
    await page.waitForTimeout(300);
    await page.keyboard.press('Tab'); // Moves to the first match.
    await page.keyboard.press('Enter');
  };

  await graph.getByTitle(/^Compare refs/).click();
  await graph.getByTitle(/^Base: /).first().click();
  await camera.graph('list', { height: 470 });
  await page.keyboard.press('Escape');
  await openPanel(graph);

  await choose('Base', 'main');
  await choose('Target', 'feature/checkout-flow');
  await camera.graph('panel', { height: 130 });
  await graph.getByRole('button', { name: 'Compare', exact: true }).last().click();
  await graph.getByText(/files? changed/).waitFor();
  await page.mouse.move(0, 0);
  await camera.graph('result');

  await openMenu(graph, badge(graph, 'v1.1.0'));
  await chooseCommand(graph, 'Set as Compare Base');
  await openMenu(graph, badge(graph, 'release/1.1'));
  await camera.menu('menu');
  await dismiss(page, graph);
}

/** Escape in the list may close the panel as well. */
async function openPanel(graph) {
  if ((await graph.getByTitle(/^Base: /).count()) === 0) {
    await graph.getByTitle(/^Compare refs/).click();
  }
}
