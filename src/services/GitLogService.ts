import type { LogOutputChannel } from 'vscode';
import { GitExecutor } from './GitExecutor.js';
import { parseCommitLine, parseBranchLine, parseBranchRefName, parseStashBaseHash } from '../utils/gitParsers.js';
import { readHeadHash } from '../utils/gitQueries.js';
import { isObjectName } from '../utils/gitValidation.js';
import { type Result, ok } from '../../shared/errors.js';
import type { Author, Commit, Branch, GraphFilters } from '../../shared/types.js';

export interface CommitsResult {
  commits: Commit[];
  totalLoadedWithoutFilter?: number;
}

// Git format placeholder %x00 outputs a null byte - used as field separator
const LOG_FORMAT = '%H%x00%h%x00%P%x00%an%x00%ae%x00%at%x00%ct%x00%s%x00%D';

/**
 * How deep `getCommitPosition` searches the log stream before giving up.
 * Keeps the hash-only listing bounded on enormous repositories.
 */
const COMMIT_POSITION_SEARCH_CAP = 100_000;

/** Commits from a `LOG_FORMAT` listing, skipping lines that do not parse. */
function parseLogOutput(stdout: string): Commit[] {
  const commits: Commit[] = [];
  for (const line of stdout.trim().split('\n')) {
    if (!line) continue;
    const parsed = parseCommitLine(line);
    if (parsed) commits.push(parsed);
  }
  return commits;
}

/**
 * 0-based index of the line exactly equal to `hash` in a newline-separated
 * hash listing (-1 when absent), and how many lines were scanned — the whole
 * listing when absent.
 *
 * Scans the buffer with a cursor rather than `split('\n').indexOf(...)`: the
 * listing runs to `COMMIT_POSITION_SEARCH_CAP` lines, and splitting it would
 * allocate that many separate strings just to find one index.
 */
function locateHashLine(stdout: string, hash: string): { index: number; linesScanned: number } {
  let lineStart = 0;
  let linesScanned = 0;

  while (lineStart < stdout.length) {
    let lineEnd = stdout.indexOf('\n', lineStart);
    if (lineEnd === -1) lineEnd = stdout.length;

    if (lineEnd - lineStart === hash.length && stdout.startsWith(hash, lineStart)) {
      return { index: linesScanned, linesScanned: linesScanned + 1 };
    }

    lineStart = lineEnd + 1;
    linesScanned++;
  }

  return { index: -1, linesScanned };
}

export class GitLogService {
  private executor: GitExecutor;
  /**
   * Stash base commits for the load in progress, or null when they must be
   * re-resolved. Every page of one load has to walk the same revisions — a set
   * that changed between pages would shift the `--skip` offsets under the user.
   *
   * The in-flight promise is held rather than the resolved array so callers that
   * start together — a page load and the `getAuthors`/`getCommitPosition` query
   * beside it — coalesce onto one `git stash list` instead of racing to spawn
   * their own.
   */
  private stashBaseHashes: Promise<string[]> | null = null;

  constructor(
    private readonly workspacePath: string,
    private readonly log: LogOutputChannel
  ) {
    this.executor = new GitExecutor(log);
  }

  /**
   * A freshly initialized repository has a symbolic HEAD but no commit yet.
   * `git log HEAD` normally exits with "bad revision 'HEAD'" in that state;
   * `--ignore-missing` ignores that missing revision so callers can treat it
   * as an empty history. HEAD still resolves normally when it exists (for
   * example, detached HEAD). Omit this for an explicitly requested branch
   * name so a genuinely missing branch still surfaces as an error.
   */
  private ignoreMissingHeadArgs(branches?: string[]): string[] {
    return branches?.length ? [] : ['--ignore-missing'];
  }

