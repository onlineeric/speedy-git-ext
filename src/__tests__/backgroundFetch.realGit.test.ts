import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { LogOutputChannel } from 'vscode';
import { GitBranchService } from '../services/GitBranchService.js';

vi.mock('vscode', () => ({
  workspace: { getConfiguration: () => ({ get: (_key: string, fallback: unknown) => fallback }) },
}));

const log = { info: vi.fn(), debug: vi.fn(), warn: vi.fn(), error: vi.fn() } as unknown as LogOutputChannel;

/** Which refs git deletes or moves is git's answer, so it is asked of real git. */
describe('GitBranchService.fetchInBackground against real git', () => {
  let root: string;
  const path = (name: string) => join(root, name);
  const git = (repo: string, ...args: string[]) => execFileSync('git', [
    '-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'protocol.file.allow=always', '-C', path(repo), ...args,
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  const commit = (repo: string, message: string) => git(repo, 'commit', '-q', '--allow-empty', '-m', message);
  const fetchWork = () => new GitBranchService(path('work'), log).fetchInBackground({ keepFetchHead: false });

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'speedy-fetch-'));
    git('', 'init', '-q', '-b', 'main', 'upstream');
    commit('upstream', 'first');
    git('upstream', 'branch', 'gone');
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('prunes origin while keeping unpushed tags and branches the other remotes would overwrite', async () => {
    git('', 'clone', '-q', 'upstream', 'work');
    git('', 'clone', '-q', '--mirror', 'upstream', 'backup');
    git('work', 'config', 'remote.backup.url', path('backup'));
    git('work', 'config', 'remote.backup.fetch', '+refs/*:refs/*');
    git('work', 'config', 'remote.tags.url', path('backup'));
    git('work', 'config', 'remote.tags.fetch', '+refs/tags/*:refs/tags/*');
    git('work', 'config', 'fetch.prune', 'true');
    git('work', 'tag', 'unpushed');
    git('work', 'checkout', '-q', '-b', 'gone');
    commit('work', 'unpushed work');
    const unpushedCommit = git('work', 'rev-parse', 'gone');
    git('work', 'checkout', '-q', 'main');
    git('upstream', 'branch', '-D', 'gone');
    commit('upstream', 'second');

    expect(await fetchWork()).toEqual({ success: true, value: { changed: true } });

    expect(git('work', 'rev-parse', 'origin/main')).toBe(git('upstream', 'rev-parse', 'main'));
    expect(git('work', 'branch', '-r')).not.toContain('origin/gone');
    expect(git('work', 'tag')).toBe('unpushed');
    expect(git('work', 'rev-parse', 'gone')).toBe(unpushedCommit);
  });

  it.each([
    ['fetches an ordinary submodule along', false],
    ['leaves a submodule alone when its unpushed tags would be pruned', true],
  ])('%s', async (_case, writesTags) => {
    git('', 'init', '-q', '-b', 'main', 'library');
    commit('library', 'first');
    git('upstream', 'submodule', '--quiet', 'add', path('library'), 'mod');
    git('upstream', 'commit', '-q', '-m', 'add submodule');
    git('', 'clone', '-q', '--recurse-submodules', 'upstream', 'work');
    git('work/mod', 'config', 'protocol.file.allow', 'always');
    if (writesTags) git('work/mod', 'config', '--add', 'remote.origin.fetch', '+refs/tags/*:refs/tags/*');
    git('work/mod', 'tag', 'unpushed');
    commit('library', 'second');
    git('upstream/mod', 'pull', '-q', 'origin', 'main');
    git('upstream', 'commit', '-q', '-a', '-m', 'move submodule');

    expect((await fetchWork()).success).toBe(true);

    expect(git('work', 'rev-parse', 'origin/main')).toBe(git('upstream', 'rev-parse', 'main'));
    expect(git('work/mod', 'tag')).toBe('unpushed');
    const isSubmoduleCurrent = git('work/mod', 'rev-parse', 'origin/main') === git('library', 'rev-parse', 'main');
    expect(isSubmoduleCurrent).toBe(!writesTags);
  });
});
