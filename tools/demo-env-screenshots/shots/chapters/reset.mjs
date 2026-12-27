/** Reset: the three modes, and the warnings for a hard reset. */
import { commit, dialog, openMenu } from '../lib/actions.mjs';

export const editor = { width: 1240, height: 860 };

export default async function reset({ graph, camera }) {
  await openMenu(graph, commit(graph, 'Send welcome email after sign-up'));
  await graph.getByRole('menuitem', { name: 'Reset Current Branch to Here' }).hover();
  const hard = graph.getByRole('menuitem', { name: /^Hard/ });
  await hard.waitFor();
  await camera.menu('menu');
  await hard.click();
  await camera.around('hard', dialog(graph));
}