  /**
   * Revisions walked when the user has not filtered to specific branches.
   * Show user-facing Git history only. `--all` also includes tool-owned
   * namespaces such as refs/jj/keep/*, which can surface internal commits as
   * blank side branches in the graph. HEAD is listed explicitly so a detached
   * checkout remains visible even when no branch/tag names it. Stashes are
   * fetched separately.
   */
  private defaultRevisionArgs(): string[] {
    return ['HEAD', '--branches', '--remotes', '--tags'];
  }

  /**
   * The commits each stash was taken on top of (`git stash list` first parents),
   * resolved at most once per graph load — see `getCommits`.
   *
   * A stash's base commit can be reachable through `refs/stash` and nothing else:
   * once the branch it was taken from moves away (rebase, reset, amend) and no
   * remaining branch, tag or remote-tracking ref reaches that commit, it falls out
   * of `defaultRevisionArgs`'s walk. The stash row is then unplaceable in the graph
   * — it is drawn against its parent commit — so the stash silently disappears
   * along with the original branch path it belonged to. Listing the bases as
   * explicit revisions keeps that path visible for as long as the stash exists.
   *
   * Only the first parent is a real history commit; a stash's other two parents are
   * its internal index and untracked-file snapshots, which are not part of history.
   *
   * A failure here degrades to "no extra revisions" rather than propagating: an
   * unreadable stash reflog must never take the whole graph down with it. Stale
   * hashes are equally harmless, because the default walk carries `--ignore-missing`.
   */
  private getStashBaseHashes(): Promise<string[]> {
    this.stashBaseHashes ??= this.fetchStashBaseHashes();
    return this.stashBaseHashes;
  }

  private async fetchStashBaseHashes(): Promise<string[]> {
    const result = await this.executor.execute({
      args: ['stash', 'list', '--format=%P'],
      cwd: this.workspacePath,
    });
    if (!result.success) return [];

    const bases = new Set<string>();
    for (const line of result.value.stdout.trim().split('\n')) {
      const base = parseStashBaseHash(line);
      if (base) bases.add(base);
    }
    return [...bases];
  }

  /**
   * Build the shared `git log` argument list used by every query that must
   * walk the exact same commit stream as the paginated graph (`getCommits`,
   * `getCommitPosition`). Keeping the ordering/filter arguments in one place
   * guarantees positions computed by one query match the other's pagination.
   *
   * The stash base revisions are resolved *here* rather than passed in, so a
   * caller cannot accidentally walk a narrower stream than the graph does —
   * that mismatch would make "Go to HEAD" scroll to the wrong row.
   */
  private async buildLogArgs(
    format: string,
    filters?: Partial<GraphFilters>,
    options: { decorate: boolean } = { decorate: true }
  ): Promise<string[]> {
    const maxCount = filters?.maxCount ?? 500;
    const args = ['log', ...this.ignoreMissingHeadArgs(filters?.branches)];

    if (filters?.skip && filters.skip > 0) {
      args.push(`--skip=${filters.skip}`);
    }
    args.push(`--max-count=${maxCount}`, `--format=${format}`);
    if (options.decorate) {
      // Ask for fully-qualified ref names in %D (refs/heads/x, refs/remotes/origin/x).
      // The short form is ambiguous — "team/feature" could be a local branch or the
      // branch "feature" on a remote named "team" — and it also varies with the user's
      // `log.decorate` config. Qualified names remove the guesswork entirely.
      args.push('--decorate=full');
    }
    args.push('--date-order');

    // Author filtering is handled client-side (visibility filter) — never pass --author to git.
    // This ensures the frontend has full commit ancestry for topology computation.

    if (filters?.afterDate) {
      args.push(`--after=${filters.afterDate}`);
    }
    if (filters?.beforeDate) {
      args.push(`--before=${filters.beforeDate}`);
    }

    // Add branch filter(s) or default ref namespaces after options so refs are parsed as revisions.
    // An explicit branch filter is the user narrowing the graph to chosen refs, so it is not
    // widened with stash bases — commits reachable only from a stash are outside what they asked for.
    if (filters?.branches && filters.branches.length > 0) {
      args.push(...filters.branches);
    } else {
      args.push(...this.defaultRevisionArgs(), ...(await this.getStashBaseHashes()));
    }

    // Separate revisions from paths to avoid ambiguous argument errors
    args.push('--');
    return args;
  }

