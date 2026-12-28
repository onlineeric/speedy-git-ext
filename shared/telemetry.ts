import type { RequestMessage } from './messages.js';

/**
 * Closed telemetry vocabulary (049-usage-telemetry).
 *
 * Single source of truth for BOTH processes: every event name, property value,
 * and permitted literal lives here. Extending telemetry means extending these
 * catalogs — no free-form strings are representable anywhere (FR-005/FR-006).
 */

/** Every event name the extension can emit. */
export type TelemetryEventName =
  | 'activate'
  | 'panelOpened'
  | 'operation'
  | 'uiInteraction'
  | 'dialogOutcome'
  | 'settingsSnapshot'
  | 'perf'
  | 'error';

// ---------------------------------------------------------------------------
// Tracked operations (allowlist for the router middleware)
// ---------------------------------------------------------------------------

const TRACKED_OPERATION_LIST = [
  'checkoutBranch', 'checkoutCommit', 'stashAndCheckout', 'stashAndCheckoutCommit',
  'createBranch', 'renameBranch', 'deleteBranch', 'deleteRemoteBranch', 'mergeBranch',
  'continueMerge', 'abortMerge',
  'fastForwardLocalBranch', 'push', 'pull', 'fetch',
  'addRemote', 'removeRemote', 'editRemote',
  'createTag', 'deleteTag', 'pushTag',
  'applyStash', 'popStash', 'dropStash', 'stashWithMessage', 'stashSelected',
  'resetBranch', 'cherryPick', 'abortCherryPick', 'continueCherryPick',
  'revert', 'continueRevert', 'abortRevert',
  'rebase', 'interactiveRebase', 'abortRebase', 'continueRebase', 'dropCommit',
  // `getCommitMessage` is a read and `cancelCommitWait` is a control message; neither is an operation.
  'amendCommit', 'createFixupCommit',
  'updateSubmodule', 'initSubmodule',
  'addWorktree', 'removeWorktree', 'pruneWorktree', 'openWorktree',
  'stageFiles', 'unstageFiles', 'stageAll', 'unstageAll', 'discardFiles', 'discardAllUnstaged',
  // Read-only, but user-initiated from a single click and potentially expensive
  // (Go to HEAD may walk the whole log), so its outcome and duration are worth
  // the same signal as the mutating operations.
  'compareRefs', 'locateHead',
] as const satisfies readonly RequestMessage['type'][];

/** A user-initiated git operation eligible for `operation` events. */
export type TrackedOperation = (typeof TRACKED_OPERATION_LIST)[number];

/**
 * Allowlist consulted by the router middleware. Chatty/read/high-frequency
 * request types (getCommits, loadMoreCommits, refresh, …) are deliberately
 * absent (FR-002); untracked dispatches take the pre-existing code path.
 */
export const TRACKED_OPERATIONS: ReadonlySet<RequestMessage['type']> = new Set(TRACKED_OPERATION_LIST);

/**
 * The tracked operations that actually CHANGE the repository — the tracked list
 * minus the two read-only members documented above.
 *
 * Derived rather than spelled out again, so the two lists cannot drift. This is
 * what the router mirrors to peer tabs as "another view is busy"; a read-only
 * operation is nobody else's business.
 */
const READ_ONLY_TRACKED_OPERATIONS: ReadonlySet<RequestMessage['type']> = new Set(['compareRefs', 'locateHead']);

export const MUTATING_OPERATIONS: ReadonlySet<RequestMessage['type']> = new Set(
  TRACKED_OPERATION_LIST.filter((operation) => !READ_ONLY_TRACKED_OPERATIONS.has(operation)),
);

// ---------------------------------------------------------------------------
// Panel opening (which entry point, and how many graphs are now open)
// ---------------------------------------------------------------------------

export const PANEL_OPENED_TRIGGERS = [
  'command', 'scmButton', 'statusBar', 'toolbarButton', 'commandPalette', 'splitEditor',
] as const;

