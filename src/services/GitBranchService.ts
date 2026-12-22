import type { LogOutputChannel } from 'vscode';
import { GitExecutor } from './GitExecutor.js';
import { GitError, type Result, err, ok } from '../../shared/errors.js';
import { validateLocalBranchName, validateRefName } from '../utils/gitValidation.js';
import { mapWorktreeConflictError } from '../utils/worktreeErrors.js';
import { gitErrorDetail, isConflictStderr } from '../utils/gitParsers.js';
import type { MergeState } from '../../shared/types.js';

function isBranchNotFullyMerged(stderr: string | undefined): boolean {
  return stderr?.includes('is not fully merged') ?? false;
}

/**
 * Turns off every way git can ask for credentials: the terminal, an askpass
 * program (empty also stops the fallback to `core.askPass`), Git Credential
 * Manager's window, and ssh's askpass (`SSH_ASKPASS` for OpenSSH before 8.4,
 * which ignores `SSH_ASKPASS_REQUIRE`). ssh also asks on the terminal itself, so
 * this goes with `detachFromTerminal`. Stored credentials still work.
 */
const NO_PROMPT_ENV: Record<string, string> = {
  GIT_TERMINAL_PROMPT: '0',
  GIT_ASKPASS: '',
  GCM_INTERACTIVE: 'never',
  SSH_ASKPASS: '',
  SSH_ASKPASS_REQUIRE: 'never',
};

/**
 * Whether a refspec destination can be a local branch, as a mirror's `refs/*` or
 * `refs/heads/*` can. Fetching there overwrites commits that were never pushed.
 * A name without `refs/` is one too: git stores it under `refs/heads/`.
 */
function mayWriteLocalBranches(destination: string): boolean {
  const [prefix] = destination.split('*');
  return !destination.startsWith('refs/') || prefix.startsWith('refs/heads/') || 'refs/heads/'.startsWith(prefix);
}

export function isCheckoutConflict(error: GitError): boolean {
  return gitErrorDetail(error).includes('would be overwritten by checkout');
}

/**
 * Map git's "branch is already checked out at <path>" refusal (raised when the
 * target branch is held by another worktree) to a readable message naming the
 * conflicting worktree (FR-024 / T042). Returns the original error otherwise.
 */
function mapWorktreeCheckoutError(error: GitError): GitError {
  return mapWorktreeConflictError(
    error,
    (conflictingPath) =>
      `That branch is checked out in another worktree at "${conflictingPath}". Open that worktree's window to work on it, or remove the worktree first.`
  );
}

export class GitBranchService {
  private executor: GitExecutor;

  constructor(
    private readonly workspacePath: string,
    private readonly log: LogOutputChannel
  ) {
    this.executor = new GitExecutor(log);
  }

  async checkout(name: string, remote?: string): Promise<Result<string>> {
    this.log.info(`Checkout branch: ${name}${remote ? ` (remote: ${remote})` : ''}`);
    const nameCheck = validateLocalBranchName(name);
    if (!nameCheck.success) return nameCheck;
    if (remote) {
      const remoteCheck = validateRefName(remote);
      if (!remoteCheck.success) return remoteCheck;
    } else {
      // A stale badge must never resolve to a tag or restore a same-named file.
      const exists = await this.executor.execute({
        args: ['show-ref', '--verify', '--quiet', `refs/heads/${name}`],
        cwd: this.workspacePath,
      });
      if (!exists.success) {
        return err(new GitError(`Could not resolve local branch '${name}'. ${exists.error.message}`,
          exists.error.code, exists.error.command, exists.error.stderr));
      }
    }

    // Explicit tracking creation cannot let checkout.defaultRemote choose a
    // different remote, or overwrite a local branch created since the last load.
    const args = remote
      ? ['checkout', '-b', name, '--track', `refs/remotes/${remote}/${name}`, '--']
      : ['checkout', '--no-guess', name, '--'];
    const result = await this.executor.execute({ args, cwd: this.workspacePath });
    return result.success
      ? ok(`Checked out '${name}'${remote ? ` tracking ${remote}/${name}` : ''}`)
      : err(mapWorktreeCheckoutError(result.error));
  }

  async checkoutCommit(hash: string): Promise<Result<string, GitError>> {
    this.log.info(`Checkout commit: ${hash}`);

    const result = await this.executor.execute({
      args: ['checkout', hash],
      cwd: this.workspacePath,
    });

    if (!result.success) {
      return result;
    }

    return ok(`Checked out commit ${hash}`);
  }

  async fetch(remote?: string, prune?: boolean): Promise<Result<string>> {
    this.log.info(`Fetch remote: ${remote ?? 'all'}${prune ? ' (prune)' : ''}`);
    if (remote) {
      const remoteCheck = validateRefName(remote);
      if (!remoteCheck.success) return remoteCheck;
    }

    const args = ['fetch'];

    if (remote) {
      args.push(remote);
    } else {
      args.push('--all');
    }

    if (prune) {
      args.push('--prune');
    }

    const result = await this.executor.execute({
      args,
      cwd: this.workspacePath,
    });

    if (!result.success) {
      return result;
    }

    return ok('Fetch completed');
  }

