import {
  BORDER_COLOR,
  FOREGROUND_COLOR,
  NEUTRAL_COLOR,
  SHOWCASE_BLUE_COLOR,
  SHOWCASE_GREEN_COLOR,
  SHOWCASE_ORANGE_COLOR,
  SURFACE_COLOR,
  tint,
} from '../utils/themeColors';
import { FileIcon } from './icons';

const ROWS = [
  { barWidth: '70%', authorDate: 'Dec 11', commitDate: 'Dec 11' },
  { barWidth: '85%', authorDate: 'Dec 1', commitDate: 'Dec 10' },
  { barWidth: '60%', authorDate: 'Dec 9', commitDate: 'Dec 9' },
] as const;

const GRID_CLASS = 'grid grid-cols-[1fr_3.6rem_3.8rem] items-center gap-1.5';

/**
 * A miniature for the 5.26.0 hero: the Commit Date column joins Author Date and
 * the rebased commit's two dates differ; below it, the Open File button on a
 * diff's title bar is clicked. Decorative only — it reuses keyframes from
 * `index.css`, which stop under reduced motion and leave the column showing.
 */
export function CommitDateIllustration() {
  return (
    <div
      aria-hidden
      className="w-full min-w-[15rem] overflow-hidden rounded-xl border text-[9px] shadow-lg"
      style={{ borderColor: BORDER_COLOR, background: tint(SURFACE_COLOR, 80), color: FOREGROUND_COLOR }}
    >
      <div className={`${GRID_CLASS} border-b px-2.5 py-1 font-semibold`} style={{ borderColor: BORDER_COLOR }}>
        <span>Message</span>
        <span>Author Date</span>
        <span className="animate-whats-new-menu-done" style={{ color: SHOWCASE_ORANGE_COLOR }}>Commit Date</span>
      </div>
      <div className="space-y-1 px-2.5 py-1.5">
        {ROWS.map((row) => {
          const isRebased = row.authorDate !== row.commitDate;
          return (
            <div key={row.commitDate} className={`${GRID_CLASS} h-3.5`}>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: SHOWCASE_BLUE_COLOR }} />
                <span className="h-1 rounded-full" style={{ width: row.barWidth, background: tint(NEUTRAL_COLOR, 35) }} />
              </span>
              <span style={{ color: NEUTRAL_COLOR }}>{row.authorDate}</span>
              <span
                className="animate-whats-new-menu-done justify-self-start rounded px-1"
                style={isRebased
                  ? { background: tint(SHOWCASE_ORANGE_COLOR, 25), color: FOREGROUND_COLOR }
                  : { color: NEUTRAL_COLOR }}
              >
                {row.commitDate}
              </span>
            </div>
          );
        })}
      </div>

      <div
        className="flex items-center justify-between border-t px-2.5 py-1"
        style={{ borderColor: BORDER_COLOR, background: tint(NEUTRAL_COLOR, 10) }}
      >
        <span>login.ts (a1b2c3d)</span>
        <span
          className="relative inline-flex items-center gap-1 rounded px-1 py-px"
          style={{ background: tint(SHOWCASE_GREEN_COLOR, 25) }}
        >
          <FileIcon className="h-2.5 w-2.5" />
          Open File
          <span
            className="animate-whats-new-autolink-click absolute inset-0 rounded border opacity-0 motion-reduce:hidden"
            style={{ borderColor: SHOWCASE_GREEN_COLOR }}
          />
        </span>
      </div>
    </div>
  );
}
