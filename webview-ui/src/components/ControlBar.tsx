import { useState, useEffect } from 'react';
import { useGraphStore } from '../stores/graphStore';
import { rpcClient } from '../rpc/rpcClient';
import { trackUiInteraction } from '../utils/telemetry';
import { RemoteManagementDialog } from './RemoteManagementDialog';
import { HelpDialog } from './HelpDialog';
import { ResponsiveToolbar } from './ResponsiveToolbar';
import { RepoSelector } from './RepoSelector';
import { SubmoduleSelector } from './SubmoduleSelector';
import { MultiBranchDropdown } from './MultiBranchDropdown';
import { addAllLocalBranches } from '../utils/branchSelection';
import { ViewSettingsDialog } from './ViewSettingsDialog';
import { ToolbarIconButton, RemoteButtonToggleItem, TOGGLE_BUTTON_TONES } from './ToolbarIconButton';
import { useMinimumDuration } from '../hooks/useMinimumDuration';
import { isDisplayedRepoFetching, useOperationInProgress } from '../stores/graphSelectors';
import { peerActivityNotice } from '../utils/peerActivityNotice';
import { MANUAL_URL } from '../utils/helpLinks';
import { WARNING_COLOR } from '../utils/themeColors';
import {
  CloudIcon,
  FilterIcon,
  CompareIcon,
  SettingsIcon,
  SearchIcon,
  RefreshIcon,
  FetchIcon,
  GoToHeadIcon,
  NewTabIcon,
  HelpIcon,
  GiftIcon,
  BookIcon,
  ToolbarSeparatorIcon,
  WorktreeIcon,
} from './icons';

/**
 * Panel-toggle telemetry actions (049-usage-telemetry). The four toggle
 * buttons are the panel toggles, so a click is tracked once as a
 * `panelToggle` open/close — not additionally as a plain toolbar click.
 */
const PANEL_TOGGLE_ACTIONS = {
  filter: { open: 'filterOpen', close: 'filterClose' },
  search: { open: 'searchOpen', close: 'searchClose' },
  compare: { open: 'compareOpen', close: 'compareClose' },
  worktree: { open: 'worktreeOpen', close: 'worktreeClose' },
} as const;

/** One full loop of `animate-fetch-arrow`: a quick fetch would otherwise end before the arrow is seen. */
const FETCH_ANIMATION_MS = 1000;

function fetchButtonTitle({ fetchInProgress, backgroundFetchRunning, hasConfiguredRemote }: {
  fetchInProgress: boolean;
  backgroundFetchRunning: boolean;
  hasConfiguredRemote: boolean;
}): string {
  if (fetchInProgress) return 'Fetching all remotes…';
  if (backgroundFetchRunning) return 'Fetching all remotes in the background…';
  return hasConfiguredRemote ? 'Fetch all remotes' : 'No remotes configured';
}

