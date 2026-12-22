import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { useGraphStore } from '../graphStore';
import type { Commit, FileChange, RemoteInfo, StashEntry, WorktreeInfo } from '@shared/types';
import type { InitialDataPayload } from '@shared/messages';

const makeWorktree = (path: string, head: string, overrides: Partial<WorktreeInfo> = {}): WorktreeInfo => ({
  path,
  head,
  branch: `refs/heads/${path.split('/').pop()}`,
  isMain: false,
  isDetached: false,
  isCurrent: false,
  isPrunable: false,
  ...overrides,
});

const makeCommit = (hash: string): Commit => ({
  hash,
  abbreviatedHash: hash.slice(0, 7),
  parents: [],
  author: 'Test User',
  authorEmail: 'test@example.com',
  authorDate: 1000000, committerDate: 1000000,
  subject: `Commit ${hash}`,
  refs: [],
});

const makeInitialDataPayload = (commits: Commit[]): InitialDataPayload => ({
  commits,
  totalLoadedWithoutFilter: commits.length,
  hasMore: false, keepsLoadedPages: false,
  branches: [],
  stashes: [],
  uncommittedChanges: {
    stagedFiles: [],
    unstagedFiles: [],
    conflictFiles: [],
    stagedCount: 0,
    unstagedCount: 0,
    untrackedCount: 0,
  },
  remotes: [],
  authors: [],
  worktrees: [],
  cherryPickState: 'idle',
  rebaseState: 'idle',
  rebaseConflictInfo: null,
  revertState: 'idle',
  mergeState: 'idle',
  errors: [],
});

describe('graphStore — setCommits', () => {
  beforeEach(() => {
    // Reset to initial state before each test
    useGraphStore.setState({
      commits: [],
      totalLoadedWithoutFilter: null,
    });
  });

  it('resets totalLoadedWithoutFilter to null on every setCommits call when it was null', () => {
    useGraphStore.getState().setCommits([makeCommit('abc1234')]);
    expect(useGraphStore.getState().totalLoadedWithoutFilter).toBeNull();
  });

  it('resets totalLoadedWithoutFilter to null on every setCommits call when it had a previous value', () => {
    // Set a non-null value first (simulating what happens after loadMoreCommits)
    useGraphStore.setState({ totalLoadedWithoutFilter: 42 });
    expect(useGraphStore.getState().totalLoadedWithoutFilter).toBe(42);

    // setCommits should unconditionally reset to null
    useGraphStore.getState().setCommits([makeCommit('def5678')]);
    expect(useGraphStore.getState().totalLoadedWithoutFilter).toBeNull();
  });

  it('resets totalLoadedWithoutFilter even when called with an empty commits array', () => {
    useGraphStore.setState({ totalLoadedWithoutFilter: 100 });
    useGraphStore.getState().setCommits([]);
    expect(useGraphStore.getState().totalLoadedWithoutFilter).toBeNull();
  });
});

