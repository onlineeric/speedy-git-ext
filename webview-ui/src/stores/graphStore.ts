import { create } from 'zustand';
import type {
  ActiveToggleWidget,
  Author,
  Branch,
  BranchCheckoutTarget,
  BranchCheckoutRequest,
  CherryPickOptions,
  RevertOptions,
  Commit,
  CommitDetails,
  CommitTableLayout,
  CommitSignatureInfo,
  SignaturePresence,
  CompareMode,
  CompareResult,
  CompareSelection,
  ComparePanelUIState,
  ConflictState,
  ConflictType,
  ContainingBranchesResult,
  DetailsPanelPosition,
  FileChange,
  FileViewMode,
  GraphFilters,
  PersistedUIState,
  BadgedCommitOpacity,
  RemoteInfo,
  RebaseConflictInfo,
  RebaseEntry,
  RepoInfo,
  SearchState,
  SlotValue,
  StashEntry,
  Submodule,
  SubmoduleNavEntry,
  TagMetadata,
  UserSettings,
  UncommittedSummary,
  WorktreeInfo,
  AvatarAuthState,
} from '@shared/types';
import {
  COMPARE_RECENTS_MAX,
  DEFAULT_USER_SETTINGS,
  DEFAULT_PERSISTED_UI_STATE,
  EMPTY_COMPARE_PANEL_UI_STATE,
  EMPTY_COMPARE_SELECTION,
  UNCOMMITTED_HASH,
  buildUncommittedSubject,
  cloneCommitTableLayout,
} from '@shared/types';
import { slotsEqual } from '../utils/compareSlot';
import type { InitialDataPayload } from '@shared/messages';
import type { GitVersion } from '@shared/gitVersion';
import { type GraphTopology } from '../utils/graphTopology';
import {
  computeCommitVisibility,
  hasClientSideVisibilityFilter,
  type CommitVisibility,
  type VisibilityOptions,
} from '../utils/commitVisibility';
import { computeMergedTopology, type UncommittedContext } from '../utils/mergedCommits';
import { mergeRevealedExtraCommits } from '../utils/revealedCommits';
import { findHeadCommitHash } from '../utils/commitRefs';
import type { CommitNavigationTarget } from '../utils/headNavigation';
import { toCommitCountBucket } from '@shared/telemetry';
import { trackUi } from '../utils/telemetry';
import { joinRepoPath } from '../utils/repoPath';
import { stripLocalBranchPrefix } from '../utils/worktreeDisplay';
import { EMPTY_SEARCH_TERMS, type SearchTerm } from '../utils/searchQuery';
import {
  BADGE_DOUBLE_CLICK_WINDOW_MS,
  onBadgeDoubleClick,
  onDetailsArrived,
  onHoldWindowElapsed,
  type DetailsPanelHold,
} from '../utils/detailsPanelHold';
import type { WhatsNewPayload } from '@shared/whatsNew';
import { isSameCustomAutolinkList } from '@shared/autolinks';

interface WorktreeLookups {
  worktreeByHead: Map<string, WorktreeInfo[]>;
  worktreeByBranch: Map<string, WorktreeInfo>;
  detachedWorktreesByHead: Map<string, WorktreeInfo[]>;
}

/**
 * Build worktree lookup maps for tooltip and row rendering. `worktreeByHead`
 * intentionally includes the main worktree for tooltip/status surfaces; the
 * rendering maps skip only `isMain` so linked current worktrees still show.
 */
function buildWorktreeLookups(list: WorktreeInfo[]): WorktreeLookups {
  const worktreeByHead = new Map<string, WorktreeInfo[]>();
  const worktreeByBranch = new Map<string, WorktreeInfo>();
  const detachedWorktreesByHead = new Map<string, WorktreeInfo[]>();

  for (const wt of list) {
    const existing = worktreeByHead.get(wt.head);
    if (existing) {
      existing.push(wt);
    } else {
      worktreeByHead.set(wt.head, [wt]);
    }

    if (wt.isMain) continue;

    if (wt.isDetached || !wt.branch) {
      const detached = detachedWorktreesByHead.get(wt.head);
      if (detached) {
        detached.push(wt);
      } else {
        detachedWorktreesByHead.set(wt.head, [wt]);
      }
    } else {
      worktreeByBranch.set(stripLocalBranchPrefix(wt.branch), wt);
    }
  }

  return { worktreeByHead, worktreeByBranch, detachedWorktreesByHead };
}

/**
 * One repo's author scan. `failed` means git itself failed, which would fail
 * again, so the prefetch leaves it alone; opening the Filter panel still retries.
 */
export interface RepoAuthorScan {
  /** The last successful scan; kept through later loading and failed states. */
  list?: Author[];
  status: 'loading' | 'idle' | 'failed';
}

