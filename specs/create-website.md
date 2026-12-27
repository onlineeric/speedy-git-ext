# Create the Speedy Git website

This file is the plan and the progress tracker for the website at `speedygit.com`: a home page and the
user manual, built with Astro and Starlight. A new session needs only this file to resume. The manual's
own plan, chapter by chapter, is in [`create-user-menu.md`](create-user-menu.md).

## Resume here

**Next action:** wait for Eric to choose one of the three styles under [Prototypes](#prototypes). Then write its
colours, type and spacing into this file, clean up as listed there, and do phase 3: the first draft.

**Branch:** `feature/user-manual-env`. The website and the manual are both built there. Do not create
another branch, and do not merge it into `dev` until Eric asks.

To start a new chat at claude.ai/code, choose the `speedy-git-ext` repository and the branch above, then send:

> Read `specs/create-website.md` and continue from "Resume here".

Steps for the agent:

1. Read this file, then `specs/create-user-menu.md` and `tools/manual/README.md`.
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
  pictures from the `acme-shop` demo, and check every other picture in `resources/` before using it.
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
| Look and feel | Our own, not a copy of Biome. Modern and in line with popular developer tools. Chosen later from prototypes |
| Theme | Light and dark, with a selector |
| Languages | English, Traditional Chinese and Japanese, with a selector |
| Versions | A version selector like Biome's, with one entry per major version only. Each version shows its own content, above all in the manual |
| Manual | Published as web pages on this site, still written in Markdown |
| Deployment | Automatic through GitHub Actions when `main` changes, but only if the website version number changed. Built in the last stage, not now |
| Statistics | Only what Cloudflare provides by itself. No analytics code in the website |

Working defaults, until Eric says otherwise:

| Topic | Default |
| --- | --- |
| Main language | English, at the root address without a prefix |
| Translations | Traditional Chinese under `/zh-tw/`, then Japanese under `/ja/`, after the English manual is stable |
| Theme at first visit | Follow the visitor's system setting |
| Screenshots | One English set shared by all languages, because the extension's interface is English |
| Website version number | `version` in `website/package.json`, separate from the extension's version |
| Code location | `website/` in this repository, on the branch above |

## Page layouts

Both pages follow Biome's structure. The home page differs in one way: Biome leads with its logo, and
Speedy Git leads with a picture of the product.

### Header, on every page

From left to right: logo, links (Features, Manual, Changelog), search, GitHub icon, theme selector, language
selector, version selector. On a phone, the links and selectors move into a menu.

### Home page, top to bottom

1. **Headline and summary.** Draft: "See your whole Git history, fast", then "A Git graph, history editor
   and worktree manager for VS Code and Cursor." The main button installs the extension, the second opens
   the manual.
2. **Large product screenshot** from the `acme-shop` demo, in a light and a dark version that follow the theme.
3. **Three short feature cards:** fast on large repositories, history editing with a preview of the Git
   command, and worktrees.
4. **Feature sections,** each with a picture and a link to its chapter: search and filter, compare, history
   editing, worktrees.
5. **Install:** links to the VS Code Marketplace and Open VSX (for Cursor), and the shortcut `Ctrl+Shift+G`.
6. **Footer:** GitHub Issues for support, changelog, privacy and license.

Take the feature texts from `README.md`. Do not invent user numbers, ratings, customer logos or quotes.

### Manual page

Three columns: chapters on the left, the text in the middle, and the headings of the current page on the
right. The left column collapses on a phone. Starlight provides this layout, so the work is styling, not
building. A chapter has a title, what it is for, a screenshot, numbered steps, a table of options, warning
notes, and previous and next links.

### Other pages

| Page | Content |
| --- | --- |
| Changelog | Generated from `CHANGELOG.md`, so there is one source |
| Support | GitHub Issues, common problems |
| Privacy | The telemetry section of `README.md`, and a short statement about Cloudflare's visitor statistics |
| 404 | A link back to the home page and the manual |

### Look and feel

The style is open. In phase 2, make two or three prototypes of the home page and one manual page, each in
light and dark, and let Eric choose.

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

### Prototypes

Eric asked for a modern and clean look that is easy to maintain and extend, and that does not remind visitors
of a popular product. Each prototype has a home page and styles the sample manual page.

| `STYLE` | Idea | Colour and type |
| --- | --- | --- |
| `lane` | The page is a commit graph: a main line runs down it, and each feature is a branch that merges back. The manual's chapters are commits on the same line | Graph lane colours on neutral grounds, Onest |
| `bolt` | The icon's bolt: large flat fields, slanted cuts and very bold titles | Yellow, Schibsted Grotesk |
| `log` | Features are rows that open like commits in the extension | Pine green, Red Hat Text |

To see one, run `STYLE=bolt pnpm dev` in `website/` (`lane` is the default). All three share their words,
pictures and links through `website/src/prototypes/content.ts`, so a new feature is one entry there. The
pictures come from `./tools/manual/shoot.sh home`.

After the choice: move the chosen folder out of `src/prototypes/`, delete the other two, their font packages,
the `STYLE` switch and the `planned` sidebar entries in `astro.config.mjs`.

## Version selector

Use the Starlight plugin [`starlight-versions`](https://starlight-versions.vercel.app/). It adds the selector
and keeps an old copy of the manual for each version, on the same site. Starlight has no version feature of
its own. Biome solves this with a separate address per major version (`v1.biomejs.dev`), which means one
deployment per version.

**One entry per major version only,** as Biome does. Speedy Git went from version 5.0 to 5.27 between June and
December 2026, so an entry per minor version would fill the selector with near-identical manuals. Each
archived version also copies every page and picture. Eric agreed to this policy.

| Address | Content |
| --- | --- |
| `/manual/toolbar/` | Newest version, English |
| `/zh-tw/manual/toolbar/` | Newest version, Traditional Chinese |
| `/5.x/manual/toolbar/` | Archived version 5, English |
| `/zh-tw/5.x/manual/toolbar/` | Archived version 5, Traditional Chinese |

How to use it:

1. **Until version 6,** there is nothing to archive, and the plugin refuses an empty version list. Show the
   selector with one entry, `v5.x (latest)`, from a small component of our own.
2. **When version 6 work starts on the manual,** add the plugin with version `5.x`, then run a build. The
   build copies the current pages and pictures into a `5.x` folder. Commit that copy before changing any
   page for version 6.
3. **Within a major version,** mark newer features in the text, for example "Added in 5.27".
4. **Keep home, changelog, support and privacy out of versioning** with the plugin's `exclude` option. The
   patterns need the file extension, and each language needs its own pattern: `index.mdx` leaves out only
   the English home page.

The version selector on an unversioned page should lead to that version's manual, not to a missing page.
Check this when the plugin is added.

## Languages and theme

Starlight provides both selectors, so neither needs custom code.

- **Language:** configure English as the `root` locale, `zh-tw` with `lang: 'zh-TW'`, and `ja` with
  `lang: 'ja'`. Starlight already translates its own labels into Chinese (Taiwan) and Japanese.
- **Missing translations:** a page without a translation shows the English text with a notice. The site can
  therefore launch in English and be translated page by page.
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
└── src/
    ├── assets/manual/<chapter>/   # Screenshots, written by shoot.sh
    ├── components/                # Header, version selector, home page sections
    ├── content/docs/
    │   ├── index.mdx              # Home page
    │   ├── changelog.md, support.md, privacy.md
    │   ├── manual/<chapter>.md    # English manual
    │   └── zh-tw/, ja/            # Same files, translated
    └── styles/                    # Colours and type for both themes
tools/manual/                      # Demo environment and screenshot scripts
```

## Hosting on Cloudflare Workers

The site is fully static, so it needs no Worker code and no Cloudflare adapter for Astro. Cloudflare does not
charge for [requests to static files](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/).
The configuration is `website/wrangler.jsonc`.

- **Domain:** at launch, add `speedygit.com` as a custom domain and remove any temporary redirect to the
  Marketplace. Send `www.speedygit.com` to the root address.
- **Deployment:** until automatic deployment is built in phase 7, Eric deploys by hand with Wrangler. Do not
  deploy or change DNS without his approval in that chat.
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
| `starlight-versions` | 0.10.2 (not installed until version 6) |
| `wrangler` | 4.177.0 |

## Plan and progress

Status values: `todo`, `doing`, `review`, `done`. Stop after each phase and show Eric before going on.

| Phase | Work | Done when | Status |
| --- | --- | --- | --- |
| 1. Skeleton | Create `website/`, the header with all four controls (search, theme, language, version), a plain home page and one sample manual page. Move the manual's text and pictures into the website | The site builds, all three languages and both themes switch, `shoot.sh smoke` writes to the new folder, and the extension package contains no website files | review |
| 2. Look and feel | Build two or three style prototypes of the home page and a manual page | Eric has chosen one, and its colours, type and spacing are written into this file | review |
| 3. First draft | A draft of the whole website in the chosen style, with the manual pages of any two features. Eric reviews and improves them before more are written | Eric approves the draft and the chapter style | todo |
| 4. First launch | Finish the home page, changelog, support and privacy pages, then deploy by hand. Show only languages that have a translated home page in the selector | `speedygit.com` answers 200 over HTTPS without a redirect, and no page or picture shows personal information | todo |
| 5. Full manual | Write the remaining chapters in the order set in `specs/create-user-menu.md` | Every chapter there is `done` | todo |
| 6. Translations | Translate the home page, then the manual chapter by chapter: first Traditional Chinese, then Japanese | Both languages are complete | todo |
| 7. Automatic deployment | Add a GitHub Actions workflow that runs when `main` changes and deploys only if the version in `website/package.json` changed. Eric adds the Cloudflare API token as a repository secret | A push without a version change deploys nothing, and one with a version change updates the site | todo |
| 8. Verified publisher request | Eric sends it from the Marketplace publisher page. This depends on the date, not on phases 5 to 7: any time from 25 June 2027, once the site is live | The badge is granted | todo |

Launch in phase 4 without waiting for the full manual. An early launch gives the site a longer public record
before the review.

## Tracking progress

At the end of every session, or when a phase changes status:

1. Update the status table.
2. Update **Next action** and **Branch** under [Resume here](#resume-here).
3. Add one line to the log, newest first.

### Log

- 2026-12-27: Built three style prototypes for phase 2 and took the home page's pictures from the demo. The
  Chinese and Japanese home pages stay plain until a style is chosen.
- 2026-12-25: Built the phase 1 skeleton. The home page is plain, `getting-started` is a sample page, and the
  changelog page only links to GitHub until phase 4.
- 2026-12-25: Saved the handover page as this plan and started phase 1.