export type PanelOpenedTrigger = (typeof PANEL_OPENED_TRIGGERS)[number];

/** Bucketed so an exact tab count never becomes a fingerprint. */
export const TAB_COUNT_BUCKETS = ['1', '2', '3-5', '6+'] as const;

export type TabCountBucket = (typeof TAB_COUNT_BUCKETS)[number];

export function toTabCountBucket(n: number): TabCountBucket {
  if (!Number.isFinite(n) || n <= 1) return '1';
  if (n === 2) return '2';
  if (n <= 5) return '3-5';
  return '6+';
}

// ---------------------------------------------------------------------------
// Commit-count buckets (anti-fingerprinting, FR-013)
// ---------------------------------------------------------------------------

export const COMMIT_COUNT_BUCKETS = ['<=500', '501-1000', '1001-5000', '5001-10000', '>10000'] as const;

export type CommitCountBucket = (typeof COMMIT_COUNT_BUCKETS)[number];

/** Bucket a repository-content-derived count; exact values never leave the process. */
export function toCommitCountBucket(n: number): CommitCountBucket {
  if (!Number.isFinite(n) || n <= 500) return '<=500';
  if (n <= 1000) return '501-1000';
  if (n <= 5000) return '1001-5000';
  if (n <= 10000) return '5001-10000';
  return '>10000';
}

// ---------------------------------------------------------------------------
// UI interaction catalog (surfaces, actions, dialogs)
// ---------------------------------------------------------------------------

export const UI_SURFACES = [
  'commitMenu',
  'branchMenu',
  'branchBadge',
  'tagMenu',
  'stashMenu',
  'authorMenu',
  'dateMenu',
  'uncommittedMenu',
  'remoteBranchMenu',
  'worktreeMenu',
  'toolbar',
  'toolbarContextMenu',
  'helpDialog',
  'whatsNewDialog',
  'panelToggle',
  'columnHeader',
  'avatarSettings',
  'commitDetails',
  // Where an autolink in a commit message was clicked (commitDetails above is the third)
  'commitRow',
  'commitTooltip',
  // Autolinks section of the View settings dialog
  'autolinkSettings',
  // The Settings dialog's footer, shown while a setting has unsaved changes
  'settingsDialog',
  // The Filter panel (its own controls; opening/closing it is a panelToggle)
  'filterPanel',
  // The title bar of a diff/file editor Speedy Git opened (a backend command, not the webview)
  'diffEditor',
] as const;

export type UiSurface = (typeof UI_SURFACES)[number];

