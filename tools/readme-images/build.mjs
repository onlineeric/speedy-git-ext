/**
 * Builds the README's pictures in `resources/readme/` from `screenshots/`. See README.md in this folder.
 *
 * The README stacks these pictures without gaps, so the graph line runs through all of them. Each is WIDTH
 * pixels wide, GitHub's README column, and a whole number of pixels high: otherwise the page shows between them.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('../../', import.meta.url));
const screenshots = new URL('screenshots/', import.meta.url);
const output = join(root, 'resources/readme');
const font = pathToFileURL(join(root, 'website/node_modules/@fontsource-variable/onest/index.css'));
const cursorIcon = readFileSync(join(root, 'website/src/assets/cursor.svg'), 'utf8')
  .replace('<svg', '<svg width="17" height="19" fill="currentColor"');
const antigravityIcon = `<img src="${pathToFileURL(join(root, 'website/src/assets/antigravity.svg'))}" width="21" height="21">`;
const vsCodeIcon = `<img src="${pathToFileURL(join(root, 'website/src/assets/vscode.svg'))}" width="18" height="18">`;

const WIDTH = 838;
const LEFT = 112;
const PICTURE_WIDTH = 690;
const RED = '#e03131', GREEN = '#2f9e44', YELLOW = '#f2b705', BLUE = '#2196f3', ORANGE = '#ff922b', PURPLE = '#9c36b5';
const BACKGROUND = '#0d1117', BUTTON = '#333939';

const styles = `
  * { box-sizing: border-box; margin: 0; }
  body { font-family: 'Onest Variable'; }
  #slice { position: relative; overflow: hidden; width: ${WIDTH}px; padding-left: ${LEFT}px; background: ${BACKGROUND}; color: #fff; }
  .line { position: absolute; left: 34px; top: 0; bottom: 0; width: 5px; background: ${RED}; }
  .dot { position: absolute; border-radius: 50%; }
  h1, h2 { font-weight: 600; letter-spacing: -0.025em; line-height: 1.08; }
  h1 { font-size: 58px; max-width: 660px; }
  h2 { font-size: 38px; }
  p { margin-top: 10px; max-width: 640px; color: #c4c9c9; font-size: 21px; line-height: 1.45; }
  .picture { width: ${PICTURE_WIDTH}px; margin-top: 24px; border: 1px solid #333939; border-radius: 10px; overflow: hidden; }
  .picture img { display: block; width: 100%; }
  .button { display: inline-flex; gap: 8px; align-items: center; height: 44px; padding: 0 16px; border-radius: 22px; font-size: 16px; font-weight: 600; white-space: nowrap; }
`;

const title = {
  html: '<i class="dot"></i><h1>See your whole Git history, fast</h1><p>A Git graph, history editor and worktree manager for VS Code, Grok Build (Cursor) and other compatible editors.</p>',
  css: `#slice { padding-top: 36px; padding-bottom: 22px; border-radius: 20px 20px 0 0; } .line { top: 62px; }
    .dot { left: 21px; top: 50px; width: 31px; height: 31px; background: ${RED}; box-shadow: 0 0 0 5px ${BACKGROUND}, 0 0 0 9px ${RED}; }`,
};

const end = {
  html: '<i class="dot"></i><h2>Start here</h2>',
  css: `#slice { height: 104px; padding-top: 22px; border-radius: 0 0 20px 20px; } .line { bottom: 60px; }
    .dot { left: 23px; top: 30px; width: 27px; height: 27px; border: 5px solid ${RED}; background: ${BACKGROUND}; }`,
};

/** The three buttons share one row: their widths add up to WIDTH. The README gives each its share in percent. */
function button(label, { width, color, icon = '', first = false }) {
  return {
    html: `<div class="button" style="background: ${color}">${icon}${label}</div>`,
    css: `#slice { width: ${width}px; height: 62px; padding: 4px 0 0 ${first ? LEFT : 0}px; }`,
    line: first,
  };
}