interface GraphStore {
  commits: Commit[];
  branches: Branch[];
  topology: GraphTopology;
  selectedCommit: string | undefined;
  selectedCommitIndex: number;
  commitDetails: CommitDetails | undefined;
  detailsPanelOpen: boolean;
  /** A branch-badge click is holding the closed panel back for the double-click window (GH #225). */
  detailsPanelHold: DetailsPanelHold | null;
  detailsPanelPosition: DetailsPanelPosition;
  loading: boolean;
  error: string | undefined;
  successMessage: string | undefined;
  filters: GraphFilters;
  remotes: RemoteInfo[];
  stashes: StashEntry[];
  mergedCommits: Commit[];
  maxVisibleRefs: number;
  cherryPickInProgress: boolean;
  cherryPickOptions: CherryPickOptions;
  revertOptions: RevertOptions;
  rebaseInProgress: boolean;
  /**
   * Another Speedy Git view on this same working tree is running an operation.
   *
   * Drives a notice only. Deliberately NOT folded into
   * `useOperationInProgress`, which means "*this* tab is busy" — merging them
   * would disable every control in a view that has no way to cancel the work.
   */
  peerOperationInProgress: boolean;
  /** Repositories this view's own Fetch requests are running on. One outlives a switch to another repository. */
  fetchingRepoPaths: ReadonlySet<string>;
  /** The extension is fetching the displayed repository on its own. */
  backgroundFetchRunning: boolean;
  rebaseConflictInfo: RebaseConflictInfo | undefined;
  revertInProgress: boolean;
  /** A merge is paused mid-conflict, so Continue/Abort Merge apply. */
  mergeInProgress: boolean;
  signatureCache: Record<string, CommitSignatureInfo | null>;
  signatureLoading: Record<string, boolean>;
  /** Cheap presence results for the signature column, keyed by hash (047). */
  signaturePresence: Record<string, SignaturePresence>;
  /** Presence requests currently in flight, keyed by hash (047). */
  signaturePresenceLoading: Record<string, boolean>;
  /** Presence lookups that failed in the current visible column session (047). */
  signaturePresenceFailed: Record<string, boolean>;
  pendingRebaseEntries: RebaseEntry[] | undefined;
  /**
   * The installed git's version, fetched lazily by the dialogs that need it and
   * kept for the session (the git binary does not change per repo). `undefined`
   * until it arrives; `null` means unknown, which fails open.
   */
  gitVersion: GitVersion | null | undefined;
  selectedCommits: string[];
  lastClickedHash: string | undefined;
  hasMore: boolean;
  prefetching: boolean;
  fetchGeneration: number;
  /** Bumped when the rows changed because the user changed a filter, never by a refresh. */
  filteredViewGeneration: number;
  lastBatchStartIndex: number;
  /** Lifecycle of a toolbar "Go to HEAD" navigation; non-idle disables the button. */
  goToHeadState: 'idle' | 'locating' | 'loading';
  /** Target of an in-flight Go to HEAD that still needs commits loaded. */
  pendingHead: { hash: string; targetIndex: number; attempts: number } | null;
  /**
   * What the current (or last) navigation heads for — HEAD from the toolbar, or
   * a parent/child from the details panel. It only picks the toast wording, so
   * it is set when a navigation starts and never needs resetting.
   */
  navigationTarget: CommitNavigationTarget;
  /** Row briefly highlighted (and centered) after a Go to HEAD navigation. */
  flashCommitHash: string | null;
  /**
   * Bumped on every completed Go to HEAD navigation. Navigating to the row that
   * is already flashed leaves `flashCommitHash` unchanged, so listeners keyed on
   * the hash alone would not react — repeat clicks would do nothing. The token
   * gives each navigation its own identity.
   */
  flashToken: number;
  totalLoadedWithoutFilter: number | null;
  pendingCheckout: BranchCheckoutRequest | null;
  checkoutDialog: (BranchCheckoutTarget & { differingRemoteBranch?: string }) | null;
  checkoutWorktree: WorktreeInfo | null;
  activeBranchCheckout: BranchCheckoutRequest | null;
  pendingCommitCheckout: { hash: string } | null;
  pendingForceDeleteBranch: { name: string; deleteRemote?: { remote: string; name: string } } | null;
  repos: RepoInfo[];
  /**
   * Path the user has selected in the repo selector. Equals the parent path
   * when a submodule is being viewed via the submodule selector (the repo
   * selector visibly stays on the parent — FR-017).
   */
  activeParentRepoPath: string;
  /**
   * Path whose commits are currently rendered in the graph. Equals
   * `activeParentRepoPath` unless a submodule is selected, in which case it
   * equals the submodule's resolved absolute path.
   */
  displayedRepoPath: string;
  /**
   * Submodule selector's current value. 'parent' means the parent option is
   * selected; otherwise equals one of the parent's initialized submodule paths
   * (matching `submodule.path` exactly).
   */
  submoduleSelection: 'parent' | string;
  isLoadingRepo: boolean;
  userSettings: UserSettings;
  pendingUserSettings: UserSettings | undefined;
  searchState: SearchState;
  /**
   * The parsed terms behind `searchState.matchIndices`, for the rows to highlight with.
   *
   * Held at the root rather than inside `SearchState` so `shared/types.ts` stays
   * free of a webview-only type, and written in the **same `set` call** as
   * `matchIndices` — which is what guarantees the panel's "N of M" and the rows'
   * highlights always describe the same query.
   */
  searchTerms: readonly SearchTerm[];
  activeToggleWidget: ActiveToggleWidget;
  gitHubAvatarUrls: Record<string, string>;
  /** GitHub authorization state for avatar lookups, shown in the Avatars section. */
  avatarAuthState: AvatarAuthState;
  /**
   * Whether the View popover is open. Lifted out of the popover so the Author
   * column header's gear can open the very same dialog.
   */
  viewSettingsOpen: boolean;
  /** Tag annotation metadata keyed by tag name; whole-map replaced on each load (048). */
  tagMetadata: Record<string, TagMetadata>;
  submodules: Submodule[];
  submoduleStack: SubmoduleNavEntry[];
  fileViewMode: FileViewMode;
  bottomPanelHeight: number;
  rightPanelWidth: number;
  commitTableLayout: CommitTableLayout;
  // Tooltip state
  hoveredCommitHash: string | null;
  tooltipAnchorRect: DOMRect | null;
  worktreeList: WorktreeInfo[];
  worktreeListLoading: boolean;
  /**
   * Absolute base dir the repo's worktrees live under, or null when it cannot be
   * resolved. Session state: derived from a setting plus the repo, both of which
   * are re-sent whenever the repo changes.
   */
  worktreeBaseDir: string | null;
  /**
   * Author scans by repo path, kept for the whole session so switching back to a
   * repo — or opening the Filter panel — never shows an empty or foreign list.
   * Prefetched once per repo after its first load; refreshed whenever the Filter
   * panel opens.
   */
  authorScansByRepo: ReadonlyMap<string, RepoAuthorScan>;
  /**
   * `git config user.email` by repo path (null: not set), for the Filter panel's
   * "Me" button. Kept apart from the author scans: it arrives in milliseconds, so
   * "Me" never waits on a full-history scan (#221). A missing key means not yet read.
   */
  userEmailByRepo: ReadonlyMap<string, string | null>;
  worktreeByHead: Map<string, WorktreeInfo[]>;
  worktreeByBranch: Map<string, WorktreeInfo>;
  detachedWorktreesByHead: Map<string, WorktreeInfo[]>;
  containingBranchesCache: Map<string, ContainingBranchesResult>;
  uncommittedStagedFiles: FileChange[];
  uncommittedUnstagedFiles: FileChange[];
  uncommittedConflictFiles: FileChange[];
  conflictType?: ConflictType;
  uncommittedCounts: { stagedCount: number; unstagedCount: number; untrackedCount: number };
  hasUncommittedChanges: boolean;
  hiddenCommitHashes: Set<string>;
  /**
   * Commits that fail the Author / Message filters but stay visible, dimmed: kept for their badge
   * ("Always show badged commits") or revealed by a "Go to" navigation — plus revealed commits from
   * outside the backend-filtered stream, which are outside the filters altogether.
   */
  filterKeptCommitHashes: Set<string>;
  /**
   * Commits the user navigated to while the filters hide them; shown dimmed (GH #214). View state
   * of this tab, cleared by any filter change and kept across refreshes.
   */
  revealedCommitHashes: Set<string>;
  /**
   * Revealed commits outside the backend-filtered stream, fetched one by one by hash. Never part of
   * `commits` — pagination counts the loaded stream — and merged in only for visibility/topology.
   */
  revealedExtraCommits: readonly Commit[];
  /** How many revealed commits are on the graph right now (the Filter panel's chip). */
  revealedCommitCount: number;
  /** Bumped whenever the revealed list is cleared, so a `commitsByHash` reply that predates it is dropped. */
  revealGeneration: number;
  /** Reveal a loaded commit hidden by the Author / Message filters. */
  revealCommit: (hash: string) => void;
  /** Reveal a commit fetched from outside the backend-filtered stream. */
  addRevealedExtraCommit: (commit: Commit) => void;
  /**
   * Apply a refresh's re-read of the extras in `requestedHashes`: each is replaced by its re-read
   * copy, or forgotten when not returned (it no longer exists). An extra revealed after the re-read
   * was asked for is not part of it and is kept as is.
   */
  replaceRevealedExtraCommits: (requestedHashes: readonly string[], commits: Commit[]) => void;
  clearRevealedCommits: () => void;
  /** Persisted preference: keep badged commits visible under the Author / Message filters. */
  alwaysShowBadgedCommits: boolean;
  setAlwaysShowBadgedCommits: (value: boolean) => void;
  /** Persisted preference: opacity of the filter-kept (badge-kept or revealed) rows. */
  badgedCommitOpacity: BadgedCommitOpacity;
  setBadgedCommitOpacity: (value: BadgedCommitOpacity) => void;
  isRefreshing: boolean;
  consecutiveEmptyBatches: number;
  filteredOutCount: number;
  showGapIndicator: boolean;
  // Compare refs (042-compare-refs) — transient session state, not persisted
  compareSelection: CompareSelection;
  compareResult: CompareResult | null;
  comparePanelUI: ComparePanelUIState;
  setHoveredCommit: (hash: string | null, anchorRect: DOMRect | null) => void;
  setWorktreeList: (list: WorktreeInfo[], baseDir: string | null) => void;
  setWorktreeListLoading: (loading: boolean) => void;
  setContainingBranches: (hash: string, result: ContainingBranchesResult) => void;
  clearTooltipCaches: () => void;
  setFileViewMode: (mode: FileViewMode) => void;
  setBottomPanelHeight: (height: number) => void;
  setRightPanelWidth: (width: number) => void;
  setCommitTableLayout: (layout: CommitTableLayout) => void;
  updateCommitTableLayout: (updater: (layout: CommitTableLayout) => CommitTableLayout) => void;
  hydratePersistedUIState: (state: PersistedUIState) => void;
  setGitHubAvatarUrls: (urls: Record<string, string>) => void;
  setAvatarAuthState: (state: AvatarAuthState) => void;
  clearGitHubAvatarUrls: () => void;
  setViewSettingsOpen: (open: boolean) => void;
  setTagMetadata: (metadata: Record<string, TagMetadata>) => void;
  setCommits: (commits: Commit[]) => void;
  appendCommits: (newCommits: Commit[], totalLoadedWithoutFilter?: number) => void;
  setBranches: (branches: Branch[]) => void;
  setSelectedCommit: (hash: string | undefined) => void;
  selectCommit: (index: number) => void;
  moveSelection: (delta: number) => void;
  setGoToHeadState: (state: 'idle' | 'locating' | 'loading') => void;
  setPendingHead: (pending: { hash: string; targetIndex: number; attempts: number } | null) => void;
  setNavigationTarget: (target: CommitNavigationTarget) => void;
  /**
   * Complete a Go to HEAD navigation: select the row (like a plain click) and
   * mark it for the centered scroll + flash highlight. No-op that just resets
   * the navigation when the hash is not displayed. Returns whether it navigated.
   */
  navigateToCommit: (hash: string) => boolean;
  /** Abandon any in-flight Go to HEAD navigation (keeps an active flash alive). */
  resetGoToHead: () => void;
  clearCommitFlash: () => void;
  setCommitDetails: (details: CommitDetails | undefined) => void;
  setDetailsPanelOpen: (open: boolean) => void;
  /** Hold the closed panel's auto-open for this commit until the double-click window ends. */
  holdDetailsPanel: (hash: string) => void;
  /** The held badge was double-clicked: keep the panel closed. */
  cancelHeldDetailsPanel: (hash: string) => void;
  toggleDetailsPanelPosition: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | undefined) => void;
  setSuccessMessage: (message: string | undefined) => void;
  setFilters: (filters: Partial<GraphFilters>) => void;
  setRemotes: (remotes: RemoteInfo[]) => void;
  setStashes: (stashes: StashEntry[]) => void;
  setMaxVisibleRefs: (count: number) => void;
  setCherryPickInProgress: (inProgress: boolean) => void;
  setCherryPickOptions: (options: CherryPickOptions) => void;
  setRevertOptions: (options: RevertOptions) => void;
  setRebaseInProgress: (inProgress: boolean) => void;
  setPeerOperationInProgress: (busy: boolean) => void;
  setRepoFetching: (repoPath: string, fetching: boolean) => void;
  setBackgroundFetchRunning: (running: boolean) => void;
  setRebaseConflictInfo: (info: RebaseConflictInfo | undefined) => void;
  setRevertInProgress: (inProgress: boolean) => void;
  setMergeInProgress: (inProgress: boolean) => void;
  setSignatureInfo: (hash: string, info: CommitSignatureInfo | null) => void;
  clearSignatureCache: () => void;
  setSignatureLoading: (hash: string, loading: boolean) => void;
  /** Merge a batch of presence results into the signature-column presence map (047). */
  mergeSignaturePresence: (presence: Record<string, SignaturePresence>) => void;
  setSignaturePresenceLoading: (hashes: string[], loading: boolean) => void;
  markSignaturePresenceFailed: (hashes: string[]) => void;
  clearSignaturePresenceFailures: (hashes: string[]) => void;
  /** Merge a batch of verification verdicts into the cache and clear their loading flags (047). */
  mergeVerifiedSignatures: (results: Record<string, CommitSignatureInfo | null>) => void;
  setPendingRebaseEntries: (entries: RebaseEntry[] | undefined) => void;
  setGitVersion: (gitVersion: GitVersion | null) => void;
  setSelectedCommits: (hashes: string[]) => void;
  setSelectionAnchor: (hash: string | undefined) => void;
  toggleSelectedCommit: (hash: string) => void;
  selectCommitRange: (toHash: string) => void;
  clearSelectedCommits: () => void;
  setHasMore: (has: boolean) => void;
  setPrefetching: (v: boolean) => void;
  setTotalLoadedWithoutFilter: (n: number | null) => void;
  setPendingCheckout: (checkout: BranchCheckoutRequest | null) => void;
  setPendingCommitCheckout: (checkout: { hash: string } | null) => void;
  setPendingForceDeleteBranch: (pending: { name: string; deleteRemote?: { remote: string; name: string } } | null) => void;
  setRepos: (repos: RepoInfo[], activeRepoPath: string) => void;
  setActiveRepo: (repoPath: string) => void;
  setSubmoduleSelection: (value: 'parent' | string) => void;
  resetTopMenuGroup: () => void;
  setIsLoadingRepo: (v: boolean) => void;
  setUserSettings: (settings: UserSettings) => void;
  openSearch: () => void;
  closeSearch: () => void;
  setActiveToggleWidget: (widget: ActiveToggleWidget) => void;
  setSearchQuery: (query: string) => void;
  setSearchMatches: (matchIndices: number[], terms: readonly SearchTerm[]) => void;
  nextMatch: () => void;
  prevMatch: () => void;
  /** Marks a scan of `repoPath` as started; false (and no change) when one is already running. */
  beginAuthorListLoad: (repoPath: string) => boolean;
  /** Stores a finished scan, keeping the previous list object when nothing changed. */
  setRepoAuthorList: (repoPath: string, authors: Author[]) => void;
  /** Ends a scan without a result: `failed` when git failed, else it was refused. */
  endAuthorListLoad: (repoPath: string, failed: boolean) => void;
  setRepoUserEmail: (repoPath: string, email: string | null) => void;
  setUncommittedChanges: (payload: UncommittedSummary) => void;
  setConflictState: (state: ConflictState) => void;
  /** Release notes to show, or null once dismissed / when this run doesn't qualify. */
  whatsNew: WhatsNewPayload | null;
  setWhatsNew: (payload: WhatsNewPayload | null) => void;
  /** The What's New dialog opened from the toolbar, as opposed to after an upgrade. */
  whatsNewBrowseOpen: boolean;
  setWhatsNewBrowseOpen: (open: boolean) => void;
  recomputeVisibility: () => void;
  resetAllFilters: (options?: { preserveBranches?: boolean }) => void;
  setIsRefreshing: (value: boolean) => void;
  setInitialData: (payload: InitialDataPayload) => void;
  setSubmodules: (submodules: Submodule[], stack?: SubmoduleNavEntry[]) => void;
  pushSubmodule: (entry: SubmoduleNavEntry) => void;
  popSubmodule: () => void;
  // Compare refs (042-compare-refs)
  setSlotA: (value: SlotValue | null) => void;
  setSlotB: (value: SlotValue | null) => void;
  swapSlots: () => void;
  setCompareModeOverride: (mode: CompareMode | null) => void;
  clearCompareState: () => void;
  beginCompare: (requestId: string) => void;
  endCompareSuccess: (result: CompareResult) => void;
  endCompareError: (message: string) => void;
  endCompareCancelled: () => void;
  maybeRerunCompareForWorkingTree: () => void;
}

