import { ADDED_COLOR } from '../../utils/themeColors';

interface IconProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Sizing for an icon sitting inside a run of body text, so prose can show the
 * glyph it is talking about. Slightly larger than the text and baseline-aligned,
 * which keeps the line height even instead of nudging the row taller.
 */
export const INLINE_ICON_CLASS = 'inline-block h-3.5 w-3.5 align-text-bottom';

/** Git branch fork shape — 12×12, inherits text color via currentColor */
export function BranchIcon({ className }: IconProps) {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 12 12"
      fill="none"
      className={className}
      aria-hidden
    >
      {/* Node at top (branch point) */}
      <circle cx={3} cy={2} r={1.5} fill="currentColor" />
      {/* Node at bottom-left (main trunk) */}
      <circle cx={3} cy={10} r={1.5} fill="currentColor" />
      {/* Node at top-right (branch tip) */}
      <circle cx={9} cy={4} r={1.5} fill="currentColor" />
      {/* Trunk line */}
      <line x1={3} y1={3.5} x2={3} y2={8.5} stroke="currentColor" strokeWidth={1.5} />
      {/* Branch curve from trunk to branch tip */}
      <path d="M 3 3.5 Q 3 4 9 4" stroke="currentColor" strokeWidth={1.5} fill="none" />
    </svg>
  );
}

/** Diamond/tag shape — 12×12, inherits text color via currentColor */
export function TagIcon({ className }: IconProps) {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 12 12"
      fill="none"
      className={className}
      aria-hidden
    >
      {/* Tag label shape: rectangle with a pointed left side */}
      <path
        d="M 2 6 L 4 3 L 10 3 L 10 9 L 4 9 Z"
        fill="currentColor"
        fillOpacity={0.3}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      {/* Small circle hole on the left (tag hole) */}
      <circle cx={4.5} cy={6} r={1} fill="currentColor" />
    </svg>
  );
}

/** Clipboard/copy icon — 12×12, inherits text color via currentColor */
export function CopyIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <rect x={4} y={4} width={6.5} height={7} rx={1} stroke="currentColor" strokeWidth={1.2} />
      <path d="M 8 4 V 2 C 8 1.45 7.55 1 7 1 H 2.5 C 1.95 1 1.5 1.45 1.5 2 V 8.5 C 1.5 9.05 1.95 9.5 2.5 9.5 H 4" stroke="currentColor" strokeWidth={1.2} />
    </svg>
  );
}

/** Checkmark icon — 12×12, inherits text color via currentColor */
export function CheckIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <path d="M 2.5 6 L 5 8.5 L 9.5 3.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The tick shown after a successful copy, for every `useCopyFeedback` consumer.
 *
 * Green is the point of it, but it has to be the theme's green: a fixed palette
 * value keeps whatever contrast it had against the theme it was written for and
 * loses it against the others.
 */
export function CopiedIcon({ className }: IconProps) {
  return <CheckIcon className={className} style={{ color: ADDED_COLOR }} />;
}

/** Document icon (open file) — 12×12, inherits text color via currentColor */
export function FileIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 2.5 1.5 H 7 L 9.5 4 V 10.5 H 2.5 Z" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M 7 1.5 V 4 H 9.5" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />
    </svg>
  );
}

/** Document with code brackets (file at revision) — 12×12, inherits text color via currentColor */
export function FileCodeIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 2.5 1.5 H 7 L 9.5 4 V 10.5 H 2.5 Z" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M 7 1.5 V 4 H 9.5" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M 5.5 6.5 L 4 7.5 L 5.5 8.5" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 7 6.5 L 8.5 7.5 L 7 8.5" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Horizontal lines (list view toggle) — inherits text color via currentColor */
export function ListViewIcon({ className, size = 16 }: IconProps & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <line x1={1} y1={3} x2={11} y2={3} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <line x1={1} y1={6} x2={11} y2={6} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <line x1={1} y1={9} x2={11} y2={9} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
    </svg>
  );
}