/** The small line under the buttons. */
const editors = {
  html: '<p>Other editors: Grok Build (Cursor), Antigravity IDE, Kiro, code-server, Devin Desktop (Windsurf) and more, via the Open VSX Registry.</p>',
  css: '#slice { padding-bottom: 20px; } p { margin: 0; max-width: 690px; color: #969d9d; font-size: 15px; }',
};

/** A feature on its own branch. `height` cuts off the bottom of the screenshot. */
function branch(color, heading, text, screenshot, height) {
  return {
    html: `<i class="branch"></i><i class="dot"></i><h2>${heading}</h2><p>${text}</p>
      <div class="picture" style="${height ? `height: ${height}px` : ''}"><img src="${new URL(`${screenshot}.png`, screenshots)}"></div>`,
    css: `#slice { padding-top: 30px; padding-bottom: 52px; }
      .branch { position: absolute; left: 37px; top: 6px; bottom: 14px; width: 46px; border: 5px solid ${color}; border-left: 0; border-radius: 0 46px 46px 0; }
      .dot { left: 69px; top: 41px; width: 23px; height: 23px; background: ${color}; box-shadow: 0 0 0 4px ${BACKGROUND}; }`,
  };
}

const slices = {
  'title-dark': title,
  'button-vscode-dark': button('Install for VS Code', { width: 328, color: RED, icon: vsCodeIcon, first: true }),
  'button-editors-dark': button('Install for other editors', { width: 275, color: BUTTON, icon: cursorIcon + antigravityIcon }),
  'button-manual-dark': button('Read the manual', { width: 235, color: BUTTON }),
  'editors-dark': editors,
  'lane-details-dark': branch(GREEN, 'Read any commit', 'Message, author, signature and every changed file. Click a file to open its diff.', 'details'),
  'lane-menu-dark': branch(YELLOW, 'Right-click to act', 'Cherry-pick, merge, rebase, revert, reset or drop, from the commit itself.', 'menu'),
  'lane-search-dark': branch(BLUE, 'Find any commit', 'Search messages, hashes, authors, branches and tags.', 'search', 330),
  'lane-rebase-dark': branch(PURPLE, 'Clean up before you push', 'Drag to reorder, squash, fixup, reword or drop. See the command before it runs.', 'rebase'),
  'lane-worktrees-dark': branch(GREEN, 'One branch, one folder', 'Create, open and remove worktrees without leaving your work.', 'worktrees', 330),
  'lane-end-dark': end,
};

/**
 * The animated tour. Its steps are commits on the line. `click` is where the pointer clicks to reach the step, in the
 * screenshot's own pixels (SCREENSHOT_WIDTH wide): update it when a new screenshot moves the target.
 */
const SCREENSHOT_WIDTH = 1042;
const TOUR = { name: 'tour-dark', scale: 1.5, framesPerSecond: 20, start: [700, 430] };
const steps = [
  { screenshot: 'graph', color: RED, caption: 'Your whole history in one graph' },
  { screenshot: 'details', color: GREEN, caption: 'Click a commit to see what it changed', click: [374, 159] },
  { screenshot: 'menu', color: YELLOW, caption: 'Right-click it to act on it', click: [429, 327] },
  { screenshot: 'search', color: BLUE, caption: 'Search by message, author, hash or branch', click: [476, 28] },
  { screenshot: 'compare', color: ORANGE, caption: 'Compare any two branches, tags or commits', click: [532, 28] },
  { screenshot: 'worktrees', color: PURPLE, caption: 'Give every branch its own folder', click: [596, 28] },
];

