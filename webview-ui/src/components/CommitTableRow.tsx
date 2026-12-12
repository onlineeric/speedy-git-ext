import { forwardRef, memo, useMemo, type HTMLAttributes } from 'react';
import type { BadgedCommitOpacity, Commit, CommitTableColumnId, TagMetadata, UserSettings, WorktreeInfo } from '@shared/types';
import type { GraphTopology } from '../utils/graphTopology';
import { useGraphStore } from '../stores/graphStore';
import { useAutolinkRules } from '../stores/graphSelectors';
import { formatAuthorIdentity } from '../utils/authorIdentity';
import { GraphCell } from './GraphCell';
import { CommitContextMenu } from './CommitContextMenu';
import { BranchContextMenu } from './BranchContextMenu';
import { StashContextMenu } from './StashContextMenu';
import { UncommittedContextMenu } from './UncommittedContextMenu';
import { OverflowRefsBadge } from './OverflowRefsBadge';
import { RefLabel } from './RefLabel';
import { HeadIcon } from './icons';
import { renderInlineCode } from '../utils/inlineCodeRenderer';
import type { AutolinkRule } from '../utils/autolinks';
import { mergeRefs, displayRefToRefInfo, displayRefKey, filterDisplayRefsBySettings } from '../utils/mergeRefs';
import { HighlightedText } from './HighlightedText';
import { EMPTY_SEARCH_TERMS, type SearchTerm } from '../utils/searchQuery';
import { getDateFormatter, type DateFormatter } from '../utils/formatDate';
import { AuthorAvatar } from './AuthorAvatar';
import { AuthorContextMenu } from './AuthorContextMenu';
import { DateContextMenu } from './DateContextMenu';
import { getColor, getLaneColorStyle, resolvePalette } from '../utils/colorUtils';
import { slotMatchesCommitRow } from '../utils/compareMarker';
import { isStashPseudoCommit } from '../utils/commitRefs';
import type { ResolvedCommitTableLayout } from '../utils/commitTableLayout';
import { SignatureColumnCell } from './SignatureColumnCell';
import { DetachedWorktreeBadge } from './DetachedWorktreeBadge';
import { prioritizeWorktreeDisplayRefs, worktreeForDisplayRef } from '../utils/worktreeDisplay';
import { isEventFromPortal } from '../utils/portalEvents';
import {
  COMPARE_BASE_COLOR,
  COMPARE_TARGET_COLOR,
  NEUTRAL_COLOR,
  ON_ACCENT_COLOR,
  UNCOMMITTED_COLOR,
} from '../utils/themeColors';

const EMPTY_WORKTREES: WorktreeInfo[] = [];

// Hoisted out of render: every commit row re-creates its cells while the list is
// virtualized and scrolling, and these styles never vary per row.
const COMPARE_BASE_BADGE_STYLE: React.CSSProperties = { backgroundColor: COMPARE_BASE_COLOR, color: ON_ACCENT_COLOR };
const COMPARE_TARGET_BADGE_STYLE: React.CSSProperties = { backgroundColor: COMPARE_TARGET_COLOR, color: ON_ACCENT_COLOR };
const STASH_SUBJECT_STYLE: React.CSSProperties = { color: NEUTRAL_COLOR };
const UNCOMMITTED_SUBJECT_STYLE: React.CSSProperties = { color: UNCOMMITTED_COLOR };

/** Compare-refs A/B markers (042-compare-refs FR-026/027/028) — table-row variant. */
function CompareABMarker({ commit, isUncommitted }: { commit: Commit; isUncommitted: boolean }) {
  const a = useGraphStore((s) => s.compareSelection.a);
  const b = useGraphStore((s) => s.compareSelection.b);
  const aHash = useGraphStore((s) => s.compareSelection.aResolvedHash);
  const bHash = useGraphStore((s) => s.compareSelection.bResolvedHash);
  if (isUncommitted) return null;
  const isA = slotMatchesCommitRow(a, commit) || (aHash !== null && aHash === commit.hash);
  const isB = slotMatchesCommitRow(b, commit) || (bHash !== null && bHash === commit.hash);
  if (!isA && !isB) return null;
  return (
    <span className="ml-1 flex flex-shrink-0 items-center gap-0.5">
      {isA && (
        <span
          className="rounded px-1 py-0 text-[10px] font-bold"
          style={COMPARE_BASE_BADGE_STYLE}
          title="Compare: Base"
        >
          B
        </span>
      )}
      {isB && (
        <span
          className="rounded px-1 py-0 text-[10px] font-bold"
          style={COMPARE_TARGET_BADGE_STYLE}
          title="Compare: Target"
        >
          T
        </span>
      )}
    </span>
  );
}

