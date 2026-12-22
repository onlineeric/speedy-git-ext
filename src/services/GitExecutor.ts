import { spawn } from 'child_process';
import type { LogOutputChannel } from 'vscode';
import { GitError, type Result, ok, err } from '../../shared/errors.js';
import { gitCommandTimeoutDelayMs, gitCommandTimeoutSeconds, gitTimeoutMessage } from './gitCommandTimeout.js';

export interface GitExecOptions {
  args: string[];
  cwd: string;
  env?: Record<string, string>;
  /** Optional cancellation signal. When aborted, the spawned process is killed
   *  and the executor resolves with a `'CANCELLED'` GitError. If the signal is
   *  already aborted at call time, the executor short-circuits without spawning.
   *  Added for 042-compare-refs (FR-025b). */
  abortSignal?: AbortSignal;
  /** Optional data to write to the process's stdin (then closed). Used by
   *  `git cat-file --batch`, which reads object names from stdin
   *  (047-signing-verification). */
  stdin?: string;
  /** Run without the terminal this process may have inherited (`code .` from a
   *  shell), so a child such as ssh cannot prompt there. */
  detachFromTerminal?: boolean;
}

export interface GitExecResult {
  stdout: string;
  stderr: string;
}

export interface GitExecRawResult {
  /** Raw, undecoded stdout bytes — required for byte-accurate parsing of
   *  `git cat-file --batch` output, whose object sizes are byte counts. */
  stdout: Buffer;
  stderr: string;
}

/**
 * The environment every git spawn inherits, built once per extension host rather
 * than per command — `process.env` is host-backed, and copying its ~60 entries on
 * each of the ten-odd spawns a repo load makes is pure waste. A caller's own `env`
 * is layered on top at spawn time, so an override still wins.
 */
const BASE_GIT_ENV: NodeJS.ProcessEnv = { ...process.env, GIT_EDITOR: 'true' };

export class GitExecutor {
  constructor(private readonly log: LogOutputChannel) {}

  async execute(options: GitExecOptions): Promise<Result<GitExecResult>> {
    const result = await this.run(options);
    if (!result.success) return result;
    return ok({ stdout: result.value.stdout.toString(), stderr: result.value.stderr });
  }

  /** Like {@link execute} but resolves with raw stdout bytes (no UTF-8 decode),
   *  so callers can slice by byte offset (e.g. `git cat-file --batch`). */
  async executeRaw(options: GitExecOptions): Promise<Result<GitExecRawResult>> {
    return this.run(options);
  }

  private async run(options: GitExecOptions): Promise<Result<GitExecRawResult>> {
    const { args, cwd, env, abortSignal, stdin, detachFromTerminal } = options;
    // Read per command, so a changed setting applies to the very next one.
    const timeoutSeconds = gitCommandTimeoutSeconds();
    const timeoutDelayMs = gitCommandTimeoutDelayMs(timeoutSeconds);
    const cmdString = `git ${args.join(' ')}`;

    if (abortSignal?.aborted) {
      this.log.debug(`Skipping aborted command: ${cmdString}`);
      return err(new GitError('Cancelled', 'CANCELLED', cmdString));
    }

    this.log.debug(`Executing: ${cmdString}`);
    const startTime = Date.now();

    // Nothing here is attached to a terminal, so any git command that would open
    // an editor (`merge`/`revert`/`cherry-pick`/`rebase --continue`, `commit`,
    // `tag -a`, `pull --no-rebase`) blocks until the timeout kills it (or forever, with no timeout) and
    // surfaces as `TIMEOUT` rather than as a finished operation. That is a property
    // of how this extension spawns git, not of any one subcommand, so the
    // no-op editor is the default for every spawn. Caller `env` is spread after it,
    // so a command that genuinely needs an editor — the interactive rebase's
    // sequence and message scripts — still overrides it.
    const spawnEnv = env ? { ...BASE_GIT_ENV, ...env } : BASE_GIT_ENV;

    // Starts a new session. Not on Windows, where it would open a console window instead.
    const detached = detachFromTerminal === true && process.platform !== 'win32';

    return new Promise((resolve) => {
      const gitProcess = spawn('git', args, {
        cwd,
        stdio: ['pipe', 'pipe', 'pipe'],
        env: spawnEnv,
        detached,
      });

      const stopProcess = () => {
        if (detached && gitProcess.pid !== undefined) {
          try {
            // The whole group: `git fetch --all` runs one child fetch per remote, and
            // those outlive their parent and go on writing refs.
            process.kill(-gitProcess.pid);
            return;
          } catch {
            // The group is already gone.
          }
        }
        gitProcess.kill();
      };

      const stdoutChunks: Buffer[] = [];
      let stderr = '';
      let resolved = false;

      const onAbort = () => {
        stopProcess();
        safeResolve(err(new GitError('Cancelled', 'CANCELLED', cmdString)));
      };

      const safeResolve = (result: Result<GitExecRawResult>) => {
        if (resolved) return;
        resolved = true;
        clearTimeout(timeoutId);
        if (abortSignal) abortSignal.removeEventListener('abort', onAbort);
        resolve(result);
      };

      if (abortSignal) abortSignal.addEventListener('abort', onAbort, { once: true });

      const timeoutId =
        timeoutDelayMs === undefined
          ? undefined
          : setTimeout(() => {
              stopProcess();
              this.log.error(`Git command timed out after ${timeoutSeconds}s: ${cmdString}`);
              safeResolve(err(new GitError(gitTimeoutMessage(timeoutSeconds), 'TIMEOUT', cmdString)));
            }, timeoutDelayMs);

      gitProcess.stdout?.on('data', (data: Buffer) => {
        stdoutChunks.push(data);
      });

      gitProcess.stderr?.on('data', (data: Buffer) => {
        stderr += data.toString();
      });

      gitProcess.on('close',(code) => {
        const elapsed = Date.now() - startTime;
        const stdout = Buffer.concat(stdoutChunks);
        if (code !== 0) {
          const stderrText = stderr.trim();
          const stdoutText = stdout.toString().trim();
          const outputText = stderrText || stdoutText;
          this.log.info(`Git command exited with non-zero code: ${cmdString} — output: ${outputText}`);
          if (outputText.includes('not a git repository')) {
            safeResolve(
              err(
                new GitError(
                  'Not a git repository',
                  'NOT_A_REPOSITORY',
                  cmdString,
                  outputText
                )
              )
            );
          } else {
            safeResolve(
              err(
                new GitError(
                  outputText || `Git command failed with code ${code}`,
                  'COMMAND_FAILED',
                  cmdString,
                  outputText
                )
              )
            );
          }
        } else {
          this.log.debug(`Git command completed in ${elapsed}ms`);
          safeResolve(ok({ stdout, stderr }));
        }
      });

      gitProcess.on('error',(error) => {
        this.log.error(`Git command error: ${cmdString} — ${error.message}`);
        safeResolve(
          err(
            new GitError(
              error.message,
              'UNKNOWN',
              cmdString
            )
          )
        );
      });

      if (stdin !== undefined) {
        gitProcess.stdin?.write(stdin);
        gitProcess.stdin?.end();
      }
    });
  }
}