const tour = {
  html: `${steps.map((_, i) => `<i class="dot" style="top: ${37 + i * 82.8}px"></i>`).join('')}
    <div class="picture">${steps.map((step) => `<img src="${new URL(`${step.screenshot}.png`, screenshots)}">`).join('')}
      <div class="caption"></div><i class="click"></i>
      <svg class="pointer" width="20" height="26" viewBox="-1.5 -1.5 20 28"><path d="M0 0v21l5-4.5 3.5 8 3.5-1.5-3.4-7.8 6.9-.2z" fill="#fff" stroke="#000" stroke-width="1.5"/></svg>
    </div>`,
  css: `#slice { height: 522px; padding-top: 14px; }
    .dot { left: 36.5px; transform: translate(-50%, -50%); box-shadow: 0 0 0 3px ${BACKGROUND}; }
    .picture { position: relative; height: 460px; margin: 0; border-color: #3d444d; background: #141818; }
    .picture img { position: absolute; inset: 0 0 auto; }
    .caption { position: absolute; inset: auto 0 0; height: 50px; padding-left: 17px; background: #141818; font-size: 18px; font-weight: 600; line-height: 50px; }
    .pointer, .click { position: absolute; }
    .click { width: 24px; height: 24px; margin: -12px; border: 2.5px solid ${YELLOW}; border-radius: 50%; }`,
};

const browser = await chromium.launch();
const scratch = mkdtempSync(join(tmpdir(), 'readme-images-'));
try {
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1000, height: 900 } });
  for (const [name, slice] of Object.entries(slices)) {
    await open(page, slice);
    await save(page, join(output, `${name}.png`));
  }
  await buildTour();
} finally {
  await browser.close();
  rmSync(scratch, { recursive: true, force: true });
}

async function open(page, { html, css, line = true }) {
  const file = join(scratch, 'slice.html');
  writeFileSync(file, `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${font}"><style>${styles}${css}</style>
    <div id="slice">${line ? '<div class="line"></div>' : ''}${html}</div>`);
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(async () => {
    await document.fonts.ready;
    const slice = document.querySelector('#slice');
    slice.style.height = `${2 * Math.ceil(slice.getBoundingClientRect().height / 2)}px`;
  });
}

async function save(page, path) {
  await page.locator('#slice').screenshot({ path, omitBackground: true });
}

async function buildTour() {
  const page = await browser.newPage({ deviceScaleFactor: TOUR.scale, viewport: { width: 1000, height: 900 } });
  await open(page, tour);
  const frames = [];
  const shoot = async (step, [x, y], count, clicking = false) => {
    await page.evaluate(showFrame, { step, steps, x, y, clicking, scale: PICTURE_WIDTH / SCREENSHOT_WIDTH });
    const file = join(scratch, `${frames.length}.png`);
    await save(page, file);
    frames.push(`file '${file}'\nduration ${count / TOUR.framesPerSecond}`);
  };
  let from = TOUR.start;
  for (let i = 0; i < steps.length; i++) {
    await shoot(i, from, i === 0 ? 32 : 42);
    const to = steps[i + 1]?.click;
    if (!to) break;
    const moves = 12;
    for (let move = 1; move <= moves; move++) {
      const t = move / moves;
      const eased = t * t * (3 - 2 * t);
      await shoot(i, [from[0] + (to[0] - from[0]) * eased, from[1] + (to[1] - from[1]) * eased], 1);
    }
    await shoot(i, to, 4, true);
    from = to;
  }
  // FFmpeg ignores the last frame's duration unless the frame is repeated.
  const list = join(scratch, 'frames.txt');
  writeFileSync(list, [...frames, frames.at(-1).split('\n')[0]].join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-vf',
    `fps=${TOUR.framesPerSecond},split[a][b];[a]palettegen=max_colors=255:reserve_transparent=0[p];[b][p]paletteuse=dither=none:diff_mode=rectangle`,
    join(output, `${TOUR.name}.gif`)]);
}

/** Runs in the page. */
function showFrame({ step, steps, x, y, clicking, scale }) {
  document.querySelectorAll('.picture img').forEach((image, i) => { image.style.visibility = i === step ? 'visible' : 'hidden'; });
  document.querySelector('.caption').textContent = steps[step].caption;
  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.style.width = dot.style.height = i === step ? '20px' : '12px';
    dot.style.background = i <= step ? steps[i].color : '#555c5c';
  });
  for (const element of document.querySelectorAll('.pointer, .click')) {
    element.style.left = `${x * scale}px`;
    element.style.top = `${y * scale}px`;
  }
  document.querySelector('.click').style.visibility = clicking ? 'visible' : 'hidden';
}