/** Tree hierarchy (tree view toggle) — inherits text color via currentColor */
export function TreeViewIcon({ className, size = 16 }: IconProps & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <line x1={2} y1={2} x2={2} y2={10} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <line x1={2} y1={3.5} x2={5} y2={3.5} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <line x1={2} y1={6.5} x2={5} y2={6.5} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <line x1={2} y1={9.5} x2={5} y2={9.5} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <rect x={5.5} y={2} width={5} height={3} rx={0.5} stroke="currentColor" strokeWidth={1} />
      <rect x={5.5} y={5} width={5} height={3} rx={0.5} stroke="currentColor" strokeWidth={1} />
      <rect x={5.5} y={8} width={5} height={3} rx={0.5} stroke="currentColor" strokeWidth={1} />
    </svg>
  );
}

/** Stacked diff sheets ("Open Changes": every file in one diff editor) — inherits text color via currentColor */
export function OpenChangesIcon({ className, size = 16 }: IconProps & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 3.5 1 H 10 A 1 1 0 0 1 11 2 V 8.5" stroke="currentColor" strokeWidth={1} strokeLinecap="round" />
      <rect x={1} y={3} width={7.5} height={8} rx={1} stroke="currentColor" strokeWidth={1} />
      <line x1={4.75} y1={4.75} x2={4.75} y2={7.25} stroke="currentColor" strokeWidth={1} strokeLinecap="round" />
      <line x1={3.5} y1={6} x2={6} y2={6} stroke="currentColor" strokeWidth={1} strokeLinecap="round" />
      <line x1={3.5} y1={9} x2={6} y2={9} stroke="currentColor" strokeWidth={1} strokeLinecap="round" />
    </svg>
  );
}

/** Cloud shape for remote management — 12×12, inherits text color via currentColor */
export function CloudIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path
        d="M 3 9 C 1.5 9 0.5 8 0.5 6.5 C 0.5 5.2 1.3 4.2 2.5 4 C 2.8 2.5 4.2 1.5 6 1.5 C 7.8 1.5 9.2 2.5 9.5 4 C 10.7 4.2 11.5 5.2 11.5 6.5 C 11.5 8 10.5 9 9 9 Z"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** X close icon — 12×12, inherits text color via currentColor */
export function CloseIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 3 3 L 9 9 M 9 3 L 3 9" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

/** Right-pointing arrow for move panel — 12×12, inherits text color via currentColor */
export function MoveRightIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 2 6 H 10 M 7 3 L 10 6 L 7 9" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Down-pointing arrow for move panel — 12×12, inherits text color via currentColor */
export function MoveBottomIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 6 2 V 10 M 3 7 L 6 10 L 9 7" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Funnel/filter shape — 12×12, inherits text color via currentColor */
export function FilterIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path
        d="M 1.5 2.5 H 10.5 L 7 6.5 V 10 L 5 9 V 6.5 Z"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/** Two-branch compare/diff shape — 12×12, inherits text color via currentColor */
export function CompareIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      {/* Left branch line */}
      <line x1={3} y1={2} x2={3} y2={10} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      {/* Right branch line */}
      <line x1={9} y1={2} x2={9} y2={10} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      {/* Connecting arrows */}
      <path d="M 3 3.5 H 7.5 M 6 2 L 7.5 3.5 L 6 5" stroke="currentColor" strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 9 8.5 H 4.5 M 6 7 L 4.5 8.5 L 6 10" stroke="currentColor" strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Worktree shape — two linked checkout folders, 12×12, inherits text color via currentColor */
export function WorktreeIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      {/* Main worktree node */}
      <circle cx={3} cy={2.5} r={1.5} fill="currentColor" />
      {/* Trunk */}
      <line x1={3} y1={4} x2={3} y2={9.5} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      {/* Linked worktree branches */}
      <path d="M 3 5 Q 3 6 9 6" stroke="currentColor" strokeWidth={1.3} fill="none" />
      <path d="M 3 8 Q 3 9.5 9 9.5" stroke="currentColor" strokeWidth={1.3} fill="none" />
      <circle cx={9.5} cy={6} r={1.4} fill="currentColor" />
      <circle cx={9.5} cy={9.5} r={1.4} fill="currentColor" />
    </svg>
  );
}

