import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useGraphStore } from '../stores/graphStore';
import { rpcClient } from '../rpc/rpcClient';
import { CommitTableHeader } from './CommitTableHeader';
import { CommitTableRow } from './CommitTableRow';
import { CherryPickConflictBanner } from './CherryPickConflictBanner';
import { RebaseConflictBanner } from './RebaseConflictBanner';
import { TogglePanel } from './TogglePanel';
import { CommitTooltip } from './CommitTooltip';
import { useTooltipHover } from '../hooks/useTooltipHover';
import { useSignatureColumnLoader } from '../hooks/useSignatureColumnLoader';
import {
  computeAutoFitWidth,
  resolveCommitTableLayout,
  setCommitTableColumnPreferredWidth,
} from '../utils/commitTableLayout';
import { computeScrollTopForRow } from '../utils/rowVisibility';
import { anchoredScrollTop } from '../utils/scrollAnchor';
import { EMPTY_SEARCH_TERMS } from '../utils/searchQuery';
import { CHECKOUT_BADGE_ATTRIBUTE, decideRowClick, isCheckoutGesture } from '../utils/detailsPanelHold';

const ROW_HEIGHT = 28;

interface GraphContainerProps {
  selectedCommit: string | undefined;
  onSelectCommit: (hash: string | undefined) => void;
}

function isCheckoutBadgeClick(event: React.MouseEvent): boolean {
  return isCheckoutGesture(event)
    && event.target instanceof Element
    && event.target.closest(`[${CHECKOUT_BADGE_ATTRIBUTE}]`) !== null;
}

function computeMaxVisibleRefs(width: number): number {
  if (width < 700) return 2;
  if (width < 900) return 3;
  if (width < 1200) return 5;
  return 7;
}

