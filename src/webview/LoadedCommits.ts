import type { Commit, GraphFilters } from '../../shared/types.js';

/** The filters git applies. Author and text filters hide rows in the webview and never change the stream. */
type StreamFilters = Partial<Pick<GraphFilters, 'branches' | 'afterDate' | 'beforeDate'>>;

interface LoadedCommit {
  hash: string;
  /** The ref badges it was sent with, so a moved branch counts as a change. */
  refs: string;
}

function streamKey({ branches, afterDate, beforeDate }: StreamFilters): string {
  return JSON.stringify([branches ?? [], afterDate ?? '', beforeDate ?? '']);
}

function toLoadedCommit(commit: Commit): LoadedCommit {
  return {
    hash: commit.hash,
    refs: commit.refs.map((ref) => `${ref.type}:${ref.remote ?? ''}/${ref.name}`).join(','),
  };
}

/**
 * What this tab's graph has loaded so far, across every page. A refresh reads it
 * to reload that many commits (never just the first page, which would throw away
 * the user's place) and to tell whether anything changed.
 */
export class LoadedCommits {
  private stream = '';
  private commits: LoadedCommit[] = [];

  /** How many commits are loaded for these filters; 0 when the graph shows another stream. */
  count(filters: StreamFilters): number {
    return streamKey(filters) === this.stream ? this.commits.length : 0;
  }

  /** The graph now shows exactly these commits. */
  replace(filters: StreamFilters, commits: Commit[]): void {
    this.stream = streamKey(filters);
    this.commits = commits.map(toLoadedCommit);
  }

  /** A further page, starting at `skip`. Ignored when it belongs to another stream. */
  append(filters: StreamFilters, skip: number, commits: Commit[]): void {
    if (skip > this.count(filters)) return;
    this.commits = [...this.commits.slice(0, skip), ...commits.map(toLoadedCommit)];
  }

  equals(filters: StreamFilters, commits: Commit[]): boolean {
    if (this.count(filters) !== commits.length || streamKey(filters) !== this.stream) return false;
    return commits.every((commit, index) => {
      const { hash, refs } = toLoadedCommit(commit);
      return this.commits[index].hash === hash && this.commits[index].refs === refs;
    });
  }

  /**
   * New commits push the oldest loaded ones past the end of a same-sized reload.
   * Answers how many may be missing, and the last hash that must still be there;
   * null when nothing was pushed out.
   */
  pushedOutBy(reloaded: Commit[]): { count: number; lastHash: string } | null {
    const lastHash = this.commits.at(-1)?.hash;
    if (!lastHash || reloaded.some((commit) => commit.hash === lastHash)) return null;
    const known = new Set(this.commits.map((commit) => commit.hash));
    const count = reloaded.filter((commit) => !known.has(commit.hash)).length;
    return count > 0 ? { count, lastHash } : null;
  }

  clear(): void {
    this.stream = '';
    this.commits = [];
  }
}
