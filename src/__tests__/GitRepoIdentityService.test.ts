import type { LogOutputChannel } from 'vscode';
import { afterAll, beforeAll, describe, it, expect, vi } from 'vitest';
import { GitRepoIdentityService } from '../services/GitRepoIdentityService.js';
import { GitError } from '../../shared/errors.js';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import * as path from 'node:path';
import { normalizeRepoPath, sharesObjectStore } from '../utils/repoIdentity.js';

const mockLog = { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } as unknown as LogOutputChannel;

function stdout(text: string) {
  return { success: true as const, value: { stdout: text, stderr: '' } };
}

describe('GitRepoIdentityService', () => {
  it('asks git for all three directories in one spawn', async () => {
    const service = new GitRepoIdentityService(mockLog);
    const spy = vi.spyOn(service['executor'], 'execute').mockResolvedValue(
      stdout('/repos/a/.git\n/repos/a/.git\n/repos/a\n'),
    );

    const result = await service.resolve('/repos/a');

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith({
      args: ['rev-parse', '--absolute-git-dir', '--git-common-dir', '--show-toplevel'],
      cwd: '/repos/a',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.value).toEqual({
        repoPath: '/repos/a',
        gitDir: '/repos/a/.git',
        commonGitDir: '/repos/a/.git',
        topLevel: '/repos/a',
      });
    }
  });

  it('stores an empty topLevel for a bare repository', async () => {
    const service = new GitRepoIdentityService(mockLog);
    vi.spyOn(service['executor'], 'execute').mockResolvedValue(stdout('/repos/bare.git\n.\n'));

    const result = await service.resolve('/repos/bare.git');
    expect(result.success && result.value.topLevel).toBe('');
  });

  it('caches, so a second resolve spawns nothing', async () => {
    const service = new GitRepoIdentityService(mockLog);
    const spy = vi.spyOn(service['executor'], 'execute').mockResolvedValue(
      stdout('/repos/a/.git\n.git\n/repos/a\n'),
    );

    await service.resolve('/repos/a');
    await service.resolve('/repos/a/');

    expect(spy).toHaveBeenCalledTimes(1);
    expect(service.peek('/repos/a')?.gitDir).toBe('/repos/a/.git');
  });

  it('coalesces concurrent resolves of one path into a single spawn', async () => {
    const service = new GitRepoIdentityService(mockLog);
    const spy = vi.spyOn(service['executor'], 'execute').mockResolvedValue(
      stdout('/repos/a/.git\n.git\n/repos/a\n'),
    );

    const [first, second] = await Promise.all([service.resolve('/repos/a'), service.resolve('/repos/a')]);

    expect(spy).toHaveBeenCalledTimes(1);
    expect(first).toEqual(second);
  });

  it('passes a failure through and caches nothing', async () => {
    const service = new GitRepoIdentityService(mockLog);
    const spy = vi.spyOn(service['executor'], 'execute').mockResolvedValue({
      success: false,
      error: new GitError('Not a git repository', 'NOT_A_REPOSITORY'),
    });

    const result = await service.resolve('/not/a/repo');
    expect(result.success).toBe(false);
    expect(service.peek('/not/a/repo')).toBeNull();

    await service.resolve('/not/a/repo');
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it('rejects an empty path without spawning', async () => {
    const service = new GitRepoIdentityService(mockLog);
    const spy = vi.spyOn(service['executor'], 'execute');

    const result = await service.resolve('');
    expect(result.success).toBe(false);
    expect(spy).not.toHaveBeenCalled();
  });

  it('invalidate drops the cached entry', async () => {
    const service = new GitRepoIdentityService(mockLog);
    const spy = vi.spyOn(service['executor'], 'execute').mockResolvedValue(
      stdout('/repos/a/.git\n.git\n/repos/a\n'),
    );

    await service.resolve('/repos/a');
    service.invalidate('/repos/a');
    await service.resolve('/repos/a');

    expect(spy).toHaveBeenCalledTimes(2);
  });
});

/**
 * Against real git: a mocked answer once encoded the same wrong assumption as
 * the code, so refs went unwatched for nine minor releases with every test green.
 */
describe('GitRepoIdentityService with real repositories', () => {
  let root: string;
  let repo: string;
  let worktree: string;

  const git = (cwd: string, ...args: string[]) => execFileSync('git', args, { cwd, stdio: 'pipe' });
  const identityOf = async (repoPath: string) => {
    const result = await new GitRepoIdentityService(mockLog).resolve(repoPath);
    if (!result.success) throw result.error;
    return result.value;
  };

  beforeAll(() => {
    root = realpathSync(mkdtempSync(path.join(tmpdir(), 'speedy-git-identity-')));
    repo = path.join(root, 'repo');
    worktree = path.join(root, 'worktree');
    mkdirSync(path.join(repo, 'sub'), { recursive: true });
    git(repo, 'init', '-q');
    git(repo, '-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false',
      'commit', '-q', '--allow-empty', '-m', 'first');
    git(repo, 'worktree', 'add', '-q', worktree);
  });

  afterAll(() => rmSync(root, { recursive: true, force: true }));

  it("resolves an ordinary repo's common dir to its .git folder", async () => {
    expect((await identityOf(repo)).commonGitDir).toBe(normalizeRepoPath(path.join(repo, '.git')));
  });

  it('resolves the same common dir from a subfolder', async () => {
    expect((await identityOf(path.join(repo, 'sub'))).commonGitDir).toBe(normalizeRepoPath(path.join(repo, '.git')));
  });

  it('gives a linked worktree its own git dir and the shared object store', async () => {
    const main = await identityOf(repo);
    const linked = await identityOf(worktree);
    expect(linked.gitDir).not.toBe(main.gitDir);
    expect(sharesObjectStore(main, linked)).toBe(true);
  });
});