  async getCommits(filters?: Partial<GraphFilters>): Promise<Result<CommitsResult>> {
    this.log.info('Fetching commits');
    // A load starting from the top re-resolves the stash bases; the `--skip` pages
    // that follow it — and any position/author query alongside them — reuse that set,
    // so one `git stash list` runs per load instead of one per page.
    if (!filters?.skip) this.stashBaseHashes = null;
    const args = await this.buildLogArgs(LOG_FORMAT, filters);

    const result = await this.executor.execute({
      args,
      cwd: this.workspacePath,
    });

    if (!result.success) {
      return result;
    }

    const commits = parseLogOutput(result.value.stdout);
    const hasFilter = !!(filters?.branches?.length || filters?.afterDate || filters?.beforeDate);
    return ok({
      commits,
      totalLoadedWithoutFilter: hasFilter ? undefined : commits.length,
    });
  }

  /**
   * The given commits, each formatted and decorated exactly like a `getCommits`
   * row, regardless of any filter (GH #214: a navigation target outside the
   * filtered stream). Hashes that are not valid object names or no longer exist
   * are left out rather than failing the call; only git itself failing is an
   * error, so a caller can tell "gone" apart from "could not be read".
   *
   * One `git log --no-walk` covers the batch; `--ignore-missing` makes git skip
   * a name that no longer resolves (rebased away, gc'd) instead of refusing the
   * whole batch over it.
   */
  async getCommitsByHash(hashes: readonly string[]): Promise<Result<Commit[]>> {
    const valid = hashes.filter(isObjectName);
    if (valid.length === 0) return ok([]);
    const result = await this.executor.execute({
      args: ['log', '--no-walk', '--ignore-missing', `--format=${LOG_FORMAT}`, '--decorate=full', ...valid, '--'],
      cwd: this.workspacePath,
    });
    if (!result.success) return result;
    return ok(parseLogOutput(result.value.stdout));
  }

  /** Full hash of the commit HEAD points at. Fails on an unborn branch (fresh repo). */
  async getHeadCommitHash(): Promise<Result<string>> {
    return readHeadHash(this.executor, this.workspacePath);
  }

  /**
   * 0-based position of `hash` in the same ordered log stream `getCommits`
   * paginates through (hash-only listing, so this stays cheap even for large
   * repositories). Returns -1 when the commit is not in the stream — filtered
   * out by branch/date filters — and null when the listing reached the search
   * cap without finding it: the commit may still be in the stream, deeper, so
   * the caller must not treat it as outside the filters.
   *
   * This walks the whole history, so callers should reach for it only when the
   * commit's position is not already known client-side.
   */
  async getCommitPosition(hash: string, filters?: Partial<GraphFilters>): Promise<Result<number | null>> {
    this.log.info('Locating commit position in log stream');
    // No decoration: the %H format emits no ref names for it to appear in.
    const args = await this.buildLogArgs(
      '%H',
      { ...filters, maxCount: COMMIT_POSITION_SEARCH_CAP, skip: 0 },
      { decorate: false }
    );

    const result = await this.executor.execute({
      args,
      cwd: this.workspacePath,
    });

    if (!result.success) {
      return result;
    }

    const { index, linesScanned } = locateHashLine(result.value.stdout, hash);
    if (index < 0 && linesScanned >= COMMIT_POSITION_SEARCH_CAP) return ok(null);
    return ok(index);
  }