  /**
   * Fetch every remote when nobody asked for it, so it must cost the user nothing:
   * git fails instead of asking for credentials, no local tag or branch is pruned
   * or moved, and `FETCH_HEAD` still names what the user last fetched
   * (`keepFetchHead`, which needs `canFetchKeepingFetchHead`).
   *
   * `changed` is false when git reported nothing, which is how it says every ref
   * was already up to date.
   */
  async fetchInBackground(options: { keepFetchHead: boolean }): Promise<Result<{ changed: boolean }>> {
    const localDestinations = await this.fetchDestinationsOutsideRemotes();
    if (localDestinations.some(mayWriteLocalBranches)) {
      this.log.info('Background fetch skipped: a remote is configured to fetch into local branches');
      return ok({ changed: false });
    }
    const prune = localDestinations.length === 0;
    this.log.info(`Fetch remote: all${prune ? ' (prune)' : ''} (background)`);

    // `--no-prune-tags`: with `fetch.pruneTags` set, `--prune` deletes every unpushed tag.
    // `--no-prune`, not just no `--prune`: `fetch.prune` would turn pruning back on.
    const args = ['fetch', '--all', '--no-prune-tags', prune ? '--prune' : '--no-prune'];
    if (options.keepFetchHead) args.push('--no-write-fetch-head');

    const result = await this.executor.execute({
      args,
      cwd: this.workspacePath,
      env: NO_PROMPT_ENV,
      detachFromTerminal: true,
    });
    return result.success ? ok({ changed: result.value.stderr.trim() !== '' }) : result;
  }

  /**
   * Where configured refspecs write outside `refs/remotes/`, such as `refs/tags/*`
   * for `+refs/tags/*:refs/tags/*`. `--prune` deletes whatever the remote lacks
   * there, which includes tags and branches that were never pushed.
   */
  private async fetchDestinationsOutsideRemotes(): Promise<string[]> {
    const result = await this.executor.execute({
      args: ['config', '-z', '--get-regexp', '^remote\\..*\\.fetch$'],
      cwd: this.workspacePath,
    });
    // Git also exits non-zero when no remote has a refspec: nothing is stored.
    if (!result.success) return [];

    // Each entry is `<key>\n<refspec>`; a refspec without `:` stores nothing.
    return result.value.stdout.split('\0')
      .map((entry) => entry.slice(entry.indexOf('\n') + 1).split(':')[1] ?? '')
      .filter((destination) => destination !== '' && !destination.startsWith('refs/remotes/'));
  }

  async fastForwardFromRemote(remote: string, branch: string, setUpstream?: boolean): Promise<Result<string>> {
    this.log.info(`Fast-forward local branch: ${remote}/${branch}${setUpstream ? ' (set upstream)' : ''}`);

    const remoteCheck = validateRefName(remote);
    if (!remoteCheck.success) return remoteCheck;
    const branchCheck = validateLocalBranchName(branch);
    if (!branchCheck.success) return branchCheck;

    const fetchResult = await this.executor.execute({
      args: ['fetch', remote, `${branch}:${branch}`],
      cwd: this.workspacePath,
    });

    if (!fetchResult.success) {
      return fetchResult;
    }

    // Only wire up upstream tracking when the caller asked for it (i.e. a new
    // local branch was just created from a remote-only badge). Skipping this
    // step on established branches preserves any pre-existing upstream config
    // (e.g. a fork workflow where `feature-x` tracks `upstream/feature-x`).
    if (setUpstream) {
      const upstreamResult = await this.executor.execute({
        args: ['branch', `--set-upstream-to=${remote}/${branch}`, branch],
        cwd: this.workspacePath,
      });

      if (!upstreamResult.success) {
        return upstreamResult;
      }
    }

    return ok('Fast-forward completed');
  }

  async createBranch(name: string, startPoint?: string): Promise<Result<string>> {
    this.log.info(`Create branch: ${name}${startPoint ? ` from ${startPoint}` : ''}`);
    const nameCheck = validateLocalBranchName(name);
    if (!nameCheck.success) return nameCheck;
    if (startPoint) {
      const startCheck = validateRefName(startPoint);
      if (!startCheck.success) return startCheck;
    }

    const args = ['branch', nameCheck.value];
    if (startPoint) args.push(startPoint);

    const result = await this.executor.execute({ args, cwd: this.workspacePath });
    if (!result.success) return result;
    return ok(`Created branch '${name}'`);
  }

  async renameBranch(oldName: string, newName: string): Promise<Result<string>> {
    this.log.info(`Rename branch: ${oldName} → ${newName}`);
    const oldCheck = validateRefName(oldName);
    if (!oldCheck.success) return oldCheck;
    const newCheck = validateLocalBranchName(newName);
    if (!newCheck.success) return newCheck;

    const result = await this.executor.execute({
      args: ['branch', '-m', oldName, newCheck.value],
      cwd: this.workspacePath,
    });
    if (!result.success) return result;
    return ok(`Renamed branch '${oldName}' to '${newName}'`);
  }