export function ControlBar() {
  const { branches, filters, setFilters, mergedCommits, loading, totalLoadedWithoutFilter, setActiveToggleWidget, activeToggleWidget, isRefreshing } = useGraphStore();
  const graphFilters = useGraphStore((state) => state.filters);
  const isCurrentLinkedWorktree = useGraphStore((state) => state.worktreeList.some((wt) => wt.isCurrent && !wt.isMain));
  const hasConfiguredRemote = useGraphStore((state) => state.remotes.length > 0);
  const showRemoteButton = useGraphStore((state) => state.userSettings.toolbarShowRemoteButton);
  const [remoteDialogOpen, setRemoteDialogOpen] = useState(false);
  const [helpDialogOpen, setHelpDialogOpen] = useState(false);

  // Reconcile selected branches when branch list changes (e.g., after fetch/prune)
  useEffect(() => {
    const currentFilters = useGraphStore.getState().filters;
    const selected = currentFilters.branches;
    if (!selected || selected.length === 0) return;
    const branchNames = new Set(
      branches.flatMap((b) => [b.name, ...(b.remote ? [`${b.remote}/${b.name}`] : [])]),
    );
    const valid = selected.filter((name) => branchNames.has(name));
    if (valid.length !== selected.length) {
      const newBranches = valid.length > 0 ? valid : undefined;
      setFilters({ branches: newBranches });
      rpcClient.getCommits({ ...currentFilters, branches: newBranches });
    }
  }, [branches, setFilters]);

  const applyBranchFilter = (newBranches: string[] | undefined) => {
    setFilters({ branches: newBranches });
    rpcClient.getCommits({ ...filters, branches: newBranches });
  };

  const handleBranchToggle = (branch: string) => {
    const current = filters.branches ?? [];
    const next = current.includes(branch)
      ? current.filter((b) => b !== branch)
      : [...current, branch];
    // When last branch is deselected, clear to "All Branches"
    applyBranchFilter(next.length > 0 ? next : undefined);
  };

  const handleClearSelection = () => {
    applyBranchFilter(undefined);
  };

  const handleSelectAllLocalBranches = () => {
    const next = addAllLocalBranches(filters.branches ?? [], branches);
    if (next) applyBranchFilter(next);
  };

  const handleToggleWidget = (widget: keyof typeof PANEL_TOGGLE_ACTIONS) => {
    const isClosing = activeToggleWidget === widget;
    trackUiInteraction('panelToggle', PANEL_TOGGLE_ACTIONS[widget][isClosing ? 'close' : 'open']);
    setActiveToggleWidget(widget);
  };

  const handleRefresh = () => {
    trackUiInteraction('toolbar', 'refresh');
    useGraphStore.getState().setIsRefreshing(true);
    rpcClient.refresh(filters);
  };

  const fetchInProgress = useGraphStore(isDisplayedRepoFetching);
  const backgroundFetchRunning = useGraphStore((state) => state.backgroundFetchRunning);
  // Never gated on `hasConfiguredRemote`: after a repo switch the remote list is
  // empty until the graph has loaded, which would hide most of a background fetch.
  const fetching = useMinimumDuration(fetchInProgress || backgroundFetchRunning, FETCH_ANIMATION_MS);

  const goToHeadBusy = useGraphStore((state) => state.goToHeadState !== 'idle');
  // Informational only — nothing below is disabled by it.
  const peerBusy = useGraphStore((state) => state.peerOperationInProgress);
  const peerNotice = peerActivityNotice(peerBusy, useOperationInProgress());

  /**
   * Never disabled. A graph is open, so there is always a repository to open
   * another on — and opening a view is not a git operation, so a running one
   * has no claim on it either.
   */
  const handleOpenNewGraphTab = () => {
    trackUiInteraction('toolbar', 'openNewGraphTab');
    rpcClient.openNewGraphTab();
  };

  const handleGoToHead = () => {
    trackUiInteraction('toolbar', 'goToHead');
    rpcClient.goToHead();
  };

  const handleFetch = () => {
    trackUiInteraction('toolbar', 'fetch');
    rpcClient.fetch(undefined, true, filters);
  };

  const iconClass = 'w-6 h-6';
  const separatorClass = 'h-6 w-4 text-[var(--vscode-panel-border)] opacity-90';

  const hasAnyFilter = (graphFilters.branches?.length ?? 0) > 0
    || (graphFilters.authors?.length ?? 0) > 0
    || !!graphFilters.afterDate
    || !!graphFilters.beforeDate;
  const filterTone =
    activeToggleWidget === 'filter'
      ? TOGGLE_BUTTON_TONES.active
      : hasAnyFilter
        ? TOGGLE_BUTTON_TONES.attention
        : TOGGLE_BUTTON_TONES.inactive;
  const searchTone =
    activeToggleWidget === 'search' ? TOGGLE_BUTTON_TONES.active : TOGGLE_BUTTON_TONES.inactive;
  const worktreeTone =
    activeToggleWidget === 'worktree'
      ? TOGGLE_BUTTON_TONES.active
      : isCurrentLinkedWorktree
        ? TOGGLE_BUTTON_TONES.attention
        : TOGGLE_BUTTON_TONES.inactive;
  const worktreeTitle = isCurrentLinkedWorktree ? 'You are in a Worktree' : 'Worktrees';
  // FR-002 (042-compare-refs): three-state Compare toolbar color (idle / open / pending).
  const compareSelection = useGraphStore((state) => state.compareSelection);
  const anyCompareSlotFilled = compareSelection.a !== null || compareSelection.b !== null;
  const compareTone =
    activeToggleWidget === 'compare'
      ? TOGGLE_BUTTON_TONES.active
      : anyCompareSlotFilled
        ? TOGGLE_BUTTON_TONES.attention
        : TOGGLE_BUTTON_TONES.inactive;

  return (
    <div className="flex items-center gap-1 px-2 py-1.5 border-b border-[var(--vscode-panel-border)] bg-[var(--vscode-editor-background)]">
      <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
        <RepoSelector />
        <SubmoduleSelector />

        <MultiBranchDropdown
          branches={branches}
          selectedBranches={filters.branches ?? []}
          onBranchToggle={handleBranchToggle}
          onClearSelection={handleClearSelection}
          onSelectAllLocalBranches={handleSelectAllLocalBranches}
        />
      </div>

      <ResponsiveToolbar
        left={[
          { key: 'filter', element: (
            <ToolbarIconButton
              label="Filter"
              icon={<FilterIcon className={iconClass} />}
              onClick={() => handleToggleWidget('filter')}
              {...filterTone}
              title="Filter"
            />
          ) },
          { key: 'search', element: (
            <ToolbarIconButton
              label="Search"
              icon={<SearchIcon className={iconClass} />}
              onClick={() => handleToggleWidget('search')}
              {...searchTone}
              title="Search commits"
            />
          ) },
          { key: 'compare', element: (
            <ToolbarIconButton
              label="Compare"
              icon={<CompareIcon className={iconClass} />}
              onClick={() => handleToggleWidget('compare')}
              {...compareTone}
              title="Compare refs (Base vs Target)"
            />
          ) },
          { key: 'worktrees', element: (
            <ToolbarIconButton
              label="Worktrees"
              icon={<WorktreeIcon className={iconClass} />}
              onClick={() => handleToggleWidget('worktree')}
              {...worktreeTone}
              title={worktreeTitle}
            />
          ) },
          { key: 'panelsSeparator', element: <ToolbarSeparatorIcon className={separatorClass} /> },
          // Pinned: the last to move into More when the toolbar narrows.
          { key: 'refresh', pinned: true, element: (
            <ToolbarIconButton
              label="Refresh"
              icon={<RefreshIcon className={`${iconClass}${isRefreshing ? ' animate-spin' : ''}`} />}
              onClick={handleRefresh}
              {...(isRefreshing ? TOGGLE_BUTTON_TONES.attention : TOGGLE_BUTTON_TONES.inactive)}
              title="Refresh"
            />
          ) },
          { key: 'fetch', pinned: true, element: (
            <ToolbarIconButton
              label="Fetch"
              icon={<FetchIcon className={iconClass} animating={fetching} />}
              onClick={handleFetch}
              disabled={fetching || loading || !hasConfiguredRemote}
              aria-busy={fetching}
              // Undimmed while fetching: it is disabled because it is working, and must be easy to see.
              {...(fetching
                ? { ...TOGGLE_BUTTON_TONES.attention, className: 'disabled:!opacity-100' }
                : TOGGLE_BUTTON_TONES.inactive)}
              title={fetchButtonTitle({ fetchInProgress, backgroundFetchRunning, hasConfiguredRemote })}
            />
          ) },
          { key: 'navigationSeparator', pinned: true, element: <ToolbarSeparatorIcon className={separatorClass} /> },
          { key: 'head', pinned: true, element: (
            <ToolbarIconButton
              label="HEAD"
              icon={<GoToHeadIcon className={iconClass} />}
              onClick={handleGoToHead}
              disabled={goToHeadBusy || loading}
              aria-label="Go to HEAD commit"
              {...(goToHeadBusy ? TOGGLE_BUTTON_TONES.attention : TOGGLE_BUTTON_TONES.inactive)}
              title="Go to HEAD commit (current checkout)"
            />
          ) },
          { key: 'newTab', element: (
            <ToolbarIconButton
              label="New Tab"
              icon={<NewTabIcon className={iconClass} />}
              onClick={handleOpenNewGraphTab}
              aria-label="Open New Graph Tab"
              {...TOGGLE_BUTTON_TONES.inactive}
              title="Open New Graph Tab"
            />
          ) },
        ]}
        status={<>
          {peerNotice && (
            <span
              className="ml-2 text-xs px-1 whitespace-nowrap"
              style={{ color: WARNING_COLOR }}
              role="status"
            >
              {peerNotice}
            </span>
          )}

          <span className="text-xs text-[var(--vscode-descriptionForeground)] px-1">
            {totalLoadedWithoutFilter !== null ? totalLoadedWithoutFilter : mergedCommits.length} loaded
          </span>
        </>}
        right={<>
          <ViewSettingsDialog />

          {showRemoteButton && (
            <ToolbarIconButton
              label="Remote"
              icon={<CloudIcon className={iconClass} />}
              onClick={() => {
                trackUiInteraction('toolbar', 'remote');
                setRemoteDialogOpen(true);
              }}
              aria-label="Manage Remotes"
              {...TOGGLE_BUTTON_TONES.inactive}
              title="Manage Remotes"
              extraMenuItems={<RemoteButtonToggleItem />}
            />
          )}

          <ToolbarIconButton
            label="Settings"
            icon={<SettingsIcon className={iconClass} />}
            onClick={() => {
              trackUiInteraction('toolbar', 'settings');
              rpcClient.openSettings();
            }}
            aria-label="Open extension settings"
            {...TOGGLE_BUTTON_TONES.inactive}
            title="Extension settings"
            extraMenuItems={<RemoteButtonToggleItem />}
          />

          <ToolbarIconButton
            label="News"
            icon={<GiftIcon className={iconClass} />}
            onClick={() => {
              trackUiInteraction('toolbar', 'whatsNew');
              useGraphStore.getState().setWhatsNewBrowseOpen(true);
            }}
            aria-label="What's new in Speedy Git"
            {...TOGGLE_BUTTON_TONES.inactive}
            title="What's new: release notes for every version"
            extraMenuItems={<RemoteButtonToggleItem />}
          />

          <ToolbarIconButton
            label="Manuals"
            icon={<BookIcon className={iconClass} />}
            onClick={() => {
              trackUiInteraction('toolbar', 'manuals');
              rpcClient.openExternal(MANUAL_URL);
            }}
            aria-label="Open the user manual"
            {...TOGGLE_BUTTON_TONES.inactive}
            title="User manual on speedygit.com"
            extraMenuItems={<RemoteButtonToggleItem />}
          />

          <ToolbarIconButton
            label="Help"
            icon={<HelpIcon className={iconClass} />}
            onClick={() => {
              trackUiInteraction('toolbar', 'help');
              setHelpDialogOpen(true);
            }}
            aria-label="Help and feedback"
            {...TOGGLE_BUTTON_TONES.inactive}
            title="Help & feedback"
            extraMenuItems={<RemoteButtonToggleItem />}
          />
        </>}
      />

      <RemoteManagementDialog open={remoteDialogOpen} onClose={() => setRemoteDialogOpen(false)} />
      <HelpDialog open={helpDialogOpen} onClose={() => setHelpDialogOpen(false)} />
    </div>
  );
}