/** Gear/settings shape — 12×12, inherits text color via currentColor */
export function SettingsIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <circle cx={6} cy={6} r={1.8} stroke="currentColor" strokeWidth={1.2} />
      <path
        d="M 6 1 L 6.8 2.5 L 8.5 2 L 9 3.7 L 10.5 4.5 L 10 6 L 10.5 7.5 L 9 8.3 L 8.5 10 L 6.8 9.5 L 6 11 L 5.2 9.5 L 3.5 10 L 3 8.3 L 1.5 7.5 L 2 6 L 1.5 4.5 L 3 3.7 L 3.5 2 L 5.2 2.5 Z"
        stroke="currentColor"
        strokeWidth={1.1}
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/** Magnifier/search shape — 12×12, inherits text color via currentColor */
export function SearchIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <circle cx={5} cy={5} r={3.2} stroke="currentColor" strokeWidth={1.3} />
      <line x1={7.3} y1={7.3} x2={10.5} y2={10.5} stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  );
}

/** Circular refresh arrow — 12×12, inherits text color via currentColor */
export function RefreshIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path
        d="M 10.5 6 A 4.5 4.5 0 1 1 9.2 2.8"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 8 0.8 L 10.8 2.8 L 8 4.8"
        transform="rotate(25 10.5 2.8)"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/** Cloud with download arrow for fetch — 12×12, inherits text color via currentColor.
 *  `animating` drops the arrow out of the cloud in a loop, while a fetch runs. */
export function FetchIcon({ className, animating = false }: IconProps & { animating?: boolean }) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path
        d="M 3 8.5 C 1.8 8.5 1 7.7 1 6.5 C 1 5.4 1.7 4.6 2.7 4.4 C 3 3.1 4.2 2.2 5.8 2.2 C 7.4 2.2 8.6 3.1 8.9 4.4 C 9.9 4.6 10.6 5.4 10.6 6.5 C 10.6 7.7 9.8 8.5 8.6 8.5"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        fill="none"
      />
      <path
        className={animating ? 'animate-fetch-arrow' : undefined}
        d="M 5.8 7.5 V 12 M 4 10.3 L 5.8 12 L 7.6 10.3"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A plus inside an editor panel — "open another graph in its own tab".
 *
 * The plus sits *inside* the panel body rather than over its corner: the icon
 * renders at 24px (`w-6 h-6` overrides the 12px attributes), and at that size a
 * plus straddling the outline merges with it and the panel stops reading as a
 * rectangle.
 */
export function NewTabIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      {/* Panel outline, with its title bar */}
      <rect x={0.8} y={1.8} width={10.4} height={8.4} rx={1.2} stroke="currentColor" strokeWidth={1.2} />
      <line x1={0.8} y1={4.3} x2={11.2} y2={4.3} stroke="currentColor" strokeWidth={1.2} />
      {/* Plus, centered in the panel body below the title bar */}
      <line x1={6} y1={5.6} x2={6} y2={9} stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
      <line x1={4.3} y1={7.3} x2={7.7} y2={7.3} stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  );
}

/** Locate reticle around a commit node — go to the HEAD commit — 12×12, inherits text color via currentColor */
export function GoToHeadIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      {/* Commit node at the center */}
      <circle cx={6} cy={6} r={1.4} fill="currentColor" />
      {/* Reticle ring */}
      <circle cx={6} cy={6} r={3.4} stroke="currentColor" strokeWidth={1.2} />
      {/* Crosshair ticks */}
      <line x1={6} y1={0.6} x2={6} y2={2.1} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={6} y1={9.9} x2={6} y2={11.4} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={0.6} y1={6} x2={2.1} y2={6} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={9.9} y1={6} x2={11.4} y2={6} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" />
    </svg>
  );
}

/** Vertical toolbar divider aligned to icon-button height */
export function ToolbarSeparatorIcon({ className, style }: IconProps) {
  return (
    // Marked by role rather than by element: the collapsed toolbar dropdown hides
    // separators by this attribute, so an icon-only control placed directly in a
    // toolbar group does not silently vanish along with them.
    <svg data-toolbar-separator width={8} height={24} viewBox="0 0 8 24" fill="none" className={className} style={style} aria-hidden>
      <line
        x1={4}
        y1={3}
        x2={4}
        y2={21}
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Table/columns layout icon — 12×12, inherits text color via currentColor */
export function ColumnsIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <rect x={1} y={2} width={10} height={8} rx={1} stroke="currentColor" strokeWidth={1.2} />
      <line x1={4} y1={2} x2={4} y2={10} stroke="currentColor" strokeWidth={1.2} />
      <line x1={8} y1={2} x2={8} y2={10} stroke="currentColor" strokeWidth={1.2} />
    </svg>
  );
}