interface CommitTableRowProps {
  commit: Commit;
  commits: Commit[];
  index: number;
  topology: GraphTopology;
  rowHeight: number;
  layout: ResolvedCommitTableLayout;
  maxVisibleRefs: number;
  userSettings: UserSettings;
  isSelected: boolean;
  isMultiSelected?: boolean;
  isSearchMatch?: boolean;
  isCurrentSearchMatch?: boolean;
  /**
   * Terms to box inside the message, author, hash and ref badge cells. With eight
   * fields able to match, the row background alone no longer says *why* the row
   * matched. `GraphContainer` passes the frozen empty list to every non-matching
   * row, so those stay memo-stable when the query changes.
   */
  searchTerms?: readonly SearchTerm[];
  /** Briefly pulses the row background after a "Go to HEAD" navigation. */
  isFlashing?: boolean;
  /**
   * Set only when the row is shown despite the filters — kept for its badge ("Always show
   * badged commits") or revealed by a "Go to" navigation: the opacity its cells are dimmed to.
   * The graph lane is never dimmed, so lines stay continuous with the rows around it.
   */
  filterKeptOpacity?: BadgedCommitOpacity;
  onClick: (event: React.MouseEvent) => void;
  onNodeMouseEnter?: (hash: string, rect: DOMRect) => void;
  onNodeMouseLeave?: () => void;
  style: React.CSSProperties;
}

export const CommitTableRow = memo(function CommitTableRow({
  commit,
  commits,
  index,
  topology,
  rowHeight,
  layout,
  maxVisibleRefs,
  userSettings,
  isSelected,
  isMultiSelected = false,
  isSearchMatch = false,
  isCurrentSearchMatch = false,
  searchTerms = EMPTY_SEARCH_TERMS,
  isFlashing = false,
  filterKeptOpacity,
  onClick,
  onNodeMouseEnter,
  onNodeMouseLeave,
  style,
}: CommitTableRowProps) {
  const { avatarsEnabled, dateFormat, dateFormatCustom, showRemoteBranches, showTags, graphColors } = userSettings;
  const dateFormatter = getDateFormatter(dateFormat, dateFormatCustom);
  const isStash = isStashPseudoCommit(commit);
  const isUncommitted = commit.refs.some((ref) => ref.type === 'uncommitted');
  const stashIndex = isStash ? parseStashIndex(commit.refs) : -1;
  const graphColumn = layout.columns.find((column) => column.id === 'graph');
  const worktreeByBranch = useGraphStore((s) => s.worktreeByBranch);
  const tagMetadata = useGraphStore((s) => s.tagMetadata);
  const autolinkRules = useAutolinkRules();
  const detachedWorktrees = useGraphStore((s) => s.detachedWorktreesByHead.get(commit.hash) ?? EMPTY_WORKTREES);

  const node = topology.nodes.get(commit.hash);
  const palette = resolvePalette(graphColors);
  const laneColor = node ? getColor(node.colorIndex, palette) : undefined;
  const laneColorStyle = laneColor ? getLaneColorStyle(laneColor) : undefined;

  // Shared with the search matcher, so "only badges the row shows can match" holds
  // by construction rather than by two copies of the same rule agreeing.
  const { isHead, headBranchName, displayRefs } = useMemo(() => {
    const mergedRefs = mergeRefs(commit.refs);
    return {
      ...mergedRefs,
      displayRefs: filterDisplayRefsBySettings(mergedRefs.displayRefs, { showTags, showRemoteBranches }),
    };
  }, [commit.refs, showRemoteBranches, showTags]);

  const prioritizedDisplayRefs = useMemo(
    () => prioritizeWorktreeDisplayRefs(displayRefs, worktreeByBranch, headBranchName),
    [displayRefs, worktreeByBranch, headBranchName],
  );
  const visibleRefs = prioritizedDisplayRefs.slice(0, maxVisibleRefs);
  const overflowRefs = prioritizedDisplayRefs.slice(maxVisibleRefs);
  const showDetachedWorktrees = !isStash && !isUncommitted && detachedWorktrees.length > 0;

  const bgClass = isSelected
    ? 'bg-[var(--vscode-list-activeSelectionBackground)]'
    : isMultiSelected
      ? 'bg-[var(--vscode-list-inactiveSelectionBackground)]'
      : isCurrentSearchMatch
        ? 'bg-[var(--vscode-editor-findMatchHighlightBackground)]'
        : isSearchMatch
          ? 'bg-[var(--vscode-editor-findMatchBackground)]'
          : index % 2 === 0
            ? 'bg-transparent'
            : 'bg-[var(--vscode-list-hoverBackground)]/30';

  const row = (
    <div
      className={`grid cursor-pointer hover:bg-[var(--vscode-list-hoverBackground)] ${bgClass}${isFlashing ? ' animate-head-flash' : ''}`}
      style={{
        ...style,
        gridTemplateColumns: layout.gridTemplateColumns,
        width: layout.tableWidth,
      }}
      onClick={(event) => {
        // A nested menu's items and dialogs render in portals, which React still
        // bubbles here: they must not select the row (GH #225).
        if (!isEventFromPortal(event)) onClick(event);
      }}
    >
      {layout.columns.map((column, columnIndex) => {
        const cellContent = renderColumn({
          columnId: column.id,
          commit,
          commits,
          index,
          topology,
          rowHeight,
          graphWidth: graphColumn?.effectiveWidth ?? 0,
          graphColors,
          isHead,
          visibleRefs,
          overflowRefs,
          avatarsEnabled,
          dateFormatter,
          laneColor,
          laneColorStyle,
          worktreeByBranch,
          tagMetadata,
          detachedWorktrees,
          showDetachedWorktrees,
          isStash,
          isUncommitted,
          stashIndex,
          searchTerms,
          autolinkRules,
          onNodeMouseEnter,
          onNodeMouseLeave,
        });
        // Dimmed inside the cell so the column divider keeps full opacity; the graph lane stays undimmed.
        const dimmed = filterKeptOpacity !== undefined && column.id !== 'graph';
        return (
          <div
            key={column.id}
            className={`min-w-0 overflow-hidden px-2 ${columnIndex < layout.columns.length - 1 ? 'border-r border-[var(--vscode-panel-border)]' : ''}`}
          >
            {dimmed ? <div className="h-full" style={{ opacity: filterKeptOpacity / 100 }}>{cellContent}</div> : cellContent}
          </div>
        );
      })}
    </div>
  );

  if (isUncommitted) {
    return (
      <UncommittedContextMenu>
        {row}
      </UncommittedContextMenu>
    );
  }

  if (isStash) {
    return (
      <StashContextMenu commit={commit} stashIndex={stashIndex}>
        {row}
      </StashContextMenu>
    );
  }

  return (
    <CommitContextMenu commit={commit}>
      {row}
    </CommitContextMenu>
  );
});