describe('graphStore — setInitialData', () => {
  beforeEach(() => {
    useGraphStore.setState({
      commits: [],
      branches: [],
      remotes: [],
      stashes: [],
      worktreeList: [],
      worktreeListLoading: false,
      worktreeByHead: new Map(),
      worktreeByBranch: new Map(),
      detachedWorktreesByHead: new Map(),
      uncommittedStagedFiles: [],
      uncommittedUnstagedFiles: [],
      uncommittedConflictFiles: [],
      uncommittedCounts: { stagedCount: 0, unstagedCount: 0, untrackedCount: 0 },
      hasUncommittedChanges: false,
      loading: true,
      isRefreshing: true,
    });
  });

  it('clears loading when initial data arrives', () => {
    useGraphStore.getState().setInitialData(makeInitialDataPayload([makeCommit('abc1234')]));

    expect(useGraphStore.getState().loading).toBe(false);
    expect(useGraphStore.getState().isRefreshing).toBe(false);
  });

  it('retains already-hydrated deferred data when a fast initial payload omits it', () => {
    const stagedFile: FileChange = { path: 'src/file.ts', status: 'modified', stageState: 'staged' };
    const remote: RemoteInfo = { name: 'origin', fetchUrl: 'git@example.com/repo.git', pushUrl: 'git@example.com/repo.git' };
    const stash: StashEntry = {
      index: 0,
      hash: 'stash000',
      parentHash: 'abc1234',
      message: 'WIP',
      date: 1,
      author: 'Test User',
      authorEmail: 'test@example.com',
    };
    const worktree: WorktreeInfo = {
      path: '/repo-wt',
      head: 'abc1234',
      branch: 'feature',
      isMain: false,
      isDetached: false,
      isCurrent: false,
      isPrunable: false,
    };

    useGraphStore.setState({
      remotes: [remote],
      stashes: [stash],
      worktreeList: [worktree],
      worktreeListLoading: false,
      worktreeByHead: new Map([[worktree.head, [worktree]]]),
      worktreeByBranch: new Map([['feature', worktree]]),
      detachedWorktreesByHead: new Map(),
      uncommittedStagedFiles: [stagedFile],
      uncommittedCounts: { stagedCount: 1, unstagedCount: 0, untrackedCount: 0 },
      hasUncommittedChanges: true,
    });

    useGraphStore.getState().setInitialData(makeInitialDataPayload([makeCommit('abc1234')]));

    const after = useGraphStore.getState();
    expect(after.remotes).toEqual([remote]);
    expect(after.stashes).toEqual([stash]);
    expect(after.worktreeList).toEqual([worktree]);
    expect(after.worktreeByHead.get('abc1234')).toEqual([worktree]);
    expect(after.worktreeByBranch.get('feature')).toEqual(worktree);
    expect(after.detachedWorktreesByHead.size).toBe(0);
    expect(after.uncommittedStagedFiles).toEqual([stagedFile]);
    expect(after.uncommittedCounts.stagedCount).toBe(1);
    expect(after.hasUncommittedChanges).toBe(true);
  });

  it('clears deferred repo data when the active parent repo changes', () => {
    useGraphStore.setState({
      activeParentRepoPath: '/old',
      remotes: [{ name: 'origin', fetchUrl: 'old', pushUrl: 'old' }],
      stashes: [{
        index: 0,
        hash: 'stash000',
        parentHash: 'abc1234',
        message: 'WIP',
        date: 1,
        author: 'Test User',
        authorEmail: 'test@example.com',
      }],
      worktreeList: [{ path: '/old-wt', head: 'abc1234', branch: 'main', isMain: false, isDetached: false, isCurrent: false, isPrunable: false }],
      worktreeByHead: new Map([['abc1234', [{ path: '/old-wt', head: 'abc1234', branch: 'main', isMain: false, isDetached: false, isCurrent: false, isPrunable: false }]]]),
      worktreeByBranch: new Map([['main', { path: '/old-wt', head: 'abc1234', branch: 'main', isMain: false, isDetached: false, isCurrent: false, isPrunable: false }]]),
      detachedWorktreesByHead: new Map([['abc1234', [{ path: '/old-detached', head: 'abc1234', branch: '', isMain: false, isDetached: true, isCurrent: false, isPrunable: false }]]]),
      worktreeListLoading: true,
      uncommittedStagedFiles: [{ path: 'src/file.ts', status: 'modified', stageState: 'staged' }],
      uncommittedCounts: { stagedCount: 1, unstagedCount: 0, untrackedCount: 0 },
      hasUncommittedChanges: true,
    });

    useGraphStore.getState().setRepos(
      [{ path: '/new', name: 'new', displayName: 'new' }],
      '/new',
    );

    const after = useGraphStore.getState();
    expect(after.remotes).toEqual([]);
    expect(after.stashes).toEqual([]);
    expect(after.worktreeList).toEqual([]);
    expect(after.worktreeListLoading).toBe(false);
    expect(after.worktreeByHead.size).toBe(0);
    expect(after.worktreeByBranch.size).toBe(0);
    expect(after.detachedWorktreesByHead.size).toBe(0);
    expect(after.uncommittedStagedFiles).toEqual([]);
    expect(after.uncommittedCounts.stagedCount).toBe(0);
    expect(after.hasUncommittedChanges).toBe(false);
  });
});