  async getAuthors(): Promise<Result<Author[]>> {
    this.log.info('Fetching authors');
    // Same revision set as the graph, stash bases included — otherwise a commit
    // visible only because a stash holds it has an author the filter never offers.
    const result = await this.executor.execute({
      args: [
        'log',
        ...this.ignoreMissingHeadArgs(),
        ...this.defaultRevisionArgs(),
        ...(await this.getStashBaseHashes()),
        '--format=%an%x00%ae',
      ],
      cwd: this.workspacePath,
    });

    if (!result.success) {
      return result;
    }

    const lines = result.value.stdout.trim().split('\n').filter(Boolean);
    const authorsByEmail = new Map<string, string>();

    for (const line of lines) {
      const sepIndex = line.indexOf('\0');
      if (sepIndex === -1) continue;
      const name = line.substring(0, sepIndex);
      const email = line.substring(sepIndex + 1);
      if (!authorsByEmail.has(email)) {
        authorsByEmail.set(email, name);
      }
    }

    const authors: Author[] = Array.from(authorsByEmail, ([email, name]) => ({ name, email }));
    authors.sort((a, b) => a.name.localeCompare(b.name));
    return ok(authors);
  }

  /**
   * The email commits in this repository are authored as (`git config user.email`,
   * local config first). Unset is not an error — it answers `null` — since this
   * only drives the Filter panel's "Me" shortcut.
   */
  async getCurrentUserEmail(): Promise<Result<string | null>> {
    const result = await this.executor.execute({
      args: ['config', '--get', 'user.email'],
      cwd: this.workspacePath,
    });
    if (!result.success) return ok(null);
    return ok(result.value.stdout.trim() || null);
  }

  async getBranches(): Promise<Result<Branch[]>> {
    this.log.info('Fetching branches');
    // Use null byte separators for reliable parsing
    const result = await this.executor.execute({
      // `%(refname)` (not `:short`) so local branches with slashes are never
      // mistaken for `<remote>/<branch>` — see parseBranchLine.
      args: ['branch', '-a', '--format=%(refname)%00%(HEAD)%00%(objectname)%00%(upstream:short)'],
      cwd: this.workspacePath,
    });

    if (!result.success) {
      return result;
    }

    const lines = result.value.stdout.trim().split('\n').filter(Boolean);
    const branches: Branch[] = [];

    for (const line of lines) {
      const parsed = parseBranchLine(line);
      if (parsed) {
        branches.push(parsed);
      }
    }

    return ok(branches);
  }

  /** Every local and remote branch whose history contains `hash`. */
  async getContainingBranches(hash: string): Promise<Result<string[]>> {
    const result = await this.executor.execute({
      // `%(refname)` (not `:short`) so a local branch with a slash is never read
      // as `<remote>/<branch>` — see parseBranchRefName.
      args: ['branch', '-a', '--contains', hash, '--format=%(refname)'],
      cwd: this.workspacePath,
    });

    if (!result.success) {
      return result;
    }

    return ok(
      result.value.stdout
        .split('\n')
        .map(parseBranchRefName)
        .filter((name): name is string => name !== null),
    );
  }

  /**
   * The full hash a ref currently points at, or `null` when it cannot be
   * resolved — deleted, or never born.
   *
   * Answers a plain value rather than a `Result` because both outcomes are
   * ordinary here: "gone" is an answer the stale-dialog check acts on, not a
   * failure to report.
   */
  async resolveRefHash(ref: string): Promise<string | null> {
    const result = await this.executor.execute({
      args: ['rev-parse', '--verify', `${ref}^{commit}`],
      cwd: this.workspacePath,
    });
    if (!result.success) return null;
    const hash = result.value.stdout.trim();
    return hash.length > 0 ? hash : null;
  }

  async getCurrentBranch(): Promise<Result<string>> {
    this.log.info('Getting current branch');
    const result = await this.executor.execute({
      args: ['rev-parse', '--abbrev-ref', 'HEAD'],
      cwd: this.workspacePath,
    });

    if (!result.success) {
      return result;
    }

    return ok(result.value.stdout.trim());
  }
}
