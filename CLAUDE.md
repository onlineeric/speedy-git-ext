# CLAUDE.md / AGENTS.md

Agent instructions for this repository. `CLAUDE.md` and `AGENTS.md` are hard links to one file — Claude Code reads `CLAUDE.md`, other agents read `AGENTS.md`. `AGENTS.md` is gitignored; after cloning run `ln CLAUDE.md AGENTS.md` (bash) or the `New-Item -ItemType HardLink` equivalent (PowerShell).

## Build & Development Commands

```bash
pnpm build              # Build extension + webview
pnpm build:prod         # Production build (minified, no sourcemaps)
pnpm build:ext          # Build extension only (esbuild)
pnpm build:webview      # Build webview only (Vite)
pnpm watch              # Watch mode for both (uses concurrently)
pnpm lint               # ESLint (flat config) over the whole repo
pnpm typecheck          # TypeScript type checking (tsc --noEmit)
pnpm test               # Run unit tests (Vitest, run mode)
pnpm generate-test-repo # Generate deterministic test repo (see "Test Repository Location" below)
pnpm generate-submodule-repos # Generate test repos with submodules
pnpm ext:package        # Create .vsix package
pnpm ext:publish        # Publish to VS Code Marketplace (vsce) + Open VSX (ovsx)
```

### Test Repository Location

The test repos live **outside** this source tree, as siblings of it under `~/repos/`, deliberately
kept separate from the source folder:

| Path | Contents |
| --- | --- |
| `~/repos/test-repo` | Main deterministic test repo (`main`, `dev`, `feature-*`, `repro/*`) |
| `~/repos/test-repo-submodules` | Standalone source repos wired in as submodules (`repo-a`, `repo-b`, `test-repo`) |
| `~/repos/test-repo.worktrees` | Worktrees of the main test repo |

`.vscode/launch.json` already points at the correct location (`${workspaceFolder}/../test-repo`), so
"Run Extension" opens the right repo.

The generators resolve their output via `resolve(__dirname, '../..')` — `__dirname` is `scripts/`,
so this lands in `~/repos/`, not the project root. Do not assume `test-repo/` exists inside this
project — it does not.

> **Destructive:** `pnpm generate-test-repo` deletes and recreates the target repo. The current
> `~/repos/test-repo` contains hand-made state the generator does not reproduce (`repro-*.txt`,
> `stash-test-file.txt`, the `repro/feature` branch, worktrees). Back it up before regenerating.

Run a single test file or pattern with Vitest directly:

```bash
pnpm vitest run path/to/file.test.ts   # one file
pnpm vitest run -t "test name substring" # filter by test name
pnpm vitest                              # watch mode
```

To debug: use VS Code launch configs "Run Extension" or "Run Extension (Watch)" in `.vscode/launch.json`.

### User Manual

The manual's text and pictures are part of the website (`website/`); `tools/demo-env-screenshots/` holds its demo environment and
screenshot scripts. Before any manual work read
`specs/create-user-menu.md` (plan, progress, where to resume), then `tools/demo-env-screenshots/README.md` (the environment). In short: `./tools/demo-env-screenshots/start.sh [name]` builds the current
source into a Docker demo, `./tools/demo-env-screenshots/shoot.sh [--name <name>] <chapter>` retakes a chapter's screenshots. Each agent
uses its own named environment.

### Website

`website/` is the Astro + Starlight site for `speedygit.com`: the home page and the user manual. It has its own
`package.json` and lockfile, and never ships with the extension. Before any website work read `specs/create-website.md`
(rules, decisions, progress). No personal information may appear on it. Run in `website/`:

```bash
pnpm install   # once
pnpm dev       # live preview, without search
pnpm build     # build to website/dist/
pnpm preview   # serve the build as Cloudflare does, with search
```

### Keep the Website Current (required)

When a change affects what users see or do (a menu, dialog, button, setting, shortcut or behavior), update the website in
the same change: the manual chapter in every language of the website, its screenshots, and the home, Support or Privacy page if
affected. If nothing needs updating, say so in the summary.

- The "Chapters" tables in `specs/create-user-menu.md` show which chapter covers which component.
- Retake only the affected chapters' screenshots. Commit hashes in the demo differ every time, so retaking all of them
  changes every picture for nothing.
- Internal refactors and tests need no website update.
- The Changelog page is built from `CHANGELOG.md`; never edit it separately.

## Architecture

VS Code extension with **backend** (Node.js extension host) and **frontend** (React webview), communicating via VS Code's message passing API (`postMessage`/`onDidReceiveMessage`).

| Path | Role |
| --- | --- |
| `src/` | Backend — esbuild → `dist/extension.js` (CJS, node18) |
| `src/services/` | One `Git<Domain>Service` per git area; all repo-bound, all returning `Result<T, GitError>`. `GitExecutor` is the only place git is actually spawned (one timeout for every command, `speedyGit.git.timeoutSeconds` via `services/gitCommandTimeout.ts` — no per-call overrides, 0 = none — and a no-op `GIT_EDITOR` by default, so no command can hang waiting on an editor — pass `env` to override where a real one is needed) |
| `src/webview/` | Backend webview subsystem (see below) |
| `webview-ui/src/` | Frontend — Vite + React → `dist/webview/` |
| `website/` | speedygit.com — Astro + Starlight → `website/dist/`. Separate from the extension |
| `shared/` | Types shared across the boundary: `types.ts`, `messages.ts` (RPC unions), `errors.ts` (`Result`/`GitError`), `gitRefValidation.ts`, `telemetry.ts` |

**`@shared/*` → `shared/*`** (configured in webview tsconfig, Vite, and vitest).

> **Full annotated file map: `docs/architecture.md`.** Not loaded into sessions — read it when you
> need to locate something by responsibility rather than by name. Prefer `Glob`/`Grep` for
> existence checks; the map can lag the filesystem.

**Keeping the map current (required).** `docs/architecture.md` only stays useful if it is updated in
the same change that moves the code. Whenever you **add, rename, delete, or repurpose** a file, update
its entry in `docs/architecture.md` before finishing the task — treat it like updating a test, not like
optional docs work. Also refresh the "last reconciled" date at the top of that file.