describe('graphStore — repeated repoList for the same repo', () => {
  const initialState = useGraphStore.getState();
  afterEach(() => useGraphStore.setState(initialState, true));

  it('leaves filters, submodule navigation and repo-scoped data untouched', () => {
    const repos = [
      { path: '/parent', name: 'parent', displayName: 'parent' },
      { path: '/other', name: 'other', displayName: 'other' },
    ];
    const remote = { name: 'origin', fetchUrl: 'https://example.com/r.git', pushUrl: 'https://example.com/r.git' };
    useGraphStore.setState({
      activeParentRepoPath: '/parent',
      submoduleSelection: 'libs/sub',
      displayedRepoPath: '/parent/libs/sub',
      filters: { ...initialState.filters, authors: ['a@example.com'] },
      remotes: [remote],
    });

    useGraphStore.getState().setRepos(repos, '/parent');

    const after = useGraphStore.getState();
    expect(after.repos).toEqual(repos);
    expect(after.submoduleSelection).toBe('libs/sub');
    expect(after.displayedRepoPath).toBe('/parent/libs/sub');
    expect(after.filters.authors).toEqual(['a@example.com']);
    expect(after.remotes).toEqual([remote]);
  });
});

describe('graphStore — signature cache retention on refresh (FR-015)', () => {
  const verified = { status: 'verified', signer: '', keyId: '', fingerprint: '', format: 'gpg' } as const;

  beforeEach(() => {
    useGraphStore.setState({
      commits: [],
      signatureCache: {},
      signatureLoading: {},
      signaturePresence: {},
      signaturePresenceLoading: {},
      signaturePresenceFailed: {},
    });
  });

  it('setCommits retains cached verdicts/presence for commits still loaded and prunes the rest', () => {
    useGraphStore.getState().setCommits([makeCommit('aaaaaaa'), makeCommit('bbbbbbb')]);
    // Simulate the async loader having verified both commits.
    useGraphStore.setState({
      signatureCache: { aaaaaaa: { ...verified }, bbbbbbb: null },
      signaturePresence: { aaaaaaa: 'signed', bbbbbbb: 'not-signed' },
    });

    // Refresh: bbbbbbb disappears, ccccccc is new.
    useGraphStore.getState().setCommits([makeCommit('aaaaaaa'), makeCommit('ccccccc')]);

    const after = useGraphStore.getState();
    expect(after.signatureCache['aaaaaaa']?.status).toBe('verified'); // retained, no re-verify
    expect(after.signaturePresence['aaaaaaa']).toBe('signed');        // retained
    expect('bbbbbbb' in after.signatureCache).toBe(false);            // gone → pruned
    expect('bbbbbbb' in after.signaturePresence).toBe(false);
    expect('ccccccc' in after.signatureCache).toBe(false);           // new → verified later
  });

  it('setInitialData retains cached signatures by hash across a refresh', () => {
    useGraphStore.getState().setInitialData(
      makeInitialDataPayload([makeCommit('aaaaaaa'), makeCommit('bbbbbbb')])
    );
    useGraphStore.setState({
      signatureCache: { aaaaaaa: { ...verified } },
      signaturePresence: { aaaaaaa: 'signed', bbbbbbb: 'not-signed' },
    });

    useGraphStore.getState().setInitialData(makeInitialDataPayload([makeCommit('aaaaaaa')]));

    const after = useGraphStore.getState();
    expect(after.signatureCache['aaaaaaa']?.status).toBe('verified');
    expect(after.signaturePresence['aaaaaaa']).toBe('signed');
    expect('bbbbbbb' in after.signaturePresence).toBe(false); // pruned
  });

  it('clears presence loading/failed guards when presence results arrive', () => {
    useGraphStore.setState({
      signaturePresenceLoading: { aaaaaaa: true },
      signaturePresenceFailed: { aaaaaaa: true },
      signaturePresence: {},
    });

    useGraphStore.getState().mergeSignaturePresence({ aaaaaaa: 'signed' });

    const after = useGraphStore.getState();
    expect(after.signaturePresence['aaaaaaa']).toBe('signed');
    expect(after.signaturePresenceLoading['aaaaaaa']).toBeUndefined();
    expect(after.signaturePresenceFailed['aaaaaaa']).toBeUndefined();
  });

  it('marks failed presence requests without leaving them in flight', () => {
    useGraphStore.setState({
      signaturePresenceLoading: { aaaaaaa: true },
      signaturePresenceFailed: {},
    });

    useGraphStore.getState().markSignaturePresenceFailed(['aaaaaaa']);

    const after = useGraphStore.getState();
    expect(after.signaturePresenceLoading['aaaaaaa']).toBeUndefined();
    expect(after.signaturePresenceFailed['aaaaaaa']).toBe(true);
  });
});