function renderColumn({
  columnId,
  commit,
  commits,
  index,
  topology,
  rowHeight,
  graphWidth,
  graphColors,
  isHead,
  visibleRefs,
  overflowRefs,
  avatarsEnabled,
  dateFormatter,
  laneColor,
  laneColorStyle,
  worktreeByBranch,
  tagMetadata,
  detachedWorktrees,
  showDetachedWorktrees,
  isStash,
  isUncommitted,
  stashIndex,
  searchTerms,
  autolinkRules,
  onNodeMouseEnter,
  onNodeMouseLeave,
}: {
  columnId: CommitTableColumnId;
  commit: Commit;
  commits: Commit[];
  index: number;
  topology: GraphTopology;
  rowHeight: number;
  graphWidth: number;
  graphColors: readonly string[];
  isHead: boolean;
  visibleRefs: ReturnType<typeof mergeRefs>['displayRefs'];
  overflowRefs: ReturnType<typeof mergeRefs>['displayRefs'];
  avatarsEnabled: boolean;
  dateFormatter: DateFormatter;
  laneColor: string | undefined;
  laneColorStyle: React.CSSProperties | undefined;
  worktreeByBranch: Map<string, WorktreeInfo>;
  tagMetadata: Record<string, TagMetadata>;
  detachedWorktrees: WorktreeInfo[];
  showDetachedWorktrees: boolean;
  isStash: boolean;
  isUncommitted: boolean;
  stashIndex: number;
  searchTerms: readonly SearchTerm[];
  autolinkRules: readonly AutolinkRule[];
  onNodeMouseEnter?: (hash: string, rect: DOMRect) => void;
  onNodeMouseLeave?: () => void;
}) {
  switch (columnId) {
    case 'graph':
      return (
        <div className="flex h-full items-center">
          <GraphCell
            commit={commit}
            commits={commits}
            index={index}
            topology={topology}
            width={graphWidth}
            height={rowHeight}
            graphColors={graphColors}
            isHeadCommit={isHead}
            onNodeMouseEnter={onNodeMouseEnter}
            onNodeMouseLeave={onNodeMouseLeave}
          />
        </div>
      );
    case 'hash':
      return (
        <div className="flex h-full items-center">
          <span
            className="truncate font-mono text-xs text-[var(--vscode-textLink-foreground)]"
            title={commit.hash}
          >
            <HighlightedText text={commit.abbreviatedHash} terms={searchTerms} mode="prefix" />
          </span>
          <CompareABMarker commit={commit} isUncommitted={isUncommitted} />
        </div>
      );
    case 'message':
      return (
        <div className="flex h-full items-center gap-1 overflow-hidden">
          {(isHead || visibleRefs.length > 0 || showDetachedWorktrees) && (
            <div className="flex shrink-0 items-center gap-1">
              {isHead && (
                <HeadIcon
                  className={`shrink-0${!laneColor ? ' text-[var(--vscode-badge-foreground)]' : ''}`}
                  style={laneColor ? { color: laneColor } : undefined}
                />
              )}
              {visibleRefs.map((displayRef) =>
                displayRef.type === 'stash' ? (
                  <StashContextMenu nested key={displayRefKey(displayRef)} commit={commit} stashIndex={stashIndex}>
                    <RefLabel
                      checkoutHint
                      displayRef={displayRef}
                      laneColorStyle={laneColorStyle}
                      searchTerms={searchTerms}
                      className="whitespace-nowrap"
                    />
                  </StashContextMenu>
                ) : (
                  <BranchContextMenu key={displayRefKey(displayRef)} refInfo={displayRefToRefInfo(displayRef)} commit={commit}>
                    <RefLabel
                      checkoutHint
                      displayRef={displayRef}
                      laneColorStyle={laneColorStyle}
                      worktree={worktreeForDisplayRef(displayRef, worktreeByBranch)}
                      tagMeta={displayRef.type === 'tag' ? tagMetadata[displayRef.tagName] : undefined}
                      searchTerms={searchTerms}
                      className="whitespace-nowrap"
                    />
                  </BranchContextMenu>
                )
              )}
              <OverflowRefsBadge hiddenRefs={overflowRefs} commit={commit} laneColorStyle={laneColorStyle} worktreeByBranch={worktreeByBranch} tagMetadata={tagMetadata} searchTerms={searchTerms} />
              {showDetachedWorktrees && <DetachedWorktreeBadge worktrees={detachedWorktrees} laneColorStyle={laneColorStyle} />}
            </div>
          )}
          <span
            className={`truncate text-sm ${isStash || isUncommitted ? 'italic' : ''}`}
            style={isStash ? STASH_SUBJECT_STYLE : isUncommitted ? UNCOMMITTED_SUBJECT_STYLE : undefined}
            title={commit.subject}
          >
            {renderInlineCode(commit.subject, searchTerms, isUncommitted ? undefined : { rules: autolinkRules, surface: 'commitRow' })}
          </span>
        </div>
      );
    case 'author': {
      const authorContent = (
        <div className="flex h-full items-center gap-2 overflow-hidden">
          {avatarsEnabled && commit.author && !isUncommitted ? (
            <AuthorAvatar author={commit.author} email={commit.authorEmail} />
          ) : null}
          <span
            className="truncate text-xs text-[var(--vscode-descriptionForeground)]"
            title={formatAuthorIdentity(commit.author, commit.authorEmail)}
          >
            <HighlightedText text={commit.author} terms={searchTerms} />
          </span>
        </div>
      );
      if (isUncommitted) return authorContent;
      return (
        <AuthorContextMenu authorEmail={commit.authorEmail}>
          {authorContent}
        </AuthorContextMenu>
      );
    }
    case 'date':
      // No date-filter menu here: git filters by commit date, so the filter items
      // belong to the Commit Date cell. A right-click opens the row's menu.
      return <DateCell text={dateFormatter(commit.authorDate)} />;
    case 'commitDate':
      return (
        <DateContextMenu committerDate={commit.committerDate}>
          <DateCell text={dateFormatter(commit.committerDate)} />
        </DateContextMenu>
      );
    case 'signature':
      // Uncommitted/stash rows have no commit object to verify.
      if (isUncommitted || isStash) return null;
      return <SignatureColumnCell hash={commit.hash} />;
    default:
      return null;
  }
}

interface DateCellProps extends HTMLAttributes<HTMLDivElement> {
  text: string;
}

/** Forwards its ref and props so a context menu trigger can wrap it with `asChild`. */
const DateCell = forwardRef<HTMLDivElement, DateCellProps>(function DateCell({ text, ...props }, ref) {
  return (
    <div ref={ref} {...props} className="flex h-full items-center">
      <span className="truncate text-xs text-[var(--vscode-descriptionForeground)]">{text}</span>
    </div>
  );
});

function parseStashIndex(refs: Commit['refs']): number {
  for (const ref of refs) {
    if (ref.type === 'stash') {
      const match = ref.name.match(/\{(\d+)\}/);
      if (match) {
        return parseInt(match[1], 10);
      }
    }
  }
  return -1;
}
