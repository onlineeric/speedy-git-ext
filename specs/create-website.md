# Create the Speedy Git website

This file is the plan and the progress tracker for the website at `speedygit.com`: a home page and the
user manual, built with Astro and Starlight. A new session needs only this file to resume. The manual's
own plan, chapter by chapter, is in [`create-user-menu.md`](create-user-menu.md).

## Resume here

**Next action:** wait for Eric's review of the first draft (phase 3). The manual's table of contents is agreed and tracked
in [`create-user-menu.md`](create-user-menu.md#chapters); do not start its remaining chapters until Eric asks.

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
| Look and feel | Our own: modern and clean, easy to maintain and extend, and not reminiscent of a popular product. See [Chosen style](#chosen-style-lane) |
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
| Spacing | Home sections 3.5 to 7 rem apart, at most 74 rem wide. Manual text at most 46 rem wide |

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

## State of each part

| Part | State | Left to do |
| --- | --- | --- |
| Style, header, footer, selectors, search | Draft done | Eric's review |
| Home page | Draft done in English, Traditional Chinese and Japanese | Link each feature to its chapter once it exists; take the pictures again from `test-repo` |
| Changelog | Draft done, generated from `CHANGELOG.md` | Nothing |
| Support | Draft done | Move the common problems to the `troubleshooting` chapter and link to it |
| Privacy | Draft done | After pull request 234 is merged: remove the sentence about Gravatar in the details panel and author filter. At launch: match Cloudflare's settings |
| 404 | Draft done | Nothing |
| Manual | 2 of 46 chapters in review | See [`create-user-menu.md`](create-user-menu.md#chapters) |
| Preview picture for shared links | Not started | One picture from the home page, set as `og:image` |
| Accessibility and speed check | Not started | Keyboard, contrast and Lighthouse, before launch |
| Hosting, domain, `www` redirect | Configuration written, never deployed | Needs Eric's Cloudflare account |
| Automatic deployment | Not started | Phase 7; needs a Cloudflare API token from Eric |

## Open questions

Asked on 27 December 2026. Until Eric answers, nothing here is decided.

| No. | Question | Recommendation |
| --- | --- | --- |
| 5 | Launch before the manual is complete? | Yes, after groups 1 to 3 of the manual. Show only finished chapters, and add the rest group by group |
| 6 | Which languages show at launch? | English and Traditional Chinese. Hide Japanese until someone who reads it has checked it |
| 7 | How does the first deployment happen? | Eric runs `wrangler login` and the deploy command on his computer; the steps will be written here before launch |

Questions about the manual are in [`create-user-menu.md`](create-user-menu.md#open-questions).

## Plan and progress

Status values: `todo`, `doing`, `review`, `done`. Stop after each phase and show Eric before going on.

| Phase | Work | Done when | Status |
| --- | --- | --- | --- |
| 1. Skeleton | Create `website/`, the header with all four controls (search, theme, language, version), a plain home page and one sample manual page. Move the manual's text and pictures into the website | The site builds, all three languages and both themes switch, `shoot.sh smoke` writes to the new folder, and the extension package contains no website files | done |
| 2. Look and feel | Build two or three style prototypes of the home page and a manual page | Eric has chosen one, and its colours, type and spacing are written into this file | done |
| 3. First draft | A draft of the whole website in the chosen style, with the manual pages of any two features. Eric reviews and improves them before more are written | Eric approves the draft and the chapter style | review |
| 4. First launch | Finish the home page, changelog, support and privacy pages, then deploy by hand. Show only languages that have a translated home page in the selector | `speedygit.com` answers 200 over HTTPS without a redirect, and no page or picture shows personal information | todo |
| 5. Full manual | Write the remaining chapters listed in `specs/create-user-menu.md` | Every chapter there is `done` | todo |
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

- 2026-12-27: Recorded the state of every part and the open questions for Eric.
- 2026-12-27: Eric approved the manual's table of contents: 8 groups, 46 chapters.
- 2026-12-27: Eric chose Lane. Built the first draft of the whole site, with the Toolbar and Commit details chapters.
- 2026-12-27: Built three style prototypes for phase 2 and took the home page's pictures from the demo. The
  Chinese and Japanese home pages stay plain until a style is chosen.
- 2026-12-25: Built the phase 1 skeleton. The home page is plain, `getting-started` is a sample page, and the
  changelog page only links to GitHub until phase 4.
- 2026-12-25: Saved the handover page as this plan and started phase 1.