describe('graphStore — setWorktreeList (array-valued worktreeByHead)', () => {
  beforeEach(() => {
    useGraphStore.setState({
      worktreeList: [],
      worktreeListLoading: false,
      worktreeByHead: new Map(),
      worktreeByBranch: new Map(),
      detachedWorktreesByHead: new Map(),
    });
  });

  it('keeps both worktrees that share the same HEAD commit', () => {
    const head = 'aaaa1111';
    useGraphStore.getState().setWorktreeList([
      makeWorktree('/wt/feature-a', head, { branch: 'refs/heads/feature-a' }),
      makeWorktree('/wt/feature-b', head, { branch: 'refs/heads/feature-b' }),
    ], null);

    const entries = useGraphStore.getState().worktreeByHead.get(head);
    expect(entries).toHaveLength(2);
    expect(entries?.map((w) => w.path)).toEqual(['/wt/feature-a', '/wt/feature-b']);
  });

  it('groups worktrees by distinct HEAD', () => {
    useGraphStore.getState().setWorktreeList([
      makeWorktree('/wt/one', 'hash1'),
      makeWorktree('/wt/two', 'hash2'),
    ], null);
    const byHead = useGraphStore.getState().worktreeByHead;
    expect(byHead.get('hash1')).toHaveLength(1);
    expect(byHead.get('hash2')).toHaveLength(1);
  });

  it('keeps main worktrees in worktreeByHead but excludes them from rendering lookups', () => {
    const main = makeWorktree('/repo', 'hash1', {
      branch: 'refs/heads/main',
      isMain: true,
      isCurrent: true,
    });
    const linked = makeWorktree('/wt/feature', 'hash2', {
      branch: 'refs/heads/feature',
      isCurrent: true,
    });

    useGraphStore.getState().setWorktreeList([main, linked], null);

    const after = useGraphStore.getState();
    expect(after.worktreeByHead.get('hash1')).toEqual([main]);
    expect(after.worktreeByHead.get('hash2')).toEqual([linked]);
    expect(after.worktreeByBranch.has('main')).toBe(false);
    expect(after.worktreeByBranch.get('feature')).toEqual(linked);
  });

  it('groups detached linked worktrees by HEAD and leaves them out of branch lookup', () => {
    const first = makeWorktree('/wt/aaaa1111', 'aaaa1111', {
      branch: '',
      isDetached: true,
    });
    const second = makeWorktree('/wt/aaaa1111-2', 'aaaa1111', {
      branch: '',
      isDetached: true,
      isPrunable: true,
    });
    const branch = makeWorktree('/wt/topic', 'bbbb2222', {
      branch: 'refs/heads/topic',
    });

    useGraphStore.getState().setWorktreeList([first, second, branch], null);

    const after = useGraphStore.getState();
    expect(after.detachedWorktreesByHead.get('aaaa1111')).toEqual([first, second]);
    expect(after.worktreeByBranch.get('topic')).toEqual(branch);
    expect(after.worktreeByBranch.has('detached')).toBe(false);
  });

  it('clears the explicit loading flag when a worktree list response is applied', () => {
    useGraphStore.setState({ worktreeListLoading: true });

    useGraphStore.getState().setWorktreeList([makeWorktree('/wt/topic', 'hash1')], null);

    expect(useGraphStore.getState().worktreeListLoading).toBe(false);
  });
});

