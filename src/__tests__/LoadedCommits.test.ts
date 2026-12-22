import { describe, expect, it } from 'vitest';
import type { Commit } from '../../shared/types.js';
import { LoadedCommits } from '../webview/LoadedCommits.js';

const commits = (...hashes: string[]): Commit[] => hashes.map((hash) => ({ hash, refs: [] }) as unknown as Commit);

describe('LoadedCommits', () => {
  it('counts every page, and starts again at the page that was re-requested', () => {
    const loaded = new LoadedCommits();
    loaded.replace({}, commits('a', 'b'));
    loaded.append({}, 2, commits('c', 'd'));
    expect(loaded.count({})).toBe(4);

    // The webview dropped that page as stale and asked for it again.
    loaded.append({}, 2, commits('c'));
    expect(loaded.equals({}, commits('a', 'b', 'c'))).toBe(true);
  });

  it('keeps streams apart, ignoring filters git never sees', () => {
    const loaded = new LoadedCommits();
    loaded.replace({ branches: ['main'] }, commits('a', 'b'));
    loaded.append({ branches: ['dev'] }, 2, commits('x'));

    expect(loaded.count({ branches: ['main'], authors: ['me'] } as never)).toBe(2);
    expect(loaded.count({ branches: ['dev'] })).toBe(0);
    expect(loaded.equals({ branches: ['dev'] }, commits('a', 'b'))).toBe(false);
  });

  it('answers what new commits pushed past the end of a same-sized reload', () => {
    const loaded = new LoadedCommits();
    loaded.replace({}, commits('a', 'b', 'c'));
    expect(loaded.pushedOutBy(commits('new', 'a', 'b'))).toEqual({ count: 1, lastHash: 'c' });
    expect(loaded.pushedOutBy(commits('a', 'b', 'c'))).toBeNull();
  });
});

describe('LoadedCommits.equals', () => {
  function makeCommit(hash: string, refs: Commit['refs'] = []): Commit {
    return {
      hash,
      abbreviatedHash: hash.slice(0, 7),
      parents: [],
      author: 'Test',
      authorEmail: 'test@example.com',
      authorDate: 0, committerDate: 0,
      subject: `commit ${hash}`,
      refs,
    };
  }

  /** Whether a refresh answering `after` is recognised as what the graph already shows. */
  function isUnchanged(before: Commit[], after: Commit[]): boolean {
    const loaded = new LoadedCommits();
    loaded.replace({}, before);
    return loaded.equals({}, after);
  }

  it('treats an empty history as unchanged once it was sent', () => {
    expect(isUnchanged([], [])).toBe(true);
    expect(new LoadedCommits().equals({}, [])).toBe(false);
  });

  it('sees no change for identical commits with identical refs', () => {
    const refs: Commit['refs'] = [{ name: 'main', type: 'branch' }];
    const a = [makeCommit('aaa', refs), makeCommit('bbb')];
    const b = [makeCommit('aaa', [{ name: 'main', type: 'branch' }]), makeCommit('bbb')];
    expect(isUnchanged(a, b)).toBe(true);
  });

  it('sees a change when commit hashes change', () => {
    const a = [makeCommit('aaa'), makeCommit('bbb')];
    const b = [makeCommit('aaa'), makeCommit('ccc')];
    expect(isUnchanged(a, b)).toBe(false);
  });

  // Regression: creating a new branch (or any ref-only change) must count as
  // a change so the webview receives fresh commits with up-to-date `refs`.
  // Without this, the auto-refresh sends `commits=null` and the new branch
  // label never appears in the graph until a manual refresh.
  it('sees a change when a branch ref is added to a commit (no hash change)', () => {
    const before = [
      makeCommit('aaa', [{ name: 'main', type: 'branch' }]),
      makeCommit('bbb'),
    ];
    const after = [
      makeCommit('aaa', [
        { name: 'main', type: 'branch' },
        { name: 'feature/new', type: 'branch' },
      ]),
      makeCommit('bbb'),
    ];
    expect(isUnchanged(before, after)).toBe(false);
  });

  it('sees a change when a branch ref is removed from a commit', () => {
    const before = [
      makeCommit('aaa', [
        { name: 'main', type: 'branch' },
        { name: 'old-branch', type: 'branch' },
      ]),
    ];
    const after = [makeCommit('aaa', [{ name: 'main', type: 'branch' }])];
    expect(isUnchanged(before, after)).toBe(false);
  });

  it('sees a change when HEAD moves to a different commit (no hash change)', () => {
    const before = [
      makeCommit('aaa', [{ name: 'HEAD', type: 'head' }, { name: 'main', type: 'branch' }]),
      makeCommit('bbb', [{ name: 'feature', type: 'branch' }]),
    ];
    const after = [
      makeCommit('aaa', [{ name: 'main', type: 'branch' }]),
      makeCommit('bbb', [{ name: 'HEAD', type: 'head' }, { name: 'feature', type: 'branch' }]),
    ];
    expect(isUnchanged(before, after)).toBe(false);
  });

  it('sees a change when a tag is added to a commit', () => {
    const before = [makeCommit('aaa', [{ name: 'main', type: 'branch' }])];
    const after = [
      makeCommit('aaa', [
        { name: 'main', type: 'branch' },
        { name: 'v1.0.0', type: 'tag' },
      ]),
    ];
    expect(isUnchanged(before, after)).toBe(false);
  });

  it('distinguishes refs with the same name but different remotes', () => {
    const a = [makeCommit('aaa', [{ name: 'main', type: 'remote', remote: 'origin' }])];
    const b = [makeCommit('aaa', [{ name: 'main', type: 'remote', remote: 'upstream' }])];
    expect(isUnchanged(a, b)).toBe(false);
  });
});
