/** Branches: creating, renaming and deleting one, also when it is not merged. */
import { bob } from '../../demo/people.mjs';
import { badge, chooseCommand, commit, dialog, dismiss, openMenu } from '../lib/actions.mjs';

const UNMERGED = 'feature/gift-cards';

export const editor = { width: 1240, height: 860 };

/** Git refuses to delete a branch whose commits are nowhere else. */
export function prepare(repo) {
  repo.commitTo(UNMERGED, { by: bob, hoursAgo: 2, message: 'Add gift card balance check' });
}

export default async function branches({ page, graph, camera }) {
  await openMenu(graph, commit(graph, 'Send welcome email after sign-up'));
  await chooseCommand(graph, 'Create Branch Here...');
  await dialog(graph).getByRole('textbox').first().fill('feature/welcome-email');
  await dialog(graph).getByText('Checkout this branch after creating').click();
  await camera.around('create', dialog(graph));
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, 'release/1.1'));
  await camera.menu('menu');
  await chooseCommand(graph, 'Rename Branch...');
  await dialog(graph).getByRole('textbox').first().fill('release/1.1.x');
  await camera.around('rename', dialog(graph));
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, 'release/1.1'));
  await chooseCommand(graph, 'Delete Branch');
  await dialog(graph).getByRole('checkbox').check();
  await camera.around('delete', dialog(graph));
  await dismiss(page, graph);

  await openMenu(graph, badge(graph, UNMERGED));
  await chooseCommand(graph, 'Delete Branch');
  await dialog(graph).getByRole('button', { name: 'Delete', exact: true }).click();
  await graph.getByText('Force Delete Branch', { exact: true }).waitFor();
  await camera.around('force-delete', dialog(graph));
}