describe('graphStore — toggleSelectedCommit', () => {
  beforeEach(() => {
    useGraphStore.setState({
      selectedCommit: undefined,
      selectedCommitIndex: -1,
      selectedCommits: [],
      lastClickedHash: undefined,
    });
  });

  it('seeds the multi-selection with the single-click anchor when Ctrl+clicking a different row', () => {
    // User clicks A → selectedCommit set, selectedCommits empty (matches selectCommit action).
    useGraphStore.setState({ selectedCommit: 'A', selectedCommits: [], lastClickedHash: 'A' });

    // User Ctrl+clicks B.
    useGraphStore.getState().toggleSelectedCommit('B');

    // Both A (the original anchor) and B should be in the multi-selection.
    expect(useGraphStore.getState().selectedCommits).toEqual(['A', 'B']);
    expect(useGraphStore.getState().lastClickedHash).toBe('B');
  });

  it('does not duplicate the anchor when Ctrl+clicking the same row that was single-clicked', () => {
    useGraphStore.setState({ selectedCommit: 'A', selectedCommits: [], lastClickedHash: 'A' });

    useGraphStore.getState().toggleSelectedCommit('A');

    // No seeding needed; toggling A on an empty list adds A once.
    expect(useGraphStore.getState().selectedCommits).toEqual(['A']);
  });

  it('does not seed when there is no single-click anchor', () => {
    useGraphStore.setState({ selectedCommit: undefined, selectedCommits: [], lastClickedHash: undefined });

    useGraphStore.getState().toggleSelectedCommit('B');

    expect(useGraphStore.getState().selectedCommits).toEqual(['B']);
  });

  it('does not re-seed once the multi-selection is already populated', () => {
    useGraphStore.setState({ selectedCommit: 'A', selectedCommits: ['A', 'B'], lastClickedHash: 'B' });

    // Toggling C should append it without re-seeding.
    useGraphStore.getState().toggleSelectedCommit('C');
    expect(useGraphStore.getState().selectedCommits).toEqual(['A', 'B', 'C']);

    // Toggling B again should remove it.
    useGraphStore.getState().toggleSelectedCommit('B');
    expect(useGraphStore.getState().selectedCommits).toEqual(['A', 'C']);
  });
});


describe('graphStore — branch checkout dialog lifetime', () => {
  it('keeps checkout choices and stash recovery across commit refreshes', () => {
    const target = { name: 'feature', repoPath: '/repo' };
    const pending = { ...target, remote: 'upstream', requestId: 1 };
    useGraphStore.setState({ checkoutDialog: target, pendingCheckout: pending });
    useGraphStore.getState().setCommits([makeCommit('new-commit')]);
    expect(useGraphStore.getState().checkoutDialog).toEqual(target);
    expect(useGraphStore.getState().pendingCheckout).toEqual(pending);
    useGraphStore.getState().setInitialData(makeInitialDataPayload([makeCommit('refreshed')]));
    expect(useGraphStore.getState().checkoutDialog).toEqual(target);
    expect(useGraphStore.getState().pendingCheckout).toEqual(pending);
  });

  it('clears dialogs when the backend announces a different parent repository', () => {
    const target = { name: 'feature', repoPath: '/repo' };
    useGraphStore.setState({ activeParentRepoPath: '/repo', checkoutDialog: target,
      pendingCheckout: { ...target, requestId: 1 }, checkoutWorktree: makeWorktree('/worktree', 'abc') });
    useGraphStore.getState().setRepos([], '/other');
    expect(useGraphStore.getState().checkoutDialog).toBeNull();
    expect(useGraphStore.getState().pendingCheckout).toBeNull();
    expect(useGraphStore.getState().checkoutWorktree).toBeNull();
  });
});

