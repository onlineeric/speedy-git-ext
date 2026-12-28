# Create the Speedy Git user manual

This file is the plan and the progress tracker for the user manual. A new session needs only this
file to resume. It says **what** to do and **where we are**; `tools/demo-env-screenshots/README.md` says **how**
the demo environment works. The manual is published on the website, which has its own plan:
[`create-website.md`](create-website.md).

## Resume here

**Next action:** wait. All 46 chapters are written and checked in all five languages, and ready for Eric's inspection. Apply his
comments. After a new Speedy Git version, follow [After a new Speedy Git version](#after-a-new-speedy-git-version).

**Branch:** `feature/user-manual-env`, rebased on `main` (5.27.2) on 27 December 2026. Do not merge it until Eric asks.

To start a new chat at claude.ai/code, choose the `speedy-git-ext` repository and the branch above, then send:

> Read `specs/create-user-menu.md` and continue from "Resume here".

Steps for the agent:

1. Read this file, then `tools/demo-env-screenshots/README.md`.
2. Run `./tools/demo-env-screenshots/start.sh`, then `./tools/demo-env-screenshots/shoot.sh smoke`. Stop and report if either fails.
3. Do the next action, following [Workflow per chapter](#workflow-per-chapter).
4. Before stopping, update this file (see [Tracking progress](#tracking-progress)), commit and push.

## Goal

A complete user manual for people who use the extension, covering every screen, feature and button,
with real screenshots. It is published at `speedygit.com`, lives in this repository as Markdown, and is easy to update after a UI change.

## Decisions

Agreed with Eric:

- The text and pictures live in `website/`; the demo environment and screenshot scripts stay in `tools/demo-env-screenshots/`.
  Work can stop and resume from the repository.
- The manual is Markdown, built feature by feature, and published as web pages with Starlight.
- Screenshots come from the Docker demo environment, never from a personal machine or a real repository.
- Start with a few prototype chapters and settle the style. Only then write the rest.
- `toolbar` and `commit-details` are good. They are the standard for every other chapter.
- Every chapter exists in English, Traditional Chinese, Simplified Chinese, Japanese and German.
- Eric says how many chapters to complete before each inspection. Stop there and show him.
- The manual describes version 6.0.0. Its pictures were taken from 5.27.2 plus the **Manuals** button, which look the same.
- `avatars` describes GitHub sign-in in words, without a picture.
- Translated pages follow the rules under [Translations](#translations), in every language, including any added later.
- The agent checks the Simplified Chinese, Japanese and German text; Eric checks the Traditional Chinese. In these three languages, the
  footer of every page asks readers to report a wrong translation, with a correction, as a GitHub issue.

Working defaults, until Eric says otherwise:

| Question | Default |
| --- | --- |
| Pictures in translated pages | The same English pictures, because the extension's UI is English only |
| Theme | VS Code Dark Modern |
| Picture area | The first overview shows the whole VS Code window; all others show only Speedy Git |
| Demo content | `test-repo` and its submodules; see [Screenshot repository](#screenshot-repository) |
| Chapter size | One feature per chapter, as listed under [Chapters](#chapters) |

## Screenshot repository

The pictures show `test-repo` with its submodules, made by the scripts in `scripts/`, so one picture can show all three
dropdowns: repositories, submodules and branches. `start.sh` generates a shorter history (1,200 commits instead of
20,000) once, and every chapter gets a new copy. `tools/demo-env-screenshots/demo/test-repo.mjs` adds the rest inside the demo
container. Never touch the `test-repo` on Eric's computer.

| The demo has | For chapters |
| --- | --- |
| A second repository, `user-docs`, in the open folder | `filter-repositories`, `graph-tabs` |
| Two submodules | `filter-submodules`, `commit-details` |
| A local remote, with a branch ahead and only on one side | `fetch`, `push`, `branches`, `checkout` |
| Tags | `tags`, `compare` |
| Staged, changed and untracked files, and a stash | `uncommitted-changes`, `select-files`, `stashes` |
| A linked worktree | All `worktree-*` chapters |
| Signed commits | `signatures` |
| Two branches that conflict | `resolve-conflicts` |
| Messages with ticket numbers and a custom rule for them | `autolinks` |

Check that these exist, and add what is missing, when their chapters start:

| Needed | For chapters |
| --- | --- |
| A branch behind its remote | `pull`, `fast-forward` |
| A second remote | `manage-remotes`, `push` |
| A tag that is not pushed | `tags` |
| A stash with an untracked file | `stashes` |
| A worktree with its folder deleted, and an `.env` file | `worktree-prune`, `worktree-create` |
| Signatures with different results | `signatures` |
| `fixup!` and `squash!` commits | `fixup`, `interactive-rebase` |

## Files per chapter

| File | Purpose | Written by |
| --- | --- | --- |
| `website/src/content/docs/manual/<chapter>.md` | The English text | Agent, reviewed by Eric |
| `website/src/content/docs/zh-tw/manual/<chapter>.md` | The Traditional Chinese text | Agent, reviewed by Eric |
| `website/src/content/docs/<zh-cn, ja, de>/manual/<chapter>.md` | The other languages | Agent, who also checks them |
| `tools/demo-env-screenshots/shots/chapters/<chapter>.mjs` | Clicks through the extension and takes the pictures | Agent |
| `website/src/assets/manual/<chapter>/*.png` | The pictures | `shoot.sh`, never by hand |

All files use the same `<chapter>` name. The website's sidebar is the table of contents: add each new
chapter to `sidebar` in `website/astro.config.mjs`. Start a chapter with front matter instead of a `#` heading,
and link to pictures by fixed file name:

```md
---
title: Toolbar
description: What every button in the Speedy Git toolbar does.
---

![The Speedy Git toolbar](../../../assets/manual/toolbar/overview.png)
```

## Workflow per chapter

1. **List.** Read the source components and list every button, menu item, option and state. The
   source decides what exists, not the README and not memory.
2. **Shoot.** Write the `.mjs`, run `./tools/demo-env-screenshots/shoot.sh <chapter>`, and look at every picture.
3. **Write.** Write the `.md`, using the exact labels shown in the UI.
4. **Translate.** Once the English text is right, write the other languages from it. Change all of them
   whenever one changes.
5. **Check.** Compare the text with the list, the source and the pictures. Every item is covered,
   every label matches, and every picture link works.
6. **Review.** Commit, push and set the chapter to `review`. Ask Eric to look when the agreed number is complete.
7. **Fix.** Apply his comments. Put a comment that affects other chapters under
   [Style rules](#style-rules). Set the chapter to `done` when he approves it.

If the manual work uncovers a bug in the extension, report it. Do not fix it in the same change.

## Style rules

Eric approved the style of `toolbar` and `commit-details` on 27 December 2026:

- Use American spelling, as the extension does ("color").
- Use this order: purpose, picture, how to open it, steps, table of options, warnings, related chapters.
- For an action that runs Git, show the command that the dialog previews.
- Write for someone who knows basic Git but is new to Speedy Git.
- Start each chapter with one or two sentences on what the feature is for, then a picture.
- Use numbered steps for tasks, and a table for a set of buttons or options.
- Put UI labels in bold, spelled exactly as in the extension.
- Say clearly when an action can lose work or rewrite history: `:::caution` for rewriting history,
  `:::danger` for losing work.
- Crop pictures to what the text discusses.

### Translations

- **Button and menu names** stay in English and bold, as on screen, with a translation in brackets the first time on
  a page: **Discard changes**（捨棄變更）, **Discard changes**（変更を破棄）.
- **Git terms** always show both the English and the translated term the first time on a page. After that, use the first
  of the two alone.

| Language | Form | Examples |
| --- | --- | --- |
| Traditional Chinese | English（translation） | commit（提交）, branch（分支）, tag（標籤）, stash（貯藏）, worktree（工作目錄樹）, submodule（子模組）, rebase（重定基底）, merge（合併）, cherry-pick（揀選）, revert（還原）, amend（修改）, fetch（擷取）, checkout（簽出）, remote（遠端）, stage（暫存） |
| Traditional Chinese, exception | 儲存庫（repository） | The Chinese word is the common one |
| Simplified Chinese | English（translation） | commit（提交）, branch（分支）, tag（标签）, stash（储藏）, worktree（工作树）, submodule（子模块）, rebase（变基）, merge（合并）, cherry-pick（拣选）, revert（还原）, amend（修改）, fetch（抓取）, checkout（检出）, remote（远程）, stage（暂存） |
| Simplified Chinese, exception | 仓库（repository） | The Chinese word is the common one |
| German | English (translation), as German developers use the English words | Commit (gespeicherter Stand), Branch (Zweig), Tag (Markierung), Stash (beiseitegelegte Änderungen), Worktree (Arbeitsverzeichnis), Repository (Projektarchiv), Submodul (submodule), Rebase (auf neue Basis setzen), Merge (Zusammenführung), Cherry-Pick (einzelne Commits übernehmen), Revert (rückgängig machen), Reset (zurücksetzen), Amend (letzten Commit ändern), Fetch (abrufen), Pull (holen und zusammenführen), Push (hochladen), Checkout (auschecken), Remote (entferntes Repository), Hash (Prüfsumme), stagen (vormerken) |
| Japanese | Katakana（English） | コミット（commit）, ブランチ（branch）, タグ（tag）, スタッシュ（stash）, ワークツリー（worktree）, リポジトリ（repository）, サブモジュール（submodule）, リベース（rebase）, マージ（merge）, チェリーピック（cherry-pick）, リバート（revert）, フェッチ（fetch） |

- Links inside a translated page need its prefix, such as `/ja/`, and the translated heading in an anchor.
- German addresses the reader as "Sie". A badge is "das Badge", because "Markierung" is the translation of tag.
- To add a language, add its row here, its locale in `astro.config.mjs`, and a `site.translationNote` in its `i18n` file
  if nobody on the project can check it.

## Plan and progress

Status values: `todo`, `doing`, `review`, `done`. A chapter is `done` when Eric approves it in every language.

### Environment

| Task | Owner | Status |
| --- | --- | --- |
| Demo environment, demo repositories and screenshot scripts in `tools/demo-env-screenshots/` | Agent | done |
| Publish the tools image to `ghcr.io` and make it public | Eric | done, but publish again: see below |
| Create the cloud environment at claude.ai/code with the README's setup script | Eric | todo |
| Merge `feature/user-manual-env` when the website is complete | Eric | todo |

`start.sh` works out the image's tag from its build files, so publish again only after changing one of them. Renaming the
folder changed the Dockerfile: the tag is now `f08375b9a12e`, and only the older `3299df6fe8d7` is published. Until Eric
publishes it, `start.sh` builds the image itself on each new machine, which takes about four minutes.

Eric built, tested and published it from WSL. Downloading the image in a new cloud session works too. Still untested:
the cloud environment's setup script.

### Chapters

Eric approved this table of contents on 27 December 2026: 8 groups, 46 chapters. On 28 December he asked for all of them. The groups become the groups of the website's sidebar, in this order.

A source without a path is a component in `webview-ui/src/components/`.

| Group | Chapters | Done | In review | In progress |
| --- | --- | --- | --- | --- |
| 1. Get started | 4 | 4 | 0 | 0 |
| 2. Choose what to show | 5 | 5 | 0 | 0 |
| 3. Explore history | 6 | 6 | 0 | 0 |
| 4. Work with changes | 6 | 6 | 0 | 0 |
| 5. Worktrees | 4 | 4 | 0 | 0 |
| 6. Edit history | 10 | 10 | 0 | 0 |
| 7. Remotes | 5 | 5 | 0 | 0 |
| 8. Customize and reference | 6 | 6 | 0 | 0 |
| **Total** | **46** | **46** | **0** | **0** |

#### 1. Get started

| No. | Chapter | File name | Covers | Main source | Status |
| --- | --- | --- | --- | --- | --- |
| 1.1 | Getting started | `getting-started` | Install, the ways to open a graph, status bar button, shortcut | `package.json` (commands, menus, keybindings) | done |
| 1.2 | Toolbar | `toolbar` | Every toolbar button, the narrow-window layout, showing and hiding labels | `ControlBar`, `ResponsiveToolbar`, `ToolbarIconButton` | done |
| 1.3 | Right-click menus | `right-click-menus` | An index of every item in the commit, branch, tag, stash, uncommitted, author, date and toolbar menus, linked to their chapters once those exist | `CommitContextMenu`, `BranchContextMenu`, `StashContextMenu`, `UncommittedContextMenu`, `useCommitMenuItems` | done |
| 1.4 | Help and News | `help-and-news` | Help dialog, badge legend, release notes | `HelpDialog`, `WhatsNewDialog`, `RefBadgeLegend` | done |

#### 2. Choose what to show

| No. | Chapter | File name | Covers | Main source | Status |
| --- | --- | --- | --- | --- | --- |
| 2.1 | Filter repositories | `filter-repositories` | First dropdown: switch between repositories in the open folder | `RepoSelector` | done |
| 2.2 | Filter submodules | `filter-submodules` | Second dropdown: switch between a repository and its submodules | `SubmoduleSelector` | done |
| 2.3 | Filter branches | `filter-branches` | Third dropdown: choose branches, all local branches, and adding or removing a branch from its badge | `MultiBranchDropdown`, `BranchContextMenu` | done |
| 2.4 | Filter panel | `filter-panel` | Authors, commit date, message, **Always show badged commits**, and filtering from the author and date cells | `FilterWidget`, `AuthorContextMenu`, `DateContextMenu` | done |
| 2.5 | Multiple graph tabs | `graph-tabs` | New Tab, splitting the editor, what each tab keeps for itself | `ControlBar`, `src/ExtensionController.ts` | done |

#### 3. Explore history

| No. | Chapter | File name | Covers | Main source | Status |
| --- | --- | --- | --- | --- | --- |
| 3.1 | The graph | `graph` | Rows, lines, badges, columns, tooltip, Go to HEAD | `GraphContainer`, `CommitTableHeader`, `CommitTableRow`, `CommitTooltip`, `RefLabel` | done |
| 3.2 | Commit details | `commit-details` | Commit information, files, list and tree view, diffs, the **Open File** button on a diff, parent and child links | `CommitDetailsPanel`, `FileChangeShared`, `FileChangesTreeView` | done |
| 3.3 | Search | `search` | Search terms, quoted text, previous and next match | `SearchWidget` | done |
| 3.4 | Compare | `compare` | Base and Target, 2-dot and 3-dot, the working tree, comparing from menus | `CompareWidget`, `CompareMenuItems` | done |
| 3.5 | Signatures | `signatures` | The Signature column, GPG and SSH results and what they mean | `SignatureColumnCell`, `CommitDetailsPanel` | done |
| 3.6 | Copy | `copy` | Commit hash, short hash, commit message, branch and tag names, file paths, Git commands | `MenuCopySubmenu`, `CommandPreview`, `FileChangeShared` | done |

#### 4. Work with changes

| No. | Chapter | File name | Covers | Main source | Status |
| --- | --- | --- | --- | --- | --- |
| 4.1 | Uncommitted changes | `uncommitted-changes` | Stage, unstage and discard | `UncommittedContextMenu`, `DiscardDialog`, `DiscardAllDialog` | done |
| 4.2 | Select files for… | `select-files` | Stage, unstage, discard or stash only the chosen files | `FilePickerDialog` | done |
| 4.3 | Stashes | `stashes` | Create, apply, pop and drop a stash | `StashDialog`, `StashContextMenu` | done |
| 4.4 | Checkout | `checkout` | Check out a branch or a commit, double-click a badge, stash first, pull after checkout | `BranchCheckoutDialogs`, `CheckoutWithPullDialog` | done |
| 4.5 | Branches | `branches` | Create, rename, delete local and remote branches | `CreateBranchDialog`, `DeleteBranchDialog`, `BranchContextMenu` | done |
| 4.6 | Tags | `tags` | Create, push and delete tags | `TagCreationDialog`, `PushTagDialog`, `DeleteTagDialog` | done |

#### 5. Worktrees

| No. | Chapter | File name | Covers | Main source | Status |
| --- | --- | --- | --- | --- | --- |
| 5.1 | Create a worktree | `worktree-create` | The Create worktree dialog, folder choice, copying `.env` files | `CreateWorktreeDialog` | done |
| 5.2 | Open a worktree | `worktree-open` | The Worktrees panel, **Open**, **Reveal**, worktree badges | `WorktreeWidget`, `WorktreeMenuItems` | done |
| 5.3 | Remove a worktree | `worktree-remove` | Remove a worktree and, if wanted, its branch | `RemoveWorktreeDialog` | done |
| 5.4 | Prune worktrees | `worktree-prune` | Clean up worktrees whose folders are missing | `WorktreeWidget` | done |

#### 6. Edit history

| No. | Chapter | File name | Covers | Main source | Status |
| --- | --- | --- | --- | --- | --- |
| 6.1 | Cherry-pick | `cherry-pick` | One commit, or several selected commits | `CherryPickDialog` | done |
| 6.2 | Revert | `revert` | Undo a commit with a new one | `RevertDialog` | done |
| 6.3 | Amend | `amend` | Change the last commit, force push after it, waiting on commit hooks | `AmendCommitDialog`, `CommitHookWait` | done |
| 6.4 | Fixup | `fixup` | Fixup, squash, amend and reword commits | `FixupCommitDialog` | done |
| 6.5 | Reset | `reset` | Soft, mixed and hard | `useCommitMenuItems` | done |
| 6.6 | Drop | `drop` | Remove a commit from the branch | `DropCommitDialog` | done |
| 6.7 | Merge | `merge` | Merge a branch or commit into the current branch | `MergeDialog` | done |
| 6.8 | Rebase | `rebase` | Rebase the current branch onto a branch or commit | `RebaseConfirmDialog` | done |
| 6.9 | Interactive rebase | `interactive-rebase` | Reorder, squash, reword and drop commits, autosquash | `InteractiveRebaseDialog`, `AutosquashWarnings` | done |
| 6.10 | Resolve conflicts | `resolve-conflicts` | Continue or abort a merge, rebase, cherry-pick or revert | `RebaseConflictBanner`, `CherryPickConflictBanner`, `useCommitMenuItems` | done |

#### 7. Remotes

| No. | Chapter | File name | Covers | Main source | Status |
| --- | --- | --- | --- | --- | --- |
| 7.1 | Fetch | `fetch` | The Fetch button and background fetch | `ControlBar`, `src/services/BackgroundFetchService.ts` | done |
| 7.2 | Pull | `pull` | Pull the current branch | `BranchContextMenu` | done |
| 7.3 | Push | `push` | Push a branch, force push | `PushDialog` | done |
| 7.4 | Fast-forward local branch from remote | `fast-forward` | Update a local branch without checking it out | `BranchContextMenu` | done |
| 7.5 | Manage remotes | `manage-remotes` | Add, edit and remove remotes | `RemoteManagementDialog` | done |

#### 8. Customize and reference

| No. | Chapter | File name | Covers | Main source | Status |
| --- | --- | --- | --- | --- | --- |
| 8.1 | View settings | `view-settings` | The View dialog: columns, order and widths, the Git tab | `ViewSettingsDialog`, `GitSettingsSection` | done |
| 8.2 | Avatars | `avatars` | Author pictures, GitHub sign-in, cache | `AvatarSettingsSection` | done |
| 8.3 | Autolinks | `autolinks` | Links for issues, pull requests and tickets | `AutolinkSettingsSection` | done |
| 8.4 | All settings | `all-settings` | Every VS Code setting | `package.json` (configuration) | done |
| 8.5 | Keyboard shortcuts | `keyboard-shortcuts` | Every key in the graph, panels and dialogs | `webview-ui/src/App.tsx`, `package.json` (keybindings) | done |
| 8.6 | Troubleshooting | `troubleshooting` | Common problems; replaces that part of the Support page | `website/src/content/docs/support.md` | done |

Checked against the code: every item in the right-click menus and the toolbar, the main dialogs and all settings in
`package.json` have a chapter. Initializing and updating a submodule exist only in the backend, without a button, so
they are left out.

### Finish

| Task | Status |
| --- | --- |
| Check that every component, command and setting is covered by a chapter | done |
| Retake all pictures from one version, and state that version in the manual | done: 5.27.2, stated in `getting-started` |
| Link the manual from the main `README.md` | waits for deployment: the address still redirects to the Marketplace |
| Decide whether to publish it as a website | done: yes, see [`create-website.md`](create-website.md) |

## After a new Speedy Git version

The image does not change. Get the new source, run `start.sh`, then `shoot.sh` for the affected chapters,
and update their text. A script that fails usually means that a label changed.

## Known limits

- Avatars show initials, and screens that need GitHub sign-in must be captured by hand.
- Commit hashes in the demo change on every run, so retaken pictures always differ in Git. Retake only
  the chapters that changed.

## Tracking progress

At the end of every session, or when a chapter changes status:

1. Update the chapter's status and the totals at the top of [Chapters](#chapters).
2. Update **Next action** and **Branch** under [Resume here](#resume-here).
3. Add one line to the log, newest first.

### Log

- 2026-12-28: Added Simplified Chinese and German, one commit per group, each checked by a sub-agent. Simplified Chinese was
  converted from the Traditional Chinese text and corrected; German was written from the English.
- 2026-12-28: The extension got a **Manuals** button and a website link in **Help**. Updated `toolbar` and `help-and-news`, and
  retook the pictures that show the right end of the toolbar.
- 2026-12-28: Renamed the environment's folder from `tools/manual/` to `tools/demo-env-screenshots/`, and tested it.
- 2026-12-28: Completed groups 3 to 8. Every group was checked by a sub-agent, and the valid findings were fixed. Linked the overview
  chapters to the new ones, and moved the common problems from the Support page to `troubleshooting`.
- 2026-12-28: Eric approved groups 1 and 2, and asked to complete the whole manual: one commit per group, then a check by a
  sub-agent, then a commit with the fixes. Checked groups 1 and 2 this way.
- 2026-12-27: Eric answered the last questions: how to translate names and Git terms, who checks each language, and no
  translated changelog. Moved the demo to `test-repo`, retook every picture from 5.27.2, and wrote groups 1 and 2 and
  `commit-details` in all three languages. Waiting for his inspection.
- 2026-12-27: Eric approved `toolbar` and `commit-details`, and asked for all three languages from the start. Rebased on
  `main` (5.27.2) and corrected `commit-details` to match.
- 2026-12-27: Listed the demo data each chapter needs and the open questions for Eric.
- 2026-12-27: Agreed on the table of contents with Eric: 8 groups, 46 chapters. Screenshots will move to `test-repo`.
- 2026-12-27: Drafted `toolbar` and `commit-details` for Eric's review.
- 2026-12-25: Decided to publish the manual on the website. Text and pictures moved to `website/`.
- 2026-12-25: Eric published the tools image and made it public.
- 2026-12-25: Wrote this plan. Agreed on Markdown and one set of files per feature.
- 2026-12-24: Built and tested the demo environment (Speedy Git 5.27.0).
