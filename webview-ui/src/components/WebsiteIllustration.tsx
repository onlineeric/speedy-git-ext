import {
  BORDER_COLOR,
  FOREGROUND_COLOR,
  NEUTRAL_COLOR,
  SHOWCASE_BLUE_COLOR,
  SHOWCASE_GREEN_COLOR,
  SHOWCASE_ORANGE_COLOR,
  SHOWCASE_PURPLE_COLOR,
  SURFACE_COLOR,
  tint,
} from '../utils/themeColors';
import { BookIcon, GiftIcon, HelpIcon } from './icons';

const TOOLBAR_BUTTONS = [
  { label: 'News', Icon: GiftIcon },
  { label: 'Manuals', Icon: BookIcon },
  { label: 'Help', Icon: HelpIcon },
] as const;

const CHAPTERS = [
  { accent: SHOWCASE_BLUE_COLOR, titleWidth: '55%', textWidth: '90%' },
  { accent: SHOWCASE_GREEN_COLOR, titleWidth: '40%', textWidth: '75%' },
  { accent: SHOWCASE_ORANGE_COLOR, titleWidth: '50%', textWidth: '85%' },
] as const;

/**
 * A miniature for the 6.0.0 hero: the toolbar's Manuals button is clicked and
 * the manual opens in a browser window. Decorative only — it reuses keyframes
 * from `index.css`, which stop under reduced motion and leave the page showing.
 */
export function WebsiteIllustration() {
  return (
    <div aria-hidden className="w-full min-w-[15rem] text-[9px]" style={{ color: FOREGROUND_COLOR }}>
      <div
        className="flex justify-end gap-1 rounded-t-xl border px-2 py-1"
        style={{ borderColor: BORDER_COLOR, background: tint(SURFACE_COLOR, 80) }}
      >
        {TOOLBAR_BUTTONS.map(({ label, Icon }) => {
          const isManuals = label === 'Manuals';
          return (
            <span
              key={label}
              className="relative flex flex-col items-center rounded px-1.5 py-0.5"
              style={isManuals ? { background: tint(SHOWCASE_PURPLE_COLOR, 25) } : { color: NEUTRAL_COLOR }}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
              {isManuals && (
                <span
                  className="animate-whats-new-autolink-click absolute inset-0 rounded border opacity-0 motion-reduce:hidden"
                  style={{ borderColor: SHOWCASE_PURPLE_COLOR }}
                />
              )}
            </span>
          );
        })}
      </div>

      <div
        className="rounded-b-xl border border-t-0 p-2"
        style={{ borderColor: BORDER_COLOR, background: tint(NEUTRAL_COLOR, 8) }}
      >
        <div
          className="animate-whats-new-autolink-open overflow-hidden rounded-lg border shadow-lg"
          style={{ borderColor: BORDER_COLOR, background: SURFACE_COLOR }}
        >
          <div className="flex items-center gap-1 border-b px-2 py-1" style={{ borderColor: BORDER_COLOR }}>
            {CHAPTERS.map(({ accent }) => (
              <span key={accent} className="h-1.5 w-1.5 rounded-full" style={{ background: tint(accent, 70) }} />
            ))}
            <span className="ml-1 flex-1 rounded-full px-2" style={{ background: tint(NEUTRAL_COLOR, 18) }}>
              speedygit.com/manual
            </span>
          </div>
          {/* The page is drawn as the website draws it: a graph lane with one commit per section. */}
          <div className="relative space-y-2 px-3 py-2">
            <span
              className="absolute bottom-3 left-[14.5px] top-3 w-px"
              style={{ background: tint(SHOWCASE_BLUE_COLOR, 60) }}
            />
            {CHAPTERS.map(({ accent, titleWidth, textWidth }) => (
              <div key={accent} className="relative flex items-start gap-2">
                <span className="mt-px h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
                <span className="flex-1 space-y-1">
                  <span className="block h-1.5 rounded-full" style={{ width: titleWidth, background: tint(accent, 60) }} />
                  <span
                    className="block h-1 rounded-full"
                    style={{ width: textWidth, background: tint(NEUTRAL_COLOR, 35) }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
