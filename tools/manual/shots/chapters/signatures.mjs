/** Signatures: the Signature column, and a commit for each kind of result. */
import { execFileSync } from 'node:child_process';
import { bob, david } from '../../demo/people.mjs';
import { commit, showColumn } from '../lib/actions.mjs';

const TRUSTED = 'Document newsletter settings';
const UNKNOWN = 'Add gift card balance check';
const CHANGED = 'Update shipping rates';
const BRANCH = 'feature/gift-cards';

export const editor = { width: 1400, height: 820 };

/** Bob signs with a key that Alice has not listed, and David's commit was changed after signing. */
export function prepare(repo) {
  const key = '/home/demo/unknown-key';
  execFileSync('ssh-keygen', ['-q', '-t', 'ed25519', '-N', '', '-C', bob.email, '-f', key]);
  repo.commitTo(BRANCH, { by: bob, hoursAgo: 2, message: UNKNOWN, signingKey: `${key}.pub` });

  const signed = repo.commitTo(BRANCH, { by: { ...david, signs: true }, hoursAgo: 1, message: 'Update rates' });
  const changed = `${repo.git('cat-file', 'commit', signed).replace(/Update rates$/, CHANGED)}\n`;
  const hash = execFileSync('git', ['hash-object', '-t', 'commit', '-w', '--stdin'], { cwd: repo.path, input: changed });
  repo.git('update-ref', `refs/heads/${BRANCH}`, hash.toString().trim());
}

export default async function signatures({ page, graph, camera }) {
  await showColumn(page, graph, 'Signature');
  await graph.getByLabel('Bad signature').first().waitFor();
  await graph.getByLabel('Verified signature').first().waitFor();
  await page.waitForTimeout(1500);
  await camera.graph('column', { height: 440 });

  await graph.locator('body').press('Escape');
  for (const [name, subject, label] of [
    ['verified', TRUSTED, 'Verified'],
    ['unknown', UNKNOWN, /^Signed, signer not/],
    ['bad', CHANGED, 'Bad Signature'],
  ]) {
    await commit(graph, subject).click();
    const section = graph.getByText(label).last();
    await section.waitFor();
    await page.waitForTimeout(400);
    await camera.around(name, graph.locator('section', { hasText: 'Hash:' }), { padding: 0 });
  }
}
