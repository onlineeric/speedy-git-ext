/** Manage remotes: the list with two remotes, adding, changing and removing one. */
import { dialog } from '../lib/actions.mjs';

const HOST = 'https://git.example.com';

export const editor = { width: 1400, height: 860 };

/** Addresses that read like real ones. They lead nowhere, so nothing is fetched. */
export function prepare(repo) {
  repo.git('remote', 'set-url', 'origin', `${HOST}/shop/test-repo.git`);
  repo.git('remote', 'add', 'alice', `${HOST}/alice/test-repo.git`);
}

export default async function manageRemotes({ graph, camera }) {
  await graph.getByTitle('Manage remotes').click();
  await camera.around('list', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Edit' }).first().click();
  await camera.around('edit', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Cancel' }).click();
  await dialog(graph).getByRole('button', { name: 'Add Remote...' }).click();
  await dialog(graph).getByPlaceholder('origin').fill('bob');
  await dialog(graph).getByPlaceholder(/^https/).fill(`${HOST}/bob/test-repo.git`);
  await camera.around('add', dialog(graph));
  await dialog(graph).getByRole('button', { name: 'Cancel' }).click();
  await dialog(graph).getByRole('button', { name: 'Remove' }).last().click();
  await graph.getByText('Remove Remote', { exact: true }).waitFor();
  await camera.around('remove', graph.getByRole('alertdialog').or(graph.getByRole('dialog')).last());
}