describe('graphStore — always show badged commits', () => {
  const foreignTagged = (hash: string): Commit => ({
    ...makeCommit(hash),
    authorEmail: 'other@example.com',
    refs: [{ name: 'v1.0', type: 'tag' }],
  });

  beforeEach(() => {
    useGraphStore.setState({
      loading: false,
      pendingUserSettings: undefined,
      alwaysShowBadgedCommits: false,
      filters: { maxCount: 500 },
      userSettings: { ...useGraphStore.getState().userSettings, showTags: true, showRemoteBranches: true },
    });
    useGraphStore.getState().setCommits([makeCommit('mine000'), foreignTagged('tagged0')]);
  });

  const filterToMine = () => {
    useGraphStore.getState().setFilters({ authors: ['test@example.com'] });
    useGraphStore.getState().recomputeVisibility();
  };

  it('keeps a badged foreign commit visible (and dimmed) once the option is on', () => {
    filterToMine();
    expect(useGraphStore.getState().mergedCommits.map((c) => c.hash)).toEqual(['mine000']);

    useGraphStore.getState().setAlwaysShowBadgedCommits(true);

    const state = useGraphStore.getState();
    expect(state.mergedCommits.map((c) => c.hash)).toEqual(['mine000', 'tagged0']);
    expect(state.filterKeptCommitHashes).toEqual(new Set(['tagged0']));
    expect(state.hiddenCommitHashes).toEqual(new Set());
  });

  it('leaves an in-flight batch valid: toggling the option moves no filter', () => {
    filterToMine();
    const { fetchGeneration } = useGraphStore.getState();

    useGraphStore.getState().setAlwaysShowBadgedCommits(true);
    useGraphStore.getState().setUserSettings({ ...useGraphStore.getState().userSettings, showTags: false });

    expect(useGraphStore.getState().fetchGeneration).toBe(fetchGeneration);
  });

  it('does not recompute when no Author or Message filter is active', () => {
    const { mergedCommits, topology } = useGraphStore.getState();

    useGraphStore.getState().setAlwaysShowBadgedCommits(true);

    const state = useGraphStore.getState();
    expect(state.alwaysShowBadgedCommits).toBe(true);
    expect(state.mergedCommits).toBe(mergedCommits);
    expect(state.topology).toBe(topology);
  });

  it('recomputes when Show tags changes while the option is on', () => {
    filterToMine();
    useGraphStore.getState().setAlwaysShowBadgedCommits(true);

    useGraphStore.getState().setUserSettings({ ...useGraphStore.getState().userSettings, showTags: false });

    const state = useGraphStore.getState();
    expect(state.mergedCommits.map((c) => c.hash)).toEqual(['mine000']);
    expect(state.filterKeptCommitHashes).toEqual(new Set());
  });

  it('does not recompute on a Show tags change while the option is off', () => {
    filterToMine();
    const { mergedCommits } = useGraphStore.getState();

    useGraphStore.getState().setUserSettings({ ...useGraphStore.getState().userSettings, showTags: false });

    expect(useGraphStore.getState().mergedCommits).toBe(mergedCommits);
  });

  it('applies a hydrated value to commits that are already loaded', () => {
    filterToMine();

    useGraphStore.getState().hydratePersistedUIState({
      ...useGraphStore.getState(),
      version: 1,
      alwaysShowBadgedCommits: true,
    });

    expect(useGraphStore.getState().filterKeptCommitHashes).toEqual(new Set(['tagged0']));
  });

  it('counts a batch holding only badge-kept commits as empty for the gap indicator', () => {
    filterToMine();
    useGraphStore.getState().setAlwaysShowBadgedCommits(true);
    useGraphStore.setState({ consecutiveEmptyBatches: 0, filteredOutCount: 0 });

    useGraphStore.getState().appendCommits([foreignTagged('tagged1'), { ...makeCommit('other01'), authorEmail: 'other@example.com' }], 4);

    const state = useGraphStore.getState();
    expect(state.mergedCommits.map((c) => c.hash)).toContain('tagged1');
    expect(state.consecutiveEmptyBatches).toBe(1);
  });
});

