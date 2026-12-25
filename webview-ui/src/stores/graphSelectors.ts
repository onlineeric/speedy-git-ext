/**
 * Derived reads of the graph store that more than one component needs.
 *
 * Each is a single selector returning a primitive or an existing store object,
 * so a subscriber re-renders only when its own answer changes — and, more
 * importantly, every caller derives the answer the same way. These used to be
 * spelled out per component, which let the commit menu and the branch menu
 * disagree about something as basic as "is an operation running right now".
 */
import type { CSSProperties } from 'react';
import type { Author, Branch } from '@shared/types';
import { getAutolinkRules, type AutolinkRule } from '../utils/autolinks';
import { getColor, getLaneColorStyle, resolvePalette } from '../utils/colorUtils';
import { useGraphStore } from './graphStore';

/** The fields that say whether THIS tab is running something. */
export interface OwnOperationState {
  loading: boolean;
  isLoadingRepo: boolean;
  activeBranchCheckout: unknown;
  rebaseInProgress: boolean;
  cherryPickInProgress: boolean;
  revertInProgress: boolean;
  mergeInProgress: boolean;
}

/**
 * Whether a git operation is occupying the repository **in this tab**.
 *
 * `peerOperationInProgress` is deliberately absent. Another view's operation
 * drives a notice, never a disabled control: a peer's operation can be long — a
 * commit parked in a slow `pre-commit` hook — and the only Cancel lives in the
 * tab that started it, so folding the two together would strand every other
 * view with no way out.
 */
export function isOwnOperationInProgress(state: OwnOperationState): boolean {
  return (
    state.loading ||
    state.isLoadingRepo ||
    state.activeBranchCheckout !== null ||
    state.rebaseInProgress ||
    state.cherryPickInProgress ||
    state.revertInProgress ||
    state.mergeInProgress
  );
}

/**
 * Whether a git operation is occupying the repository.
 *
 * Items that depend on this are *disabled*, never hidden — an option that
 * vanishes during the brief refresh a filter change triggers reads as a bug.
 */
export function useOperationInProgress(): boolean {
  return useGraphStore(isOwnOperationInProgress);
}

/**
 * The checked-out local branch, or null in detached HEAD.
 *
 * Remote-tracking entries are excluded: only a local branch can be the one git
 * moves when you reset, rebase onto, or commit.
 */
export function useCurrentLocalBranch(): Branch | null {
  return useGraphStore((s) => s.branches.find((b) => b.current && !b.remote) ?? null);
}

/**
 * The graph's first lane color, and the badge style built from it.
 *
 * For badges shown *outside* the graph — the legend, release notes — where a
 * sample should look like something the user has already seen on screen. Read
 * from the palette setting rather than hardcoded, since `speedyGit.graphColors`
 * is the user's to change; lane 0 is simply the first column's color.
 */
export function useFirstLaneBadgeStyle(): { laneColor: string; laneColorStyle: CSSProperties } {
  const graphColors = useGraphStore((s) => s.userSettings.graphColors);
  const laneColor = getColor(0, resolvePalette(graphColors));
  return { laneColor, laneColorStyle: getLaneColorStyle(laneColor) };
}

/**
 * The autolink rules for this tab's repository: custom entries plus, when
 * enabled and confidently detected, the GitHub/GitLab remote's references.
 *
 * Returns the same array until a setting or the remote list changes, so every
 * row, the details panel and the tooltip can each ask without breaking a memo.
 */
export function useAutolinkRules(): readonly AutolinkRule[] {
  // Built inside the selector, so a refresh that re-sends an equal remote list
  // yields the same cached array and no subscriber re-renders.
  return useGraphStore((s) =>
    getAutolinkRules(s.userSettings.customAutolinks, s.userSettings.remoteAutolinksEnabled, s.remotes),
  );
}

/**
 * Whether this view's own Fetch is running on the displayed repository. A fetch
 * still running on a repository the view has left does not count.
 */
export function isDisplayedRepoFetching(
  state: { fetchingRepoPaths: ReadonlySet<string>; displayedRepoPath: string },
): boolean {
  return state.fetchingRepoPaths.has(state.displayedRepoPath);
}

const NO_AUTHORS: Author[] = [];

/**
 * The displayed repo's author list, empty until its first scan answers. Each
 * repo's entry is its own array, so switching repos can never show another
 * repo's authors.
 */
export function useDisplayedRepoAuthors(): Author[] {
  return useGraphStore((s) => s.authorScansByRepo.get(s.displayedRepoPath)?.list ?? NO_AUTHORS);
}

/** The displayed repo's `user.email`: null when not set, undefined until read. */
export function useDisplayedRepoUserEmail(): string | null | undefined {
  return useGraphStore((s) => s.userEmailByRepo.get(s.displayedRepoPath));
}

/** Whether the displayed repo has never been scanned and a scan is running now. */
export function useDisplayedRepoAuthorsFirstLoad(): boolean {
  return useGraphStore((s) => {
    const scan = s.authorScansByRepo.get(s.displayedRepoPath);
    return scan?.status === 'loading' && !scan.list;
  });
}
