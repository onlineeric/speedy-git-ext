# Create the Speedy Git website

This file is the plan and the progress tracker for the website at `speedygit.com`: a home page and the
user manual, built with Astro and Starlight. A new session needs only this file to resume. The manual's
own plan, chapter by chapter, is in [`create-user-menu.md`](create-user-menu.md).

## Resume here

**Next action:** wait. The whole website, with the complete manual, is ready for Eric's inspection. Apply his comments first.
The chapters are tracked in [`create-user-menu.md`](create-user-menu.md#chapters). Deployment (phase 5) is being
set up with Eric in a separate chat.

**Branch:** `feature/user-manual-env`. The website and the manual are both built there. Do not create
another branch, and do not merge it until Eric asks. It was rebased on `main` (5.27.2) on 27 December 2026.

To start a new chat at claude.ai/code, choose the `speedy-git-ext` repository and the branch above, then send:

> Read `specs/create-website.md` and continue from "Resume here".

Steps for the agent:

1. Read this file, then `specs/create-user-menu.md` and `tools/demo-env-screenshots/README.md`.
2. Do the next action. Stop after each phase and show Eric before going on.
3. Before stopping, update this file (see [Tracking progress](#tracking-progress)), commit and push.

## Purpose and rules

The website has two jobs: help people use Speedy Git, and pass Microsoft's review for the VS Code
Marketplace verified publisher badge. Two earlier requests for `onlineeric.net` failed on content: the
site was first judged unrelated to the extension, then judged to contain personal information.

The domain `speedygit.com` was bought on 25 December 2026. Microsoft requires the domain to be registered
for at least 6 months, so the next request can go in from 25 June 2027
([official requirements](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#verify-a-publisher)).

These rules apply to every page and picture:

- **No personal information.** No personal name, photo, email, résumé, LinkedIn link or link to
  `onlineeric.net`. The publisher ID `onlineeric` and the GitHub repository link are fine.
- **Do not reuse `resources/speedy-git-screenshot.png`.** It shows a real name, avatar and email. Take new
  pictures from the demo in `tools/demo-env-screenshots/`, and check every other picture in `resources/` before using it.
- **All content is about Speedy Git:** what it does, how to install it, how to use it and where to get support.
- **The site lives at the root of `speedygit.com`,** over HTTPS, and answers a HEAD request with status 200.
  A redirect to the Marketplace is only a stopgap until launch.
- **Do not change the publisher display name.** Changing it removes a verified badge.

## Decisions

Agreed with Eric:

| Topic | Decision |
| --- | --- |
| Framework | Astro + Starlight |
| Hosting | Cloudflare Workers, in the account that already holds the domain |
| Page layout | Follow [Biome](https://biomejs.dev/) for both the home page and the manual |
| Look and feel | Our own: modern and clean, easy to maintain and extend, and not reminiscent of a popular product. See [Chosen style](#chosen-style-lane) |
| Theme | Light and dark, with a selector |
| Languages | English, Traditional Chinese, Simplified Chinese, Japanese and German, with a selector. Every page exists in all of them, except the changelog |
| Versions | A version selector like Biome's, with one entry per major version only. Each version shows its own content, above all in the manual |
| Cursor's name | Always "Grok Build (Cursor)", because Cursor was [renamed](https://grok.com/news/cursor-is-now-grok-build) but is still the better-known name. |
| Other editors | One "Install for other editors" button to the Open VSX Registry, with a small line naming the most used ones, by our telemetry: Grok Build (Cursor), Antigravity IDE, Kiro, code-server, Devin Desktop (Windsurf). Taglines say "VS Code, Grok Build (Cursor) and other compatible editors". Windsurf was [renamed](https://devin.ai/blog/windsurf-is-now-devin-desktop) Devin Desktop |
| Editor icons | On buttons and in tables, the editor's own icon comes before its name: `vscode-icon`, `cursor-icon` and `antigravity-icon`, each a `<span class="…">`. The button for other editors shows the last two, the most used ones |
| License link | Stays in the footer |
| Links | A link to another website opens in a new tab, one within the website in the same tab. `src/middleware.ts` does this on every page, so write links as usual |
| Changelog | English only. Readers can use their browser's translation |
| Simplified Chinese, Japanese and German text | Checked by the agent. In these languages, the footer asks readers to report a wrong translation, with a correction, as a GitHub issue |
| Manual | Published as web pages on this site, still written in Markdown |
| Deployment | Automatic through GitHub Actions when the version in the root `package.json` changes: `main` goes straight to production, `dev` to the dev site. See [Hosting](#hosting-on-cloudflare-workers) |
| Website version number | Same minor and patch as the extension, own major: Speedy Git 6.1.3 is website 1.1.3. The deployment sets it with `website/scripts/set-version.mjs`; the number in `website/package.json` is not kept current |
| Statistics | Only what Cloudflare provides by itself. No analytics code in the website |

Working defaults, until Eric says otherwise:

| Topic | Default |
| --- | --- |
| Main language | English, at the root address without a prefix |
| Translations | `/zh-tw/`, `/zh-cn/`, `/ja/` and `/de/`, as separate pages. Nothing is translated while the site runs. Simplified Chinese was converted from the Traditional Chinese text that Eric checks, with mainland terms, then corrected |
| Theme at first visit | Follow the visitor's system setting |
| Screenshots | One English set shared by all languages, because the extension's interface is English |
| Code location | `website/` in this repository, on the branch above |

## Page layouts

Both pages follow Biome's structure. The home page differs in one way: Biome leads with its logo, and
Speedy Git leads with a picture of the product.

### Header, on every page

From left to right: logo, links (Features, Manual, Changelog), search, GitHub (icon and label), theme selector, language
selector, version selector. On a phone, the links and selectors move into a menu.

### Home page, top to bottom

1. **Headline and summary.** Draft: "See your whole Git history, fast", then "A Git graph, history editor
   and worktree manager for VS Code, Grok Build (Cursor) and other compatible editors." The main button installs the extension for VS
   Code. Links beside it install it for other editors, open the manual and open GitHub. A small line below names those editors.
2. **Large product screenshot** from the demo, in a light and a dark version that follow the theme.
3. **Three short feature cards:** fast on large repositories, history editing with a preview of the Git
   command, and worktrees.
4. **Feature sections,** each with a picture and a link to its chapter: search and filter, compare, history
   editing, worktrees.
5. **Install:** links to the VS Code Marketplace and the Open VSX Registry (for other editors), and the shortcut `Ctrl+Shift+G`.
6. **Footer:** GitHub, support, changelog, privacy and license.

Take the feature texts from `README.md`. Do not invent user numbers, ratings, customer logos or quotes.

### Manual page

Three columns: chapters on the left, the text in the middle, and the headings of the current page on the
right. The left column collapses on a phone. Starlight provides this layout, so the work is styling, not
building. A chapter has a title, what it is for, a screenshot, numbered steps, a table of options, warning
notes, and previous and next links.

### Other pages

| Page | Content |
| --- | --- |
| Changelog | The current major version, generated from `CHANGELOG.md` by `src/releases.ts`. It leaves out the Credits sections, which name people, and Internal |
| Support | GitHub Issues, common problems |
| Privacy | The telemetry section of `README.md`, and a short statement about Cloudflare's visitor statistics |
| 404 | A link back to the home page and the manual |

### Look and feel

These references guided the prototypes:

| Reference | Take from it |
| --- | --- |
| [Biome](https://biomejs.dev/) | Layout only. Avoid its blue, its background glow and its typeface pairing |
| [Vite](https://vite.dev/) | Modern feel: large headline, thin grid lines, strong dark theme |
| [Zed](https://zed.dev/) | Calm page with product pictures near the top |
| [GitButler](https://gitbutler.com/) | Tabs that show one feature at a time |
| [GitLens](https://www.gitkraken.com/gitlens) | One tab per editor, such as VS Code and Cursor |

Our own material to build on: the icon's red branch, green branch and yellow lightning bolt, and the coloured
lanes of the commit graph. Yellow text on white is hard to read, so use yellow for fills and accents. Write
our own text and draw our own graphics; never copy another site's code, words or pictures.

### Chosen style: Lane

Eric chose this from three prototypes on 27 December 2026. The page is a commit graph: a red main line runs down the
home page, and each feature is a coloured branch that merges back. In the manual, the chapters are commits on the
same line, and the current chapter is its HEAD.

| Part | Rule |
| --- | --- |
| Colours | Neutral grounds, `#ffffff` and `#141818`. Red (`--main`) is only for the main line, links and the current chapter |
| Lane colours | One per feature on the home page: green `#2f9e44`, yellow `#f2b705`, blue `#2196f3`, purple `#9c36b5` |
| Type | Onest for everything, weight 600 for headings. Home title 2.6 to 5 rem, section titles 1.6 to 2.25 rem |
| Buttons | Black on white or white on black, fully rounded. One per group; other links are underlined |
| Pictures | 10 px corners and a thin border. The home page has light and dark versions, the manual only dark |
| Spacing | Home sections 3.5 to 7 rem apart, at most 74 rem wide. Manual text at most 56 rem wide, centred on a wide screen. "On this page" is always 14 rem wide |

Everything is in `website/src/styles/`: `theme.css` for every page and `home.css` for the home page. To add a
feature to the home page, edit `website/src/home.ts`; give a fifth feature its own lane colour in `home.css`.

## Version selector

Use the Starlight plugin [`starlight-versions`](https://starlight-versions.vercel.app/). It adds the selector
and keeps an old copy of the manual for each version, on the same site. Starlight has no version feature of
its own. Biome solves this with a separate address per major version (`v1.biomejs.dev`), which means one
deployment per version.

**One entry per major version only,** as Biome does. Speedy Git went from version 5.0 to 5.27 between June and
December 2026, so an entry per minor version would fill the selector with near-identical manuals. Each
archived version also copies every page and picture. Eric agreed to this policy.
The website launches together with version 6, so version 5 never gets an entry. For example, once version 7 is out:

| Address | Content |
| --- | --- |
| `/manual/toolbar/` | Newest version, English |
| `/zh-tw/manual/toolbar/` | Newest version, Traditional Chinese |
| `/6.x/manual/toolbar/` | Archived version 6, English |
| `/zh-tw/6.x/manual/toolbar/` | Archived version 6, Traditional Chinese |

How to use it:

1. **Until version 7,** there is nothing to archive, and the plugin refuses an empty version list. Show the
   selector with one entry, `v6.x (latest)`, from a small component of our own.
2. **When version 7 work starts on the manual,** add the plugin with version `6.x`, then run a build. The
   build copies the current pages and pictures into a `6.x` folder. Commit that copy before changing any
   page for version 7.
3. **Within a major version,** mark newer features in the text, for example "Added in 6.1".
4. **Keep home, changelog, support and privacy out of versioning** with the plugin's `exclude` option. The
   patterns need the file extension, and each language needs its own pattern: `index.mdx` leaves out only
   the English home page.

The version selector on an unversioned page should lead to that version's manual, not to a missing page.
Check this when the plugin is added.

**Done for the version 6 release:** `MAJOR_VERSION` in `src/releases.ts`, so the changelog page lists version 6 only; the
version in that page's text; and "6.0.0" in `getting-started` and `select-files`, in every language. Change the same
places for the next major version.

## Languages and theme

Starlight provides both selectors, so neither needs custom code.

- **Language:** English is the `root` locale; the others are `zh-tw`, `zh-cn`, `ja` and `de`. Starlight already
  translates its own labels into all of them.
- **Missing translations:** a page without a translation shows the English text with a notice. This is
  only for pages still being written, and for the changelog, which stays in English.
- **Terms:** translated pages follow the rules in
  [`create-user-menu.md`](create-user-menu.md#translations).
- **Missing addresses:** `astro.config.mjs` puts each language's `404.html` where Cloudflare looks for it.
- **File names:** a translated page keeps the English file name, which is how Starlight links the two.
- **Home page text:** build the home page as `index.mdx` with Starlight's `splash` template and custom
  components, once per language. It then uses the same header, selectors and search as the manual.
- **Theme:** Starlight offers dark, light and automatic. Define our colours as CSS variables for both
  themes, in one file.

## Files

```text
website/
├── astro.config.mjs
├── package.json                   # Separate from the extension's package.json
├── wrangler.jsonc
├── public/                        # Site icon and the picture for shared links
└── src/
    ├── assets/manual/<chapter>/   # Screenshots, written by shoot.sh
    ├── components/                # Header, version selector, home page sections
    ├── middleware.ts              # Opens links to other websites in a new tab
    ├── content/docs/
    │   ├── index.mdx              # Home page
    │   ├── changelog.md, support.md, privacy.md
    │   ├── manual/<chapter>.md    # English manual
    │   └── zh-tw/, zh-cn/, ja/, de/ # Same files, translated
    └── styles/                    # Colours and type for both themes
tools/demo-env-screenshots/        # Demo environment and screenshot scripts
```

## Hosting on Cloudflare Workers

The site is fully static, so it needs no Worker code and no Cloudflare adapter for Astro. Cloudflare does not
charge for [requests to static files](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/).
The configuration is `website/wrangler.jsonc`.

- **Domain:** at launch, add `speedygit.com` as a custom domain and remove any temporary redirect to the
  Marketplace. Send `www.speedygit.com` to the root address.
- **Deployment:** `.github/workflows/deploy-website.yml` builds and deploys when `version` in the root `package.json` changes:
  `main` to `speedygit.com`, `dev` to `dev.speedygit.com` (kept out of search engines). Its "Run workflow" button deploys
  without a new version, for example for a text fix; GitHub shows the button once the file is on `main`.
  On `main`, a new version also tags the pushed commit (`v6.2.1`); a manual run never tags, and an existing tag is never moved.
- **Secrets:** the workflow needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the repository's GitHub Actions
  secrets. Only Eric handles the token.
- **Do not change DNS or Cloudflare settings** without Eric's approval in that chat.
- **Extension link:** the commit `dcf6b03` on `claude/project-thread-obramd` already sets `homepage` in
  `package.json`. It takes effect with the next extension release that contains it.
- **Statistics:** add no code. Cloudflare may insert its own small Web Analytics script, because it turns this
  on by default for domains on the free plan. At launch, check in the dashboard whether it is on, and make
  the privacy page match.

### Tested versions

A throwaway build on 25 December 2026 confirmed that these versions work together. It covered two languages,
the theme selector, an archived version with its pictures, search, and local hosting with Wrangler. Pages
answered a HEAD request with 200, and a missing page with 404. Nothing was deployed.

| Package | Version |
| --- | --- |
| `astro` | 7.5.3 (needs Node.js 22.23.4 or newer) |
| `@astrojs/starlight` | 0.43.4 |
| `starlight-versions` | 0.10.2 (not installed until version 7) |
| `wrangler` | 4.177.0 |

## State of each part

| Part | State | Left to do |
| --- | --- | --- |
| Style, header, footer, selectors, search | Ready for inspection | |
| Home page | Ready for inspection, in all five languages | |
| Changelog | Ready for inspection, generated from `CHANGELOG.md` in English | |
| Support | Ready for inspection, in all five languages | |
| Privacy | Ready for inspection, in all five languages; matches 6.0.0 | |
| 404 | Ready for inspection, in all five languages | |
| Preview picture for shared links | Ready for inspection: `website/public/social.png` | |
| Manual | All 46 chapters ready for inspection | See [`create-user-menu.md`](create-user-menu.md#chapters) |
| Accessibility and speed check | Done on 28 December 2026: accessibility, best practices and SEO 100 on four pages, every page checked at three widths, keyboard and search tested | |
| Hosting, domain and automatic deployment | Workflow written, not run yet | Cloudflare token, GitHub secrets, domain, first launch |

## Plan and progress

Status values: `todo`, `doing`, `review`, `done`. Stop after each phase and show Eric before going on.

| Phase | Work | Done when | Status |
| --- | --- | --- | --- |
| 1. Skeleton | Create `website/`, the header with all four controls (search, theme, language, version), a plain home page and one sample manual page. Move the manual's text and pictures into the website | The site builds, all three languages and both themes switch, `shoot.sh smoke` writes to the new folder, and the extension package contains no website files | done |
| 2. Look and feel | Build two or three style prototypes of the home page and a manual page | Eric has chosen one, and its colours, type and spacing are written into this file | done |
| 3. First draft | A draft of the whole website in the chosen style, with the manual pages of any two features. Eric reviews and improves them before more are written | Eric approves the draft and the chapter style | done |
| 4. Complete the website | Every page and all 46 chapters in all three languages, the preview picture, and the accessibility and speed check. Eric says how much to complete before each inspection | Eric has inspected it and thinks it is good | doing |
| 5. Deployment | Plan and build the deployment with GitHub Actions, the domain and the first launch | `speedygit.com` answers 200 over HTTPS without a redirect, and later releases deploy automatically | doing |
| 6. Verified publisher request | Eric sends it from the Marketplace publisher page, any time from 25 June 2027, once the site is live | The badge is granted | todo |

## Tracking progress

At the end of every session, or when a phase changes status:

1. Update the status table.
2. Update **Next action** and **Branch** under [Resume here](#resume-here).
3. Add one line to the log, newest first.

### Log

- 2026-12-28: The Cursor install button is now "Install for other editors", with the icons of Cursor and Antigravity and the most used editors named below it.
- 2026-12-28: Moved the site to version 6.0.0, together with the extension's changelog and What's New notes. `/manual/`, which the
  README and the What's New window show, now redirects to `getting-started` in every language (`public/_redirects`).
- 2026-12-28: Eric agreed on the deployment rules. Added the workflow; nothing is deployed or configured in Cloudflare yet.
- 2026-12-28: Eric asked for Simplified Chinese and German. Added both to the selector, with every page and all
  46 manual chapters.
- 2026-12-28: Links to other websites open in a new tab.
- 2026-12-28: The version selector says v6.x, because the website launches with version 6. Added the VS Code icon.
- 2026-12-28: Added GitHub to the home page buttons and the footer, and a label to its header icon. Cursor is now called
  "Grok Build (Cursor)" on every page.
- 2026-12-28: Eric decided that the website deployment raises the version to 6; details follow later. The extension issues found while
  writing the manual are in [`v6.0.1-ext-issues.md`](v6.0.1-ext-issues.md), to be fixed after the deployment.
- 2026-12-28: Completed the manual: 46 chapters in three languages.
- 2026-12-28: Eric's inspection: "On this page" was too wide. It is now 14 rem, and the text uses the rest.
- 2026-12-27: Completed every page except the manual in all three languages, the picture for shared links, and a first
  accessibility and speed check. Eric decided that the changelog stays in English. Waiting for his inspection.
- 2026-12-27: Eric's answers: finish the website first and plan deployment later; develop all three languages from the
  start. Joined the old launch, manual and translation phases into phase 4. Updated the Privacy page for 5.27.2.
- 2026-12-27: Recorded the state of every part and the open questions for Eric.
- 2026-12-27: Eric approved the manual's table of contents: 8 groups, 46 chapters.
- 2026-12-27: Eric chose Lane. Built the first draft of the whole site, with the Toolbar and Commit details chapters.
- 2026-12-27: Built three style prototypes for phase 2 and took the home page's pictures from the demo. The
  Chinese and Japanese home pages stay plain until a style is chosen.
- 2026-12-25: Built the phase 1 skeleton. The home page is plain, `getting-started` is a sample page, and the
  changelog page only links to GitHub until phase 4.
- 2026-12-25: Saved the handover page as this plan and started phase 1.