/** Chain link — 12×12, inherits text color via currentColor */
export function LinkIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path
        d="M 5 7 a 2 2 0 0 0 2.83 0 l 1.6 -1.6 a 2 2 0 0 0 -2.83 -2.83 l -0.6 0.6 M 7 5 a 2 2 0 0 0 -2.83 0 l -1.6 1.6 a 2 2 0 0 0 2.83 2.83 l 0.6 -0.6"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Up arrow (stage) — 12×12, inherits text color via currentColor */
export function StageIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 6 2 L 6 10" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <path d="M 3 5 L 6 2 L 9 5" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Down arrow (unstage) — 12×12, inherits text color via currentColor */
export function UnstageIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 6 2 L 6 10" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <path d="M 3 7 L 6 10 L 9 7" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Trash/discard icon — 12×12, inherits text color via currentColor */
export function DiscardIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 3 3.5 L 3.5 10.5 H 8.5 L 9 3.5" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />
      <line x1={2} y1={3.5} x2={10} y2={3.5} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" />
      <path d="M 4.5 3.5 V 2 H 7.5 V 3.5" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />
    </svg>
  );
}

/** Chevron down — 12×12, inherits text color via currentColor */
export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 3 4.5 L 6 7.5 L 9 4.5" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Left-pointing chevron, the mirror of {@link ChevronRightIcon} — 12×12, inherits text color via currentColor */
export function ChevronLeftIcon({ className, size = 12, strokeWidth = 1.3 }: IconProps & { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 7.5 3 L 4.5 6 L 7.5 9" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Chevron right — 12×12 by default, inherits text color via currentColor */
export function ChevronRightIcon({ className, size = 12, strokeWidth = 1.3 }: IconProps & { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M 4.5 3 L 7.5 6 L 4.5 9" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Filled target/bullseye for HEAD indicator — 12×12, inherits text color via currentColor */
export function HeadIcon({ className, style }: IconProps) {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 12 12"
      fill="none"
      className={className}
      style={style}
      aria-hidden
    >
      {/* Outer ring */}
      <circle cx={6} cy={6} r={5} stroke="currentColor" strokeWidth={1.5} />
      {/* Inner filled dot */}
      <circle cx={6} cy={6} r={2.5} fill="currentColor" />
    </svg>
  );
}

/** Verified signature — shield with a check (047-signing-verification). */
export function SignatureVerifiedIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <path d="M 6 1 L 10 2.5 V 6 C 10 8.5 8.2 10.3 6 11 C 3.8 10.3 2 8.5 2 6 V 2.5 Z" fill="currentColor" fillOpacity={0.15} stroke="currentColor" strokeWidth={1} strokeLinejoin="round" />
      <path d="M 4.2 6 L 5.5 7.3 L 7.9 4.4" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Bad signature — filled circle with an exclamation (047-signing-verification). */
export function SignatureBadIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <circle cx={6} cy={6} r={5} fill="currentColor" fillOpacity={0.15} stroke="currentColor" strokeWidth={1} />
      <line x1={6} y1={3.2} x2={6} y2={6.8} stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
      <circle cx={6} cy={8.5} r={0.7} fill="currentColor" />
    </svg>
  );
}

/** Signed but cannot verify — shield with a question mark (047-signing-verification). */
export function SignatureUnverifiedIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <path d="M 6 1 L 10 2.5 V 6 C 10 8.5 8.2 10.3 6 11 C 3.8 10.3 2 8.5 2 6 V 2.5 Z" fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1} strokeLinejoin="round" />
      <path d="M 4.8 4.6 C 4.8 3.7 7.1 3.7 6.5 5.4 C 6.2 6 6 6 6 6.9" stroke="currentColor" strokeWidth={1.1} strokeLinecap="round" fill="none" />
      <circle cx={6} cy={8.3} r={0.65} fill="currentColor" />
    </svg>
  );
}

/** Circled "?" for the toolbar Help button — 12×12, inherits text color via currentColor */
export function HelpIcon({ className }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <circle cx={6} cy={6} r={5} stroke="currentColor" strokeWidth={1.2} />
      <path
        d="M 4.4 4.5 C 4.4 3.4 5.3 2.9 6.1 2.9 C 7 2.9 7.7 3.5 7.7 4.4 C 7.7 5.6 6 5.7 6 7"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={6} cy={8.8} r={0.7} fill="currentColor" />
    </svg>
  );
}