Additionally update **this** file when the change affects something an agent needs *before* reading any
code: a new `src/webview/` subsystem object, a new RPC convention, a new shared util or menu/dialog
primitive worth reusing (add it to *Shared Logic — Reuse, Don't Reimplement*), or a change to telemetry
policy, performance invariants, or the tech stack. Routine feature files belong only in
`docs/architecture.md` — keep this file about rules and orientation, not inventory.

### Data Flow

1. Backend services fetch git data via `GitExecutor`, return `Result<T, GitError>`
2. `WebviewPanelHost` receives the message and `WebviewMessageRouter` dispatches it to a domain handler in `webview/handlers/`; allowlisted user operations are wrapped once to record outcome and duration, and mutating ones are mirrored to peer tabs for the duration of the call
3. UI-only telemetry uses the one-way `trackUiEvent` RPC; `telemetryHandlers` re-validates it and forwards it to the backend-only `TelemetryService`
4. Frontend `rpcClient` sends `RequestMessage`, updates Zustand store on response
5. Graph topology is computed entirely in the frontend (`graphTopology.ts`), not backend; its initial computation reports one bucketed performance event

### Webview Backend Conventions

The `src/webview/` subsystem was split out of a former ~2400-line `WebviewProvider`. Ownership is deliberate — put new state in the object that owns that concern:

- `GraphTab` — one graph = one editor tab; owns everything view-scoped and composes everything below
- `WebviewPanelHost` — one panel's lifecycle, HTML/CSP/nonce, postMessage, visible/active state
- `WebviewRuntime` — mutable non-service state: displayed + top-level repo path, resolved identity, submodule stack, filters, fetch generation, flags
- `GitServiceRegistry` — repo-bound git services, atomically replaced on repo switch
- `WebviewMessageRouter` — typed RPC dispatch + operation telemetry middleware
- `RefreshCoordinator` — *when* to load: initial/manual/auto, hidden-panel deferral
- `RepoDataLoader` — initial + deferred data, avatars, submodules
- `PersistedUIStateStore` — UI state + per-repo table layout (column-width healing)
- `OperationGuard` — in-progress checks (rebase/cherry-pick/revert/merge) → `GitError | null`
- `WhatsNewStore` — is this the first run on this version (`globalState`, dev mode always shows)
- `EditorCommandService` — VS Code diff/file/compare editors, worktree folder/reveal

Rules:

- **Add a new RPC**: add the type to `shared/messages.ts`, then register a handler in `WebviewMessageRouter`'s map — the `satisfies RequestHandlerMap` makes a missing handler a compile error (exhaustive dispatch).
- **Handlers must stay stateless about repos**: resolve git services via `context.services` (the `GitServiceRegistry`) *at request time*. Never capture a service instance at construction — repo switching and submodule navigation atomically replace the registry, so captured references go stale.
- **Don't pass the provider to handlers**: give them only what they need through `WebviewRequestContext`.
- **State ownership**: table layout is per-repo; other UI state is global.
- **No message reaches the page before it is listening, and `WebviewPanelHost` is what guarantees it.** VS Code hands queued messages to the page on its `load` event or after 200 ms, whichever is first, which can beat the webview's listener; a lost first `initialData` left the graph empty for good, because auto-refresh then only posts `commits: null` (5.26.1). So the host holds every message until the page's first message arrives, then delivers them in order. Both webview halves matter: `index.tsx` registers the listener *before* the first render (never move it back into an effect), and `rpcClient.initialize` sends something right after registering it (today `getAvatarAuthState`) — send nothing and the graph never loads. Always post through the host, never through `panel.webview` directly. Order is therefore enough: `GraphTab.open` posts `repoList` ahead of the first load (a repo-keyed feature with no `displayedRepoPath` silently does nothing, #221), and nothing needs a re-send.

### Multiple Graph Tabs — One Tab Owns a View

Speedy Git opens any number of graphs, each its own native editor tab. The split is by **what must exist once**:

- **`GraphTab` owns everything view-scoped** — repository and submodule navigation, filters, search, selection, compare, layout, scroll, its `GitServiceRegistry`, its `PersistedUIStateStore`, its watcher subscription. Changing any of it in one tab must never change another, including another tab on the same repository.
- **`ExtensionServices` owns everything that must be single** — repo discovery, telemetry, the avatar cache/auth/service/queue (the rate-limit budget belongs to an identity, not a panel), `WhatsNewStore` plus the "first graph of this session" flag, `GitRepoIdentityService`, `GitWatcherHub`, `BackgroundFetchService`, `RepoActivityRegistry`, and the `git-show:` diff-service map. Creating it per tab is the bug this structure exists to prevent.
- **`GraphTabRegistry`** holds the open tabs and their most-recently-active order (a monotonic counter read at snapshot time — never a list to repair on close). `ExtensionController` turns entry points into "reveal this tab" or "create one".
- **A handler never reaches the registry.** Cross-tab work goes through `WebviewRequestContext` (`openNewGraphTab()`, `beginRepoActivity()`, `setTopLevelRepo()`); a handler still learns nothing about which tab it is beyond its `tabId`.
- **A revealed tab is never reloaded or retargeted.** Ordinary Open returns to the MRU graph; the SCM button is repository-aware (reveal a graph already showing that repo, else create one). Only an explicit repo switch moves the *saved default*, and that seeds the next first-opened graph — never a live tab.
- **Splitting a graph editor opens another graph.** A webview cannot be duplicated, so VS Code answers "Split Editor Right" with an *empty* editor group and offers no command to intercept. `ExtensionController` therefore recognises the split from its aftermath — `utils/editorSplitFill.ts`: a group that opened empty while the group the user was in had a graph as its active tab — and fills it exactly like a new tab. One rule covers the title-bar button, `Ctrl+\`, split down and split left; VS Code announces a new group empty before its editor arrives (the modal Settings editor in 1.141+, a *dragged* tab), so the fill re-reads the group after one workbench round trip (`workbenchCaughtUp`), **never after a timer** — a timer loses exactly when the machine is busy, which turned a Settings click into a new graph (5.19.2). Do not "simplify" it back to `setTimeout`.
- **`panelOpened` fires on creation only**, with a bucketed count of open tabs. A reveal sends nothing.
- **Refresh routes by repository, not globally**: `GitWatcherHub` watches the **resolved** git dirs (never `<repo>/.git/...` — a linked worktree and a submodule both have a `.git` *file*), and `tabsAffectedByChange` wakes tabs sharing an object store plus the parent of a changed submodule. Hidden tabs defer and catch up when shown.
- **Background fetch runs when the user arrives, never on a timer** (`BackgroundFetchService`): opening or returning to a graph, switching repo, regaining window focus. `git.autofetch` owns periodic fetching. At most one a minute per object store, and it must stay silent: no prompt, toast or telemetry (it is not a user action). The one thing it shows is the Fetch button: `backgroundFetchState` animates and disables it in every tab on that object store, exactly like a click (whose end is the router's `fetchFinished`, never a guess from toast text). Never gate that animation on the webview's `remotes`: a repo switch empties the list until the graph loads. The backend skips a repo with no remote instead. It must also leave `FETCH_HEAD` and unpushed local tags and branches alone (`GitBranchService.fetchInBackground`; `src/utils/fetchRefspecs.ts` decides per remote, and submodules are left out when one of theirs writes local refs, because git passes the parent's pruning on to them). A new operation that writes remote refs belongs in the router's `REMOTE_REF_OPERATIONS`, so it waits for a running fetch instead of failing on git's ref lock.
- **`git rev-parse --git-common-dir` is relative to the *cwd*, not to the git dir.** Reading it the other way left every normal repo's refs unwatched from 5.17.0 to 5.26.1, with mocked tests agreeing. Test git path answers against real git.
- **Peer activity is a notice, never a lock.** `RepoActivityRegistry` mirrors a running operation to tabs on the same *working tree*; `useOperationInProgress` still means "this tab", so no control is ever disabled by a peer's work. Colliding operations are git's to refuse.

### Shared Logic — Reuse, Don't Reimplement

These exist because the rule they encode is subtle or shared across several call sites. Their names don't reveal that, so check here before writing similar logic:

- `utils/refNameField.ts` — live ref-name validation state, error suppressed while the field is pristine. Used by Create Tag/Branch/Worktree/Remote dialogs
- `utils/commitMenuAvailability.ts` — which commit actions apply (rebase/reset/revert/drop/cherry-pick/merge/amend/fixup); shared by the commit row menu and the badge "Commit actions" submenu
- `utils/refMergeSource.ts` — the ref-badge half of the same question: whether a badge can be merged and **under what name**. A remote branch must reach `git merge` as `<remote>/<name>`; the bare name silently resolves to a same-named local branch
- `utils/refWorktreeSource.ts` — the same shape of answer for "Create worktree…": which ref the badge hands to `git worktree add`, `<remote>/<name>` again for a remote branch, plus the `WorktreeSource` types. It deliberately does **not** ask whether a local branch of that name exists — `git worktree add origin/foo` is fine while a local `foo` sits on another commit, and that divergence is the usual reason to want the worktree. A name that turns out to be taken is git's to refuse in the dialog
- `utils/refBadgeContent.ts` — a ref badge's label, icons and tooltip. **The two branch glyphs are a system**: the fork means "exists locally", the cloud means "exists on a remote", so a branch that is both leads with the union (`⑂☁ main`) and the scheme is legible without hovering. Both glyphs *lead*, which keeps the cloud on the same side of the name in every badge and leaves the trailing slot to the worktree icon alone. Remote *names* live only in the tooltip; 2+ remotes add a count to the cloud (`⑂☁2 main`), because a badge should spend row width only on what can't be inferred. Adding a cloud that means anything else breaks the encoding. It also owns `hiddenSearchTexts` — text a badge can *match* on but does not render (a merged branch's qualified `origin/name`) — so the search matcher, the highlighter and `RefLabel` all read one answer to "what does this badge show, and what does it hide?"; a second `switch` over `DisplayRef` is how a row lights up with nothing boxed
- `utils/searchQuery.ts` / `utils/searchFilter.ts` / `utils/searchHighlight.ts` — **the search query is not one literal string.** It splits on whitespace into terms that are AND-ed, a `"quoted run"` being one literal term, and each rule is evaluated *per term*: in `fix a1b2c3d` only `a1b2c3d` is hash-eligible, because the 4-character hash floor (git's own, so `add`/`beef` can't light up unrelated rows) belongs to the term rather than the query. An **unterminated quote is literal from the quote onward**, so results don't flash between meanings mid-keystroke, and `:` is reserved so field qualifiers (`author:john`) can land later without changing what a literal term means. `parseSearchQuery` allocates, so it is called **once per recompute** in `SearchWidget` and the result is stored in `graphStore.searchTerms` — a fresh array per render would defeat `CommitTableRow`'s memo for every row on screen. Matching and highlighting must be driven by that one term list: `matchIndices` and `searchTerms` are written in a single `set` call so the panel's "N of M" and the rows' boxes can never describe different queries
- `utils/mergeRefs.ts`'s `filterDisplayRefsBySettings` — **the single source of truth for which ref badges a row shows.** The renderer and the search matcher both call it, which is what makes "only a badge you can see can match" true by construction rather than by two copies of one rule agreeing. It *degrades* a merged branch to a local one when remote branches are hidden rather than dropping it, so `main` still matches while `origin/main` stops. Its third consumer is `isBadgedCommit` (same file), which decides what the Filter panel's "Always show badged commits" keeps visible (into `filterKeptCommitHashes`, the set it shares with revealed commits) — so a hidden tag or remote branch never rescues a commit
- `utils/autolinks.ts` + `utils/remoteAutolinkTarget.ts` + `shared/autolinks.ts` — **a commit message links a reference only when the link is certainly right.** Custom rules (`speedyGit.autolinks.custom`, GitLens's `gitlens.autolinks` shape) and GitHub/GitLab rules feed one rule list, which the row and the details panel render through `renderInlineCode`'s `autolinks` option and the tooltip lists through `listMessageAutolinks` (same non-code segments, so `#12` in backticks links nowhere) — never match references a second way. Remote rules exist only for `github.com`/`gitlab.com`, against the sole remote, else `upstream`, else `origin`; anything else links nothing, and the chosen remote is never swapped for another supported one. They link exactly what the provider's own page links (GitHub `#N`/`GH-N`/`owner/repo#N` → `/issues/N`, which redirects for a PR; GitLab `#N` issue, `!N` merge request). Read rules with `useAutolinkRules()`, which returns one array per input identity so row memos hold. `openExternal` opens only http(s), so a user-configured URL can't reach `command:`/`file:`
- `utils/commitRefs.ts` — identify a row by its ref decorations (`findHeadCommit`, `isStashPseudoCommit`); used by topology, the uncommitted node's parent, the tooltip and Go to HEAD
- `utils/headNavigation.ts` — pure "Go to HEAD" decision logic + its toast messages, covering **both halves**: `decideHeadNavigation` for the `locateHead` answer and `decideHeadContinuation` for each follow-up batch (including the attempt cap). Both return the same decision kinds, so `rpcClient` executes them through one function — a rule added to only one half puts the two back out of step. The details panel's "Go to parent/child commit" is the **same state machine with a known hash** (`rpcClient.goToRelatedCommit`, `locateHead`'s `targetHash`); only the toast wording differs, via `COMMIT_NAVIGATION_MESSAGES[navigationTarget]`. Don't build a second navigation flow. **Every navigation lands, whatever the filters** (GH #214): a target hidden by the Author/Message filter is **revealed** (`graphStore.revealedCommitHashes`, shown dimmed), one outside the backend-filtered stream (Date filter; Branch filter for HEAD) is **fetched** alone by hash (`getCommitsByHash` → `revealedExtraCommits`, merged in by `utils/revealedCommits.ts`, never into `commits`). Don't re-add a "hidden by filter" dead-end toast. Never fetch alone a commit that *is* in the stream but unloaded — that is `loadMore`'s job. Reveals are cleared by any filter change (`setFilters`/`resetAllFilters`) and kept across refresh. The remaining "can't be shown" toasts are one reason-free sentence per target
- **Two dates per commit.** `authorDate` (column id `date`, kept so saved layouts still apply) and `committerDate` (column id `commitDate`, hidden by default). Git's `--after`/`--before` and `--date-order` use the **commit** date only, so the Filter panel's range is labelled "Commit date" and the date-filter menu exists only on that column. Filtering by author date was rejected on performance grounds (#227): git cannot do it, so it would mean loading everything since the From date and hiding most of it
- `shared/types.ts`'s `completeCommitTableColumnOrder` — a new commit-table column joins a saved order beside its default neighbour. Never fall back to the default order because a saved one is missing an id: that resets every user's arrangement on upgrade
- `utils/commitReachability.ts` — branch reachability; checkers cached by commit-list identity (WeakMap)
- `utils/graphPaths.ts` — SVG elbow paths that cross row boundaries perfectly vertically, so per-row SVG cells join without kinks
- `utils/compareSlot.ts` / `compareDefaults.ts` / `compareDispatch.ts` / `compareMarker.ts` — the Compare panel's slot model, seeding, dispatch and per-row B/T badges
- `utils/worktreePathChoice.ts` — the Create Worktree folder choice's two rules, stated once: **at most one path holds manual edits — the selected one**, so leaving an option always restores its computed default and there is never a hidden edit in the row you are not looking at; and the "Use … by default" link is visible **only when saving would change something**. Edited-ness is a comparison against the computed string, not a keystroke flag, so type-then-undo leaves nothing to discard
- `utils/worktreeDisplay.ts` — `worktreeFolderName` labels a worktree by its path **below the configured base dir**, not by its last segment: nesting makes `exp/branch1` and `feat/branch1` both read as `branch1`. Outside the base dir there is nothing to be relative to, so the last segment stands
- `utils/branchCheckout.ts` + `components/BranchCheckoutDialogs.tsx` — the shared menu/double-click checkout workflow. Local badges double-click without pulling; a remote badge with a local counterpart opens the existing Pull/No pull dialog. Dialogs are owned once by `App`, never by a lazy menu or virtualized row. `BranchCheckoutRequest` preserves repository, exact remote (tracking creation only), and request ID through stash recovery; `branchCheckoutFinished` releases the client busy state only for that request. Backend `branchCheckoutHandlers` guards operations and retains the original services across stash/checkout/pull, suppressing stale results after navigation. Never bypass this flow with a badge-local RPC or silently change the local branch's upstream.
- `utils/branchSelection.ts` — `getBranchKey` (bare name vs `remote/name`) + additive select-all-local
- `utils/resolveDefaultRemote.ts` — pick `origin` else first-alpha remote for general defaults. `resolvePublishedBranchRemote` is the stricter amend force-push resolver: use a matching upstream or a sole same-named remote counterpart; never fall back to an unrelated remote or guess an ambiguous destination.
- `stores/graphSelectors.ts` — derived store reads (`useOperationInProgress`, `useCurrentLocalBranch`), one selector each so callers can't disagree on the derivation
- `utils/themeColors.ts` — **the one place a color *meaning* is named.** Semantic constants (`ADDED_COLOR`, `WARNING_COLOR`, `ACCENT_COLOR`, `UNCOMMITTED_COLOR`, `SIGNATURE_*`…) over `var(--vscode-*)` tokens, plus `tint()` for the faint chip/badge fill. They are plain CSS values for inline `style`, never class strings — Tailwind's JIT only emits classes it can see spelled out, so `text-[${SOME_COLOR}]` compiles to a class that never exists. A call site needing a pseudo-state pairs the inline color with a class carrying only the state (`opacity-70 hover:opacity-100`)
- `shared/types.ts` — cross-boundary setting clamps: `clampBatchCommitSize`, `normalizeGitTimeoutSeconds` (0 = no timeout, else at least 15, no ceiling; empty/invalid = default 60 — the dialog's note and the backend apply the same answer), and `clampAvatarRefreshDays` (takes the input's raw string or a number; empty box means "keep current", not zero). A setting clamped on both sides belongs here, never once per side. `growBatchForTarget` sits beside them: how large a targeted "Go to HEAD" load may grow, so both rules bounding one batch stay together
- `src/utils/repoIdentity.ts` — **the three ways two repository paths can be related, answered once.** `isSameWorkingTree` (same `gitDir`: one checkout, one index, one set of in-progress operations), `sharesObjectStore` (same `commonGitDir`: a repo and each of its linked worktrees, which is the refresh-routing key) and `isSubmoduleOf` (path containment, deliberately *not* a `.gitmodules` read — a nested repo that is not a registered submodule still changes the parent's `git status`). Every comparison routes through one `pathsEqual`, which lowercases a Windows **drive letter only**: lowercasing a POSIX path would merge distinct repos
- `src/utils/graphTabRouting.ts` — every "which tab(s)?" answer as a pure function over `TabSnapshot[]`. `pickRepoTarget` matches on `topLevelRepoPath`, not what is displayed, so a tab inside a submodule of X is still "a graph for X" and revealing it cannot retarget it. `tabsAffectedByChange` is deliberately one-directional (a parent wakes for its submodule, never the reverse — a parent's commit does not change the submodule's history), and `peersSharingWorkingTree` keys on `gitDir` rather than `commonGitDir`, because a sibling worktree's checkout is not this tab's. `panelTitleFor` is the basename, never `RepoInfo.displayName`: short titles with duplicates accepted is the product decision
- `src/utils/gitShowUri.ts` — **the `git-show:` fragment carries the repository.** That is what lets an open diff keep resolving after its tab switched repo or closed, and what keeps two repos' identical files at an identical hash apart while two views of one file still share a document. The fragment also carries an optional nonce, for the submodule working-tree side whose content moves under a stable URI. A fragment-less URI is refused, never resolved against a "current" service
- `shared/refRevalidation.ts` + `src/webview/handlers/revalidateRef.ts` — **the five actions git will not refuse on its own**: reset, rebase onto, force-push, delete branch, drop commit. `reset --hard`, `push --force` and `branch -D` all succeed against a ref that moved under an open dialog. The handler re-reads the ref immediately before acting and **refuses** on a mismatch (`REF_MOVED`, through the ordinary `error` channel; a push answers with `pushResult`, or its dialog stays on "Pushing...") — there is no re-run-anyway path, because an interactive rebase's todo list must never be replayed against a different tip. Match `amendCommit`'s `HEAD_MOVED` wording rather than inventing a second dialect
- `webview-ui/src/utils/refExpectation.ts` + `hooks/useCapturedRefExpectation.ts` — the webview half. A remote branch is always sent **qualified** (`origin/main`); the expectation is captured when the dialog **opens**, because the tab auto-refreshes while it sits open and a confirm-time read would always agree with itself
- `shared/gitVersion.ts` — the installed git's version and which features it has. **Two opposite defaults, one function each**: `supportsGitFeature` gates UI and **fails open** on an unknown version (disabled-never-hidden only when git is *known* too old), while `usesNonInteractiveAutosquash` chooses a command and takes the **universal form** when unknown. Mixing them up either locks users out of a working feature or runs a command their git silently ignores. The version is read once per window via `context.getGitVersion()` (cached on `ExtensionServices`), and in the webview via `useGitVersion` / `rpcClient.requestGitVersion()` — never on the commit-load path
- `shared/fixupCommit.ts` / `shared/rebaseCommand.ts` / `shared/rebaseTodo.ts` — **a previewed command comes from the same function that builds the backend's args.** `gitCommandBuilder`'s rebase and fixup previews are thin wrappers, and the interactive rebase's Confirm step shows `buildRebaseTodoLines` verbatim. `groupRebaseEntries` is git's one grouping rule (a `pick`/`reword` leads; `squash`/`fixup` join the nearest lead above; `drop` neither) — the row brackets, squash messages and editor messages all derive from it. `buildRebaseEditorMessages` numbers the scripted editor's messages **in the order git asks**: once per `reword`, once at the end of each group containing a `squash` — writing all rewords first hands a squash group's message to a later reword
- `src/services/gitEditorScripts.ts` — the one mechanism for "git will open an editor; supply this text instead" (interactive rebase, `--fixup=amend:`/`reword:`). Scripts are fixed `#!/bin/sh` bodies; every path reaches them through `SPEEDY_*` env vars, never interpolated into the script. `prepareMessageReplacingEditor` keeps git's first line (`amend! <subject>`, which autosquash matches on)
- `utils/autosquash.ts` — git's autosquash matching **ported from `sequencer.c`**, used by both rebase dialogs: exact subject (earlier commits only, first wins) → hash prefix (4+ hex digits, git's abbreviation floor) → subject prefix; nested `fixup! squash! X` → `X`, outermost prefix decides the kind. `amend!` is applied as target `reword` + `fixup` (same tree as `fixup -C`, any git version). Don't re-derive these rules in a dialog

### Avatars — Cache and Background Refresh

GitHub's avatar API is rate limited to 60 requests/hour **per IP** unauthenticated (shared across
everyone behind one corporate network) and 5000/hour per user once authorized. The subsystem exists
to spend that budget as rarely as possible:

- **Never look up an avatar on the commit-load path.** `RepoDataLoader` only reads the cache and
  posts what it has; misses go to `AvatarRefreshQueue`, which trickles at one lookup per
  `AVATAR_REFRESH_INTERVAL_MS`. Loading commits must never wait on the network for an avatar.
- **The cache is keyed by email and is account-scoped, not repo-scoped.** It deliberately survives
  repo switches and reloads (`resetRepoScopedState` clears only the owner/repo pair). Do not move it
  back under anything repo-bound.
- **All expiry/state decisions live in the pure `services/avatarCachePolicy.ts`** — expiry is derived
  from `lastRefreshAt + refreshDays` at read time and never stored, so the setting applies
  retroactively. No record is ever permanently written off; a failed or unresolvable email simply
  retries next cycle. `buildAvatarLookupCandidates` lives there too: which commits a batch offers per
  author, **oldest sighting first** — GitHub only knows *pushed* commits, and the newest rows are the
  ones most likely to be local-only, so reversing that order spends the rate limit on 422s.
- **The whole avatar subsystem is extension-wide** (`ExtensionServices`), not per graph tab: N tabs must not mean N caches, N auth listeners or N trickle queues. Batches are broadcast to every open tab, and two tabs on one repo enqueue the same emails — `AvatarRefreshQueue`'s `queued` Set dedupes them, which is now load-bearing rather than incidental.
- **The tracked rate limit belongs to an identity, not to the extension.** Authorizing swaps the
  60/hr budget shared by everyone behind one IP for the user's own 5000/hr one, so a spent budget and
  its reset time stop describing anything real — removing the token or a revoked session invalidates
  it just the same. `GitHubAuthService` is the only writer of the opt-in and so is what reports the
  flip, as the `granted`/`revoked` cases of `AvatarAuthChange`; `AvatarRefreshQueue.onIdentityChanged`
  then retires the budget and wakes the parked queue as one step. Any future path that changes who we
  authenticate as must report the flip the same way, or the queue sleeps — and the webview keeps
  showing "limit reached" — until a reset time that no longer governs anything.
- **A GitHub session is used only after explicit opt-in** (`GitHubAuthService`), never from a
  silently-available session — otherwise "Remove token" would be undone by the next lookup.
- **Results reach the webview in batches**, never one message per avatar, so a background refresh
  cannot cause a re-render storm during scrolling.
- **`AVATAR_CACHE_MAX_ENTRIES` is a storage budget, not a preference.** VS Code holds an extension's
  whole `globalState` as one JSON blob and warns past 512 KB; our records cost ~140 bytes each
  serialized (email key + avatar URL + two day numbers), so the 1000-entry cap lands near 140 KB, and
  the same blob also holds UI state and per-repo table layouts. Re-do the arithmetic before raising
  the cap or widening the record.
- The View settings dialog's open state lives in `graphStore` (`viewSettingsOpen`) because the Author
  column header's gear opens the same dialog.

### Submodules — A Gitlink Has No Content Here

A submodule is a tree entry with mode `160000` whose hash names a commit in the **submodule's**
object database, not this repo's. Git reports a changed submodule as an ordinary changed path, so
nothing distinguishes it from a file until you try to read it — and then every content read fails
("bad object"). Swallowing that failure as empty is what made issue #184's diff blank on both sides.

- **Never assume a changed path is a file.** `FileChange.isSubmodule` (set only when true) comes
  from `--raw`'s mode fields and porcelain v2's `S` field. It is why `getDiffFileChanges` and
  `compareRefs` use `git diff --raw` rather than `--name-status`: the mode is the only signal, and
  `--raw` carries it in the call we already make. `--raw`'s two shas are *not* usable — `git diff`
  abbreviates them, `diff-tree` does not, and the working-tree side is all zeroes.
- **Content reads answer with the pointer line.** `getCommitFile` / `getStagedFileContent` fall back
  to `Subproject commit <hash>` — what `git diff` itself prints — on the failure path only, so an
  ordinary diff pays no extra spawn. The diff editor derives the `-`/`+` from the two sides. Any new
  diff entry point routed through `GitShowContentProvider` inherits this for free; one that reads
  content its own way must handle gitlinks itself.
- **The working tree is a directory, so it needs the `worktree` URI sentinel** — `vscode.diff`
  cannot open a folder, and a `file://` URI there is the second half of the same bug. Resolve its
  pointer via `git submodule status`, **never** `git -C <path> rev-parse HEAD`: an uninitialized
  submodule is an empty directory, so rev-parse walks up and silently answers with the *parent*
  repo's HEAD. That side also carries git's `-dirty` suffix, taken from the parent status entry's
  `S<c><m><u>` field: a submodule is listed as changed whenever its checkout is dirty, pointer moved
  or not, so without the suffix both sides read the same hash and the diff looks blank again.

### Colors — Always Use VS Code Theme Tokens

**Every color in the webview must come from a `var(--vscode-*)` theme token.** The webview is
rendered inside the user's editor, and VS Code re-defines these tokens for whatever theme the user
picked. A hardcoded color (`text-sky-400`, `bg-gray-900/40`, `#E8A317`) stays fixed while everything
around it changes, so it looks correct in whichever theme it was written against and wrong in the
others — unreadable on light themes, off-brand on high-contrast ones.

- **Semantic colors**: take them from `utils/themeColors.ts` rather than writing a token inline —
  it names the *meaning* (added, deleted, warning, accent) so call sites don't each pick a different
  token for the same idea. Add a constant there when you need a meaning it doesn't cover yet.
- **Buttons**: use `buttonPrimaryClassName` / `buttonSecondaryClassName` / `buttonDangerClassName`
  from `components/dialogStyles.ts`. VS Code defines only the first two variants
  (`--vscode-button-*` and `--vscode-button-secondary*`); danger is built from `errorForeground` for
  destructive confirming actions. One primary or danger per dialog; secondary for everything else.
  **Never style a clickable control with no background** — it reads as a label until hovered.
- **Legitimate exceptions** must be marked in place with a `theme-color-exception:` comment naming
  the reason — on the line, or in the comment block above it. The bar is a color that has to contrast
  against a *user-configured* value rather than the theme: the graph lane palette
  (`speedyGit.graphColors`), `colorUtils.ts`'s luminance-picked label color, `worktreeBadgeStyle.ts`'s
  border, `gravatar.ts`'s generated `hsl()` and the white initials on it. Shadows and the `bg-black/50`
  dialog scrim are theme-independent by nature and need no marker.

`utils/__tests__/themeColors.test.ts` scans every `.ts`/`.tsx`/`.css` file under `webview-ui/src` and
fails on a Tailwind palette class (numbered, plus `white`/`black`), a raw hex, or an `rgb()`/`hsl()`/
`oklch()` — a hex is allowed only inside a `var(--token, #fallback)`. Exceptions are per-line, not
per-file, so a *new* hardcoded color in a file that already has a marked one still fails. It cannot
catch "a token, but the wrong one" — check that on a light theme.

Menu/dialog composition:

- `components/MenuItem.tsx` — a menu command; one `disabled`/`danger` prop drives both Radix behaviour and styling. The item class strings are **not** exported from `menuStyles.ts`, so this is the only way to render one
- `components/MenuContent.tsx` — `MenuContent`/`MenuSubContent`, the menu panel shell. Carries the height cap and collision padding that keep a long menu usable in a short window, so a new menu gets them by default. Only the width floor is a prop
- `components/useCommitMenuItems.tsx` — every commit action as `{ commitItems, compareItems, createItems, worktreeItem, copyItems, dialogs }`. Feeds the commit row menu (`variant: 'row'`) and the Commit/Create groups of ref badge menus (`variant: 'badge'`). Groups are returned separately so callers can interleave their own
- `components/LazyContextMenu.tsx` — mounts a menu's heavy body only on first right-click; keeps virtualized rows cheap during fast scrolling. Wrap new row menus in it
- `components/NestedMenuBoundary.tsx` + `CommitTableRow`'s portal guard — **a menu inside a row must not select the row.** React bubbles portal events to their React ancestors, so a menu item or dialog button rendered by a badge or cell menu reaches the row's `onClick` and would open the details panel (GH #225). The row therefore ignores any click that comes from a portal (`utils/portalEvents.ts`), which covers every nested menu, popover or dialog at once; the boundary only keeps the right-click for the inner menu (`LazyContextMenu nested`, or wrap directly). A click on the trigger itself still bubbles, so clicking a badge still selects its row
- `utils/detailsPanelHold.ts` — the first click of a branch-badge double-click selects the row at once but holds a *closed* panel's opening for `BADGE_DOUBLE_CLICK_WINDOW_MS`, overlapping the details request, so double-click checkout leaves the panel closed. Badges opt in with `CHECKOUT_BADGE_ATTRIBUTE`; never delay selection itself, and never open-then-close the panel
- `components/dialogStyles.ts` — shared dialog sizing, **the three button variants** (`buttonPrimaryClassName`/`buttonSecondaryClassName`/`buttonDangerClassName`, all composed from one base so shape and disabled behaviour cannot drift; a compact toggle that needs its own shape takes just the colors from `buttonPrimaryColorsClassName`/`buttonSecondaryColorsClassName`) `dialogSectionLabelClassName` for settings-group captions, `dialogMessageTextareaClassName` for commit-message boxes, `dialogOverlayClassName` for the scrim and **the three inline message boxes** (`dialogNoteClassName`/`dialogWarningClassName`/`dialogErrorClassName`, likewise one base); every `Dialog.Content` uses `dialogContentClassName` + `dialogContentStyle`, and every `Dialog.Overlay` the overlay constant. Never hand-write a button's classes — the variants carry `disabled:` handling that inline copies kept getting wrong
- `components/ResponsiveToolbar.tsx` — measures actual button widths and collapses the right group before the left, and the left in two phases: unpinned items first, then the `pinned` ones (Refresh, Fetch, HEAD). Reuses the mounted controls in dropdowns so labels, visibility settings, dialogs and context menus stay intact — the DOM never changes shape between modes; `display: contents` wrappers and flex `order` do the moving. Add actions to the existing groups (as `ToolbarItem`s on the left) without adding breakpoints.
- `components/ToolbarIconButton.tsx` — `TOGGLE_BUTTON_TONES` (`inactive`/`active`/`attention`), spread onto a toolbar button or a toolbar popover's trigger. Spread, not `className=`: the color is an inline style and only the hover state is a class
- `components/CompareMenuItems.tsx`, `MenuCopySubmenu.tsx`, `MenuGroupSeparator.tsx`, `MenuSubTrigger.tsx` — shared menu fragments
- `components/RefBadgeLegend.tsx` + `utils/refBadgeLegend.ts` — the "Badge Legend" section. Needs no props and no dialog context, so any dialog drops it in as `<RefBadgeLegend />`. Samples render through the real `RefLabel` in the graph's own lane-0 color, so the legend explains the badges the graph draws rather than a picture of them; a test asserts every `DisplayRef` type has a row
- `components/whatsNewEntries.tsx` — **release notes are added here and nowhere else.** One entry per version. Every entry stays browsable: the dialog's footer arrows step through them all (sorted by version, not file order), and the toolbar's News button opens the newest one with no countdown. "Seen" is recorded per *entry*, and a patch with no entry of its own shows its series' latest notes at or below it (`shared/whatsNew.ts`'s `resolveWhatsNewEntry`) — so 5.18.1 shows 5.18.0's notes to someone arriving from 5.17, and nothing to someone who already saw them. A patch *with* its own entry (5.10.1) shows once like any release. A minor series with no entry shows no dialog, which is how a release opts out. Content is a `ReactNode`, so an entry can embed live UI (5.10.0 embeds `RefBadgeLegend`) rather than describing it. Its look is governed by the design requirements below. **Never add, change or skip an entry on your own judgement.** The maintainer runs this: before a release they start a What's New pass with you and decide, item by item, what goes in and whether the dialog shows at all. Your job is to ask, not to decide — clarify every time, and a reminder that the pass is due is welcome. Not raising it is also fine; they initiate it themselves. A test therefore cannot require an entry for the shipping version; it instead asserts every entry's version is an exact `N.N.N` string, which is what catches the typo that would otherwise mean no dialog ever.

  **What's New Design requirements — the 5.16.0 entry is the reference implementation; match it.** The dialog advertises a feature, so it must look like a poster, not a wall of text a user reflexively closes:

  - **Hero**: version as a large pill, the headline in large bold type over the gradient, and an `illustration` beside it when the feature can be shown — ideally a small animated miniature of the real UI (`AutosquashIllustration`), static under reduced motion.
  - **Compose from `whatsNewBlocks.tsx`, never paragraphs**: `ContributorThanks` (avatar ribbon) first when a contributor was involved, `WhatsNewSection` captions, `FeatureCard`s in a `FeatureGrid` for parallel options, `StepFlow`/`Step` for a workflow. Keep each card's text to a sentence or two.
  - **Name the git flag** on a card that maps to one (`gitFlag="--fixup"`), so git users can connect the UI to what they already know.
  - **Every menu item or control name is a `UiLabel`** — the orange marker highlight, which wraps rather than overflowing a narrow card — so readers can spot the exact text in the real UI. Spell it exactly as the menu does.
  - **Alternatives are not a sequence**: label them `2A`/`2B` and mark the second `alternative` (draws the "or" joint), rather than numbering choices as consecutive steps.
  - All colors via `themeColors.ts` (`SHOWCASE_*` accents + `tint()`); the layout must still work in a narrow panel (grids collapse to one column).
  - **A real screenshot** goes through `Screenshot` (optionally with numbered `pins` + a `ScreenshotPinLegend`; 5.19.0 is the example). Import the PNG from `resources/` — the webview build inlines every imported asset as a `data:` URL (`vite.config.ts`), because an emitted file cannot resolve inside the webview. Every byte lands in `index.js`, so keep screenshots small and cropped.

  Their general leanings — still confirm each release rather than applying these silently:

  - **A contributor was involved → always credit them**, thanking them in the entry. This holds even for a fix-only release; 5.10.1 got a dialog purely to credit a first-time issue reporter.
  - **Changes by the maintainer alone → new features are shown, bug fixes are skipped.** A fix does not go in an entry even when it ships beside a feature in the same release; `CHANGELOG.md` is where fixes are recorded.
  - **A release that is only bug fixes → the dialog may be skipped entirely**, which a version with no entry does by itself
- `components/MovableDialogContent.tsx` — swap in for `Dialog.Content` to make a dialog movable; spread `dialogDragHandleProps` on its `Dialog.Title`. It pins the dialog to its pixel position on the first pointer-down, because the shared chrome centres with a −50% translate and a centred box's resize grip moves at half the pointer's speed. Every dialog is resizable in both directions via `dialogContentStyle`
- `hooks/useSettingDraft.ts` + `hooks/useSettingDraftRegistry.tsx` + `hooks/useUnsavedSettings.ts` + `utils/settingDrafts.ts` — **unsaved changes in the Settings dialog.** A setting that is valid at every value (checkbox, dropdown) writes on click and is not part of this. A setting edited as text or a list holds a draft with `useSettingDraft` (which also follows an outside change to the saved value unless the user has edits it would overwrite) and reports it with `useRegisterSettingDraft({ id, label, isDirty, save, discard })`. That is all a new setting does: the tab's `SettingDraftScope` supplies its tab, and the footer, the tab dot, and the close guard read the registry. While anything is unsaved the dialog refuses Esc and outside-click; the footer's Discard and Close / Save / Save and Close are the only ways out. `save()` resolves only after the backend answered, so a failed write keeps the dialog open on that setting's tab: the webview sends through `rpcClient`'s `awaitSettingSave` and the handler answers with `settingWriteReplies.ts`'s `writeSettingWithReply`, never a toast. A fire-and-forget settings write reports failure with `writeSettingOrToast`
- `components/SegmentedToggle.tsx` — a single choice among a few values as joined toggle boxes (`role="radiogroup"`), instead of radio dots. Unpressed boxes keep the secondary button background so they still read as clickable. First used by the Filter panel's badged-commit opacity
- `components/DialogTabs.tsx` — tabs inside a dialog (VS Code panel-tab look, ARIA keyboard pattern). Panels stay mounted and stacked in one grid cell so switching tabs never resizes the dialog or drops a panel's unsaved edits
- `hooks/useDialogTelemetry.ts` — one confirmed/cancelled outcome per dialog open cycle
- `hooks/useCommitHookWait.ts` + `components/CommitHookWait.tsx` — the running → "waiting on hooks" phase, its notice and the Cancel / "Cancel wait" button for any dialog that writes a commit (amend, fixup). The button sends the one `cancelCommitWait` RPC itself; the backend's matching half is one `WebviewRuntime.activeCommitController`, held by `commitHandlers`' shared cancellable runner
- `hooks/useCopyFeedback.ts` — `copyToClipboard` + short "copied" flash, used by every copy button

### Telemetry Requirements

- **Every new or enhanced feature must include a telemetry review and applicable instrumentation.** Track user-initiated Git operations, branch-badge double-click checkout, and the approved UI surfaces: context-menu items, toolbar buttons, dialog outcomes, panel toggles, and column visibility changes. Do not track chatty/background interactions such as loading, scrolling, hovering, typing, or auto-refresh.
- **Allowed data**: fixed feature/action identifiers, success/error outcomes, standardized error codes, durations, dialog outcomes, reviewed boolean/enum settings, editor/OS/extension versions, simple counts, and coarse buckets for content-derived magnitudes such as commit counts.
- **Never collect**: repository/workspace names or paths, remote URLs, branch/tag/stash/worktree names, commit hashes/messages/diffs, author details, Git configuration, file names/paths, raw Git output, exception messages/stacks, search/filter values, or anything entered by the user. Hashing or encoding this data is still forbidden.
- Use only the closed catalogs and existing telemetry helpers in `shared/telemetry.ts`; never send free-form values. Keep telemetry fire-and-forget, consent-gated, and failure-isolated. Update `telemetry.json` and focused tests when telemetry coverage changes.

### Performance Design

- Virtual scrolling: 28px rows, configurable overscan (default 50, range 0-200)
- Batch prefetch: 500 commits default (configurable via `speedyGit.batchCommitSize`)
- **A refresh reloads every page the graph has loaded, and never moves the view.** `runtime.loadedCommits` (`LoadedCommits`) records what the graph shows; anything that posts commits must record it there. Measured on 100k commits: a changed refresh blocks the webview about 26 ms with 10k loaded and 56 ms with 20k, and an unchanged one posts `commits: null`. `utils/scrollAnchor.ts` holds the top row in place when rows change above it. The scroll-to-selection effect is keyed on the selected *hash*, never its index, which moves on every new commit; only a filter change (`filteredViewGeneration`) also follows the selection
- Graph topology pre-computed once; passing lanes stored for O(1) render lookup
- `CommitTableRow` memoized to prevent unnecessary re-renders

## Key Design Decisions

- **Performance first** — fast, responsive UX is the top priority
- Extension backend uses **esbuild** (fast CJS for Node); webview uses **Vite** (ESM, React)
- Graph topology computed in webview, not backend
- TypeScript **strict mode** with `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`
- Uses **`Result<T, E>`** pattern instead of throwing exceptions in git operations
- UI state persisted via VS Code `context.globalState`; application state is transient (Zustand, session-only). Persistent settings via VS Code config (e.g. `speedyGit.worktree.basePath`)
- Telemetry is privacy-first and allowlist-only: fixed catalogs, backend-only transmission, dual consent, fire-and-forget, and no repository/user content

## Tech Stack

- **TypeScript 5.x** (strict) — both backend and frontend
- **React 18** + **Zustand** + **Tailwind CSS** — webview UI; VS Code Extension API 1.80+
- **Radix UI** — context menus, dialogs, popovers, alert dialogs
- **@tanstack/react-virtual** — virtual scrolling
- **@dnd-kit** — drag-and-drop (column reorder, interactive rebase)
- **react-datepicker 9.x** + **date-fns 4.x** — date range filtering
- **@vscode/extension-telemetry** — consent-aware transport to Azure Application Insights
- **Vitest** — unit testing; tests live in `__tests__/` beside the code they cover

## Restrictions

### Local sessions (any agent on my machine)

- **Packages**: NEVER install, add, upgrade or remove packages; provide the commands for me to run manually.
- **Git**: read-only by default (`git log`, `git status`, `git diff`). NEVER stage, commit, merge, push, or create a branch or PR on your own initiative; do it only when I ask, and only the action I asked for. Asking for a commit is not asking for a push. Running a speckit workflow counts as asking for the branch it creates.

### Claude Code cloud sessions (claude.ai/code)

The local restrictions above do not apply here: the container is fresh and ephemeral, and anything not pushed is lost.

- **Allowed without asking**: install packages, create branches, commit, and push to the session's working branch.
- **Still only when I ask**: merge, force-push a shared branch, or push to any branch other than the session's own.

### Commit identity (local and cloud sessions)

**I am the author, Claude is the committer**, for every commit Claude Code makes, including one I ask for locally. The author email is what GitHub counts on my Contributions graph.

- **Cloud**: set it once in the repo's local config, before the first commit:
  ```bash
  git config author.name  "Eric Cheng"
  git config author.email "online.eric@gmail.com"
  git config committer.name  "Claude"
  git config committer.email "noreply@anthropic.com"
  ```
  The committer must stay Claude because the container signs commits with Claude's key, and a signature only shows **Verified** when it matches the committer.
- **Local**: pass it on each command and NEVER write it to git config, because that would also make Claude the committer of the commits I make myself:
  ```bash
  git -c author.name="Eric Cheng" -c author.email="online.eric@gmail.com" \
      -c committer.name="Claude" -c committer.email="noreply@anthropic.com" commit ...
  ```
- **Check** after committing: `git log -1 --format='%an <%ae> | %cn <%ce>'`.