export function GraphContainer({ selectedCommit, onSelectCommit }: GraphContainerProps) {
  const { mergedCommits: commits, topology, maxVisibleRefs, setMaxVisibleRefs } = useGraphStore();
  const prefetching = useGraphStore((state) => state.prefetching);
  const hasMore = useGraphStore((state) => state.hasMore);
  const lastBatchStartIndex = useGraphStore((state) => state.lastBatchStartIndex);
  const hiddenCommitHashes = useGraphStore((state) => state.hiddenCommitHashes);
  const filterKeptCommitHashes = useGraphStore((state) => state.filterKeptCommitHashes);
  const badgedCommitOpacity = useGraphStore((state) => state.badgedCommitOpacity);
  const showGapIndicator = useGraphStore((state) => state.showGapIndicator);
  const filteredOutCount = useGraphStore((state) => state.filteredOutCount);
  const allCommitsCount = useGraphStore((state) => state.commits.length);
  const selectedCommits = useGraphStore((state) => state.selectedCommits);
  const commitTableLayout = useGraphStore((state) => state.commitTableLayout);
  const selectedCommitsSet = useMemo(() => new Set(selectedCommits), [selectedCommits]);
  const toggleSelectedCommit = useGraphStore((state) => state.toggleSelectedCommit);
  const selectCommitRange = useGraphStore((state) => state.selectCommitRange);
  const clearSelectedCommits = useGraphStore((state) => state.clearSelectedCommits);
  const setSelectionAnchor = useGraphStore((state) => state.setSelectionAnchor);
  const selectCommit = useGraphStore((state) => state.selectCommit);
  const holdDetailsPanel = useGraphStore((state) => state.holdDetailsPanel);
  const cancelHeldDetailsPanel = useGraphStore((state) => state.cancelHeldDetailsPanel);
  const hasSelectedRow = useGraphStore((state) => state.selectedCommitIndex >= 0);
  const searchState = useGraphStore((state) => state.searchState);
  const searchTerms = useGraphStore((state) => state.searchTerms);
  const hoveredCommitHash = useGraphStore((state) => state.hoveredCommitHash);
  const userSettings = useGraphStore((state) => state.userSettings);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const { onNodeMouseEnter, onNodeMouseLeave, onTooltipMouseEnter, onTooltipMouseLeave, dismissImmediate } = useTooltipHover();

  const hoveredCommit = useMemo(
    () => hoveredCommitHash ? commits.find((c) => c.hash === hoveredCommitHash) : undefined,
    [hoveredCommitHash, commits]
  );

  // Stable callback refs to avoid breaking CommitTableRow memoization
  const stableOnNodeMouseEnter = useCallback(
    (hash: string, rect: DOMRect) => onNodeMouseEnter(hash, rect),
    [onNodeMouseEnter]
  );
  const stableOnNodeMouseLeave = useCallback(() => onNodeMouseLeave(), [onNodeMouseLeave]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const updateWidth = (width: number) => {
      setContainerWidth(width);
      setMaxVisibleRefs(computeMaxVisibleRefs(width));
    };

    updateWidth(element.clientWidth);

    const observer = new ResizeObserver((entries) => {
      updateWidth(entries[0]?.contentRect.width ?? element.clientWidth ?? 0);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [setMaxVisibleRefs, commits.length]);

  // Dismiss tooltip on scroll
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const handleScroll = () => dismissImmediate();
    element.addEventListener('scroll', handleScroll, { passive: true });
    return () => element.removeEventListener('scroll', handleScroll);
  }, [dismissImmediate]);

  const virtualizer = useVirtualizer({
    count: commits.length,
    getScrollElement: () => containerRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: userSettings.overScan,
  });

  const virtualItems = virtualizer.getVirtualItems();
  const totalSize = virtualizer.getTotalSize();
  const rangeStart = virtualizer.range?.startIndex;
  const rangeEnd = virtualizer.range?.endIndex;

  // Signature history column (047): viewport-first presence + verify scheduling,
  // active only while the column is visible (FR-013/016).
  const signatureColumnVisible = commitTableLayout.columns.signature.visible;
  useSignatureColumnLoader({
    enabled: signatureColumnVisible,
    commits,
    rangeStart: rangeStart ?? 0,
    rangeEnd: rangeEnd ?? -1,
  });

  useEffect(() => {
    if (!hasMore || prefetching) return;
    if (rangeEnd === undefined) return;

    const hasVisibilityFilter = hiddenCommitHashes.size > 0;
    if (hasVisibilityFilter) {
      // With visibility filters: trigger based on visible row proximity to end
      const threshold = userSettings.overScan;
      if (rangeEnd >= commits.length - threshold) {
        // If gap indicator is showing, don't auto-prefetch — wait for scroll-past
        if (!showGapIndicator) {
          rpcClient.firePrefetch();
        }
      }
    } else {
      // Without visibility filters: use existing batch-boundary trigger
      if (rangeEnd >= lastBatchStartIndex) {
        rpcClient.firePrefetch();
      }
    }
  }, [rangeEnd, lastBatchStartIndex, prefetching, hasMore, hiddenCommitHashes.size, commits.length, userSettings.overScan, showGapIndicator]);

  // Trigger prefetch when client-side filter hides ALL cached commits (virtualizer has 0 items)
  useEffect(() => {
    if (commits.length > 0) return;           // scroll trigger handles this case
    if (!hasMore || prefetching) return;
    if (hiddenCommitHashes.size === 0) return; // no filter active; genuinely 0 commits loaded
    if (showGapIndicator) return;              // gap cap reached; "Load more" button handles this
    rpcClient.firePrefetch();
  }, [commits.length, hasMore, prefetching, hiddenCommitHashes.size, showGapIndicator]);

  // Scroll-past-gap-indicator: when user scrolls to the very bottom with gap showing, reset and fetch
  useEffect(() => {
    if (!showGapIndicator || !hasMore || prefetching) return;
    if (rangeEnd === undefined) return;
    if (rangeEnd < commits.length - 1) return;

    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      if (atBottom) {
        // Reset gap state and trigger next batch
        useGraphStore.setState({
          consecutiveEmptyBatches: 0,
          showGapIndicator: false,
        });
        rpcClient.firePrefetch();
        el.removeEventListener('scroll', handleScroll);
      }
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    // Check immediately only if content overflows (user can actually scroll)
    if (el.scrollHeight > el.clientHeight) {
      handleScroll();
    }
    return () => el.removeEventListener('scroll', handleScroll);
  }, [showGapIndicator, hasMore, prefetching, rangeEnd, commits.length]);

  // Rows added or removed above the viewport must not move what the user is looking
  // at. Before paint, so the shift is never visible. A shorter list may already have
  // clamped the element's offset; the virtualizer still holds the one before it.
  const previousRowsRef = useRef(commits);
  useLayoutEffect(() => {
    const previousRows = previousRowsRef.current;
    previousRowsRef.current = commits;
    const element = containerRef.current;
    if (!element || previousRows === commits) return;
    const scrollTop = anchoredScrollTop({
      previousRows,
      rowIndexByHash: topology.commitIndexByHash,
      scrollTop: commits.length < previousRows.length
        ? Math.max(element.scrollTop, virtualizer.scrollOffset ?? 0)
        : element.scrollTop,
      rowHeight: ROW_HEIGHT,
    });
    if (scrollTop !== null) element.scrollTop = scrollTop;
  }, [commits, topology, virtualizer]);

  const scrollSelectedRowIntoView = useCallback(() => {
    const element = containerRef.current;
    if (!element) return;
    const newScrollTop = computeScrollTopForRow({
      rowIndex: useGraphStore.getState().selectedCommitIndex,
      rowHeight: ROW_HEIGHT,
      scrollTop: element.scrollTop,
      viewportHeight: element.clientHeight,
    });
    if (newScrollTop !== null) element.scrollTo({ top: newScrollTop });
  }, []);

  // Changing a filter is the one list change that follows the selection: select a
  // commit in a filtered graph, clear the filter, and it is still on screen among
  // its neighbours. Runs after the anchoring above, which it corrects if needed.
  const filteredViewGeneration = useGraphStore((state) => state.filteredViewGeneration);
  useLayoutEffect(scrollSelectedRowIntoView, [filteredViewGeneration, scrollSelectedRowIntoView]);

  // Keyed on which commit is selected (and whether it has a row), never on its
  // index: a refresh that adds a row above changes the index, and following it
  // would pull the user back to the selection from wherever they had scrolled.
  useEffect(() => {
    if (!hasSelectedRow) return;
    virtualizer.scrollToIndex(useGraphStore.getState().selectedCommitIndex, { align: 'auto' });
  }, [selectedCommit, hasSelectedRow, virtualizer]);

  // The details panel opens only when commit details arrive (after the click),
  // so the bottom panel can shrink the viewport and hide the row the user just
  // clicked. Once the panel is open at the bottom, re-scroll the selected row
  // into the reduced viewport. Reading clientHeight here sees the post-panel
  // layout because the panel mounts in the same React commit.
  const detailsPanelOpen = useGraphStore((state) => state.detailsPanelOpen);
  const detailsPanelPosition = useGraphStore((state) => state.detailsPanelPosition);
  useEffect(() => {
    if (detailsPanelOpen && detailsPanelPosition === 'bottom') scrollSelectedRowIntoView();
  }, [detailsPanelOpen, detailsPanelPosition, scrollSelectedRowIntoView]);

  // Go to HEAD: center the flashed row (overriding the minimal 'auto' scroll
  // above — this effect runs after it) and clear the flash once it has played.
  // Keyed on the hash plus the navigation token, never on the commit list: the
  // token makes a second navigation to the row that is already flashed re-center
  // it, while later appends leave both deps alone and so don't reset the timer.
  const flashCommitHash = useGraphStore((state) => state.flashCommitHash);
  const flashToken = useGraphStore((state) => state.flashToken);
  useEffect(() => {
    if (!flashCommitHash) return;
    const flashIndex = useGraphStore.getState().mergedCommits.findIndex((commit) => commit.hash === flashCommitHash);
    if (flashIndex >= 0) {
      virtualizer.scrollToIndex(flashIndex, { align: 'center' });
    }
    const timer = setTimeout(() => useGraphStore.getState().clearCommitFlash(), 2000);
    return () => clearTimeout(timer);
  }, [flashCommitHash, flashToken, virtualizer]);

  // Keyed on the *hash* of the current match, not on `matchIndices`: every
  // recompute hands back a fresh array, so depending on it would re-scroll the
  // user back on every batch load — defeating the match preservation it pairs with.
  useEffect(() => {
    const { matchIndices, currentMatchIndex } = useGraphStore.getState().searchState;
    const currentMatch = matchIndices[currentMatchIndex];
    if (currentMatch !== undefined) {
      virtualizer.scrollToIndex(currentMatch, { align: 'auto' });
    }
  }, [searchState.currentMatchHash, virtualizer]);

  // Auto-fit the date column when the user switches date format. Skips the
  // initial mount so a previously persisted width is preserved on load.
  // If commits aren't loaded yet, defer the auto-fit (without marking the
  // change as "handled") so it still runs once commits arrive.
  const dateFormatKey = `${userSettings.dateFormat}|${userSettings.dateFormatCustom}`;
  const lastDateFormatKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (lastDateFormatKeyRef.current === null) {
      lastDateFormatKeyRef.current = dateFormatKey;
      return;
    }
    if (lastDateFormatKeyRef.current === dateFormatKey) return;
    if (allCommitsCount === 0) return;
    lastDateFormatKeyRef.current = dateFormatKey;

    const state = useGraphStore.getState();
    let nextLayout = state.commitTableLayout;
    for (const columnId of ['date', 'commitDate'] as const) {
      const autoWidth = computeAutoFitWidth(columnId, state.mergedCommits, state.topology, state.userSettings);
      nextLayout = setCommitTableColumnPreferredWidth(nextLayout, columnId, autoWidth);
    }
    state.updateCommitTableLayout(() => nextLayout);
    rpcClient.persistUIState({ commitTableLayout: nextLayout });
  }, [dateFormatKey, allCommitsCount]);

  const visibleMatchIndices = useMemo(() => {
    const visibleSet = new Set<number>();
    const viewportIndices = new Set(virtualItems.map((item) => item.index));
    for (const matchIndex of searchState.matchIndices) {
      if (viewportIndices.has(matchIndex)) {
        visibleSet.add(matchIndex);
      }
    }

    const currentMatchIndex = searchState.matchIndices[searchState.currentMatchIndex];
    if (currentMatchIndex !== undefined) {
      visibleSet.add(currentMatchIndex);
    }

    return visibleSet;
  }, [searchState.currentMatchIndex, searchState.matchIndices, virtualItems]);

  const handleCommitClick = (hash: string, index: number, event: React.MouseEvent) => {
    if (event.shiftKey) {
      selectCommitRange(hash);
      return;
    }

    if (event.ctrlKey || event.metaKey) {
      toggleSelectedCommit(hash);
      return;
    }

    const action = decideRowClick({
      onCheckoutBadge: isCheckoutBadgeClick(event),
      clickCount: event.detail,
      detailsPanelOpen: useGraphStore.getState().detailsPanelOpen,
    });
    if (action === 'badgeSecondClick') {
      cancelHeldDetailsPanel(hash);
      return;
    }

    clearSelectedCommits();
    setSelectionAnchor(hash);
    selectCommit(index);
    onSelectCommit(hash);
    // After the details request: holding first would be cleared by the selection above.
    if (action === 'selectAndHold') holdDetailsPanel(hash);
  };

  const resolvedTableLayout = useMemo(
    () =>
      resolveCommitTableLayout({
        layout: commitTableLayout,
        containerWidth,
      }),
    [commitTableLayout, containerWidth]
  );

  const filters = useGraphStore((state) => state.filters);
  const loading = useGraphStore((state) => state.loading);

  const hasActiveFilter = !!(filters.branches?.length || filters.authors?.length || filters.afterDate || filters.beforeDate || filters.textFilter);
  const isEmpty = commits.length === 0;

  const handleLoadMore = useCallback(() => {
    useGraphStore.setState({
      consecutiveEmptyBatches: 0,
      showGapIndicator: false,
    });
    rpcClient.firePrefetch();
  }, []);

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <CherryPickConflictBanner />
      <RebaseConflictBanner />
      <TogglePanel />
      {isEmpty ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 text-[var(--vscode-descriptionForeground)]">
          {loading || prefetching
            ? 'Loading…'
            : showGapIndicator && hasMore
              ? <>
                  <span>{filteredOutCount} commit{filteredOutCount !== 1 ? 's' : ''} filtered out of {allCommitsCount} loaded</span>
                  <button
                    className="px-3 py-1 text-xs rounded bg-[var(--vscode-button-background)] text-[var(--vscode-button-foreground)] hover:bg-[var(--vscode-button-hoverBackground)]"
                    onClick={handleLoadMore}
                  >
                    Load more commits
                  </button>
                </>
              : hasActiveFilter
                ? 'No commits match the current filters'
                : 'No commits found'}
        </div>
      ) : (
        <>
          <div className="overflow-hidden bg-[var(--vscode-editor-background)]">
            <CommitTableHeader layout={resolvedTableLayout} />
          </div>
          <div
            ref={containerRef}
            className="flex-1 bg-[var(--vscode-list-background)] overflow-y-auto overflow-x-hidden"
          >
            <div
              className="relative"
              style={{
                height: totalSize,
                width: resolvedTableLayout.tableWidth,
                minWidth: resolvedTableLayout.minimumTableWidth,
              }}
            >
              {virtualItems.map((virtualItem) => {
                const commit = commits[virtualItem.index];
                const currentMatch = searchState.matchIndices[searchState.currentMatchIndex];
                const isSelected = selectedCommit === commit.hash;
                const isMultiSelected = selectedCommitsSet.has(commit.hash);
                const isCurrentSearchMatch = currentMatch === virtualItem.index;
                const isSearchMatch = visibleMatchIndices.has(virtualItem.index);
                const rowStyle = {
                  position: 'absolute' as const,
                  top: 0,
                  left: 0,
                  width: resolvedTableLayout.tableWidth,
                  height: ROW_HEIGHT,
                  transform: `translateY(${virtualItem.start}px)`,
                };

                return (
                  <CommitTableRow
                    key={commit.hash}
                    commit={commit}
                    commits={commits}
                    index={virtualItem.index}
                    topology={topology}
                    rowHeight={ROW_HEIGHT}
                    layout={resolvedTableLayout}
                    maxVisibleRefs={maxVisibleRefs}
                    userSettings={userSettings}
                    isSelected={isSelected}
                    isMultiSelected={isMultiSelected}
                    isSearchMatch={isSearchMatch}
                    isCurrentSearchMatch={isCurrentSearchMatch}
                    searchTerms={isSearchMatch ? searchTerms : EMPTY_SEARCH_TERMS}
                    isFlashing={flashCommitHash === commit.hash}
                    filterKeptOpacity={filterKeptCommitHashes.has(commit.hash) ? badgedCommitOpacity : undefined}
                    onClick={(event) => handleCommitClick(commit.hash, virtualItem.index, event)}
                    onNodeMouseEnter={stableOnNodeMouseEnter}
                    onNodeMouseLeave={stableOnNodeMouseLeave}
                    style={rowStyle}
                  />
                );
              })}
            </div>
          </div>
          <CommitTooltip
            commit={hoveredCommit}
            onMouseEnter={onTooltipMouseEnter}
            onMouseLeave={onTooltipMouseLeave}
          />
          {showGapIndicator && hasMore && (
            <div className="flex items-center justify-center gap-3 py-3 px-4 text-xs text-[var(--vscode-descriptionForeground)] bg-[var(--vscode-editor-background)] border-t border-[var(--vscode-panel-border)]">
              <span>
                {filteredOutCount} commit{filteredOutCount !== 1 ? 's' : ''} filtered out of {allCommitsCount} loaded
              </span>
              <button
                className="px-3 py-1 rounded bg-[var(--vscode-button-background)] text-[var(--vscode-button-foreground)] hover:bg-[var(--vscode-button-hoverBackground)]"
                onClick={handleLoadMore}
              >
                Load more commits
              </button>
            </div>
          )}
          {prefetching && (
            <div className="flex items-center justify-center py-2 text-xs text-[var(--vscode-descriptionForeground)]">
              Loading…
            </div>
          )}
        </>
      )}
    </div>
  );
}