const emptyTopology: GraphTopology = {
  nodes: new Map(),
  maxLanes: 0,
  passingLanesByRow: new Map(),
  commitIndexByHash: new Map(),
};

const defaultSearchState: SearchState = {
  isOpen: false,
  query: '',
  matchIndices: [],
  currentMatchIndex: -1,
  currentMatchHash: null,
};

function getUncommittedContext(state: GraphStore): UncommittedContext {
  return { hasUncommittedChanges: state.hasUncommittedChanges, counts: state.uncommittedCounts, branches: state.branches };
}

function visibilityOptionsOf(
  state: GraphStore,
  outOfStreamHashes: ReadonlySet<string>,
  userSettings: UserSettings = state.userSettings,
): VisibilityOptions {
  return {
    alwaysShowBadgedCommits: state.alwaysShowBadgedCommits,
    badgeSettings: { showTags: userSettings.showTags, showRemoteBranches: userSettings.showRemoteBranches },
    revealedCommitHashes: state.revealedCommitHashes,
    outOfStreamHashes,
  };
}

interface GraphViewInput {
  commits: Commit[];
  stashes: StashEntry[];
  uncommitted: UncommittedContext;
  /** Settings to read badge visibility from, when not yet applied to the state (initial data). */
  userSettings?: UserSettings;
  /** The state's current visibility, when only stashes changed and it cannot have moved. */
  visibility?: CommitVisibility;
}

interface GraphView extends CommitVisibility {
  mergedCommits: Commit[];
  topology: GraphTopology;
  revealedExtraCommits: readonly Commit[];
  revealedCommitCount: number;
  /** The selected commit's index in `mergedCommits`; -1 when it is gone or nothing is selected. */
  selectedCommitIndex: number;
}

/**
 * Visibility + topology for a commit list — the one computation every store path that changes
 * what the graph shows goes through, so revealed commits cannot be merged in on some and not others.
 * With nothing revealed, the merge and the count are no-ops.
 */
function computeGraphView(state: GraphStore, input: GraphViewInput): GraphView {
  const { filters } = state;
  const { commits, unloadedExtras } = mergeRevealedExtraCommits(input.commits, state.revealedExtraCommits);
  const { hiddenCommitHashes, filterKeptCommitHashes } = input.visibility ?? computeCommitVisibility(
    commits,
    filters,
    visibilityOptionsOf(state, new Set(unloadedExtras.map((extra) => extra.hash)), input.userSettings),
  );
  const { mergedCommits, topology } = computeMergedTopology(
    commits,
    input.stashes,
    filters,
    hiddenCommitHashes,
    input.uncommitted,
    filterKeptCommitHashes,
  );
  let revealedCommitCount = 0;
  for (const hash of state.revealedCommitHashes) {
    if (filterKeptCommitHashes.has(hash)) revealedCommitCount++;
  }
  return {
    mergedCommits,
    topology,
    hiddenCommitHashes,
    filterKeptCommitHashes,
    revealedExtraCommits: unloadedExtras,
    revealedCommitCount,
    selectedCommitIndex: selectedIndexIn(mergedCommits, state.selectedCommit),
  };
}

/** Index of the selected commit in a row list; -1 when it is gone or nothing is selected. */
function selectedIndexIn(mergedCommits: Commit[], selectedCommit: string | undefined): number {
  return selectedCommit ? mergedCommits.findIndex((commit) => commit.hash === selectedCommit) : -1;
}

/**
 * Apply a display-only change and the graph it shows in one `set`, leaving every other piece of
 * state alone. Unlike `recomputeVisibility`, no filter moved: the loaded stream and any in-flight
 * batch stay valid, so the fetch generation and empty-batch tracking are left alone. Declared as a
 * function (hoisted) because it reads the store the `create` call below builds.
 */
function applyGraphViewChange(change: Partial<GraphStore> = {}): void {
  const state = { ...useGraphStore.getState(), ...change };
  const view = computeGraphView(state, { commits: state.commits, stashes: state.stashes, uncommitted: getUncommittedContext(state) });
  useGraphStore.setState({ ...change, ...view });
}

/** {@link applyGraphViewChange} for the revealed list, which must name both of its parts. */
function applyRevealChange(change: Pick<GraphStore, 'revealedCommitHashes' | 'revealedExtraCommits'> & Partial<GraphStore>): void {
  applyGraphViewChange(change);
}

/** A commit's content is fixed by its hash; only its ref decorations can differ on a re-read. */
function sameRefs(a: Commit, b: Commit): boolean {
  return JSON.stringify(a.refs) === JSON.stringify(b.refs);
}

/** Empties the revealed list; spread into the same `set` as the filter change that voids it. */
function clearedReveals(state: GraphStore) {
  return {
    revealedCommitHashes: new Set<string>(),
    revealedExtraCommits: [] as readonly Commit[],
    revealGeneration: state.revealGeneration + 1,
  };
}

/**
 * Keep only the per-commit-hash map entries whose commit is still loaded.
 * Signature presence/verdicts are immutable per hash, so a refresh retains cached
 * results and only drops entries for commits that disappeared (047-signing-
 * verification FR-015). Brand-new commits get verified; cached commits resolve
 * from the map with no extra git work, and the map can't grow unbounded.
 */
/**
 * Every settings broadcast re-sends the custom autolinks under a new identity.
 * Keeping the old array while its content is unchanged lets every consumer —
 * the autolink rules memo, the View settings editor — treat identity as change.
 */
function keepUnchangedCustomAutolinks(incoming: UserSettings, current: UserSettings): UserSettings {
  return isSameCustomAutolinkList(current.customAutolinks, incoming.customAutolinks)
    ? { ...incoming, customAutolinks: current.customAutolinks }
    : incoming;
}

function sameAuthors(a: Author[] | undefined, b: Author[]): boolean {
  return !!a
    && a.length === b.length
    && a.every((author, i) => author.email === b[i].email && author.name === b[i].name);
}

function withAuthorScan(
  scans: ReadonlyMap<string, RepoAuthorScan>,
  repoPath: string,
  scan: RepoAuthorScan,
): ReadonlyMap<string, RepoAuthorScan> {
  return new Map(scans).set(repoPath, scan);
}

function retainByHash<T>(map: Record<string, T>, hashes: Set<string>): Record<string, T> {
  const next: Record<string, T> = {};
  for (const hash of Object.keys(map)) {
    if (hashes.has(hash)) next[hash] = map[hash];
  }
  return next;
}

/** One-shot: the `perf topology` telemetry event fires once per webview session (049-usage-telemetry). */
let topologyPerfSent = false;

/** Monotonic id per details-panel hold, so an old window timer cannot end a newer hold. */
let detailsPanelHoldTimer: ReturnType<typeof setTimeout> | undefined;

/** The store patch for a hold transition: the new hold, plus opening the panel when the step says so. */
function holdPatch({ hold, open }: { hold: DetailsPanelHold | null; open: boolean }) {
  return { detailsPanelHold: hold, ...(open ? { detailsPanelOpen: true } : {}) };
}

/** Stops the "Go to HEAD" navigation, leaving any active flash to finish. */
const GO_TO_HEAD_IDLE = { goToHeadState: 'idle', pendingHead: null } as const;

/** Full reset of the "Go to HEAD" navigation, including any active flash. */
const GO_TO_HEAD_RESET = { ...GO_TO_HEAD_IDLE, flashCommitHash: null } as const;