describe('graphStore — revealed commits (GH #214)', () => {
  const foreign = (hash: string, overrides: Partial<Commit> = {}): Commit => ({
    ...makeCommit(hash),
    authorEmail: 'other@example.com',
    ...overrides,
  });

  beforeEach(() => {
    useGraphStore.setState({
      loading: false,
      pendingUserSettings: undefined,
      alwaysShowBadgedCommits: false,
      filters: { maxCount: 500 },
      stashes: [],
    });
    useGraphStore.getState().clearRevealedCommits();
    useGraphStore.getState().setCommits([makeCommit('mine000'), foreign('other00')]);
    useGraphStore.getState().setFilters({ authors: ['test@example.com'] });
    useGraphStore.getState().recomputeVisibility();
  });

  const shownHashes = () => useGraphStore.getState().mergedCommits.map((c) => c.hash);

  it('shows a revealed commit dimmed without touching the fetch generation', () => {
    const { fetchGeneration } = useGraphStore.getState();

    useGraphStore.getState().revealCommit('other00');

    const state = useGraphStore.getState();
    expect(shownHashes()).toEqual(['mine000', 'other00']);
    expect(state.filterKeptCommitHashes).toEqual(new Set(['other00']));
    expect(state.revealedCommitCount).toBe(1);
    expect(state.fetchGeneration).toBe(fetchGeneration);
  });

  it('keeps reveals across a refresh', () => {
    useGraphStore.getState().revealCommit('other00');

    useGraphStore.getState().setCommits([makeCommit('mine000'), foreign('other00')]);

    expect(shownHashes()).toEqual(['mine000', 'other00']);
  });

  it.each([
    ['setFilters', () => useGraphStore.getState().setFilters({ textFilter: 'x' })],
    ['resetAllFilters', () => useGraphStore.getState().resetAllFilters()],
    ['clearRevealedCommits', () => useGraphStore.getState().clearRevealedCommits()],
  ])('clears every reveal and bumps the generation on %s', (_name, clear) => {
    useGraphStore.getState().revealCommit('other00');
    useGraphStore.getState().addRevealedExtraCommit(foreign('extra00', { authorDate: 1, committerDate: 1 }));
    const { revealGeneration } = useGraphStore.getState();

    clear();

    const state = useGraphStore.getState();
    expect(state.revealedCommitHashes.size).toBe(0);
    expect(state.revealedExtraCommits).toEqual([]);
    expect(state.revealGeneration).toBe(revealGeneration + 1);
  });

  it('merges a fetched extra into the graph, dimmed even when it passes the filters, never into commits', () => {
    useGraphStore.getState().addRevealedExtraCommit(makeCommit('extra00'));

    const state = useGraphStore.getState();
    expect(shownHashes()).toEqual(['mine000', 'extra00']);
    expect(state.filterKeptCommitHashes.has('extra00')).toBe(true);
    expect(state.commits.map((c) => c.hash)).toEqual(['mine000', 'other00']);
  });

  it('drops an extra from the extras once it is loaded normally, keeping it revealed', () => {
    useGraphStore.getState().addRevealedExtraCommit(foreign('extra00', { authorDate: 1, committerDate: 1 }));

    useGraphStore.getState().appendCommits([foreign('extra00', { authorDate: 1, committerDate: 1 })], 1);

    const state = useGraphStore.getState();
    expect(state.revealedExtraCommits).toEqual([]);
    expect(shownHashes()).toEqual(['mine000', 'extra00']);
    expect(state.filterKeptCommitHashes.has('extra00')).toBe(true);
  });

  it('forgets extras a refresh no longer finds', () => {
    useGraphStore.getState().addRevealedExtraCommit(foreign('gone000', { authorDate: 1, committerDate: 1 }));

    useGraphStore.getState().replaceRevealedExtraCommits(['gone000'], []);

    const state = useGraphStore.getState();
    expect(state.revealedCommitHashes.size).toBe(0);
    expect(state.revealedCommitCount).toBe(0);
    expect(shownHashes()).toEqual(['mine000']);
  });

  it('keeps an extra revealed after the re-read was asked for', () => {
    useGraphStore.getState().addRevealedExtraCommit(foreign('gone000', { authorDate: 2, committerDate: 2 }));
    useGraphStore.getState().addRevealedExtraCommit(foreign('newer00', { authorDate: 1, committerDate: 1 }));

    useGraphStore.getState().replaceRevealedExtraCommits(['gone000'], []);

    const state = useGraphStore.getState();
    expect(state.revealedExtraCommits.map((c) => c.hash)).toEqual(['newer00']);
    expect(state.revealedCommitHashes.has('newer00')).toBe(true);
  });
});