  async deleteBranch(name: string, force?: boolean): Promise<Result<string>> {
    this.log.info(`Delete branch: ${name}${force ? ' (force)' : ''}`);
    const nameCheck = validateRefName(name);
    if (!nameCheck.success) return nameCheck;

    const result = await this.executor.execute({
      args: ['branch', force ? '-D' : '-d', name],
      cwd: this.workspacePath,
    });
    if (!result.success) {
      if (!force && isBranchNotFullyMerged(result.error.stderr)) {
        return err(
          new GitError(
            `Branch '${name}' is not fully merged and requires force deletion.`,
            'BRANCH_NOT_FULLY_MERGED',
            result.error.command,
            result.error.stderr
          )
        );
      }
      return result;
    }
    return ok(`Deleted branch '${name}'`);
  }

  async deleteRemoteBranch(remote: string, name: string): Promise<Result<string>> {
    this.log.info(`Delete remote branch: ${remote}/${name}`);
    const remoteCheck = validateRefName(remote);
    if (!remoteCheck.success) return remoteCheck;
    const nameCheck = validateRefName(name);
    if (!nameCheck.success) return nameCheck;

    const result = await this.executor.execute({
      args: ['push', remote, '--delete', name],
      cwd: this.workspacePath,
    });
    if (!result.success) return result;
    return ok(`Deleted remote branch '${remote}/${name}'`);
  }

  /**
   * Whether a merge is paused with `MERGE_HEAD` written — the only state
   * `git merge --continue` / `--abort` can act on.
   */
  async getMergeState(): Promise<Result<MergeState>> {
    const result = await this.executor.execute({
      args: ['rev-parse', '--verify', '--quiet', 'MERGE_HEAD'],
      cwd: this.workspacePath,
    });
    return ok(result.success ? 'in-progress' : 'idle');
  }

  /**
   * Merge any commit-ish into the current branch.
   *
   * `ref` is deliberately not "a branch": git merges branches, remote-tracking
   * branches, tags and raw commit hashes through the same command, and the UI
   * offers all four. Nothing here narrows that — see `validateRefName`, which
   * only rejects what git itself would refuse to parse as a ref.
   */
  async merge(ref: string, noFastForward?: boolean, squash?: boolean, noCommit?: boolean): Promise<Result<string>> {
    this.log.info(`Merge: ${ref}${noFastForward ? ' --no-ff' : ''}${squash ? ' --squash' : ''}${noCommit ? ' --no-commit' : ''}`);
    const refCheck = validateRefName(ref);
    if (!refCheck.success) return refCheck;

    const args = ['merge'];
    if (noCommit) {
      args.push('--no-commit', '--no-ff');
    } else if (noFastForward) {
      args.push('--no-ff');
    }
    if (squash) args.push('--squash');
    args.push(ref);

    const result = await this.executor.execute({ args, cwd: this.workspacePath });
    if (!result.success) return this.toMergeError(result.error);
    return ok(`Merged '${ref}' into current branch`);
  }

  /**
   * Classify a failed merge.
   *
   * `MERGE_HEAD` is the discriminator rather than the stderr text, because the
   * two conflict outcomes need different UI: an ordinary conflicted merge parks
   * in git's merge state and is finished with Continue or thrown away with
   * Abort, while a conflicted `--squash` writes no `MERGE_HEAD` at all — for it,
   * `git merge --continue` and `--abort` both fail with "MERGE_HEAD missing",
   * so offering them would be a dead end. The stderr check is only a fallback
   * for the (rare) conflict git reports before writing the file.
   */
  private async toMergeError(error: GitError): Promise<Result<string>> {
    const state = await this.getMergeState();
    if (state.success && state.value === 'in-progress') {
      return err(new GitError(
        'Merge paused due to conflict. Resolve the conflicts in the Source Control panel, then continue or abort the merge.',
        'MERGE_CONFLICT',
        error.command,
        error.stderr
      ));
    }
    if (isConflictStderr(gitErrorDetail(error))) {
      return err(new GitError(
        'Merge stopped due to conflict. Resolve the conflicts in the Source Control panel and commit the result manually — this merge left no MERGE_HEAD behind, so there is no Continue or Abort step.',
        'MERGE_CONFLICT_NO_RECOVERY',
        error.command,
        error.stderr
      ));
    }
    return err(error);
  }

  async continueMerge(): Promise<Result<string>> {
    this.log.info('Continue merge');
    const result = await this.executor.execute({
      args: ['merge', '--continue'],
      cwd: this.workspacePath,
      // The editor `--continue` would open for the prepared merge message is
      // suppressed by `GitExecutor`'s default `GIT_EDITOR`, so the message is
      // accepted unchanged.
    });
    if (!result.success) return this.toMergeError(result.error);
    return ok('Merge continued successfully.');
  }

  async abortMerge(): Promise<Result<string>> {
    this.log.info('Abort merge');
    const result = await this.executor.execute({
      args: ['merge', '--abort'],
      cwd: this.workspacePath,
    });
    if (!result.success) return result;
    return ok('Merge aborted.');
  }
}
