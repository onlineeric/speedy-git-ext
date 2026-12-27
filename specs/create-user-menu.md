# Create the Speedy Git user manual

This file is the plan and the progress tracker for the user manual. A new session needs only this
file to resume. It says **what** to do and **where we are**; `tools/manual/README.md` says **how**
the demo environment works. The manual is published on the website, which has its own plan:
[`create-website.md`](create-website.md).

## Resume here

**Next action:** wait for Eric's review of `toolbar` and `commit-details`. Apply his comments, update the style rules,
then do `tags`. `getting-started` is a short first version, so that the site has an entry page.

**Branch:** `feature/user-manual-env`, created from `dev`. Once it is merged, start from `dev`.

To start a new chat at claude.ai/code, choose the `speedy-git-ext` repository and the branch above, then send:

> Read `specs/create-user-menu.md` and continue from "Resume here".

Steps for the agent:

1. Read this file, then `tools/manual/README.md`.
2. Run `./tools/manual/start.sh`, then `./tools/manual/shoot.sh smoke`. Stop and report if either fails.
3. Do the next action, following [Workflow per chapter](#workflow-per-chapter).
4. Before stopping, update this file (see [Tracking progress](#tracking-progress)), commit and push.

## Goal

A complete user manual for people who use the extension, covering every screen, feature and button,
with real screenshots. It is published at `speedygit.com`, lives in this repository as Markdown, and is easy to update after a UI change.

## Decisions

Agreed with Eric:

- The text and pictures live in `website/`; the demo environment and screenshot scripts stay in `tools/manual/`.
  Work can stop and resume from the repository.
- The manual is Markdown, built feature by feature, and published as web pages with Starlight.
- Screenshots come from the Docker demo environment, never from a personal machine or a real repository.
- Start with a few prototype chapters and settle the style. Only then write the rest.

Working defaults, until Eric decides at the prototype review:

| Question | Default |
| --- | --- |
| Manual language | English, matching the extension's UI and the main README |
| Theme | VS Code Dark Modern |
| Picture area | The first overview shows the whole VS Code window; all others show only Speedy Git |
| Demo content | The `acme-shop` repository as it is |
| Small features | Grouped by topic: all tag actions are in `tags.md` |

## Files per chapter

| File | Purpose | Written by |
| --- | --- | --- |
| `website/src/content/docs/manual/<chapter>.md` | The manual text that users read | Agent, reviewed by Eric |
| `tools/manual/shots/chapters/<chapter>.mjs` | Clicks through the extension and takes the pictures | Agent |
| `website/src/assets/manual/<chapter>/*.png` | The pictures | `shoot.sh`, never by hand |

All three files use the same `<chapter>` name. The website's sidebar is the table of contents: add each new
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
2. **Shoot.** Write the `.mjs`, run `./tools/manual/shoot.sh <chapter>`, and look at every picture.
3. **Write.** Write the `.md`, using the exact labels shown in the UI.
4. **Check.** Compare the text with the list, the source and the pictures. Every item is covered,
   every label matches, and every picture link works.
5. **Review.** Commit, push, set the chapter to `review`, and ask Eric to look.
6. **Fix.** Apply his comments. Put a comment that affects other chapters under
   [Style rules](#style-rules). Set the chapter to `done` when he approves it.

If the manual work uncovers a bug in the extension, report it. Do not fix it in the same change.

## Style rules

A first draft, to be corrected during the prototype review:

- Write for someone who knows basic Git but is new to Speedy Git.
- Start each chapter with one or two sentences on what the feature is for, then a picture.
- Use numbered steps for tasks, and a table for a set of buttons or options.
- Put UI labels in bold, spelled exactly as in the extension.
- Say clearly when an action can lose work or rewrite history: `:::caution` for rewriting history,
  `:::danger` for losing work.
- Crop pictures to what the text discusses.

## Plan and progress

Status values: `todo`, `doing`, `review`, `done`.

### Phase 1: Environment

| Task | Owner | Status |
| --- | --- | --- |
| Demo environment, demo repositories and screenshot scripts in `tools/manual/` | Agent | done |
| Publish the tools image to `ghcr.io` and make it public | Eric | done |
| Create the cloud environment at claude.ai/code with the README's setup script | Eric | todo |
| Merge `feature/user-manual-env` into `dev` | Eric | todo |

Published image: `ghcr.io/onlineeric/speedy-git-manual:3299df6fe8d7`. `start.sh` works out this tag from the
image's build files, so publish again only after changing one of them.

Eric built, tested and published it from WSL. Downloading the image in a new cloud session works too. Still untested:
the cloud environment's setup script.

### Phase 2: Prototype

| Chapter | Covers | Main source (`webview-ui/src/components/`) | Status |
| --- | --- | --- | --- |
| `toolbar` | Every toolbar button, the narrow-window layout, showing and hiding labels | `ControlBar`, `ResponsiveToolbar`, `ToolbarIconButton` | review |
| `commit-details` | The details panel: commit information, files, list and tree view, diffs, parent and child links | `CommitDetailsPanel`, `FileChangeShared`, `FileChangesTreeView` | review |
| `tags` | Create Tag only; the other tag actions follow in phase 3 | `TagCreationDialog` | todo |

The prototype ends when Eric approves the style. Then update the working defaults and style rules above.

### Phase 3: Remaining chapters

A proposed split. Adjust it after the prototype.

| Chapter | Covers | Main source | Status |
| --- | --- | --- | --- |
| `getting-started` | Install, the ways to open a graph, status bar button, shortcut | `package.json` (commands, menus, keybindings) | doing |
| `graph` | Rows, lines, badges, columns, tooltip, signatures | `GraphContainer`, `CommitTableHeader`, `CommitTableRow`, `CommitTooltip`, `RefBadgeLegend`, `SignatureColumnCell` | todo |
| `search-and-filter` | Search, branch filter, author, message and date filters | `SearchWidget`, `FilterWidget`, `MultiBranchDropdown`, `AuthorContextMenu`, `DateContextMenu` | todo |
| `compare` | Compare two commits, branches or the working tree | `CompareWidget`, `CompareMenuItems` | todo |
| `uncommitted-changes` | Stage, unstage, select files, discard | `UncommittedContextMenu`, `FilePickerDialog`, `DiscardDialog`, `DiscardAllDialog` | todo |
| `stashes` | Create, apply, pop and drop a stash | `StashDialog`, `StashContextMenu` | todo |
| `commit-actions` | Checkout, cherry-pick, revert, reset, copy, and the menu as a whole | `useCommitMenuItems`, `CherryPickDialog`, `RevertDialog`, `MenuCopySubmenu` | todo |
| `branches` | Create, checkout, rename, delete, fast-forward | `BranchContextMenu`, `BranchCheckoutDialogs`, `CreateBranchDialog`, `DeleteBranchDialog` | todo |
| `tags` (rest) | Push and delete tags | `PushTagDialog`, `DeleteTagDialog` | todo |
| `merge-and-rebase` | Merge, rebase, interactive rebase, autosquash | `MergeDialog`, `RebaseConfirmDialog`, `InteractiveRebaseDialog`, `AutosquashWarnings` | todo |
| `edit-history` | Amend, fixup, drop | `AmendCommitDialog`, `FixupCommitDialog`, `DropCommitDialog`, `CommitHookWait` | todo |
| `conflicts` | Continue or abort after a conflict | `RebaseConflictBanner`, `CherryPickConflictBanner` | todo |
| `remotes` | Fetch, pull, push, manage remotes | `PushDialog`, `CheckoutWithPullDialog`, `RemoteManagementDialog` | todo |
| `worktrees` | Create, open and remove a worktree | `WorktreeWidget`, `CreateWorktreeDialog`, `RemoveWorktreeDialog`, `WorktreeMenuItems` | todo |
| `multiple-graphs` | Several graph tabs, repositories and submodules | `RepoSelector`, `SubmoduleSelector` | todo |
| `settings` | View settings dialog and every VS Code setting | `ViewSettingsDialog`, `AvatarSettingsSection`, `AutolinkSettingsSection`, `GitSettingsSection`, `package.json` (configuration) | todo |
| `help` | Help dialog, News, telemetry, common problems | `HelpDialog`, `WhatsNewDialog` | todo |

After the prototype, several agents can write chapters at the same time. Give each agent its own
chapters and its own named environment, as described in `tools/manual/README.md`.

### Phase 4: Finish

| Task | Status |
| --- | --- |
| Check that every component, command and setting is covered by a chapter | todo |
| Retake all pictures from one version, and state that version in the manual | todo |
| Link the manual from the main `README.md` | todo |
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

1. Update the status tables.
2. Update **Next action** and **Branch** under [Resume here](#resume-here).
3. Add one line to the log, newest first.

### Log

- 2026-12-27: Drafted `toolbar` and `commit-details` for Eric's review.
- 2026-12-25: Decided to publish the manual on the website. Text and pictures moved to `website/`.
- 2026-12-25: Eric published the tools image and made it public.
- 2026-12-25: Wrote this plan. Agreed on Markdown and one set of files per feature.
- 2026-12-24: Built and tested the demo environment (Speedy Git 5.27.0).