/** Four-point sparkle with a small companion — 12×12, marks "new". Inherits text color via currentColor */
export function SparkleIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <path d="M 5 1 Q 5.6 4.4 9 5 Q 5.6 5.6 5 9 Q 4.4 5.6 1 5 Q 4.4 4.4 5 1 Z" fill="currentColor" />
      <path d="M 9.5 7.5 Q 9.8 9.2 11.5 9.5 Q 9.8 9.8 9.5 11.5 Q 9.2 9.8 7.5 9.5 Q 9.2 9.2 9.5 7.5 Z" fill="currentColor" />
    </svg>
  );
}

/** Gift box with a bow — 12×12, the toolbar's News button. Inherits text color via currentColor */
export function GiftIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <g stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
        <rect x={1.5} y={4.2} width={9} height={2.2} rx={0.5} />
        <path d="M 2.4 6.4 V 10.5 H 9.6 V 6.4" />
        <line x1={6} y1={4.2} x2={6} y2={10.5} />
        <path d="M 6 4.2 C 5 2.3 3.1 2.2 3.3 3.3 C 3.5 4.1 5 4.2 6 4.2 C 7 4.2 8.5 4.1 8.7 3.3 C 8.9 2.2 7 2.3 6 4.2 Z" />
      </g>
    </svg>
  );
}

/** Open book — 12×12, the toolbar's Manuals button. Inherits text color via currentColor */
export function BookIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <g stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M 6 3.2 C 4.9 2.3 3.2 2 1.2 2.1 V 9.3 C 3.2 9.2 4.9 9.5 6 10.4 C 7.1 9.5 8.8 9.2 10.8 9.3 V 2.1 C 8.8 2 7.1 2.3 6 3.2 Z" />
        <line x1={6} y1={3.2} x2={6} y2={10.4} />
      </g>
    </svg>
  );
}

/** Globe — 12×12, for the website. Inherits text color via currentColor */
export function GlobeIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <g stroke="currentColor" strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round">
        <circle cx={6} cy={6} r={4.8} />
        <ellipse cx={6} cy={6} rx={2.1} ry={4.8} />
        <line x1={1.2} y1={6} x2={10.8} y2={6} />
      </g>
    </svg>
  );
}

/** Heart — 12×12, for thanking a contributor. Inherits text color via currentColor */
export function HeartIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <path
        d="M 6 10.5 C 2.5 8.2 1 6.4 1 4.4 C 1 2.9 2.2 1.8 3.6 1.8 C 4.6 1.8 5.5 2.4 6 3.2 C 6.5 2.4 7.4 1.8 8.4 1.8 C 9.8 1.8 11 2.9 11 4.4 C 11 6.4 9.5 8.2 6 10.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Info/help affordance — circled "i" (047-signing-verification). */
export function InfoIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <circle cx={6} cy={6} r={5} stroke="currentColor" strokeWidth={1.2} />
      <circle cx={6} cy={3.6} r={0.7} fill="currentColor" />
      <line x1={6} y1={5.4} x2={6} y2={8.6} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" />
    </svg>
  );
}

/** Warning triangle with "!" — 12×12, inherits text color via currentColor. */
export function WarningIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <path d="M 6 1.2 L 11.2 10.4 L 0.8 10.4 Z" stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round" />
      <line x1={6} y1={4.4} x2={6} y2={7.2} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" />
      <circle cx={6} cy={8.8} r={0.65} fill="currentColor" />
    </svg>
  );
}

/** Eye — 12×12, for commits revealed despite the filters. Inherits text color via currentColor. */
export function EyeIcon({ className, style }: IconProps) {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" className={className} style={style} aria-hidden>
      <path d="M 0.8 6 Q 6 0.6 11.2 6 Q 6 11.4 0.8 6 Z" stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round" />
      <circle cx={6} cy={6} r={1.7} fill="currentColor" />
    </svg>
  );
}

/** The collapsed toolbar group's trigger — the overflow kebab. */
export function MoreIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <circle cx={5} cy={12} r={2} />
      <circle cx={12} cy={12} r={2} />
      <circle cx={19} cy={12} r={2} />
    </svg>
  );
}
