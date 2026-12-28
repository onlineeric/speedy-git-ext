/** Proves the environment works: every kind of input and picture the chapters need. */
import { badge, chooseCommand, commit, dialog, dismiss, openMenu } from '../lib/actions.mjs';

const LATEST = 'Document newsletter settings';

export default async function smoke({ page, graph, camera }) {
  await camera.window('window');

  await commit(graph, LATEST).click();
  await graph.getByText('3 files changed').waitFor();
  await graph.getByText('Verified').first().waitFor();
  await camera.graph('details');
  await graph.getByTitle('Close panel').click();

  await openMenu(graph, badge(graph, 'feature/cart'));
  await camera.menu('branch-menu');
  await dismiss(page, graph);

  // A command that writes to the repository, typed and confirmed like a user would.
  await openMenu(graph, commit(graph, LATEST));
  await chooseCommand(graph, 'Create Tag Here...');
  await dialog(graph).getByRole('textbox').first().fill('v1.2.0');
  await camera.around('create-tag', dialog(graph));
  await dialog(graph).getByRole('button', { name: /^Create/ }).click();
  await badge(graph, 'v1.2.0').waitFor();
  await camera.graph('tag-created', { height: 260 });
}
