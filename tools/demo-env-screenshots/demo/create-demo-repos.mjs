/**
 * Creates the demo repositories shown in the manual, replacing any earlier copy.
 *
 * Commit times are relative to now, so the graph always reads "3h ago", "1d ago".
 * Commit hashes therefore differ between runs: never write one in a shot script.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { alice } from './people.mjs';
import { createTestRepo } from './test-repo.mjs';
import { createUserDocs } from './user-docs.mjs';

const HOME = '/home/demo';
const SERVER = '/srv/git';

for (const dir of [HOME, SERVER]) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

const signing = createSigningKey();
createTestRepo({
  generatedPath: `${process.env.WORK_DIR}/test-repo`,
  path: `${HOME}/projects/test-repo`,
  remotePath: `${SERVER}/test-repo.git`,
  signing,
});
createUserDocs({ path: `${HOME}/projects/user-docs` });

function createSigningKey() {
  const keyPath = `${HOME}/demo-key`;
  const allowedSignersPath = `${HOME}/allowed-signers`;
  execFileSync('ssh-keygen', ['-q', '-t', 'ed25519', '-N', '', '-C', alice.email, '-f', keyPath]);
  const publicKeyPath = `${keyPath}.pub`;
  writeFileSync(allowedSignersPath, `${alice.email} ${readFileSync(publicKeyPath, 'utf8')}`);
  return { publicKeyPath, allowedSignersPath };
}