export const useGraphStore = create<GraphStore>((set, get) => ({
  commits: [],
  branches: [],
  topology: emptyTopology,
  selectedCommit: undefined,
  selectedCommitIndex: -1,
  commitDetails: undefined,
  detailsPanelOpen: false,
  detailsPanelHold: null,
  detailsPanelPosition: DEFAULT_PERSISTED_UI_STATE.detailsPanelPosition,
  loading: true,
  error: undefined,
  successMessage: undefined,
  filters: {
    maxCount: DEFAULT_USER_SETTINGS.batchCommitSize,
  },
  remotes: [],
  stashes: [],
  mergedCommits: [],
  maxVisibleRefs: 3,
  cherryPickInProgress: false,
  cherryPickOptions: { appendSourceRef: false, noCommit: false },
  revertOptions: { mode: 'commit' },
  rebaseInProgress: false,
  peerOperationInProgress: false,
  fetchingRepoPaths: new Set(),
  backgroundFetchRunning: false,
  rebaseConflictInfo: undefined,
  revertInProgress: false,
  mergeInProgress: false,
  signatureCache: {},
  signatureLoading: {},
  signaturePresence: {},
  signaturePresenceLoading: {},
  signaturePresenceFailed: {},
  pendingRebaseEntries: undefined,
  gitVersion: undefined,
  selectedCommits: [],
  lastClickedHash: undefined,
  hasMore: true,
  prefetching: false,
  fetchGeneration: 0,
  filteredViewGeneration: 0,
  lastBatchStartIndex: 0,
  ...GO_TO_HEAD_RESET,
  // Monotonic across the session — never reset with the rest of the flash state,
  // so two navigations to the same row are always distinguishable.
  flashToken: 0,
  navigationTarget: 'head',
  totalLoadedWithoutFilter: null,
  pendingCheckout: null,
  checkoutDialog: null,
  checkoutWorktree: null,
  activeBranchCheckout: null,
  pendingCommitCheckout: null,
  pendingForceDeleteBranch: null,
  repos: [],
  activeParentRepoPath: '',
  displayedRepoPath: '',
  submoduleSelection: 'parent',
  isLoadingRepo: false,
  userSettings: { ...DEFAULT_USER_SETTINGS },
  pendingUserSettings: undefined,
  searchState: defaultSearchState,
  searchTerms: EMPTY_SEARCH_TERMS,
  activeToggleWidget: null,
  gitHubAvatarUrls: {},
  avatarAuthState: { authorized: false, accountLabel: null, rateLimitResetAt: null },
  viewSettingsOpen: false,
  tagMetadata: {},
  submodules: [],
  submoduleStack: [],
  fileViewMode: DEFAULT_PERSISTED_UI_STATE.fileViewMode,
  bottomPanelHeight: DEFAULT_PERSISTED_UI_STATE.bottomPanelHeight,
  rightPanelWidth: DEFAULT_PERSISTED_UI_STATE.rightPanelWidth,
  commitTableLayout: cloneCommitTableLayout(DEFAULT_PERSISTED_UI_STATE.commitTableLayout),
  hoveredCommitHash: null,
  tooltipAnchorRect: null,
  authorScansByRepo: new Map(),
  userEmailByRepo: new Map(),
  worktreeList: [],
  worktreeListLoading: false,
  worktreeBaseDir: null,
  worktreeByHead: new Map(),
  worktreeByBranch: new Map(),
  detachedWorktreesByHead: new Map(),
  containingBranchesCache: new Map(),
  uncommittedStagedFiles: [],
  uncommittedUnstagedFiles: [],
  uncommittedConflictFiles: [],
  conflictType: undefined,
  uncommittedCounts: { stagedCount: 0, unstagedCount: 0, untrackedCount: 0 },
  hasUncommittedChanges: false,
  isRefreshing: false,
  hiddenCommitHashes: new Set<string>(),
  filterKeptCommitHashes: new Set<string>(),
  revealedCommitHashes: new Set<string>(),
  revealedExtraCommits: [],
  revealedCommitCount: 0,
  revealGeneration: 0,
  alwaysShowBadgedCommits: DEFAULT_PERSISTED_UI_STATE.alwaysShowBadgedCommits,
  badgedCommitOpacity: DEFAULT_PERSISTED_UI_STATE.badgedCommitOpacity,
  consecutiveEmptyBatches: 0,
  filteredOutCount: 0,
  showGapIndicator: false,
  compareSelection: { ...EMPTY_COMPARE_SELECTION, recents: [] },
  compareResult: null,
  comparePanelUI: { ...EMPTY_COMPARE_PANEL_UI_STATE },
  setHoveredCommit: (hash, anchorRect) => set({ hoveredCommitHash: hash, tooltipAnchorRect: anchorRect }),
  setWorktreeList: (list, baseDir) => {
    set({
      worktreeList: list,
      worktreeListLoading: false,
      worktreeBaseDir: baseDir,
      ...buildWorktreeLookups(list),
    });
  },
  setWorktreeListLoading: (worktreeListLoading) => set({ worktreeListLoading }),
  setContainingBranches: (hash, result) => set((state) => {
    const next = new Map(state.containingBranchesCache);
    next.set(hash, result);
    return { containingBranchesCache: next };
  }),
  clearTooltipCaches: () => set({
    containingBranchesCache: new Map(),
    hoveredCommitHash: null,
    tooltipAnchorRect: null,
  }),
  setFileViewMode: (mode) => set({ fileViewMode: mode }),
  setBottomPanelHeight: (bottomPanelHeight) => set({ bottomPanelHeight }),
  setRightPanelWidth: (rightPanelWidth) => set({ rightPanelWidth }),
  setCommitTableLayout: (commitTableLayout) => set({
    commitTableLayout: cloneCommitTableLayout(commitTableLayout),
  }),
  updateCommitTableLayout: (updater) => set((state) => ({
    commitTableLayout: cloneCommitTableLayout(updater(state.commitTableLayout)),
  })),
  hydratePersistedUIState: (state) => {
    set({
      detailsPanelPosition: state.detailsPanelPosition,
      fileViewMode: state.fileViewMode,
      bottomPanelHeight: state.bottomPanelHeight,
      rightPanelWidth: state.rightPanelWidth,
      commitTableLayout: cloneCommitTableLayout(state.commitTableLayout),
      badgedCommitOpacity: state.badgedCommitOpacity,
    });
    // Hydration can arrive after commits, so the option may need to re-filter what is loaded.
    get().setAlwaysShowBadgedCommits(state.alwaysShowBadgedCommits);
  },
  setBadgedCommitOpacity: (badgedCommitOpacity) => set({ badgedCommitOpacity }),
  setAlwaysShowBadgedCommits: (alwaysShowBadgedCommits) => {
    const state = get();
    if (state.alwaysShowBadgedCommits === alwaysShowBadgedCommits) return;
    // With no Author / Message filter both visibility sets are empty either way.
    if (hasClientSideVisibilityFilter(state.filters)) {
      applyGraphViewChange({ alwaysShowBadgedCommits, filteredViewGeneration: state.filteredViewGeneration + 1 });
    } else set({ alwaysShowBadgedCommits });
  },
  // Merge, never replace: the background refresh queue posts avatars in small
  // batches as they resolve, and each batch must leave earlier ones in place.
  setGitHubAvatarUrls: (urls) => set((state) => ({
    gitHubAvatarUrls: { ...state.gitHubAvatarUrls, ...urls },
  })),
  setAvatarAuthState: (avatarAuthState) => set({ avatarAuthState }),
  clearGitHubAvatarUrls: () => set({ gitHubAvatarUrls: {} }),
  setViewSettingsOpen: (viewSettingsOpen) => set({ viewSettingsOpen }),
  // Whole-map replace: a refresh's deferred load resends all tags, so replacing
  // (not merging) invalidates metadata for tags that were deleted.
  setTagMetadata: (tagMetadata) => set({ tagMetadata }),
  setCommits: (commits) => {
    const view = computeGraphView(get(), { commits, stashes: get().stashes, uncommitted: getUncommittedContext(get()) });
    const { mergedCommits, selectedCommitIndex } = view;
    const selectedCommit = get().selectedCommit;

    // Preserve multi-selection and last-clicked state for hashes that still exist
    const newHashSet = new Set(mergedCommits.map((c) => c.hash));
    const prevSelectedCommits = get().selectedCommits;
    const prevLastClickedHash = get().lastClickedHash;

    set({
      commits,
      ...view,
      selectedCommit: selectedCommitIndex >= 0 ? selectedCommit : undefined,
      selectedCommitIndex,
      selectedCommits: prevSelectedCommits.filter((h) => newHashSet.has(h)),
      lastClickedHash: prevLastClickedHash && newHashSet.has(prevLastClickedHash) ? prevLastClickedHash : undefined,
      hasMore: true,
      prefetching: false,
      fetchGeneration: get().fetchGeneration + 1,
      filteredViewGeneration: get().filteredViewGeneration + 1,
      lastBatchStartIndex: 0,
      ...GO_TO_HEAD_RESET,
      totalLoadedWithoutFilter: null,
      pendingCommitCheckout: null,
      signatureCache: retainByHash(get().signatureCache, newHashSet),
      signatureLoading: retainByHash(get().signatureLoading, newHashSet),
      signaturePresence: retainByHash(get().signaturePresence, newHashSet),
      signaturePresenceLoading: {},
      signaturePresenceFailed: {},
      containingBranchesCache: new Map(),
      hoveredCommitHash: null,
      tooltipAnchorRect: null,
      consecutiveEmptyBatches: 0,
      filteredOutCount: 0,
      showGapIndicator: false,
    });
  },
  appendCommits: (newCommits, totalLoadedWithoutFilter) => {
    const { commits, stashes, filters, totalLoadedWithoutFilter: existingTotal } = get();
    const allCommits = [...commits, ...newCommits];
    const view = computeGraphView(get(), { commits: allCommits, stashes, uncommitted: getUncommittedContext(get()) });
    const { hiddenCommitHashes, filterKeptCommitHashes, selectedCommitIndex } = view;
    const hasFilter = !!(filters.branches?.length || filters.afterDate || filters.beforeDate);

    // Count commits in this batch that match the filters, for empty-batch tracking. A filter-kept
    // row (badge-kept or revealed) is shown but does not match: counting it would reset the
    // gap-indicator cap on every batch holding a branch tip or tag, and auto-prefetch would walk
    // the whole history.
    const newVisibleCount = newCommits.filter(
      (c) => !hiddenCommitHashes.has(c.hash) && !filterKeptCommitHashes.has(c.hash),
    ).length;
    const prevEmpty = get().consecutiveEmptyBatches;
    const prevFilteredOut = get().filteredOutCount;

    let consecutiveEmptyBatches: number;
    let filteredOutCount: number;
    let showGapIndicator: boolean;

    if (newVisibleCount > 0) {
      consecutiveEmptyBatches = 0;
      filteredOutCount = 0;
      showGapIndicator = false;
    } else {
      consecutiveEmptyBatches = prevEmpty + 1;
      filteredOutCount = prevFilteredOut + newCommits.length;
      showGapIndicator = consecutiveEmptyBatches >= 3;
    }

    set({
      commits: allCommits,
      ...view,
      selectedCommitIndex,
      lastBatchStartIndex: commits.length,
      consecutiveEmptyBatches,
      filteredOutCount,
      showGapIndicator,
      ...((!hasFilter && totalLoadedWithoutFilter !== undefined)
        ? { totalLoadedWithoutFilter: (existingTotal ?? 0) + totalLoadedWithoutFilter }
        : {}),
    });
  },
  setBranches: (branches) => set({ branches }),
  setSelectedCommit: (selectedCommit) => {
    const index = selectedIndexIn(get().mergedCommits, selectedCommit);
    // FR-023 (042-compare-refs): selecting a single commit dismisses any showing compare result
    set({ selectedCommit, selectedCommitIndex: index, ...(selectedCommit ? { compareResult: null } : {}) });
  },
  selectCommit: (index) => {
    const commits = get().mergedCommits;
    if (index < 0 || index >= commits.length) {
      set({ selectedCommit: undefined, selectedCommitIndex: -1 });
      return;
    }

    const commit = commits[index];
    set({
      selectedCommit: commit.hash,
      selectedCommitIndex: index,
      lastClickedHash: commit.hash,
      selectedCommits: [],
      compareResult: null,
      detailsPanelHold: null,
    });
  },
  setGoToHeadState: (goToHeadState) => set({ goToHeadState }),
  setPendingHead: (pendingHead) => set({ pendingHead }),
  setNavigationTarget: (navigationTarget) => set({ navigationTarget }),
  navigateToCommit: (hash) => {
    const index = get().mergedCommits.findIndex((commit) => commit.hash === hash);
    if (index < 0) {
      set(GO_TO_HEAD_IDLE);
      return false;
    }
    // Reuse the canonical single-commit selection, then layer on the flash.
    get().selectCommit(index);
    set({
      ...GO_TO_HEAD_IDLE,
      flashCommitHash: hash,
      flashToken: get().flashToken + 1,
    });
    return true;
  },
  resetGoToHead: () => set(GO_TO_HEAD_IDLE),
  clearCommitFlash: () => set({ flashCommitHash: null }),
  moveSelection: (delta) => {
    const commits = get().mergedCommits;
    if (commits.length === 0) return;

    const currentIndex = get().selectedCommitIndex >= 0 ? get().selectedCommitIndex : 0;
    const nextIndex = Math.max(0, Math.min(commits.length - 1, currentIndex + delta));
    const commit = commits[nextIndex];
    set({
      selectedCommit: commit.hash,
      selectedCommitIndex: nextIndex,
      lastClickedHash: commit.hash,
      selectedCommits: [],
      compareResult: null,
      detailsPanelHold: null,
    });
  },
  setCommitDetails: (commitDetails) => {
    if (!commitDetails) {
      set({ commitDetails, detailsPanelOpen: false });
      return;
    }
    set({ commitDetails, ...holdPatch(onDetailsArrived(get().detailsPanelHold, commitDetails.hash)) });
  },
  setDetailsPanelOpen: (detailsPanelOpen) => set({ detailsPanelOpen }),
  holdDetailsPanel: (hash) => {
    set({ detailsPanelHold: { hash, phase: 'waiting' } });
    clearTimeout(detailsPanelHoldTimer);
    detailsPanelHoldTimer = setTimeout(() => {
      set(holdPatch(onHoldWindowElapsed(get().detailsPanelHold)));
    }, BADGE_DOUBLE_CLICK_WINDOW_MS);
  },
  cancelHeldDetailsPanel: (hash) => {
    set({ detailsPanelHold: onBadgeDoubleClick(get().detailsPanelHold, hash) });
  },
  toggleDetailsPanelPosition: () =>
    set((state) => ({
      detailsPanelPosition: state.detailsPanelPosition === 'bottom' ? 'right' : 'bottom',
    })),
  setLoading: (loading) => set((state) => {
    if (!loading && state.pendingUserSettings) {
      return {
        loading,
        userSettings: state.pendingUserSettings,
        pendingUserSettings: undefined,
        filters: { ...state.filters, maxCount: state.pendingUserSettings.batchCommitSize },
      };
    }
    return { loading };
  }),
  setError: (error) => set({ error }),
  setSuccessMessage: (successMessage) => {
    set({ successMessage });
    if (successMessage) {
      setTimeout(() => {
        set((state) => (
          state.successMessage === successMessage
            ? { successMessage: undefined }
            : {}
        ));
      }, 3000);
    }
  },
  // A reveal is an exception to one filter combination, so any change voids it. The caller's
  // recompute or reload that follows applies the cleared list.
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters }, ...clearedReveals(state) })),
  setRemotes: (remotes) => set({ remotes }),
  setStashes: (stashes) => {
    const state = get();
    // Stashes never change which commits the filters hide, so the visibility pass is reused.
    const { hiddenCommitHashes, filterKeptCommitHashes } = state;
    const view = computeGraphView(state, {
      commits: state.commits,
      stashes,
      uncommitted: getUncommittedContext(state),
      visibility: { hiddenCommitHashes, filterKeptCommitHashes },
    });
    set({ stashes, ...view });
  },
  setMaxVisibleRefs: (count) => set({ maxVisibleRefs: count }),
  setCherryPickInProgress: (cherryPickInProgress) => set({ cherryPickInProgress }),
  setCherryPickOptions: (cherryPickOptions) => set({ cherryPickOptions }),
  setRevertOptions: (revertOptions) => set({ revertOptions }),
  setRebaseInProgress: (rebaseInProgress) => set({ rebaseInProgress }),
  setPeerOperationInProgress: (peerOperationInProgress) => set({ peerOperationInProgress }),
  setRepoFetching: (repoPath, fetching) => set((state) => {
    const fetchingRepoPaths = new Set(state.fetchingRepoPaths);
    if (fetching) fetchingRepoPaths.add(repoPath);
    else fetchingRepoPaths.delete(repoPath);
    return { fetchingRepoPaths };
  }),
  setBackgroundFetchRunning: (backgroundFetchRunning) => set({ backgroundFetchRunning }),
  setRebaseConflictInfo: (rebaseConflictInfo) => set({ rebaseConflictInfo }),
  setRevertInProgress: (revertInProgress) => set({ revertInProgress }),
  setMergeInProgress: (mergeInProgress) => set({ mergeInProgress }),
  setSignatureInfo: (hash, info) => set((state) => ({
    signatureCache: { ...state.signatureCache, [hash]: info },
    signatureLoading: { ...state.signatureLoading, [hash]: false },
  })),
  clearSignatureCache: () => set({
    signatureCache: {},
    signatureLoading: {},
    signaturePresence: {},
    signaturePresenceLoading: {},
    signaturePresenceFailed: {},
  }),
  setSignatureLoading: (hash, loading) => set((state) => ({
    signatureLoading: { ...state.signatureLoading, [hash]: loading },
  })),
  mergeSignaturePresence: (presence) => set((state) => {
    const signaturePresenceLoading = { ...state.signaturePresenceLoading };
    const signaturePresenceFailed = { ...state.signaturePresenceFailed };
    for (const hash of Object.keys(presence)) {
      delete signaturePresenceLoading[hash];
      delete signaturePresenceFailed[hash];
    }
    return {
      signaturePresence: { ...state.signaturePresence, ...presence },
      signaturePresenceLoading,
      signaturePresenceFailed,
    };
  }),
  setSignaturePresenceLoading: (hashes, loading) => set((state) => {
    const signaturePresenceLoading = { ...state.signaturePresenceLoading };
    const signaturePresenceFailed = { ...state.signaturePresenceFailed };
    for (const hash of hashes) {
      if (loading) {
        signaturePresenceLoading[hash] = true;
        delete signaturePresenceFailed[hash];
      } else {
        delete signaturePresenceLoading[hash];
      }
    }
    return { signaturePresenceLoading, signaturePresenceFailed };
  }),
  markSignaturePresenceFailed: (hashes) => set((state) => {
    const signaturePresenceLoading = { ...state.signaturePresenceLoading };
    const signaturePresenceFailed = { ...state.signaturePresenceFailed };
    for (const hash of hashes) {
      delete signaturePresenceLoading[hash];
      signaturePresenceFailed[hash] = true;
    }
    return { signaturePresenceLoading, signaturePresenceFailed };
  }),
  clearSignaturePresenceFailures: (hashes) => set((state) => {
    const signaturePresenceFailed = { ...state.signaturePresenceFailed };
    for (const hash of hashes) {
      delete signaturePresenceFailed[hash];
    }
    return { signaturePresenceFailed };
  }),
  mergeVerifiedSignatures: (results) => set((state) => {
    const signatureLoading = { ...state.signatureLoading };
    for (const hash of Object.keys(results)) {
      delete signatureLoading[hash];
    }
    return {
      signatureCache: { ...state.signatureCache, ...results },
      signatureLoading,
    };
  }),
  setPendingRebaseEntries: (pendingRebaseEntries) => set({ pendingRebaseEntries }),
  setGitVersion: (gitVersion) => set({ gitVersion }),
  setSelectedCommits: (selectedCommits) => set({ selectedCommits }),
  setSelectionAnchor: (lastClickedHash) => set({ lastClickedHash }),
  toggleSelectedCommit: (hash) => set((state) => {
    // When the user single-clicks a row to select it, then Ctrl/Cmd-clicks
    // additional rows, the originally clicked row must be part of the
    // multi-selection — that is the standard UX (file managers, IDEs).
    // Seed the selection list with the current single-click anchor before
    // toggling, so the anchor isn't dropped from the range.
    const seeded = state.selectedCommits.length === 0
      && state.selectedCommit !== undefined
      && state.selectedCommit !== hash
      ? [state.selectedCommit]
      : state.selectedCommits;
    const exists = seeded.includes(hash);
    const selectedCommits = exists
      ? seeded.filter((item) => item !== hash)
      : [...seeded, hash];
    return { selectedCommits, lastClickedHash: hash };
  }),
  selectCommitRange: (toHash) => set((state) => {
    const { lastClickedHash, mergedCommits } = state;
    if (!lastClickedHash) {
      return { selectedCommits: [toHash], lastClickedHash: toHash };
    }

    const fromIndex = mergedCommits.findIndex((commit) => commit.hash === lastClickedHash);
    const toIndex = mergedCommits.findIndex((commit) => commit.hash === toHash);
    if (fromIndex === -1 || toIndex === -1) {
      return { selectedCommits: [toHash], lastClickedHash: toHash };
    }

    const [start, end] = fromIndex <= toIndex ? [fromIndex, toIndex] : [toIndex, fromIndex];
    const selectedCommits = mergedCommits.slice(start, end + 1).map((commit) => commit.hash);
    return { selectedCommits };
  }),
  clearSelectedCommits: () => set({ selectedCommits: [], lastClickedHash: undefined }),
  setHasMore: (hasMore) => set({
    hasMore,
    // When repo is fully loaded, never show gap indicator
    ...(!hasMore ? { showGapIndicator: false } : {}),
  }),
  setPrefetching: (prefetching) => set({ prefetching }),
  setTotalLoadedWithoutFilter: (totalLoadedWithoutFilter) => set({ totalLoadedWithoutFilter }),
  setPendingCheckout: (pendingCheckout) => set({ pendingCheckout }),
  setPendingCommitCheckout: (pendingCommitCheckout) => set({ pendingCommitCheckout }),
  setPendingForceDeleteBranch: (pending) => set({ pendingForceDeleteBranch: pending }),
  setRepos: (repos, activeRepoPath) => {
    const { activeParentRepoPath: prevPath } = get();
    const isInitialLoad = prevPath === '';
    const parentChanged = !isInitialLoad && prevPath !== activeRepoPath;
    if (parentChanged) {
      get().resetAllFilters({ preserveBranches: false });
    }
    // Preserve `submoduleSelection` and `displayedRepoPath` when the workspace
    // active repo did not change (e.g., the backend re-emitted `repoList` after
    // a submodule selector navigation). FR-017: the repo selector stays on the
    // parent while a submodule is being viewed. On parent change, clear the
    // stale submodule list so the selector hides until backend confirms which
    // submodules the new repo has (data-model §4.3).
    set({
      repos,
      activeParentRepoPath: activeRepoPath,
      ...(parentChanged || isInitialLoad
        ? {
            submoduleSelection: 'parent' as const,
            displayedRepoPath: activeRepoPath,
            submodules: [],
            remotes: [],
            stashes: [],
            worktreeList: [],
            worktreeListLoading: false,
            worktreeBaseDir: null,
            worktreeByHead: new Map(),
            worktreeByBranch: new Map(),
            detachedWorktreesByHead: new Map(),
            tagMetadata: {},
            uncommittedStagedFiles: [],
            uncommittedUnstagedFiles: [],
            uncommittedConflictFiles: [],
            conflictType: undefined,
            uncommittedCounts: { stagedCount: 0, unstagedCount: 0, untrackedCount: 0 },
            hasUncommittedChanges: false,
            ...(parentChanged ? { pendingCommitCheckout: null, pendingCheckout: null, checkoutDialog: null, checkoutWorktree: null } : {}),
          }
        : {}),
    });
  },
  setActiveRepo: (repoPath) => {
    // No-op when the user re-selects the current repo: avoid clearing
    // filter/search content and dispatching a wasted RPC (FR-022 conditions
    // the reset on the value *changing*).
    if (repoPath === get().activeParentRepoPath) return;
    // Repo selector change resets the entire top-menu group (FR-022) and the
    // submodule selector to 'parent' (FR-008). Clear the stale submodule list
    // so the selector hides until backend confirms the new repo's submodules
    // (data-model §4.3).
    get().resetTopMenuGroup();
    set({
      activeParentRepoPath: repoPath,
      submoduleSelection: 'parent',
      displayedRepoPath: repoPath,
      submodules: [],
      isLoadingRepo: true,
      pendingCommitCheckout: null,
      pendingCheckout: null,
      checkoutDialog: null,
      checkoutWorktree: null,
      selectedCommit: undefined,
      selectedCommitIndex: -1,
      ...GO_TO_HEAD_RESET,
      selectedCommits: [],
      lastClickedHash: undefined,
      commitDetails: undefined,
      detailsPanelOpen: false,
      detailsPanelHold: null,
      remotes: [],
      stashes: [],
      worktreeList: [],
      worktreeListLoading: false,
      worktreeBaseDir: null,
      worktreeByHead: new Map(),
      worktreeByBranch: new Map(),
      detachedWorktreesByHead: new Map(),
      tagMetadata: {},
      uncommittedStagedFiles: [],
      uncommittedUnstagedFiles: [],
      uncommittedConflictFiles: [],
      conflictType: undefined,
      uncommittedCounts: { stagedCount: 0, unstagedCount: 0, untrackedCount: 0 },
      hasUncommittedChanges: false,
    });
    import('../rpc/rpcClient').then(({ rpcClient }) => {
      rpcClient.send({ type: 'switchRepo', payload: { repoPath } });
    }).catch(() => {
      set({ isLoadingRepo: false });
    });
  },
  setSubmoduleSelection: (value) => {
    // No-op when the user re-selects the current option: avoid clearing
    // filter/search content and dispatching a wasted RPC (FR-023 conditions
    // the reset on the value *changing*).
    if (value === get().submoduleSelection) return;
    const { activeParentRepoPath } = get();
    const displayedRepoPath =
      value === 'parent' ? activeParentRepoPath : joinRepoPath(activeParentRepoPath, value);
    // Submodule selector change resets the filter/search group (FR-023) but
    // does NOT touch activeToggleWidget (FR-024) and does NOT change the repo
    // selector value (FR-017).
    get().resetTopMenuGroup();
    set({
      submoduleSelection: value,
      displayedRepoPath,
      isLoadingRepo: true,
      pendingCommitCheckout: null,
      pendingCheckout: null,
      checkoutDialog: null,
      checkoutWorktree: null,
      selectedCommit: undefined,
      selectedCommitIndex: -1,
      ...GO_TO_HEAD_RESET,
      selectedCommits: [],
      lastClickedHash: undefined,
      commitDetails: undefined,
      detailsPanelOpen: false,
      detailsPanelHold: null,
      remotes: [],
      stashes: [],
      worktreeList: [],
      worktreeListLoading: false,
      worktreeBaseDir: null,
      worktreeByHead: new Map(),
      worktreeByBranch: new Map(),
      detachedWorktreesByHead: new Map(),
      tagMetadata: {},
      uncommittedStagedFiles: [],
      uncommittedUnstagedFiles: [],
      uncommittedConflictFiles: [],
      conflictType: undefined,
      uncommittedCounts: { stagedCount: 0, unstagedCount: 0, untrackedCount: 0 },
      hasUncommittedChanges: false,
    });
    import('../rpc/rpcClient').then(({ rpcClient }) => {
      // Submodule selector navigation: change the displayed repo without
      // touching the workspace's active repo (FR-017). The repo selector
      // stays visibly fixed on the parent.
      rpcClient.send({ type: 'displayRepo', payload: { repoPath: displayedRepoPath } });
    }).catch(() => {
      set({ isLoadingRepo: false });
    });
  },
  /**
   * Centralized left→right reset entry point invoked when the repo or
   * submodule selector changes. Clears filter and search payload but
   * intentionally does NOT touch `activeToggleWidget` (FR-024) so the
   * open/closed state of the filter/search panels is preserved across resets.
   *
   * FR-024 invariant: do NOT read or write `activeToggleWidget` in this action.
   */
  resetTopMenuGroup: () => {
    get().resetAllFilters({ preserveBranches: false });
    // FR-030 (042-compare-refs): clear compare state on repo / submodule switch
    get().clearCompareState();
    set((state) => ({
      searchState: {
        ...defaultSearchState,
        isOpen: state.searchState.isOpen,
      },
      searchTerms: EMPTY_SEARCH_TERMS,
    }));
  },
  setIsLoadingRepo: (isLoadingRepo) => set({ isLoadingRepo }),
  setUserSettings: (incoming) => {
    const state = get();
    const settings = keepUnchangedCustomAutolinks(incoming, state.userSettings);
    if (state.loading) {
      // The pending settings are applied by setInitialData, which recomputes visibility itself.
      set({ pendingUserSettings: settings });
      return;
    }
    set({ userSettings: settings, pendingUserSettings: undefined, filters: { ...state.filters, maxCount: settings.batchCommitSize } });
    const badgeSettingsChanged = settings.showTags !== state.userSettings.showTags
      || settings.showRemoteBranches !== state.userSettings.showRemoteBranches;
    if (badgeSettingsChanged && state.alwaysShowBadgedCommits && hasClientSideVisibilityFilter(state.filters)) {
      applyGraphViewChange();
    }
  },
  openSearch: () => set((state) => ({
    searchState: { ...state.searchState, isOpen: true },
    activeToggleWidget: 'search',
  })),
  closeSearch: () => set((state) => ({
    searchState: defaultSearchState,
    searchTerms: EMPTY_SEARCH_TERMS,
    activeToggleWidget: state.activeToggleWidget === 'search' ? null : state.activeToggleWidget,
  })),
  setActiveToggleWidget: (widget) => set((state) => {
    const next: ActiveToggleWidget = state.activeToggleWidget === widget ? null : widget;
    const openingSearch = next === 'search';
    const closingSearch = !openingSearch && state.searchState.isOpen;
    return {
      activeToggleWidget: next,
      searchState: openingSearch
        ? { ...state.searchState, isOpen: true }
        : closingSearch
          ? defaultSearchState
          : state.searchState,
      searchTerms: closingSearch ? EMPTY_SEARCH_TERMS : state.searchTerms,
    };
  }),
  setSearchQuery: (query) => set((state) => ({
    searchState: {
      ...state.searchState,
      query,
    },
  })),
  setSearchMatches: (matchIndices, terms) => set((state) => {
    // Stay on the row the user is sitting on whenever it still matches — this runs
    // on every recompute, an edited query included, the way a text editor's find does.
    const previousHash = state.searchState.currentMatchHash;
    let currentMatchIndex = matchIndices.length > 0 ? 0 : -1;
    if (previousHash && matchIndices.length > 0) {
      const position = matchIndices.findIndex((index) => state.mergedCommits[index]?.hash === previousHash);
      if (position >= 0) currentMatchIndex = position;
    }
    const currentMatchHash = currentMatchIndex >= 0
      ? state.mergedCommits[matchIndices[currentMatchIndex]]?.hash ?? null
      : null;
    return {
      searchState: {
        ...state.searchState,
        matchIndices,
        currentMatchIndex,
        currentMatchHash,
      },
      searchTerms: terms,
    };
  }),
  nextMatch: () => set((state) => {
    const { matchIndices, currentMatchIndex } = state.searchState;
    if (matchIndices.length === 0) return {};
    const newMatchIndex = (currentMatchIndex + 1) % matchIndices.length;
    const commitIndex = matchIndices[newMatchIndex];
    const commit = state.mergedCommits[commitIndex];
    return {
      searchState: {
        ...state.searchState,
        currentMatchIndex: newMatchIndex,
        currentMatchHash: commit?.hash ?? null,
      },
      selectedCommit: commit?.hash,
      selectedCommitIndex: commitIndex,
      lastClickedHash: commit?.hash,
      selectedCommits: [],
      detailsPanelHold: null,
    };
  }),
  prevMatch: () => set((state) => {
    const { matchIndices, currentMatchIndex } = state.searchState;
    if (matchIndices.length === 0) return {};
    const newMatchIndex = (currentMatchIndex - 1 + matchIndices.length) % matchIndices.length;
    const commitIndex = matchIndices[newMatchIndex];
    const commit = state.mergedCommits[commitIndex];
    return {
      searchState: {
        ...state.searchState,
        currentMatchIndex: newMatchIndex,
        currentMatchHash: commit?.hash ?? null,
      },
      selectedCommit: commit?.hash,
      selectedCommitIndex: commitIndex,
      lastClickedHash: commit?.hash,
      selectedCommits: [],
      detailsPanelHold: null,
    };
  }),
  beginAuthorListLoad: (repoPath) => {
    const scans = get().authorScansByRepo;
    const scan = scans.get(repoPath);
    if (scan?.status === 'loading') return false;
    set({ authorScansByRepo: withAuthorScan(scans, repoPath, { list: scan?.list, status: 'loading' }) });
    return true;
  },
  setRepoAuthorList: (repoPath, authors) => set((state) => {
    const previous = state.authorScansByRepo.get(repoPath)?.list;
    // An unchanged refresh (the usual panel open) keeps the old array, so the
    // Filter panel's memos and the dropdown's rows don't redo their work.
    const kept = previous && sameAuthors(previous, authors) ? previous : authors;
    return { authorScansByRepo: withAuthorScan(state.authorScansByRepo, repoPath, { list: kept, status: 'idle' }) };
  }),
  endAuthorListLoad: (repoPath, failed) => set((state) => ({
    authorScansByRepo: withAuthorScan(state.authorScansByRepo, repoPath, {
      list: state.authorScansByRepo.get(repoPath)?.list,
      status: failed ? 'failed' : 'idle',
    }),
  })),
  setRepoUserEmail: (repoPath, email) => {
    const emails = get().userEmailByRepo;
    if (emails.has(repoPath) && emails.get(repoPath) === email) return;
    set({ userEmailByRepo: new Map(emails).set(repoPath, email) });
  },
  setUncommittedChanges: (payload) => {
    const hasChanges = payload.stagedCount + payload.unstagedCount + payload.untrackedCount > 0;
    const counts = { stagedCount: payload.stagedCount, unstagedCount: payload.unstagedCount, untrackedCount: payload.untrackedCount };
    const allFiles = [...payload.stagedFiles, ...payload.unstagedFiles, ...payload.conflictFiles];
    const { commits, stashes, branches } = get();
    const uncommitted: UncommittedContext = { hasUncommittedChanges: hasChanges, counts, branches };
    const view = computeGraphView(get(), { commits, stashes, uncommitted });
    const selectedCommit = get().selectedCommit;
    set({
      uncommittedStagedFiles: payload.stagedFiles,
      uncommittedUnstagedFiles: payload.unstagedFiles,
      uncommittedConflictFiles: payload.conflictFiles,
      conflictType: payload.conflictType,
      uncommittedCounts: counts,
      hasUncommittedChanges: hasChanges,
      ...view,
    });
    // Auto-refresh details panel from the already-received data (avoids a redundant backend round-trip)
    if (selectedCommit === UNCOMMITTED_HASH && get().detailsPanelOpen) {
      // No fallback when HEAD's commit is outside the loaded batch — better to
      // show no parent than a wrong one (mirrors mergeUncommittedIntoCommits).
      const headHash = findHeadCommitHash(commits);
      const details: CommitDetails = {
        hash: UNCOMMITTED_HASH,
        abbreviatedHash: '---',
        parents: headHash ? [headHash] : [],
        author: '---',
        authorEmail: '',
        authorDate: Date.now(),
        committer: '---',
        committerEmail: '',
        committerDate: Date.now(),
        subject: buildUncommittedSubject(counts.stagedCount, counts.unstagedCount, counts.untrackedCount),
        body: '',
        files: allFiles,
        stats: allFiles.reduce((acc, f) => ({
          additions: acc.additions + (f.additions ?? 0),
          deletions: acc.deletions + (f.deletions ?? 0),
        }), { additions: 0, deletions: 0 }),
      };
      set({ commitDetails: details });
    }
  },
  setConflictState: (_state) => {
    // Conflict state is primarily delivered via uncommittedChanges payload;
    // this handler is available for standalone conflict state queries
  },
  whatsNew: null,
  setWhatsNew: (payload) => set({ whatsNew: payload }),
  whatsNewBrowseOpen: false,
  setWhatsNewBrowseOpen: (open) => set({ whatsNewBrowseOpen: open }),
  recomputeVisibility: () => {
    const { commits, stashes } = get();
    const view = computeGraphView(get(), { commits, stashes, uncommitted: getUncommittedContext(get()) });
    set({
      ...view,
      fetchGeneration: get().fetchGeneration + 1,
      filteredViewGeneration: get().filteredViewGeneration + 1,
      consecutiveEmptyBatches: 0,
      filteredOutCount: 0,
      showGapIndicator: false,
    });
  },
  resetAllFilters: (options) => set((state) => {
    const preserveBranches = options?.preserveBranches ?? false;
    return {
      filters: {
        maxCount: state.filters.maxCount,
        ...(preserveBranches && state.filters.branches ? { branches: state.filters.branches } : {}),
      },
      totalLoadedWithoutFilter: null,
      ...clearedReveals(state),
    };
  }),
  // A reveal changes no filter, so it goes through applyGraphViewChange, not recomputeVisibility.
  revealCommit: (hash) => {
    const { revealedCommitHashes, revealedExtraCommits } = get();
    applyRevealChange({ revealedCommitHashes: new Set(revealedCommitHashes).add(hash), revealedExtraCommits });
  },
  addRevealedExtraCommit: (commit) => {
    const { revealedCommitHashes, revealedExtraCommits } = get();
    applyRevealChange({
      revealedCommitHashes: new Set(revealedCommitHashes).add(commit.hash),
      revealedExtraCommits: [...revealedExtraCommits.filter((extra) => extra.hash !== commit.hash), commit],
    });
  },
  replaceRevealedExtraCommits: (requestedHashes, commits) => {
    const requested = new Set(requestedHashes);
    const reread = new Map(commits.map((commit) => [commit.hash, commit]));
    const revealedCommitHashes = new Set(get().revealedCommitHashes);
    const revealedExtraCommits: Commit[] = [];
    let changed = false;
    for (const extra of get().revealedExtraCommits) {
      const current = requested.has(extra.hash) ? reread.get(extra.hash) : extra;
      if (current) revealedExtraCommits.push(current);
      else revealedCommitHashes.delete(extra.hash);
      if (!current || !sameRefs(current, extra)) changed = true;
    }
    // A refresh re-reads every extra, and almost always gets them back unchanged: skip the recompute.
    if (changed) applyRevealChange({ revealedCommitHashes, revealedExtraCommits });
  },
  clearRevealedCommits: () => {
    applyRevealChange(clearedReveals(get()));
  },
  setIsRefreshing: (isRefreshing) => set({ isRefreshing }),
  setInitialData: (payload) => {
    const state = get();
    // Use new commits if provided, else reuse existing (fingerprint-unchanged refresh)
    const commits = payload.commits ?? state.commits;
    const stashes = payload.stashes.length > 0 ? payload.stashes : state.stashes;
    const remotes = payload.remotes.length > 0 ? payload.remotes : state.remotes;
    const worktrees = payload.worktrees.length > 0 ? payload.worktrees : state.worktreeList;
    const payloadHasUncommitted =
      payload.uncommittedChanges.stagedCount > 0
      || payload.uncommittedChanges.unstagedCount > 0
      || payload.uncommittedChanges.untrackedCount > 0
      || payload.uncommittedChanges.conflictFiles.length > 0
      || payload.uncommittedChanges.stagedFiles.length > 0
      || payload.uncommittedChanges.unstagedFiles.length > 0;
    const uncommittedChanges = payloadHasUncommitted
      ? payload.uncommittedChanges
      : {
          stagedFiles: state.uncommittedStagedFiles,
          unstagedFiles: state.uncommittedUnstagedFiles,
          conflictFiles: state.uncommittedConflictFiles,
          conflictType: state.conflictType,
          stagedCount: state.uncommittedCounts.stagedCount,
          unstagedCount: state.uncommittedCounts.unstagedCount,
          untrackedCount: state.uncommittedCounts.untrackedCount,
        };

    // Extract uncommitted changes
    const hasChanges = uncommittedChanges.stagedCount + uncommittedChanges.unstagedCount + uncommittedChanges.untrackedCount > 0;
    const counts = {
      stagedCount: uncommittedChanges.stagedCount,
      unstagedCount: uncommittedChanges.unstagedCount,
      untrackedCount: uncommittedChanges.untrackedCount,
    };

    const uncommitted: UncommittedContext = { hasUncommittedChanges: hasChanges, counts, branches: payload.branches };
    // `perf topology` telemetry (US5): wrap the existing computation for the
    // initial load only; the one-shot flag keeps refreshes/re-renders free.
    const measureTopology = !topologyPerfSent && commits.length > 0;
    const topologyStart = measureTopology ? performance.now() : 0;
    // Compute hidden hashes, merged commits, and topology in one pass
    const view = computeGraphView(state, {
      commits,
      stashes,
      uncommitted,
      userSettings: state.pendingUserSettings ?? state.userSettings,
    });
    const { mergedCommits, selectedCommitIndex } = view;
    if (measureTopology) {
      topologyPerfSent = true;
      trackUi({
        kind: 'perf',
        perfKind: 'topology',
        durationMs: performance.now() - topologyStart,
        commitCountBucket: toCommitCountBucket(commits.length),
      });
    }

    // Preserve selection for hashes that still exist
    const newHashSet = new Set(mergedCommits.map((c) => c.hash));
    const selectedCommit = state.selectedCommit;

    const worktreeLookups = buildWorktreeLookups(worktrees);

    set({
      commits,
      branches: payload.branches,
      stashes,
      uncommittedStagedFiles: uncommittedChanges.stagedFiles,
      uncommittedUnstagedFiles: uncommittedChanges.unstagedFiles,
      uncommittedConflictFiles: uncommittedChanges.conflictFiles,
      conflictType: uncommittedChanges.conflictType,
      uncommittedCounts: counts,
      hasUncommittedChanges: hasChanges,
      remotes,
      worktreeList: worktrees,
      worktreeListLoading: false,
      ...worktreeLookups,
      // NOTE: cherry-pick / rebase / revert / merge in-progress flags are intentionally
      // NOT set here. The `initialData` payload always carries synthetic `'idle'` values
      // (the backend resolves the real state asynchronously in `sendDeferredRepoData`).
      // Applying them here would flip an active operation's banner to "idle" on every
      // watcher-triggered refresh until the deferred `cherryPickState`/`rebaseState`/
      // `revertState`/`mergeState` messages restore it — a visible flicker. Those
      // dedicated messages are the single source of truth; store defaults cover the
      // first load.
      ...view,
      // An unchanged list keeps its own answer: a page dropped as stale is still to be loaded.
      hasMore: payload.hasMore || (payload.commits === null && state.hasMore),
      loading: false,
      ...(state.pendingUserSettings
        ? {
            userSettings: state.pendingUserSettings,
            pendingUserSettings: undefined,
            filters: { ...state.filters, maxCount: state.pendingUserSettings.batchCommitSize },
          }
        : {}),
      isRefreshing: false,
      // New commits: paging starts over, unless they cover every page already loaded
      ...(payload.commits !== null ? {
        prefetching: false,
        fetchGeneration: state.fetchGeneration + 1,
        totalLoadedWithoutFilter: payload.totalLoadedWithoutFilter || null,
        pendingCommitCheckout: null,
        signatureCache: retainByHash(state.signatureCache, newHashSet),
        signatureLoading: retainByHash(state.signatureLoading, newHashSet),
        signaturePresence: retainByHash(state.signaturePresence, newHashSet),
        signaturePresenceLoading: {},
        signaturePresenceFailed: {},
        containingBranchesCache: new Map(),
        hoveredCommitHash: null,
        tooltipAnchorRect: null,
        ...(payload.keepsLoadedPages
          ? { lastBatchStartIndex: Math.min(state.lastBatchStartIndex, commits.length) }
          : { lastBatchStartIndex: 0, consecutiveEmptyBatches: 0, filteredOutCount: 0, showGapIndicator: false }),
      } : {
        totalLoadedWithoutFilter: state.totalLoadedWithoutFilter ?? (payload.totalLoadedWithoutFilter || null),
      }),
      selectedCommit: selectedCommitIndex >= 0 ? selectedCommit : undefined,
      selectedCommitIndex,
      selectedCommits: state.selectedCommits.filter((h) => newHashSet.has(h)),
      lastClickedHash: state.lastClickedHash && newHashSet.has(state.lastClickedHash) ? state.lastClickedHash : undefined,
    });
  },
  setSubmodules: (submodules, stack) => set((state) => ({
    submodules,
    submoduleStack: stack ?? state.submoduleStack,
  })),
  pushSubmodule: (entry) => set((state) => ({
    submoduleStack: [...state.submoduleStack, entry],
  })),
  popSubmodule: () => set((state) => ({
    submoduleStack: state.submoduleStack.slice(0, -1),
  })),
  // Compare refs (042-compare-refs)
  setSlotA: (value) => set((state) => {
    const prev = state.compareSelection.a;
    const kindChanged = (prev?.kind ?? null) !== (value?.kind ?? null);
    const recents = value
      ? [value, ...state.compareSelection.recents.filter((r) => !slotsEqual(r, value))].slice(0, COMPARE_RECENTS_MAX)
      : state.compareSelection.recents;
    return {
      compareSelection: {
        ...state.compareSelection,
        a: value,
        aResolvedHash: null,
        // Reset modeOverride when slot kind changes so the default rule re-applies (research Decision 4)
        modeOverride: kindChanged ? null : state.compareSelection.modeOverride,
        recents,
      },
      comparePanelUI: { ...state.comparePanelUI, inlineError: null },
    };
  }),
  setSlotB: (value) => set((state) => {
    const prev = state.compareSelection.b;
    const kindChanged = (prev?.kind ?? null) !== (value?.kind ?? null);
    const recents = value
      ? [value, ...state.compareSelection.recents.filter((r) => !slotsEqual(r, value))].slice(0, COMPARE_RECENTS_MAX)
      : state.compareSelection.recents;
    return {
      compareSelection: {
        ...state.compareSelection,
        b: value,
        bResolvedHash: null,
        modeOverride: kindChanged ? null : state.compareSelection.modeOverride,
        recents,
      },
      comparePanelUI: { ...state.comparePanelUI, inlineError: null },
    };
  }),
  swapSlots: () => set((state) => ({
    compareSelection: {
      ...state.compareSelection,
      a: state.compareSelection.b,
      b: state.compareSelection.a,
      aResolvedHash: state.compareSelection.bResolvedHash,
      bResolvedHash: state.compareSelection.aResolvedHash,
    },
    comparePanelUI: { ...state.comparePanelUI, inlineError: null },
  })),
  setCompareModeOverride: (mode) => set((state) => ({
    compareSelection: { ...state.compareSelection, modeOverride: mode },
  })),
  clearCompareState: () => set({
    compareSelection: { ...EMPTY_COMPARE_SELECTION, recents: [] },
    compareResult: null,
    comparePanelUI: { ...EMPTY_COMPARE_PANEL_UI_STATE },
  }),
  beginCompare: (requestId) => set({
    comparePanelUI: { loading: true, inlineError: null, activeRequestId: requestId, refreshing: false },
    compareResult: null,
    detailsPanelOpen: true,
  }),
  endCompareSuccess: (result) => set((state) => {
    const idle = { ...EMPTY_COMPARE_PANEL_UI_STATE };
    if (state.comparePanelUI.refreshing) {
      // A quiet re-run (#199). The compare was dismissed meanwhile (a commit
      // was selected) → drop the answer. Unchanged → keep the shown object, so
      // nothing re-renders and scroll/expanded folders survive. The panel's
      // open state is the user's either way.
      if (!state.compareResult || sameCompareResult(state.compareResult, result)) {
        return { comparePanelUI: idle };
      }
      return { compareResult: result, comparePanelUI: idle };
    }
    return {
      compareResult: result,
      comparePanelUI: idle,
      detailsPanelOpen: true,
      compareSelection: {
        ...state.compareSelection,
        aResolvedHash: result.aResolvedHash,
        bResolvedHash: result.bResolvedHash,
      },
    };
  }),
  endCompareError: (message) => set({
    comparePanelUI: { ...EMPTY_COMPARE_PANEL_UI_STATE, inlineError: message },
  }),
  endCompareCancelled: () => set({
    comparePanelUI: { ...EMPTY_COMPARE_PANEL_UI_STATE },
  }),
  maybeRerunCompareForWorkingTree: () => {
    const state = get();
    if (!state.compareResult) return;
    const { a, b } = state.compareSelection;
    const involvesWorkingTree = a?.kind === 'workingTree' || b?.kind === 'workingTree';
    if (!involvesWorkingTree) return;
    if (!a || !b) return;
    // Re-dispatch with the current selection, quietly: an auto-refresh fires on
    // many `.git` events that change nothing, so the shown result must not blank
    // into a loading state or reopen a closed panel (#199). The requestId still
    // goes through latest-wins, so a compare the user starts supersedes it.
    const requestId = generateCompareRequestId();
    set({ comparePanelUI: { loading: false, inlineError: null, activeRequestId: requestId, refreshing: true } });
    import('../rpc/rpcClient').then(({ rpcClient }) => {
      const mode = computeEffectiveMode(a, b, state.compareSelection.modeOverride);
      rpcClient.send({ type: 'compareRefs', payload: { a, b, mode, requestId } });
    });
  },
}));

/**
 * Whether a re-run produced the same compare as the one on screen. Both come
 * from the same backend serializer, so a structural string comparison is exact,
 * and it runs once per refresh rather than per render.
 */
function sameCompareResult(a: CompareResult, b: CompareResult): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function generateCompareRequestId(): string {
  // Lightweight ID generator — does not need to be cryptographically unique,
  // only unique within the lifetime of a single in-flight compare request.
  return `cmp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function computeEffectiveMode(a: SlotValue, b: SlotValue, override: CompareMode | null): CompareMode {
  if (override) return override;
  if (a.kind === 'workingTree' || b.kind === 'workingTree') return 'two-dot';
  const aIsRef = a.kind === 'branch' || a.kind === 'tag';
  const bIsRef = b.kind === 'branch' || b.kind === 'tag';
  if (aIsRef && bIsRef) return 'three-dot';
  return 'two-dot';
}