export const UI_ACTIONS = [
  // Toolbar buttons (ControlBar)
  'filter', 'search', 'compare', 'worktrees', 'refresh', 'fetch', 'goToHead', 'openNewGraphTab', 'view', 'remote', 'settings', 'whatsNew', 'manuals', 'help',
  'moreActions', 'moreOptions',
  // Toolbar right-click menu
  'toggleLabels', 'toggleRemoteButton',
  // Help dialog links (which support surface the user chose)
  'helpOpenWebsite', 'helpReportIssue', 'helpOpenRepository', 'helpOpenChangelog', 'helpOpenMarketplace',
  'helpCopyIssuesUrl',
  // "What's new" dialog: which release-note link the user followed, and the
  // footer arrows that browse to an older / newer release's notes
  'whatsNewOpenContribution', 'whatsNewOpenWebsite', 'whatsNewOpenManual', 'whatsNewOlderVersion', 'whatsNewNewerVersion',
  // Commit context menu
  'compareCommits', 'setCompareBase', 'compareWithBase',
  'checkoutCommit', 'createBranch', 'createTag', 'createWorktree',
  'cherryPick', 'rebase', 'interactiveRebase',
  'revert', 'continueRevert', 'abortRevert', 'dropCommit',
  // `merge` itself is listed with the badge menus below — the commit row now
  // offers it too, and one action id covers both surfaces.
  'continueMerge', 'abortMerge',
  'copyHash', 'copyShortHash', 'copyMessage',
  // Amend Last Commit. The two options are their own actions rather than
  // properties on the operation event, which carries a fixed property set with
  // nowhere to hang them; each is emitted on confirm only when its box was
  // checked, so a plain message-only amend emits neither and the message-only
  // share stays derivable from the operation count.
  'amendCommit', 'amendIncludeStaged', 'amendForcePush',
  // Create Fixup Commit. Same pattern as amend: the menu click, then on confirm
  // the chosen kind plus each option that was on.
  'createFixupCommit',
  'fixupKindFixup', 'fixupKindSquash', 'fixupKindAmend', 'fixupKindReword',
  'fixupIncludeAllTracked', 'fixupSquashMessage',
  // Rebase dialog options, emitted on confirm only when the box was checked.
  'rebaseAutosquash', 'interactiveRebaseAutosquash',
  'resetSoft', 'resetMixed', 'resetHard',
  // Branch / remote-branch / tag badge menus
  'checkout', 'checkoutDoubleClick', 'merge', 'renameBranch', 'push', 'pull', 'fastForward',
  'deleteBranch', 'deleteRemoteBranch', 'pushTag', 'deleteTag',
  'copyName', 'toggleBranchFilter',
  // Worktree menu items (rendered inside branch-badge menus)
  'openWorktree', 'removeWorktree',
  // Stash menu
  'applyStash', 'popStash', 'dropStash',
  // Author / date cell menus
  'toggleAuthorFilter', 'filterFromDate', 'filterToDate',
  // Uncommitted-node menu
  'stash', 'stageAll', 'unstageAll', 'discardAll', 'selectFiles',
  // Panel toggles (TogglePanel widgets)
  'filterOpen', 'filterClose', 'searchOpen', 'searchClose',
  'compareOpen', 'compareClose', 'worktreeOpen', 'worktreeClose',
  // Column show/hide (commit list settings)
  'columnShowHash', 'columnHideHash', 'columnShowMessage', 'columnHideMessage',
  'columnShowAuthor', 'columnHideAuthor', 'columnShowDate', 'columnHideDate',
  'columnShowCommitDate', 'columnHideCommitDate',
  'columnShowSignature', 'columnHideSignature',
  // Commit details panel: the navigate icon beside a Parents/Children hash
  'goToParent', 'goToChild',
  // Commit details panel: "Open Changes" on a file list, by which list it was
  'openChangesCommit', 'openChangesStash', 'openChangesStaged', 'openChangesUnstaged', 'openChangesCompare',
  // Diff editor title bar: the Open File button
  'openWorkingFile',
  // Filter panel: the revealed-commits chip's Hide button
  'clearRevealedCommits',
  // Avatar settings section (View popover) + the Author-header shortcut to it
  'avatarAuthorizeClick', 'avatarRemoveTokenClick', 'avatarRefreshDaysChange', 'avatarSettingsShortcut', 'avatarClearCache',
  // An autolink in a commit message was opened, by which kind of rule matched it
  'openAutolinkCustom', 'openAutolinkGitHub', 'openAutolinkGitLab',
  // Autolinks settings section (View settings dialog)
  'customAutolinksSave', 'remoteAutolinksEnable', 'remoteAutolinksDisable',
  // Settings dialog footer, with unsaved changes
  'settingsSave', 'settingsSaveAndClose', 'settingsDiscardAndClose',
] as const;

export type UiAction = (typeof UI_ACTIONS)[number];