describe('graphStore — per-repo author lists', () => {
  const listOf = (repoPath: string) => useGraphStore.getState().authorScansByRepo.get(repoPath)?.list;

  beforeEach(() => {
    useGraphStore.setState({ authorScansByRepo: new Map() });
  });

  it('starts one scan per repo at a time, so a refresh never runs beside the prefetch', () => {
    const store = useGraphStore.getState();
    expect(store.beginAuthorListLoad('/a')).toBe(true);
    expect(useGraphStore.getState().beginAuthorListLoad('/a')).toBe(false);
    expect(useGraphStore.getState().beginAuthorListLoad('/b')).toBe(true);
  });

  it('files a finished scan under its own repo and frees that repo for the next scan', () => {
    const store = useGraphStore.getState();
    store.beginAuthorListLoad('/a');
    store.setRepoAuthorList('/a', [{ name: 'Alice', email: 'a@x' }]);

    expect(listOf('/a')).toEqual([{ name: 'Alice', email: 'a@x' }]);
    expect(listOf('/b')).toBeUndefined();
    expect(useGraphStore.getState().beginAuthorListLoad('/a')).toBe(true);
  });

  it('keeps the previous list object when a refresh finds nothing new', () => {
    const store = useGraphStore.getState();
    store.setRepoAuthorList('/a', [{ name: 'Alice', email: 'a@x' }]);
    const first = listOf('/a');

    useGraphStore.getState().setRepoAuthorList('/a', [{ name: 'Alice', email: 'a@x' }]);
    expect(listOf('/a')).toBe(first);

    useGraphStore.getState().setRepoAuthorList('/a', [{ name: 'Alice', email: 'a@x' }, { name: 'Carol', email: 'c@x' }]);
    expect(listOf('/a')).not.toBe(first);
    expect(listOf('/a')).toHaveLength(2);
  });

  it('ends a failed or refused scan without touching its cached list', () => {
    const store = useGraphStore.getState();
    store.setRepoAuthorList('/a', [{ name: 'Alice', email: 'a@x' }]);
    store.beginAuthorListLoad('/a');
    useGraphStore.getState().endAuthorListLoad('/a', true);

    const scan = useGraphStore.getState().authorScansByRepo.get('/a');
    expect(scan?.status).toBe('failed');
    expect(scan?.list).toHaveLength(1);

    useGraphStore.getState().beginAuthorListLoad('/a');
    useGraphStore.getState().endAuthorListLoad('/a', false);
    expect(useGraphStore.getState().authorScansByRepo.get('/a')?.status).toBe('idle');
  });

  it('keeps every repo\'s list across a repo switch', () => {
    useGraphStore.getState().setRepoAuthorList('/old', [{ name: 'Old', email: 'o@x' }]);
    useGraphStore.setState({ activeParentRepoPath: '/old' });

    useGraphStore.getState().setRepos([{ path: '/new', name: 'new', displayName: 'new' }], '/new');

    expect(listOf('/old')).toEqual([{ name: 'Old', email: 'o@x' }]);
  });

  it('files user.email per repo, keeping null (not set) apart from not yet read', () => {
    useGraphStore.setState({ userEmailByRepo: new Map() });
    const store = useGraphStore.getState();
    store.setRepoUserEmail('/a', 'me@x');
    store.setRepoUserEmail('/b', null);

    const emails = useGraphStore.getState().userEmailByRepo;
    expect(emails.get('/a')).toBe('me@x');
    expect(emails.has('/b')).toBe(true);
    expect(emails.get('/b')).toBeNull();
    expect(emails.has('/c')).toBe(false);

    // An unchanged re-read (every Filter panel open) leaves the map untouched.
    useGraphStore.getState().setRepoUserEmail('/a', 'me@x');
    expect(useGraphStore.getState().userEmailByRepo).toBe(emails);
  });
});

describe('graphStore — refresh of a graph with several pages loaded', () => {
  it('keeps the paging state, the selection and the gap indicator', () => {
    const commits = [makeCommit('aaaaaaa'), makeCommit('bbbbbbb'), makeCommit('ccccccc')];
    useGraphStore.getState().setInitialData(makeInitialDataPayload(commits));
    useGraphStore.setState({ lastBatchStartIndex: 2, consecutiveEmptyBatches: 3, showGapIndicator: true });
    useGraphStore.getState().setSelectedCommit('ccccccc');

    useGraphStore.getState().setInitialData({
      ...makeInitialDataPayload([makeCommit('new0000'), ...commits]), keepsLoadedPages: true,
    });

    expect(useGraphStore.getState()).toMatchObject({
      lastBatchStartIndex: 2, consecutiveEmptyBatches: 3, showGapIndicator: true, selectedCommit: 'ccccccc',
    });
  });

  it('starts paging over when only the first page came back', () => {
    useGraphStore.setState({ lastBatchStartIndex: 2 });
    useGraphStore.getState().setInitialData(makeInitialDataPayload([makeCommit('aaaaaaa')]));
    expect(useGraphStore.getState().lastBatchStartIndex).toBe(0);
  });
});

describe('graphStore — filteredViewGeneration, which makes the graph follow the selection', () => {
  const generation = () => useGraphStore.getState().filteredViewGeneration;

  it('moves when a filter changes the rows', () => {
    const start = generation();
    useGraphStore.getState().recomputeVisibility();
    expect(generation()).toBe(start + 1);
    useGraphStore.getState().setCommits([makeCommit('aaaaaaa')]);
    expect(generation()).toBe(start + 2);
  });

  it('stays put on a refresh and on a further page', () => {
    const start = generation();
    useGraphStore.getState().setInitialData(makeInitialDataPayload([makeCommit('aaaaaaa')]));
    useGraphStore.getState().appendCommits([makeCommit('bbbbbbb')]);
    expect(generation()).toBe(start);
  });
});
