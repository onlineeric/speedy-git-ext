/** The graph: rows and badges, the tooltip of a commit, several selected commits, and a hidden column. */
import { bob } from '../../demo/people.mjs';
import { commit, showColumn } from '../lib/actions.mjs';

export const editor = { width: 1400, height: 820 };

/** A commit written two days before it was rebased, so its two dates differ. */
export function prepare(repo) {
  repo.commitTo('feature/order-export', { by: bob, hoursAgo: 1, authoredHoursAgo: 50, message: 'Export orders as a CSV file' });
}

export default async function graphChapter({ page, graph, camera }) {
  await camera.graph('overview', { height: 560 });

  const row = graph.getByText('Highlight matching words in results').first();
  const { y, height } = await row.boundingBox();
  const middle = y + height / 2;
  const circles = await graph.locator('svg circle').all();
  for (const circle of circles) {
    const box = await circle.boundingBox();
    if (box && Math.abs(box.y + box.height / 2 - middle) < 6) {
      await circle.hover();
      break;
    }
  }
  await graph.getByText('References', { exact: true }).waitFor();
  await page.waitForTimeout(800);
  await camera.graph('tooltip', { height: 780 });
  await page.mouse.move(0, 0);

  await showColumn(page, graph, 'Commit Date');
  await camera.graph('commit-date', { height: 420 });

  for (const subject of ['Add newsletter sign-up form', 'Cache product images for faster loading', 'Improve color contrast on buttons']) {
    await commit(graph, subject).click({ modifiers: ['Control'] });
  }
  await page.mouse.move(0, 0);
  await camera.graph('selection', { height: 480 });
}
