import { setTheme } from '../lib/actions.mjs';
import { openInteractiveRebase } from './interactive-rebase.mjs';

export { prepare } from './interactive-rebase.mjs';
export const editor = { width: 1100, height: 720 };

/** The README's rebase screenshot. Separate from `readme.mjs` because it needs its own commits. */
export default async function readmeRebase({ page, graph, camera }) {
  await setTheme(page, 'Dark Modern');
  await openInteractiveRebase(page, graph);
  await camera.graph('rebase');
}