export const DIALOG_IDS = [
  'checkoutCommit', 'checkoutWithPull', 'stashAndCheckout', 'checkoutWorktree',
  'createBranch', 'renameBranch', 'deleteBranch', 'deleteRemoteBranch',
  'merge', 'push', 'fastForward',
  'createTag', 'deleteTag', 'pushTag',
  'cherryPick', 'revert', 'reset', 'rebase', 'interactiveRebase', 'dropCommit', 'amendCommit',
  'createFixupCommit',
  'stash', 'dropStash', 'discard', 'discardAll', 'filePicker',
  'createWorktree', 'removeWorktree', 'pruneWorktree',
  'removeRemote',
  // GitHub sign-in prompt for avatar lookups: confirmed = granted, cancelled = declined
  'avatarAuthorize',
  // First-run release notes; only ever 'confirmed' — it has no cancelling action
  'whatsNew',
] as const;

export type DialogId = (typeof DIALOG_IDS)[number];

export type DialogOutcome = 'confirmed' | 'cancelled';

// ---------------------------------------------------------------------------
// Webview → backend payload (the ONLY shape the trackUiEvent RPC accepts)
// ---------------------------------------------------------------------------

export type UiTelemetryEvent =
  | { kind: 'uiInteraction'; surface: UiSurface; action: UiAction }
  | { kind: 'dialogOutcome'; dialog: DialogId; outcome: DialogOutcome }
  | { kind: 'perf'; perfKind: 'topology'; durationMs: number; commitCountBucket: CommitCountBucket };

// ---------------------------------------------------------------------------
// Error areas (standalone `error` events — untracked-path failures only, FR-014)
// ---------------------------------------------------------------------------

export const ERROR_AREAS = [
  'gitExecutor', 'logService', 'watcher', 'repoDiscovery', 'avatarService', 'dataLoader', 'stateStore', 'other',
] as const;

export type ErrorArea = (typeof ERROR_AREAS)[number];

// ---------------------------------------------------------------------------
// Runtime validation (the funnel never trusts webview input)
// ---------------------------------------------------------------------------

/** Ceiling applied to duration measurements to keep garbage out of aggregates. */
export const MAX_TELEMETRY_DURATION_MS = 600_000; // 10 minutes

const UI_SURFACE_SET: ReadonlySet<string> = new Set(UI_SURFACES);
const UI_ACTION_SET: ReadonlySet<string> = new Set(UI_ACTIONS);
const DIALOG_ID_SET: ReadonlySet<string> = new Set(DIALOG_IDS);
const COMMIT_COUNT_BUCKET_SET: ReadonlySet<string> = new Set(COMMIT_COUNT_BUCKETS);

function hasExactKeys(value: object, keys: readonly string[]): boolean {
  const ownKeys = Object.keys(value);
  return ownKeys.length === keys.length && keys.every((key) => ownKeys.includes(key));
}

function isCatalogString(value: unknown, catalog: ReadonlySet<string>): boolean {
  return typeof value === 'string' && catalog.has(value);
}

function isValidDurationMs(value: unknown): boolean {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

/**
 * Strict runtime validator for webview-reported UI events: set membership on
 * every string field, finite non-negative numerics, exact key shape — anything
 * else is dropped at the funnel (data-model validation rules 1–5).
 */
export function isValidUiTelemetryEvent(value: unknown): value is UiTelemetryEvent {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const event = value as Record<string, unknown>;

  switch (event.kind) {
    case 'uiInteraction':
      return (
        hasExactKeys(event, ['kind', 'surface', 'action']) &&
        isCatalogString(event.surface, UI_SURFACE_SET) &&
        isCatalogString(event.action, UI_ACTION_SET)
      );
    case 'dialogOutcome':
      return (
        hasExactKeys(event, ['kind', 'dialog', 'outcome']) &&
        isCatalogString(event.dialog, DIALOG_ID_SET) &&
        (event.outcome === 'confirmed' || event.outcome === 'cancelled')
      );
    case 'perf':
      return (
        hasExactKeys(event, ['kind', 'perfKind', 'durationMs', 'commitCountBucket']) &&
        event.perfKind === 'topology' &&
        isValidDurationMs(event.durationMs) &&
        isCatalogString(event.commitCountBucket, COMMIT_COUNT_BUCKET_SET)
      );
    default:
      return false;
  }
}
