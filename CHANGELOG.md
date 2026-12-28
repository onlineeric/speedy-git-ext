# Changelog

All notable changes to the "speedy-git-ext" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [6.0.1] - 2026-12-28

### Changed
- **The README and the website now name more of the editors Speedy Git works in.** The install button for Cursor is now **Install for other editors**. It covers Grok Build (Cursor), Antigravity IDE, Kiro, code-server, Devin Desktop (Windsurf) and other compatible editors, through the [Open VSX Registry](https://open-vsx.org/extension/onlineeric/speedy-git-ext). The extension itself works as before.

## [6.0.0] - 2026-12-28

### Added
- **Speedy Git has a website: [speedygit.com](https://speedygit.com).** It shows what the extension does and holds the user manual, this changelog, support and privacy information.
- **A complete user manual.** [The manual](https://speedygit.com/manual/getting-started/) explains every feature step by step, with screenshots and search. It is available in English, Traditional Chinese, Simplified Chinese, Japanese and German.
- **Manuals button in the toolbar.** The new **Manuals** button, between **News** and **Help**, opens the user manual in your browser.
- **Website link in Help.** The **Help** dialog now starts with a link to [speedygit.com](https://speedygit.com).

### Changed
- **A new README.** The extension's page now shows the main features in an animated tour and screenshots. The detailed feature guide moved to the user manual.

## [5.27.2] - 2026-12-28

### Fixed
- **Turning avatars off now stops every author avatar image request.** With `speedyGit.avatars.enabled` off, the commit details panel and the Filter panel's author list still showed avatars and requested them from Gravatar, which sends a hash of the author's email. They now show only the author's name, as the graph already did.
- **Discard changes was missing in tree view.** For uncommitted changes, the button on each unstaged file appeared only in list view. Tree view now has it too, with the same confirmation.

## [5.27.1] - 2026-12-25

### Changed
- **The Fetch button shows when a fetch is running.** Its arrow now moves down out of the cloud until the fetch ends, where before only the color changed. A background fetch shows the same animation, in every open graph of that repository, so you can see when Speedy Git is fetching on its own. The button is disabled meanwhile, so a click can't start a second fetch on top of it.

### Fixed
- **The Fetch button could stay disabled after a fetch had finished**, for over a minute when you fetched twice in a row. A message from another operation could also enable it again too early. It now follows the fetch itself.

## [5.27.0] - 2026-12-22

### Added
- **The graph keeps up with the remote on its own.** Speedy Git now fetches in the background when you open a graph, return to one, switch repository, or come back to the VS Code window with a graph visible. For example, after you merge a pull request on GitHub, the result shows up when you switch back to VS Code, with no need to click **Fetch**. The graph shows what you have locally straight away and updates when the fetch finishes. Like the **Fetch** button, it fetches every remote and removes remote branches that no longer exist there. It runs at most once a minute per repository, never asks for a password, and only writes a failure to the Speedy Git output log.

### Fixed
- **A refresh no longer loses your place in the graph.** When new commits arrived, the graph went back to its first page of commits, dropping the rows and the selection further down. With a commit selected, it also scrolled back to that commit from wherever you were. A refresh now keeps every commit you have loaded, your selection and your scroll position. At the very top of the graph, new commits appear as before.
- **A refused push could leave the push dialog stuck on "Pushing...".** This happened when the remote branch had moved while the dialog was open for a force push. The dialog now closes and shows why.
- **The graph could miss changes made outside it.** Since 5.17.0, Speedy Git was not watching a normal repository's branches, tags and fetch results, so running `git fetch`, `git push`, `git branch` or `git tag` in a terminal might not update the graph. The same applied to a change made in a linked worktree while the main repository's graph was open. These now refresh the graph automatically again.
- **An older result could replace a newer one.** When two refreshes overlapped, the one that started first could finish last and leave the graph out of date until the next refresh. It is now ignored.

## [5.26.1] - 2026-12-20

### Fixed
- **The graph could open empty and stay empty.** When a graph opened while VS Code was busy, for example right after startup, the first commits could arrive before the tab was ready to receive them and were lost. Auto-refresh didn't bring them back, so the graph stayed empty until you clicked **Refresh**. A small repository was more at risk, because its commits load faster. The graph now waits until the tab is ready before sending it anything.
- **The What's New dialog could be missed after an upgrade.** It could be lost in the same way, and then didn't show until the next session.

## [5.26.0] - 2026-12-12

### Added
- **Commit Date column.** Git stores two dates for every commit: the author date, when the change was written, and the commit date, when that commit was created. They differ after a rebase, amend or cherry-pick. A new **Commit Date** column shows the second one. It is hidden by default; turn it on in the **View** dialog, where you can show either date or both. Your saved column order, widths and visibility are kept.
- **Open File button on diffs.** A diff opened from the graph now has an **Open File** button at the top right of its editor. It opens the current, editable version of the file in a new tab and keeps the diff open, with no need to go back to the graph. If the file can't be opened, for example because it no longer exists, a short message says so. The button also appears on a file opened at a past commit.

### Changed
- **The Date column is now called Author Date**, which is the date it has always shown.
- **The Filter panel's Dates range is now labelled Commit date.** Git's date filter has always compared commit dates, while the graph only showed author dates, so a rebased commit could appear in or be missing from a range its visible date didn't match. The filter itself works as before.
- **Filter from this date** and **Filter to this date** moved from the Author Date cell's right-click menu to the **Commit Date** cell's, so they filter by the date you clicked. Right-clicking an Author Date cell now opens the commit's menu.

### Fixed
- **A commit revealed from outside the loaded range could be placed in the wrong position.** "Go to" navigation placed it by author date, while the rest of the graph is in commit-date order.

### Credits — Commit date and Open File (#227)
- Thanks to [@jinho9265](https://github.com/jinho9265) for requesting the date choice and the **Open File** button in [#227](https://github.com/onlineeric/speedy-git-ext/issues/227)!

## [5.25.0] - 2026-11-22

### Changed
- **Right-click menus no longer open the details panel.** Actions from a branch or tag badge's right-click menu, such as **Copy Branch Name**, **Rename Branch...** and **Delete Branch**, used to also select the commit and open the details panel. So did the stash badge's menu, the detached-worktree badge's menu, and the **Author** and **Date** cells' filter items. They now work like the commit row's own menu: the action runs, and the details panel and your selection stay as they were, including commits you Ctrl- or Shift-selected. This helps most on a small screen, where the panel took space from the graph and had to be closed after every such action.
- **Double-clicking a branch badge to check it out no longer opens the details panel.** A single click on a badge still selects the row straight away. When the panel is closed, it now opens a moment later, after the time a double-click takes, so a double-click can keep it closed. A panel that is already open updates straight away, as before.

### Credits — Quieter details panel (#225)
- Thanks to [@tbuyukliev](https://github.com/tbuyukliev) for explaining in [#225](https://github.com/onlineeric/speedy-git-ext/issues/225) which actions kept making them close the details panel, and suggesting that badge menus behave like the commit row's menu!

## [5.24.2] - 2026-11-12

### Changed
- **The Filter panel's Me button no longer waits for the author list.** Speedy Git now reads your `git config user.email` on its own, which takes a moment, so **Me** is ready almost as soon as the graph opens, even on a large repository where the **Authors** list takes several seconds to load. **Me** works even when your email isn't in the list yet, or has no commits in this repository, in which case the filter simply shows no commits.

### Fixed
- **The Authors dropdown read "All Authors" while an author filter was on.** It happened when the selected email wasn't in the loaded list, for example **Me** before the list had loaded. The dropdown now shows the selected author's name, or their email when the list doesn't have it yet.

### Credits — Filter panel loading (#221)
- Thanks to [@tbuyukliev](https://github.com/tbuyukliev) for suggesting that **Me** shouldn't depend on the author list, in [#221](https://github.com/onlineeric/speedy-git-ext/issues/221)!

## [5.24.1] - 2026-11-12

### Fixed
- **The Filter panel's Me button could stay disabled for as long as the graph tab was open.** When a graph opened while VS Code was busy, for example right after startup, the tab could miss which repository it was showing. The author list then never loaded, so **Me** stayed disabled and the **Authors** dropdown stayed empty until the tab was closed. Checking out a branch from a badge could also fail in that tab with "The repository changed or another checkout is running". A graph now always learns its repository, however busy VS Code is while it opens.

### Credits — Filter panel loading (#221)
- Thanks again to [@tbuyukliev](https://github.com/tbuyukliev) for reporting in [#221](https://github.com/onlineeric/speedy-git-ext/issues/221) that **Me** stayed disabled after 5.24.0!

## [5.24.0] - 2026-11-09

### Changed
- **The Filter panel's author list and Me button are ready when the panel opens.** Speedy Git now loads each repository's author list in the background, once the first page of commits has loaded, instead of waiting until you open the Filter panel. On a large repository that used to leave **Me** disabled and the **Authors** dropdown reading "Loading..." for several seconds. Each repository keeps its own list for the session, so switching back to a repository doesn't load it again. Opening the panel shows the list straight away and refreshes it in the background, so an author whose first commit you just fetched still appears, and the authors you already selected stay selected.

### Credits — Filter panel loading (#221)
- Thanks to [@tbuyukliev](https://github.com/tbuyukliev) for reporting that the **Me** button stayed disabled for seconds with no sign it was still loading in [#221](https://github.com/onlineeric/speedy-git-ext/issues/221)!

## [5.23.0] - 2026-11-01

### Added
- **Git command timeout setting.** A new **Git** tab in the **View** dialog has **Git command timeout**, in seconds (also `speedyGit.git.timeoutSeconds` in VS Code's Settings). It is one limit for every git command Speedy Git runs: loading the graph, push, pull, fetch, commit hooks and the rest. The default is 60 seconds. Values under 15 are raised to 15, there is no maximum, and `0` means no timeout. Emptying the box resets it to the default. A change applies to the next command, with no reload. When a command times out, the message now says how long it waited and where to raise the limit.
- **News button.** A new **News** button in the toolbar, between **Settings** and **Help**, opens the What's New release notes at any time, with no countdown before **Close**. Like the other toolbar buttons, it can show a label and moves into the overflow menu when the toolbar is narrow.
- **Browse every release's notes.** **‹** and **›** buttons at the bottom of the What's New dialog step to the previous and next release's notes, with the version shown between them.

### Changed
- **Commands that used to stop at 30 seconds now get 60.** Push, pull, fetch, tag push, remote branch delete, external diff and commit hooks already had 60 seconds, so nothing gets a shorter limit than before. `submodule update`, which clones over the network, was limited to 30 seconds and now uses the setting too.

### Credits — Configurable timeouts (#219)
- Thanks to [@tbuyukliev](https://github.com/tbuyukliev) for reporting force pushes timing out on a huge repository and asking for configurable timeouts in [#219](https://github.com/onlineeric/speedy-git-ext/issues/219)!

## [5.22.0] - 2026-10-31

### Added
- **Open Changes: every file of a list in one diff editor.** A new **Open Changes** button on the details panel's file lists opens VS Code's multi-file diff editor with all the files stacked in one tab, so a whole commit can be read top to bottom instead of one file at a time. It is on a commit's file list (compared with its first parent), on **Staged Changes** and **Unstaged Changes** (each its own button, beside **Unstage All** / **Stage All**), on a stash's **Changes**, and on a **Compare** result (first ref to second). Each file shows the same two sides as clicking it on its own; added and deleted files show as such, a renamed file is compared with its old path, and a changed submodule shows its `Subproject commit` line. Reopening a list after it changed opens a fresh editor with the current files.

### Credits — Open Changes (#217)
- Thanks to [@tbuyukliev](https://github.com/tbuyukliev) for asking for a commit's full diff in one tab, like Source Control's **Open Changes**, in [#217](https://github.com/onlineeric/speedy-git-ext/issues/217)!

## [5.21.0] - 2026-10-23

### Changed
- **Go to parent, child and HEAD now always reach the commit, whatever the filters.** In a filtered graph, the details panel's **Go to parent commit** / **Go to child commit** icons and the toolbar's **HEAD** used to stop with a message when a filter hid the target. Now a commit hidden by the **Authors** or **Message** filter is revealed: shown dimmed, like a badged commit, and selected, while the rest of the filter still applies. A commit outside the **Dates** range (or, for HEAD, outside the **Branches** filter) is fetched on its own and placed in the graph. This makes it easy to reach a topic branch's fork point while viewing only your own commits, and **Reset Current Branch to Here**.
- **Revealed commits are counted in the Filter panel.** "N revealed commits" appears with a **Hide** button that hides them again. Changing any filter, **Reset All**, or switching repository also clears them; a refresh keeps them.
- **The Children row warns when it may be incomplete.** With a **Dates** end set, or on a commit fetched from outside the filtered range, it shows "Some children may not be shown in the current view."
- **Messages for a commit that still can't be shown** now read "The parent / child / HEAD commit can't be shown in the current view."

### Credits — Reveal filtered-out commits (#214)
- Thanks to [@tbuyukliev](https://github.com/tbuyukliev) for asking to reach a topic branch's fork point in a filtered view in [#214](https://github.com/onlineeric/speedy-git-ext/issues/214)!

## [5.20.0] - 2026-10-20

### Added
- **Always show badged commits.** A new checkbox in the Filter panel, under **Message**. When the graph is filtered by **Authors** or **Message**, commits that fail the filter but show a branch, tag or HEAD badge stay in the graph, so the tip of `main` is still there to right-click and **Create Branch Here...** while you look only at your own commits. Those commits are dimmed, badges included, so your own commits stand out; choose how much with the **Opacity** toggle (**60%** or **40%**) that appears next to the checkbox while it is ticked. Graph lines stay at full strength so they still join the rows around them. Only badges the graph actually shows count: a tag only while **Show tags** is on, a remote-only branch only while remote branches are shown. Stashes are not brought back: a stash on a commit shown only for its badge stays hidden. **Branches** and **Dates** filters are unaffected. Off by default (opacity 40%); both settings are remembered across reloads and new graph tabs, and **Reset All** does not change it.

- **Me button in the Filter panel.** Next to the **Authors** dropdown, **Me** adds your own commits to the author filter in one click, with no typing; click it again to remove them. "You" is the repository's `git config user.email`. The button is highlighted while you are in the filter, and disabled with a hint when `user.email` is not set. Commits you made under another email are not included; add that address from the dropdown.

- **New branch names start with your `git.branchPrefix`.** When VS Code's `git.branchPrefix` setting is set (for example `feature/`), the **Create Branch** dialog opens with it already in the name box, so only the rest needs typing; it is filled in again each time the dialog opens. **Create Worktree** does the same for a new branch made from a commit; from a branch or tag it still suggests that ref's own name, unprefixed. The setting is read for the repository the graph shows, so a multi-root workspace can use a different prefix per folder, and a change applies the next time a dialog opens. A prefix on its own is not shown as an invalid name; checking starts once you type.

### Credits — Always show badged commits (#208), branch prefix (#209)
- Thanks to [@tbuyukliev](https://github.com/tbuyukliev) for requesting a way to keep branch tips visible while filtering to your own commits, and a quick way to select yourself, in [#208](https://github.com/onlineeric/speedy-git-ext/issues/208), and for asking that new branches respect `git.branchPrefix` in [#209](https://github.com/onlineeric/speedy-git-ext/issues/209)!

## [5.19.3] - 2026-10-15

### Added
- **Custom autolink prefixes can contain a space.** A prefix such as `Jira ` (matching `Jira 123`) was impossible because prefixes are trimmed and spaces were rejected. Wrap it in double quotes, `"Jira "`, and the text inside is matched exactly, spaces included; write `\"` for a literal double quote inside the quotes. Prefixes without quotes behave as before, except one that was itself wrapped in quote characters (`"T-"` used to match the quotes too): write `"\"T-\""` to keep matching them. An unquoted prefix that has a space now says to use quotes, and two prefixes that match the same text (`ABCD-` and `"ABCD-"`) are reported as a repeat. The Autolinks tab and the `speedyGit.autolinks.custom` setting description show both examples.

### Changed
- **Custom autolink prefixes match in any letter case.** A prefix of `Jira-` used to link only `Jira-123`; it now links `JIRA-123` and `jira-123` too. Each entry in the Autolinks tab has an **Ignore case** checkbox, on by default; uncheck it to match the exact case again. In `speedyGit.autolinks.custom`, `ignoreCase` now defaults to `true`, and only `"ignoreCase": false` is written. Existing entries without `ignoreCase` become case-insensitive. A prefix that only differs in case from an earlier case-insensitive one (`Jira-` then `JIRA-`) is reported as a repeat, since it would never link anything.

### Fixed
- **Autolinks now work next to CJK text and other non-ASCII characters.** A reference touching a Chinese, Japanese or Korean character, such as `ABCD-123修复登录` or `#45已合并`, was not linked, because every Unicode letter counted as part of the reference's word. Only ASCII letters, digits and `_` do now, so those link, and so does a reference followed by an emoji or an accented letter. `ABCD-123abc`, `XABCD-123` and `#12_x` are still left alone.

## [5.19.2] - 2026-10-15

### Fixed
- **Settings no longer opens another graph instead.** VS Code 1.141 opens Settings in a pop-up (modal) editor. Speedy Git took that pop-up for a split of the graph editor, which it answers by opening another graph, so clicking **Settings** in the toolbar could show a new graph on top of Settings. The same applied to the date-format gear, `Ctrl+,` and Keyboard Shortcuts while a graph was focused. It happened mostly when the computer was busy, so it came and went. Speedy Git now waits until VS Code has finished opening the pop-up before deciding, so only a real split opens a new graph.

## [5.19.1] - 2026-10-13

### Changed
- **The Settings dialog no longer loses unsaved custom autolinks.** Edits used to be dropped without a word when the dialog was closed before **Save autolinks**. Saving now happens at the bottom of the dialog: while a change is unsaved, the **Close** button becomes "Unsaved changes: Custom autolinks" with **Discard and Close**, **Save** and **Save and Close**, and a dot marks the tab that holds the change. Esc and clicking outside the dialog no longer close it while a change is unsaved; the footer flashes instead. If saving fails, the dialog stays open with the error and the edits are kept. If an entry has errors, it opens that tab and points them out.

### Fixed
- **Saving a new setting right after an update now says what to do.** When VS Code updates Speedy Git without reloading the window, it keeps the previous version's list of settings until the window reloads, and refuses to save any setting the update added. Saving custom autolinks the first time after updating to 5.19.0 failed with "speedyGit.autolinks.custom is not a registered configuration". The error now says the window needs a reload, and a notification offers a **Reload Window** button; after the reload, saving works.

## [5.19.0] - 2026-10-12

### Added
- **Custom autolinks.** Ticket references in commit messages, such as Jira keys like `ABCD-123`, can now be links. Add an entry with a prefix (`ABCD-`) and a URL with `<num>` where the number goes (`https://jira.example.com/browse/ABCD-<num>`), and every matching reference opens its ticket in the browser. Set them up in the new **Autolinks** section of the **View** settings dialog, or in the `speedyGit.autolinks.custom` VS Code setting; both edit the same setting. Saving checks every entry first: a missing prefix, a URL without `<num>`, a URL that is not `http://` or `https://`, or a repeated prefix is pointed out, and nothing is saved until it is fixed. The format is GitLens's `gitlens.autolinks`, including the optional `ignoreCase` and `alphanumeric` options, so an existing GitLens list can be copied in.
- **GitHub and GitLab autolinks.** Issue and pull request references in commit messages now link to the repository's page: `#123` and `GH-123` on GitHub, `#123` (issue) and `!123` (merge request) on GitLab, and `owner/repo#123` on either. A link is added only when it is clear which repository a reference means: the remote must be on `github.com` or `gitlab.com`, and it must be the only remote, or `upstream`, or otherwise `origin`. Self-hosted servers and any other set of remotes get no links, so a link never points somewhere it might be wrong. On by default; turn it off in the **View** settings dialog or with `speedyGit.autolinks.remoteProvider.enabled`.
- **Autolinks appear everywhere a commit message does.** In the commit list's Message column, the details panel's subject and body, and the commit tooltip's External Links. Clicking a link opens it in the browser without selecting the row, and hovering shows where it goes. References inside `` `inline code` `` or inside a URL already in the message are not linked.

### Changed
- **The commit tooltip's External Links use the same rules.** They used to link `#123` against the first GitHub remote found, whichever it was, and list Jira-style keys as plain text. They now show exactly the links the message itself shows.

### Credits — Autolinks (#206)
- Thanks to [@jinho9265](https://github.com/jinho9265) for requesting links from Jira ticket keys in commit messages in [#206](https://github.com/onlineeric/speedy-git-ext/issues/206)!

## [5.18.3] - 2026-10-05

### Fixed
- **Stashes now show their untracked files.** A stash made with untracked files included (`git stash -u`, or Speedy Git's own Stash) keeps them in a separate snapshot commit, and the details panel did not read it. A stash holding only untracked files showed "0 files changed" and an empty list. The details panel now lists them, like `git stash show -u`: tracked changes under **Changes**, untracked files under **Untracked Files**, and the summary counts them, for example "1 file changed (1 untracked)". Clicking an untracked file opens its stashed content in a diff.

### Credits — Stash untracked files (#204)
- Thanks to [@asharifauzan](https://github.com/asharifauzan) for reporting that stashed untracked files were missing from the details panel in [#204](https://github.com/onlineeric/speedy-git-ext/issues/204)!

## [5.18.2] - 2026-10-01

### Fixed
- **Author tooltips now show the email.** Hovering an author's name in the Author column, or in the commit details panel, shows `Name <email>` the way Git prints it. Before, the column's tooltip repeated only the name and the details panel had no tooltip at all. The author chips in the filter bar show the same tooltip.

## [5.18.1] - 2026-09-29

### Changed
- **The left toolbar group collapses in two steps.** When the toolbar narrows, the left group no longer moves into its three-dot dropdown all at once. Filter, Search, Compare, Worktrees and Open New Graph Tab collapse first, while Refresh, Fetch and Go to HEAD stay in the row; only when space runs out does the rest follow. Every button keeps its right-click menu and dialogs in either place, and the full-width layout is unchanged.

### Fixed
- **Patch releases now show their release's What's New notes.** A patch with no notes of its own showed no dialog, so updating straight from an older version to a patch skipped the notes for the release it belongs to. A patch now shows its release's notes, once, to anyone who has not already seen them, and never again to someone who has.

## [5.18.0] - 2026-09-24

### Added
- **Go to a commit's parent or child from the details panel.** Each hash in the **Parents** row now has a "Go to parent commit" icon beside it, always shown. Clicking it works like Go to HEAD: the graph scrolls to the parent, selects it and highlights it, and the details panel stays open and shows the parent. A parent deeper than the loaded commits is loaded automatically. If it is hidden by the author or search filter, or is outside the current branch/date filter, a message says so. Merge commits get an icon for each parent; a stash navigates only to its first parent, since its other parents are Git's internal index/untracked commits, which the graph does not show.
- **New Children row.** Below Parents, **Children** lists the commits whose parent is this one, with the same copy link, tooltip and "Go to child commit" icon. Git stores no link from a commit to its children, so they are read from the commits loaded in the graph, which covers every child in the current view.
- **Parent and child hashes are copy links with a tooltip.** Clicking one copies the full hash, like **Hash**. Hovering shows the commit message, so the two parents of a merge are easy to tell apart. Multiple hashes are spaced apart, and a hash never wraps away from its icon.

### Fixed
- **A Compare with the working tree now stays put.** Every automatic refresh re-ran the compare, and refreshes fire on many `.git` events even when no file changed. Each re-run cleared the result into a loading state and drew it again, losing scroll position and expanded folders, and reopened the panel if you had closed it. The re-run is now quiet: the result stays on screen, changes only when the working tree actually changed, and never reopens a closed panel. A failed re-run keeps the last result and shows the error under the Compare widget.

### Credits — Parent and child navigation (#196)
- Thanks to [@nelson870708](https://github.com/nelson870708) for requesting navigable parent and child commits in [#196](https://github.com/onlineeric/speedy-git-ext/issues/196)!

### Credits — Compare with the working tree (#199)
- Thanks to [@jinho9265](https://github.com/jinho9265) for reporting that a Compare with the working tree kept refreshing on its own in [#199](https://github.com/onlineeric/speedy-git-ext/issues/199)!

## [5.17.0] - 2026-09-20

### Added
- **Toolbar buttons stay accessible in narrow views.** The right-hand button group collapses into a three-dot dropdown first, followed by the left-hand group when space gets tighter. Both groups return as space becomes available. Dropdown buttons keep your label and visibility settings and their right-click menus; separators appear only in the toolbar. The layout adjusts to the actual button widths, including when labels or buttons are shown or hidden.
- **Multiple graph tabs in one window.** A new "Open New Graph Tab" button sits beside Go to HEAD in every graph's toolbar, with a matching **Speedy Git: Open New Graph Tab** command in the Command Palette. Each click opens another graph immediately — no picker, no confirmation — on the originating graph's repository, in the same editor group. The same repository may be open in several tabs. Each tab keeps its own repository and submodule selection, filters, search, selected commit, compare slots, column layout and scroll position, so one view can follow a release branch while another searches development history, or a parent repository can sit beside its submodule. Arrange, split and close them with VS Code's own editor controls; closing the last one is fine, and the next ordinary open creates a graph normally. Tabs are session-only: reloading the window does not restore them.
- **Opening Speedy Git returns to the graph you were last in.** The Show Speedy Git command, `Ctrl/Cmd+Shift+G` and the status bar item now reveal the most recently active graph, with its investigation and editor group untouched, and create one only when none is open. **Open in Speedy Git** in the Source Control view is repository-aware: it reveals a graph already showing that repository — including one currently displaying a submodule of it — and otherwise opens a new one. Neither ever retargets an open graph to a different repository.
- **A notice when another view is mid-operation.** Graphs showing the same working tree say so while one of them runs a Git operation. It is a notice only: no button, menu item or dialog is disabled by another view's work, because the only way to cancel lives in the view that started it. Genuinely conflicting operations are still reported by Git itself.
- **Reset, rebase, force-push, delete branch and drop commit now refuse to act on a ref that moved.** These are the five actions Git performs without complaint against a ref that changed under an open dialog — `reset --hard`, `push --force` and `branch -D` all succeed regardless. The target is now re-read immediately before running, and if it moved the action does nothing and says so, so a plan built from the commits you saw is never replayed against a different tip. Reopen the dialog to act on the refreshed state.

### Fixed
- **Auto-refresh now works in linked worktrees and submodules.** Their `.git` is a file pointing elsewhere, so watching `<repo>/.git/...` matched nothing and changes went unnoticed until a manual refresh. The resolved git directory is watched instead, with shared refs watched in the common git directory — so a branch move in a repository or any of its worktrees reaches both, and moving a submodule's pointer refreshes the parent's status.
- **Diffs keep their repository.** A `git-show:` diff now names its own repository, so switching a graph's repository, moving focus to another graph, or closing the graph that opened it can no longer redirect an open diff to a different repository — including when two repositories contain the same file name at the same commit hash.

### Credits
- Thanks to [@jinho9265](https://github.com/jinho9265) for requesting multiple graph tabs in [#195](https://github.com/onlineeric/speedy-git-ext/issues/195)! The parent-repository-beside-its-submodule and multi-root workflows described there shaped this release.

## [5.16.0] - 2026-09-13

### Added
- **Create Fixup Commit.** A new "Create Fixup Commit..." item in the commit menu (row and badge menus, below "Amend Last Commit...") creates a commit on HEAD that targets the clicked commit, by its full hash. One dialog covers all four kinds git offers: **Fixup** (`--fixup`, the target keeps its message), **Squash** (`--squash`, with an optional `-m` message), **Amend** (`--fixup=amend:`, changes plus a replacement message) and **Reword** (`--fixup=reword:`, replacement message only). Choose staged changes only or all tracked changes (`-a`); Reword ignores the index, as git does. Fixup and Squash are unavailable when the chosen option has nothing to commit, and the dialog opens on Reword when there are no changes at all. It warns when untracked files will be left out and when the target is not an ancestor of HEAD, previews the exact command, and waits on commit hooks with a way to stop waiting. Amend and Reword need git 2.32+; on an older git they are disabled with a note naming both versions.
- **Autosquash in "Rebase Current Branch onto…".** A new "Autosquash fixup/squash commits" checkbox applies `fixup!`, `squash!` and `amend!` commits during the rebase. Ticking it shows how many will be applied and warns about any whose target is outside the rebased range, or whose subject matches more than one commit. On git 2.44+ it runs `git rebase --autosquash`; older git silently ignores that without `-i`, so there it runs `git rebase -i --autosquash --empty=drop` instead. The command preview always shows the command that will run.
- **Autosquash in the interactive rebase.** When the list contains `fixup!`, `squash!` or `amend!` commits, the new "Autosquash fixup/squash/amend commits" checkbox is pre-checked and moves each one under its target in git's own order. An `amend!` commit turns its target into `reword` with the new message filled in. Unchecking puts those commits back where they were. Rows that squash into the row above are joined by a bracket, a command preview is shown on every step, and the Confirm step shows the exact todo list sent to git.

### Changed
- **"Start Interactive Rebase from Here" is now "Interactive Rebase onto This Commit".** The behaviour is unchanged: the clicked commit is the base and is not rewritten, which the old label did not make clear.
- **A rebase that stops on a commit that became empty now says so.** It was reported as "paused due to conflict" even with nothing to resolve; the toast and banner now say git stopped at a commit that became empty, and offer Continue or Abort.

### Fixed
- **Squash messages no longer keep the `squash! …` title line.** The combined message in the interactive rebase now drops a squashed `squash!`/`fixup!`/`amend!` commit's title line, as git does.
- **Interactive rebase messages reach the right commit when a squash group comes before a reword.** Editor messages were supplied rewords-first, so a squash group earlier in the list received a later reword's message.

### Credits
- Thanks to [@nelson870708](https://github.com/nelson870708) for requesting fixup and squash commits in [#194](https://github.com/onlineeric/speedy-git-ext/issues/194)!

## [5.15.0] - 2026-09-08

### Added
- **Double-click a branch badge to switch branches.** Local and combined local/cloud badges switch immediately without pulling. A remote badge with no local counterpart creates and checks out a tracking branch from that exact remote. When a remote badge has a same-named local branch, the existing Checkout dialog offers Pull (selected by default) or No pull; pulling uses the local branch's configured upstream, which the dialog now displays. The shortcut also works on branch badges inside the `+N` overflow popover. Current local branches, tags and stashes do not trigger checkout, and modifier clicks retain their selection behavior.
- **Shared checkout recovery for double-click and context-menu actions.** Checkout dialogs survive scrolling and do not require opening a menu first. Conflicting tracked changes offer Stash & Checkout; untracked-file collisions explain how to resolve them. Branches already in another worktree offer to open that worktree. Checkout is guarded during active Git operations and repeated requests, and recovery stays tied to the originating repository.

### Credits
- Thanks to [@brainz80](https://github.com/brainz80) for requesting double-click branch switching in [#193](https://github.com/onlineeric/speedy-git-ext/issues/193)!

## [5.14.0] - 2026-09-02

### Added
- **Search now matches branch names, tag names and author emails, not just messages, author names and hashes.** In a large repository you usually remember *who* wrote a commit or *which* branch or tag it belongs to rather than the exact words of its message — but ref badges were invisible to search, so the one thing on the row you were reading was the one thing you could not search for. A term now matches a local branch name, a tag name, a remote branch name and an author's email address as well, all as substrings, exactly like the message already did: `feature` finds `feature/new-ui`, `v1.2` finds `v1.2.0`. A remote branch matches under both its bare and its qualified name, so `main` and `origin/main` both find `origin/main`. Commit hashes keep their existing rule — a prefix, four characters or more, mirroring how git itself resolves an abbreviation and stopping short hex-ish words like `add`, `face` and `beef` from lighting up unrelated commits.
- **The query is now several terms, not one literal string.** Typing `john fix` used to search for the literal text `john fix` and find nothing, even though what you meant was obvious: a commit by John about a fix. The query is now split on whitespace into terms, and a commit matches when *every* term matches it somewhere — different terms may land on different fields, and two terms may land on the same one, so `fix login` still finds "fix the login bug". A `"quoted phrase"` is one literal term, spaces included. That is the whole of the syntax: no regex, no case toggle, no whole-word toggle, no fuzzy matching, and nothing new in the panel to learn it from. Each rule applies per term rather than to the whole query, so in `fix a1b2c3d` only `a1b2c3d` is eligible to match a hash. While you are typing an unterminated quote it behaves as a literal, so results do not flip between meanings mid-keystroke.
- **The matched text is now boxed inside the row, not just the row highlighted.** With eight fields able to match, a highlighted row no longer says *why* it matched. Matches are now boxed where they land — inside the message, the author name, the abbreviated hash and the ref badge itself — and with several terms, every term's match is boxed in every cell it hits. A merged branch badge shows only its local name, so when a term matches it through `origin/main`, which the badge never displays, the whole badge is ringed instead: still a visible reason, since a match you cannot see is worse than no match.

### Changed
- **Only refs you can actually see can match.** With **Show tags** or **Show remote branches** turned off in View settings, those names do not match. Those settings say "I do not care about these refs", and a row lighting up with nothing on screen explaining why is worse than no match at all. Hiding a *column* is different — that is a choice about screen width, not about what matters — so a hidden Author, Hash or Message column changes nothing about what matches. The one deliberate asymmetry is the author email, which matches although only the name is displayed: the email is what you actually remember and type, and it is already visible on hover.
- **The current match now survives a batch load, a filter change or another keystroke.** Every recompute used to snap you back to the first result, so scrolling further into history while parked on match 40 of 60 lost your place. If the row you are on still matches, you stay on it, the way a text editor's find does.
- **"No results" now says what was searched.** Search only ever covers the commits already loaded into the graph — it does not fetch further batches and does not fall back to a repository-wide git query — so a bare "No results" read as a bug to anyone who knew the commit existed. It now reads "No results in N loaded commits", which says that scrolling further will bring more into range. The tip beside it now names what is searchable and how the words combine — that every word must match and that `"quotes"` make an exact phrase — rather than pointing at the Filter panel, since neither the widened scope nor the term syntax is discoverable otherwise.
- **The uncommitted changes row is never a match.** Its subject is generated text like "3 staged, 2 unstaged", so a search for `staged` surfaced it oddly — and it sits at the top of the graph, where it never needs finding.

### Credits
- Raised by [@nelson870708](https://github.com/nelson870708) in [#191](https://github.com/onlineeric/speedy-git-ext/issues/191), asking that search reach beyond commit messages to branches, tags and authors. Thank you!

## [5.13.0] - 2026-08-29

### Added
- **The Create Worktree dialog now offers a nested folder as well as a flattened one.** Branch names use `/` as a namespace separator — `feat/branch1`, `exp/20260826-test` — and the suggested worktree folder always flattened that separator to `-`, so the hierarchy you already organise your branches by was thrown away and a busy repo ended up with a flat list of long folder names. Plain `git worktree add <base>/exp/20260826-test` works and creates the intermediate folders itself, so the flattening was the extension's own invention. But it is not simply wrong either — other tools flatten deliberately so the folder tree is not full of single-child directories, and the mirror-image complaint has been filed against editors that nest. It is a preference split rather than a bug, so both are offered rather than one being swapped for the other. For a branch name containing `/`, the "Worktree folder" field becomes two rows — **Nested path** and **Flatten path** — each showing its own complete, concrete path. The selected row's box is editable exactly as the single box was; the other is readable but disabled, so the two can be compared before choosing. The command preview and the Create button always follow the selected row. A branch name with no `/` is untouched: one label, one box, exactly as before, and the rows appear and disappear live as you type a `/` into a new branch name.
- **A one-click way to make your choice the default.** A small link under the two rows — "Use Nested path by default" / "Use Flatten path by default" — writes `speedyGit.worktree.folderNameStyle` and then disappears, because the selection now matches the default. It shows only when clicking it would actually change something, and it saves the *style* only: whatever you typed into the path box is a one-off for this worktree and is never saved. It writes to your User settings normally, but to Workspace settings if the setting is already defined there — otherwise the workspace value would keep winning, the link would not disappear, and the click would look broken.
- **Each option's path is collision-checked on its own.** If `<base>/feat-branch1` already exists but `<base>/feat/branch1` does not, the two boxes show `feat/branch1` and `feat-branch1-2`. That asymmetry is deliberate: only one of them will be created, and each box should show a path that is genuinely free. A suffix always lands on the last segment, never on a parent folder.
- **Empty parent folders are cleaned up when a worktree is removed.** Removing `<base>/exp/branch1` deletes only `branch1`, leaving `<base>/exp/` behind forever — over a year of short-lived branches that accumulates. Removing a worktree through Speedy Git now also deletes the folders that removal just emptied, walking upward and stopping before the configured base path, which is never touched. It applies only to worktrees inside that base path — one you placed somewhere custom is left entirely alone — and never deletes a folder containing anything at all, including hidden files. Pruning stale worktrees sweeps the base path the same way, so parents orphaned by a folder you deleted outside VS Code are cleaned up too. All of it is silent: these are empty folders the extension created, and clearing them up is housekeeping rather than an action worth reporting.

### Changed
- **Worktree folders are now labelled by their path below the base path.** Nesting makes the last path segment ambiguous — `exp/branch1` and `feat/branch1` would both have read as `branch1` in the Worktrees menu and the detached-worktree badge. A worktree inside the configured base path now shows the part below it, so the two are told apart; one outside the base path keeps its last segment, since there is nothing meaningful to show it relative to. Full paths remain in the tooltips.
- **Switching between the two folder options warns before discarding an edit.** At most one path can hold manual edits at a time — the selected one — so leaving an option restores it to its computed default and there is never a hidden edit sitting in the row you are not looking at. If the box you are leaving has actually been changed, a small confirmation asks first, with Discard focused so Enter proceeds; cancelling leaves both the selection and your text exactly as they were, and the radio does not visibly move and move back. Typing something and deleting it again counts as no edit, so it does not prompt. Changing the branch name or branch mode re-derives both paths and silently discards an edit — the branch name is the source of truth for the suggestion, and confirming on every keystroke would be unusable.

### Fixed
- **"Create worktree…" is no longer missing from a remote branch badge whose local counterpart has moved on.** The item was shown only when no local branch of that name existed anywhere in the repository — but a remote badge appears on its own row precisely when the two have *diverged*, since a local and remote branch sitting on the same commit are drawn as one merged badge. So the item was hidden in exactly the case where it was most useful: `origin/feature` has commits your local `feature` does not, and you want a worktree to look at them. It now appears on every remote branch badge, basing the worktree on `origin/feature` — the fully qualified name, so it cannot silently resolve to the local branch of the same name. If the new branch name it suggests turns out to be taken, git says so and the dialog stays open for you to change it, rather than the extension deciding in advance that you could not have meant it.

### Credits
- Raised by [@nelson870708](https://github.com/nelson870708) in [#189](https://github.com/onlineeric/speedy-git-ext/issues/189), asking that the branch directory structure be preserved when creating worktrees. Thank you!

## [5.12.0] - 2026-08-25

### Added
- **Amend Last Commit.** Speedy Git could stage, unstage and discard, but it could not create or modify a commit — the highest-frequency half of that gap being the typo you notice in the message you just wrote, or the one file you forgot to include. Right-clicking the commit git currently has checked out now offers "Amend Last Commit...", which opens a dialog prefilled with that commit's complete existing message, body and trailers included. Rewriting the tip is the safe half of rewriting history: it is a single step with no todo list, no replay of later commits, and therefore no possibility of conflicts. Rewording an *older* commit is a different animal and remains the interactive rebase's job. The item appears on the checked-out row — including in detached HEAD, where git amends perfectly well — and on every ref badge sitting on that row. The badge you open changes nothing about what happens — every badge on a row sits on the same commit, and amend rewrites that commit — so it behaves like the other current-branch actions already in those menus: Revert, Drop Commit and Reset. What it does *not* change is which branch follows the rewrite: `git commit` takes no branch argument, it moves whatever HEAD points at, so if a second branch sits on the same tip that branch stays on the original commit while the checked-out one moves. The dialog names the branch that will move, rather than leaving that to be inferred. It never appears on a stash entry, is disabled rather than hidden while a rebase, merge, revert or cherry-pick is in progress, and is refused by the backend as well for one started in a terminal a moment ago.
- **Staged changes are only folded in if you ask.** Plain `git commit --amend` absorbs whatever is in the index, which is the classic amend footgun: files staged for the *next* commit are silently swallowed into a rewrite you cannot undo from the UI. The dialog instead shows a checkbox naming how many files are staged, off by default. Left off, the message alone changes and anything staged stays staged; the command preview shows the real difference between the two forms as you toggle it.
- **An optional force push after amending.** Amending rewrites the commit, so a commit that already exists on a remote will need a force push — the dialog says so, and offers "Force Push after amended" as a checkbox, which the preview spells out as `--force-with-lease`. The checkbox appears only when the commit is actually published *and* the checked-out branch has a remote counterpart of its own, so its absence is itself the signal that this commit is yours alone. Those are two different questions and they come apart: when an unpublished branch happens to share a tip with a published one, the commit is on a remote while the branch is not — offering a force push there would publish that branch for the first time, under a label that says force push, on a branch whose absence of a remote is exactly what made it private. The push runs as a separate step after the amend has succeeded, and the two report separately: a rejected push always reads as "amended locally, force push rejected", never as a failed amend. A lease rejection — which git reports as `stale info` — is translated into what actually happened: the remote moved since your last fetch, so fetch and look before pushing again.
- **Notes for the two consequences you can see afterwards.** A signed commit gets a note saying the signature is replaced — re-signed with your own key if you sign, unsigned otherwise — because the Signature column is where you will notice it. A published commit gets the rewrite warning above, under the same pair of conditions as the checkbox — where the commit is published only through some other branch, this branch's amend rewrites nothing that is out there, so there would be nothing to force push. Neither blocks anything: Speedy Git does not veto what git itself would accept.

### Changed
- **A slow commit hook now reads as your tooling rather than a frozen extension.** Committing runs `pre-commit` and `commit-msg` hooks — git runs them even for a message-only amend, since it does not skip them just because the tree is unchanged — and in a husky/lint-staged repo that is tens of seconds during which nothing is visible. Amend gets a 60-second ceiling rather than the usual 30, and after about three seconds the dialog says it is waiting on hooks and offers to stop waiting. Both cancelling and hitting the ceiling end *our* wait, not the hook process, which may still be modifying files afterwards — so both say so. Neither guesses the outcome: hooks run before the commit object is written, so almost always nothing was created, but killing git in the window between the object being written and the process exiting leaves the amend done. HEAD is re-read afterwards and the result reports whichever of the two actually happened.
- **The dialog stays open on every failure, with your message intact.** A `commit-msg` hook that rejects the message at second 40 must not take the message with it. It closes on success and when you cancel it, and never on an error. That includes HEAD moving out from under it: `git commit --amend` has no target — it rewrites whatever HEAD is when it runs — while the dialog shows one specific commit and prefills that commit's message. Since commit creation is delegated to VS Code's SCM view, committing from another panel of the same window is an ordinary thing to do, and without a check the old commit's message would be silently written onto a different commit, destroying that one's message and leaving the intended one untouched. The commit's identity is captured when the dialog opens and verified immediately before the amend runs; on a mismatch nothing is amended and nothing is re-targeted.

### Fixed
- **Interactive rebase no longer discards a commit's body when you reword or squash it.** The reword box was prefilled with the commit's subject only, and whatever sits in that box becomes the commit's entire new message — so rewording a multi-paragraph commit silently threw away its body and any trailers, including `Co-authored-by:` lines, even if you changed nothing but a typo in the first line. Squashing had the same problem from the other direction: the combined message was built by joining subjects, so every body in the group was lost. Both now read and write the complete message. Nothing in the extension read a commit's full raw message before this release, which is why the bug existed at all.

## [5.11.0] - 2026-08-21

### Added
- **Merge is now offered on a commit row, not only on a branch badge.** Right-clicking a branch badge has always had "Merge into Current Branch", but right-clicking a commit did not — even though `git merge` takes a commit hash exactly as readily as it takes a branch name, and merging a specific commit is the natural move whenever the point you want is not the tip of anything: a commit somewhere back along a branch, or one on a branch whose badge is not on screen. The commit row menu now carries the same item, with the same dialog and the same `--squash` / `--no-commit` / `--no-ff` options, and merges the commit's full hash rather than the shortened one shown in the row — an abbreviation is only guaranteed unique within the commits currently loaded, while git resolves it against the whole repository. It is hidden only where it could not mean anything: on a stash entry, which is applied rather than merged, and on the commit the current branch is already sitting on. Merging an ancestor is left alone rather than pre-judged, because git already has a good answer for it — "Already up to date".
- **Merge is now offered for remote branches and tags too.** `git merge origin/main` and `git merge v1.2.0` are ordinary merges, but the badge menu previously offered merge only for local branches, so the only way to reach either was the terminal. Both now show "Merge into Current Branch", and a remote branch is merged as `<remote>/<name>` rather than by its bare name, which would have silently picked up the local branch of the same name if one existed.
- **A conflicted merge can now be finished or thrown away from the graph.** A merge that stopped on a conflict previously produced an error toast and nothing else — the conflicted files appeared in the working-tree panel, but "Continue Merge" and "Abort Merge" existed only for rebase and revert. Both now appear in the commit and badge menus for as long as the merge is paused, and every other action that would collide with it is disabled while it is, exactly as during a rebase. A merge left paused when the window was closed is picked up again on the next load, so the two items are there when you come back to it.

### Changed
- **A merge conflict now says which kind of conflict it is.** Git leaves two quite different states behind: an ordinary merge parks in git's own merge state and can be continued or aborted, while a conflicted `--squash` writes no `MERGE_HEAD` at all — for it, both `git merge --continue` and `git merge --abort` fail outright, and the only way out is to resolve the conflict and commit the result yourself. The two are now told apart by the state git actually left rather than by the wording of its output, and each says what it can and cannot do, instead of the raw git message that says neither.
- **Starting a merge while another operation is running now gives the same message as everything else.** Git refuses a merge in the middle of a rebase, cherry-pick, revert or merge, but it refuses in its own plumbing wording. Merge now goes through the same in-progress check as rebase and revert, so the refusal reads the way the rest of the extension's do.

### Fixed
- **The branch badge's merge item is now disabled while another git operation is in progress,** matching the rebase item directly below it. It was previously the only action in that menu that stayed clickable during a rebase or cherry-pick, so the only thing that stopped it was git.
- **Continue Revert now states that it must not open an editor.** Git does not open one here in practice, so nothing was visibly broken — but that rested on the intent recorded when the revert started, which may have been started in a terminal rather than by the extension. Nothing the extension runs is attached to one, so an editor launch would have hung until the command timed out. Continuing a rebase already said so explicitly; reverting and merging now do too.

## [5.10.1] - 2026-08-19

### Fixed
- **A commit that moves a submodule to a new commit no longer opens an empty diff.** The file list correctly showed the submodule path as modified, but clicking it opened a diff editor that was blank on both sides, with nothing to say what had changed or why there was nothing there. The cause is that a submodule is not a file: the parent repository records only a pointer to a commit that lives in the submodule's own repository, and never stores its content. Asking this repository for that content therefore fails at every commit — not just the newest one — and the failure was being treated as "the file is empty" rather than "there is no file here". Both sides now show the pointer itself, `Subproject commit <hash>`, exactly as `git diff` renders a submodule change, so the diff shows which commit the submodule moved from and to. This applies wherever a submodule can appear: a commit's file list, staged and uncommitted changes, the Compare panel, and Open file at this commit.
- **Uncommitted submodule changes could not be opened at all.** For everything else the working-tree side of a diff is the file on disk, but a checked-out submodule is a directory, and the diff editor has no way to open one — so this case failed rather than merely showing blank. It now resolves the commit the submodule is currently checked out at and shows that as the pointer, marked `-dirty` exactly as `git diff` marks it when the submodule has uncommitted work of its own — without which a submodule listed as changed purely because its checkout is dirty would show the same commit on both sides, and look blank all over again. A submodule that has never been initialized, or one in the middle of a merge conflict, has no commit to point at, and that side is simply left empty rather than reporting a commit from the wrong repository or an all-zero hash that names nothing.
- **Submodule rows are now marked as such** with a small **sub** badge in the file list and file tree, since a diff consisting of two `Subproject commit` lines is otherwise hard to tell from a broken one. The "Open current version" button no longer appears on those rows, because there is no file for it to open.

### Credits
- Reported by [@jinho9265](https://github.com/jinho9265) in [#184](https://github.com/onlineeric/speedy-git-ext/issues/184), with a diagnosis that correctly identified the submodule pointer as the reason the diff came back empty. Thank you!

## [5.10.0] - 2026-08-15

### Added
- **A short "What's new" dialog the first time you open the graph after an update.** Release notes have only ever lived in the changelog on GitHub, which is not where anyone is looking on the morning VS Code quietly auto-updates an extension — so a change like this release's new branch badges would simply turn up one day with nothing to explain it. The dialog now appears once per version: on a first install, after an upgrade, and after deliberately installing an older build. Its close button waits a few seconds before it can be used, which is the only reason a dialog on startup can earn its place — without the pause it is dismissed on reflex before anything is read. Closing it is what marks it as seen, so a window reloaded before you got to it shows it again; after that it never returns for that version. A release with nothing worth interrupting for shows no dialog at all.
- **A "Badge Legend" section in the Help dialog**, listing every badge the graph can draw beside what it means: the three branch states, a branch checked out in a worktree, the HEAD marker, tags and stashes. The samples are real badges rendered in your own first graph-lane color rather than pictures of them, so the legend cannot quietly stop matching what the graph draws. The same section appears in this release's "What's new" dialog.

### Changed
- **Branch badges now show where a branch lives as icons rather than words.** A branch that existed both locally and on a remote was written out in full — `main ⇄ origin/main` — which spent a lot of row width repeating a name you had already read, and pushed the other refs sharing that commit behind the **+N** overflow badge sooner. The three cases are now told apart by two small glyphs, where the fork means "exists locally" and the cloud means "exists on a remote": a local-only branch reads `⑂ main`, a remote-only branch `☁ origin/main`, and a branch that is both `⑂☁ main` — visibly the combination of the other two, so the scheme can be worked out from the badges on screen rather than having to be learned or hovered over. Both glyphs sit before the name, which leaves the space after it to the worktree icon as before. The remote names themselves remain in the badge's tooltip, since a single `origin` is not worth a badge's width; a branch pushed to more than one remote — an `origin` plus an `upstream` fork, say — instead shows a count beside the cloud, `⑂☁2 main`, that being the one thing the badge cannot otherwise tell you.

### Credits
- The compact cloud-icon branch badge was contributed by [@jayll1303](https://github.com/jayll1303) in [#181](https://github.com/onlineeric/speedy-git-ext/pull/181); the matching fork/cloud scheme and the multi-remote count grew out of the review discussion there. First contribution — thank you!

## [5.9.2] - 2026-08-14

### Fixed
- **Signing in to GitHub now clears a spent avatar lookup limit instead of inheriting it.** Hitting the unauthenticated limit put a "GitHub lookup limit reached — refreshing resumes at …" note in the Avatars section and parked the background refresh until that reset time. Signing in raises the limit from 60 lookups per hour shared across everyone on your network to 5,000 per hour for you alone — but the note stayed up and no avatar was looked up for the rest of the hour, because the extension was still holding the old budget and its reset time. Those belong to the network address, not to your account, so they are now discarded the moment you connect: the note disappears, the paused queue wakes immediately, and avatars start resolving again within about a second rather than at a reset time that no longer applies.

## [5.9.1] - 2026-08-09

### Changed
- **The graph now takes all of its colors from your VS Code theme.** Around fifty colors across the webview were fixed values chosen against a dark theme rather than theme colors, so they stayed put while everything around them changed with the theme — washed out on light themes and off-brand on high-contrast ones. The file status letters (A/M/D/R/C/U) and their chips, the `+`/`−` line counts, the stage, discard and unstage icons, the list/tree toggle, the signature status labels, the force-push warning, the worktree "current" badge, the compare panel's error text and B/T badges, the `+N` overflow badge, the active toolbar buttons and the uncommitted row and its graph node are now drawn with the colors your theme defines. Git file status in particular now uses VS Code's own source-control colors, so a file marked modified here matches the same file in the Explorer.
- **Destructive buttons are readable on dark themes.** Delete branch, delete tag, remove worktree, drop commit, discard and force push all put white text on the theme's error color, which on dark themes is a light salmon — close to unreadable. They now use the editor background for the label, which is dark on dark themes and light on light ones.
- **The "Verified" and "Bad Signature" labels now match the tick and cross in the signature column.** They were separately chosen greens and reds, so the label and the glyph beside it could read as two different states.
- **Force push is now styled as the destructive action it is**, matching the other destructive confirmations, instead of having a one-off amber button.

## [5.9.0] - pre-release - 2026-08-08

### Added
- **Author avatars are now cached on disk and refreshed quietly in the background.** Previously every avatar the extension resolved was held only in memory, and that memory was thrown away on each window reload, repo switch and workspace change — so every restart re-spent GitHub's hourly request budget from zero, and most people simply never saw an avatar at all. Avatars are now cached per author email (an avatar belongs to a GitHub account, so resolving someone in one repository serves every other), stored on disk, and reused for 30 days by default. A stale entry keeps displaying while it refreshes behind the picture already on screen, so avatars never blank out. Nothing is ever written off: an email that could not be resolved — including one whose owner has no GitHub account yet — is simply retried on its next refresh cycle, which bounds the worst case at roughly (number of authors ÷ refresh days) requests per day.
- **A new "Avatars" section in the View popover, with a one-click GitHub sign-in.** Without signing in, GitHub allows 60 avatar lookups per hour *per network address* — a limit shared by everyone behind the same office network or VPN, which is why it ran out almost immediately for teams. The new section explains this and offers **Allow avatar lookup**, which signs in to GitHub and raises the limit to 5,000 per hour for that user alone. The sign-in is used only to look up avatars. Once connected the section shows the account and offers **Remove token** to stop using it. While avatar lookups are unauthorized, a settings gear also appears next to the **Author** column header as a shortcut into this section.
- **Avatars resolve correctly in repositories with local, unpushed commits.** GitHub can only answer questions about commits that have been pushed, and the newest rows in the graph are usually the ones that have not been — so looking an author up by their most recent commit tends to fail in exactly the repository you are working in. Each author is now looked up by their oldest commit in view first, falling back to their newest, and a commit GitHub does not recognise counts against the commit rather than the author.
- **New `speedyGit.avatars.refreshDays` setting** (default 30, range 1–365), adjustable from the Avatars section or VS Code settings. Expiry is computed when the cache is read rather than stored per entry, so lowering the value takes effect immediately on everything already cached. A longer window does not mean out-of-date pictures: GitHub's avatar image URLs are stable, so a changed profile picture appears right away regardless of this setting.

- **A "Clear all cached avatars" button** in the Avatars section. Forgets every cached avatar, empties the refresh queue and reloads, so avatars disappear and are looked up again from scratch.

### Changed
- **The View button now opens a centred dialog rather than a popover anchored to the toolbar.** Columns are on the left and Avatars on the right, so neither half is tall enough to need scrolling. On narrow panels the two stack.
- **Avatar lookups no longer happen on the commit-load path.** Loading a batch of commits used to fire one GitHub request per unique author address and wait on them, which on a repository with many contributors could exhaust the hourly limit in a single load. Loading a batch now only reads the cache and posts what it already has; anything missing or stale is handed to a background queue that trickles through it one lookup at a time. The queue runs in the extension host — a separate process from the graph — so it cannot affect scrolling or rendering, and it resolves visible gaps before merely-stale pictures, newest commits first. Results are delivered in batches rather than one message per avatar. When GitHub reports the limit is spent, the queue pauses until it resets instead of retrying, and the record it was working on keeps its full retry budget.

## [5.8.2] - 2026-08-05

### Fixed
- **Rebase, cherry-pick, revert and Drop Commit no longer refuse work that Git itself accepts.** These actions were gated behind a check that called the working tree "dirty" if it contained anything at all — including untracked files Git does not care about. A repository whose only change was an untracked folder could not be rebased, with the message "Working tree has uncommitted changes", even though `git rebase` runs happily in that state. Cherry-pick and revert were stricter still: Git allows both when your local edits touch different files than the patch does, but any local change at all blocked them here. Opening the interactive rebase dialog was blocked too, though listing commits only reads history. Each action now runs and lets Git apply its own rule, and when Git does refuse, its message is shown as-is — naming the exact files in the way, instead of a generic sentence. Removing a worktree still asks for **force** when it contains modified or untracked files, because that is Git's own rule there; its message now says so.
- **Reverting with a custom message no longer sweeps your staged work into the revert commit.** That mode stages the reverse patch and then commits, so anything you had already staged went in with it, under the revert's message. Git refuses every other commit-producing revert while the index is dirty; this one now does the same and says why.
- **Starting a rebase while another rebase, cherry-pick, revert or merge is unfinished is refused up front**, instead of failing deep inside Git and being reported as a fresh conflict. An interactive rebase in that state used to take over the paused rebase's scratch files, which broke its reword and squash messages on **Continue**.
- **Diffs for uncommitted and staged files now compare against the real HEAD.** The left-hand side was taken from the newest row of the graph, which is only HEAD by coincidence — on a detached checkout, or after a reset with a stash left behind, it could be a different commit entirely.
- **Stashes no longer disappear when the branch they were taken from is rebased.** A stash is drawn against the commit it was taken on top of, and that commit is often held in place by nothing but the stash itself. Once the branch moved away — a rebase, a reset, an amend — and no branch, tag or remote-tracking branch still reached the old commit, it dropped out of the graph and took the stash and the whole original branch path with it. This was easy to mistake for the stash being lost, and it could appear to happen long after the rebase: the stash survived for as long as a remote-tracking branch still pointed at the old tip, then vanished the moment that branch was deleted. The commits stashes were taken on top of are now always part of the graph, so the original path and the stash stay visible for as long as the stash exists.

## [5.8.1] - 2026-07-29
- Just update version and publish as release version.

## [5.8.0] - pre-release - 2026-07-28

### Added
- **Commit actions are now reachable from branch and tag badges.** Right-clicking a branch, remote-branch, or tag badge used to open a menu with only ref actions, so the commit's own actions could be reached only by aiming at empty row space — and nothing on screen said so. Every badge menu now has a **Commit** group with the actions of the commit it sits on: checkout, cherry-pick, interactive rebase, revert, drop and reset, plus a **Create** group for creating a branch or tag there. Badges hidden behind the **+N** overflow badge get the same menu. Items the badge menu already covers better in ref form — compare, rebase onto, create worktree — aren't repeated.

### Fixed
- **"Drop Commit" no longer disappears while a filter is active.** Whether a commit could be dropped was judged against the commits currently *on screen*, so switching on an author or search filter broke the chain between the branch tip and the commit and quietly removed the item from every menu — including commits that were perfectly droppable. The decision is now made against the repository's history rather than the filtered view, so filtering changes what you see and never what you can do.
- **"Drop Commit" is no longer offered where dropping would flatten a merge.** A commit merged in from a side branch was treated as droppable, but dropping it replays the history above it and silently discards any merge commit along the way — the user asked to remove one commit and got a linearised branch. Drop is now offered only where the branch's history is linear from its tip down to the commit.
- **Branches whose names contain a slash are no longer mistaken for remote branches.** A local branch such as `alex/wip` or `jira/PROJ-123` was classified by guessing whether the part before the slash was a remote name, using a hardcoded list of prefixes (`feature`, `bugfix`, `test`, …). Any prefix outside that list turned a local branch into a phantom remote branch — and when it was the branch you had checked out, the extension no longer recognised it as current, so its badge menu offered Checkout, Merge into Current Branch, and Delete Branch for the branch you were already on. Branch names are now read from Git in fully-qualified form (`refs/heads/…` / `refs/remotes/…`), so local branches, remote branches, and remotes with any name are told apart exactly rather than by pattern. The same applies to commit decorations, so a remote that isn't called `origin`, `upstream`, or `fork` now shows its branches as remote branches instead of local ones, and to the "contained in" branch list in the commit tooltip, which could not tell a local `alex/wip` from `origin/alex/wip` and dropped any local branch whose name ended in `/HEAD`.

- **"Go to HEAD" is no longer cancelled by an unrelated background error.** Any failing request — a commit's details, a signature check — quietly ended a navigation that was still loading commits, so the button stopped spinning, the graph never moved, and the only message shown was about something else entirely. Failures are now matched to the navigation that caused them.

### Changed
- **"Go to HEAD" is now instant when the HEAD commit is already on screen.** Every click walked the entire history to compute HEAD's exact position, even when the row was a few lines away — on a large repository that meant a multi-second pause for a jump the extension could already make. It now confirms the on-screen HEAD with a single cheap lookup and scrolls straight to it; the full search still runs, as before, only when HEAD is genuinely outside the loaded commits.
- **`speedyGit.batchCommitSize` is now capped at 10000.** The setting had no upper bound, so a very large value made a single load ask Git for an unbounded number of commits — and, above 10000, made "Go to HEAD" fetch *smaller* batches than configured. Values above the cap are clamped.
- **Context menus are grouped by what each action acts on, and the groups are now named.** Menu items are organised into groups for the object they act on — the ref itself, the commit under it, the remote, the worktree, compare — and each group's name is printed on its separator line as a small caption. A badge menu opens with the ref it was opened from named in full (**Branch  my-feature**, **Tag  v1.2.0**), and the commit row menu names the commit, so a menu opened over a dense graph always says what it will act on. Previously a branch menu put checkout, merge, rename, push and fast-forward in one undifferentiated block, and the commit menu spread fifteen items across eight unnamed groups. The captions sit on the existing separator lines, so no menu got taller. Menus small enough to read at a glance (stash, author, date) are unchanged.
- **Clipboard actions moved into a single "Copy" submenu.** Copy Commit Hash, Copy Short Hash and Copy Commit Message were three rows at the bottom of every commit menu; they are now one row that opens on hover. Branch and tag badge menus fold Copy Branch Name / Copy Tag Name into the same submenu, so everything copyable from a row lives behind one entry.
- **Submenu items now show a chevron** and stay highlighted while their submenu is open. Nothing previously distinguished "Reset Current Branch to Here" — which opens a submenu — from an item that acts on click.
- **Long context menus now scroll instead of running off the screen.** A branch badge's menu can reach around twenty items, which did not fit in a short editor window — the bottom of the menu was simply unreachable. Menus are now capped to the space actually available between where you clicked and the window edge, and scroll with the wheel or the arrow keys, using a scrollbar styled to match the editor's own. Menus also keep a small gap from the window edge instead of sitting flush against it.
- **Menu rows are slightly more compact** (28px instead of 32px), closer to VS Code's own menus, so fewer menus need to scroll at all.
- **"Discard All Unstaged Changes" is now styled as a destructive action**, matching Drop Stash and Delete Branch. It was the last irreversible item still shown as an ordinary menu entry.
- **"Drop Commit" and "Reset Current Branch to Here" are now styled as destructive actions too**, in the same red as Delete Branch. Inside the reset submenu only **Hard (discard all)** is coloured — soft and mixed keep your work in the working tree, so marking them as destructive would have diluted the warning where it matters.

## [5.7.2] - 2026-07-24

### Fixed
- **Remote actions are disabled when no remotes are configured.** Fetch is now disabled and has no effect without a configured remote. Push, pull, fast-forward, and Push Tag actions remain visible in context menus but are disabled until a remote is available.
- **Fresh repositories now open without an error.** Repositories created with `git init` and no commits now show an empty graph, while uncommitted files are displayed in the Uncommitted Changes node as expected.

## [5.7.1] - 2026-07-23

### Fixed
- **The Uncommitted Changes node no longer draws a wrong connection line when HEAD's commit isn't loaded yet.** With a checkout far down the history — for example a detached HEAD on an old commit — HEAD's commit can be outside the currently loaded batch. The Uncommitted Changes node then incorrectly connected itself to the newest loaded commit, drawing a line to an unrelated branch tip. It now stands alone with no line — the same behavior as a commit whose parent isn't loaded — and the connection appears automatically once enough history is loaded to include HEAD's commit. The commit details panel for uncommitted changes likewise no longer reports the wrong parent in this situation.

## [5.7.0] - 2026-07-22

### Added
- **"Help & Feedback" toolbar button.** A new **Help** button at the right end of the toolbar (next to Settings) opens a dialog that points you at everything you might need: reporting a bug or requesting a feature, the documentation and source, the changelog, and the Marketplace listing. Everything is funnelled to GitHub Issues — the issues URL is shown in full so it can be read and copied with one click, as well as opened directly in your browser. The dialog also shows the running extension version, so it can be quoted in a bug report without hunting through the Extensions view.

## [5.6.1] - 2026-07-20

### Fixed
- **Clicking a commit no longer leaves the row hidden behind the bottom details panel.** When the commit details panel is positioned at the bottom, opening it by clicking a commit near the bottom of the graph could cover the very row that was clicked, since the panel only appears once the commit's details have loaded. The graph now scrolls just enough to keep the clicked row visible directly above the panel — including when moving the panel from the right to the bottom while a low row is selected. Rows that are already fully visible are left alone, so there's no unnecessary scrolling.

## [5.6.0] - 2026-07-19

### Added
- **"Go to HEAD" toolbar button.** A new **HEAD** button (next to Fetch, with its own separator) jumps the graph straight to the commit you have checked out — no more hunting for the small HEAD indicator when your checkout is far down the history. Clicking it selects the HEAD row, scrolls it to the center of the view, and briefly flashes the row so it's easy to spot. If the commit details panel is already open it switches to the HEAD commit; navigation never opens or closes the panel on its own. It works even when HEAD is thousands of commits deep and not loaded yet: the extension locates HEAD's exact position in the history and loads commits up to it in large targeted batches instead of paging through one batch at a time. Detached HEAD checkouts are supported, and clear messages explain the cases where HEAD can't be shown — when it's excluded by the current branch or date filter, hidden by an author or search filter, or the repository has no commits yet. The button shows a busy state while locating/loading and is safe to use alongside refreshes, repo switches, and background loading.

## [5.5.1] - 2026-07-14

### Internal
- Expanded anonymous, aggregate-only telemetry to cover user selections in the Author, Branch, Commit, and Date context menus, so context-menu feature usage is recorded consistently. No repository or user content is collected.

## [5.5.0] - pre-release - 2026-07-13

### Added
- **Anonymous, aggregate-only usage telemetry.** Speedy Git can now report which user-initiated Git operations and selected UI features are used, whether operations succeed, standardized error codes, dialog outcomes, and coarse performance measurements. Events use fixed identifiers only and never include repository content or values entered by the user.
- **Independent telemetry opt-out.** The new `speedyGit.telemetry.enabled` setting works alongside VS Code's global telemetry preference. Both must allow telemetry; turning either one off stops collection immediately without a restart.
- **Passive telemetry visibility.** The **Speedy Git Telemetry** output channel records the current enabled/disabled status and every event sent. A machine-readable `telemetry.json` manifest documents the exact event schema.

### Privacy
- Telemetry never collects repository or workspace names and paths, remote URLs, branch/tag/stash/worktree names, commit hashes/messages/diffs, author details, Git configuration, file names, raw Git output, exception messages or stack traces, search/filter values, or anything typed into an input. Commit counts are reported only in coarse buckets.
- Development, test, and debug builds, plus builds without a telemetry destination, use an inert no-op implementation. Telemetry is fire-and-forget, failures are swallowed, and no telemetry prompts or notifications are shown.

### Internal
- Added a single backend `TelemetryService` funnel using `@vscode/extension-telemetry`, operation tracking middleware in `WebviewMessageRouter`, and a validated one-way webview telemetry RPC. Shared closed catalogs in `shared/telemetry.ts` prevent free-form event properties from leaving the extension.
- Added focused coverage for consent gates, catalog validation, operation outcomes, one-shot session events, error sanitization, and invalid webview payload rejection. Telemetry disclosure is consolidated in the README.

## [5.4.2] - 2026-07-09

### Fixed
- **A merge commit's line no longer overlaps another branch's line on the way to their shared parent.** When a merge commit's first parent was a commit that another branch already connected to from above (e.g. the main line running straight down to it), the merge's connection bent into the parent's column immediately below the merge node and rode down that column — drawing its differently-colored line directly on top of the other branch's line for the whole span. The lane bookkeeping even reserved the merge's own column for the line, so an empty column was held open while the line was drawn in the wrong one. Such connections now stay in the merge's own column and only bend into the parent at the parent's row — the same style regular branch lines already use — so every line keeps its own column and no two different-colored lines are drawn on top of each other. Merge lines to a *secondary* parent are unchanged: they still bend at the merge row and join the feature branch's own line.

## [5.4.1] - 2026-07-06

### Added
- **"Select all Local Branches" option in the branch filter.** The branch filter dropdown now has a **Select all Local Branches** option directly below **All Branches**. Clicking it selects every local branch in one go — purely additively: local branches you already selected stay selected, remote branch selections are untouched, and clicking it again never deselects anything (when all local branches are already selected it's a no-op). Handy for quickly focusing the graph on all local work while ignoring remote-only branches.

## [5.4.0] - 2026-07-04

### Changed
- **Graph connection lines are now smooth rounded curves.** Lines that change lanes — branch splits and merges — were previously drawn as diagonals with hard corners, and visibly kinked where they crossed from one commit row into the next. They are now drawn as rounded elbows, the style used by tools like GitKraken and Fork: lines leave and enter a commit node horizontally at its side, turn with a smooth rounded corner, and cross every row boundary perfectly vertically, so connections join seamlessly across rows. Merges that span several lanes get a clean horizontal run instead of a flattened diagonal, branch lines no longer pile into the top of the node, dotted hidden-history lines keep their dashes through the curve, and lines now stop at the edge of the larger HEAD ring instead of poking inside it. The graph's topology, colors, and rendering performance are unchanged — only the line geometry is different.

## [5.3.0] - 2026-07-04

### Added
- **Toolbar buttons now show text labels.** Each toolbar icon button (Filter, Search, Compare, Worktrees, Refresh, Fetch, View, Remote, Settings) now shows a small text label under its icon, making the toolbar easier to learn for new users while keeping the buttons compact. Labels are on by default and can be turned off with the new `speedyGit.toolbar.showLabels` setting, or by right-clicking any toolbar button and choosing **Hide Labels** — the right-click menu toggles all labels at once and persists the choice.
- **The Remote button can be hidden.** The new `speedyGit.toolbar.showRemoteButton` setting (on by default) hides the Remote (Manage Remotes) button entirely for users who don't need remote management in the toolbar. It can also be toggled by right-clicking one of the right-aligned toolbar buttons (View, Remote, Settings) and choosing **Hide Remote Button** / **Show Remote Button** — the View and Settings buttons keep the item while Remote is hidden, so it's always one right-click away from coming back.

## [5.2.2] - 2026-07-03

### Fixed
- **Fast-forwarding the currently checked-out branch no longer fails.** Right-clicking a remote branch badge and choosing **"Fast-forward Local Branch from Remote"** while that branch was checked out ran `git fetch <remote> <branch>:<branch>`, which git refuses on the current branch, surfacing a raw git error. The dialog now detects this case and performs a `git pull <remote> <branch>` instead — the message explains that the branch is checked out so a pull will run, the confirm button reads **Pull**, and the command preview shows the pull command. Fast-forwarding any other branch is unchanged.
- **The checked-out branch badge no longer gets bumped out of first place by a worktree branch.** When a commit had both the checked-out branch and a branch checked out in a linked worktree (e.g. `dev` checked out here, `dev2` checked out in a worktree), the worktree-badge prioritization added in 5.1.0 always moved the worktree branch's badge to the front, ahead of the branch you were actually on. The checked-out branch's badge now always stays first, immediately after the HEAD indicator; worktree-branch prioritization still applies to the remaining badges.

## [5.2.1] - 2026-07-02

### Changed
- **Branch and remote names are now validated as you type, like tag names.** The Create Tag dialog's live git refname validation (introduced in 5.2.0) now also covers every other dialog that creates or renames a ref: **Create Branch**, **Rename Branch**, the new-branch name in **Create Worktree**, and the remote name in **Manage Remotes**. Invalid names (spaces, `..`, `~`, `^`, `:`, a trailing `.lock`, a leading `-`, etc.) show a specific error under the input and disable the confirm button, instead of letting the operation run and surfacing a raw git error afterwards. Branch names also reject the reserved name `HEAD`.

### Internal
- Generalized the shared tag-name validator into a ref-name validator with tag/branch/remote wrappers, and applied the same full refname rules to the backend creation paths (`git branch`, `git branch -m`, `git worktree add -b`, `git remote add`) for defense in depth.

## [5.2.0] - 2026-07-01

### Added
- **Tag badges now show useful metadata in their tooltip.** Hovering a tag badge can now show whether it is annotated or lightweight, plus the annotated tag message, tagger, and tag date when available. The metadata is read locally from `refs/tags` in one deferred git call and cached in the webview, so hovering tags does not run git or touch the network.
- **Create Tag can create and push in one flow.** The Create Tag dialog now has an **"Also push to remote"** checkbox, enabled by default when a remote exists, plus an opt-in **Force** checkbox for overwriting a diverged remote tag. The command preview shows the chained create-and-push command before confirmation.
- **Tag deletion can also delete from the remote.** Deleting a tag now opens a dialog with an **"Also delete from remote"** checkbox, enabled by default when a remote exists, and a command preview for the local and remote delete commands. If the remote tag is already missing, the remote delete is treated as a benign no-op after the local tag is removed.
- **Standalone Push Tag now supports force.** The Push Tag action now opens a confirmation dialog with an opt-in **Force** checkbox and command preview, so remote tag overwrite intent is explicit before running `git push --force refs/tags/<tag>`.

### Changed
- **Signature column settings now warn about CPU cost.** The column settings popover now warns that Signature checks run in the background and can use high CPU in large repositories, making the tradeoff clear before enabling the hidden-by-default Signature column.

### Internal
- Added stricter shared tag-name validation, extended tag RPC payloads for push/delete/force options, added tag metadata loading through deferred repo data, and covered the new service, parser, handler, and command-preview behavior with focused tests.

## [5.1.4] - 2026-06-28

### Fixed
- **The commit table can no longer collapse to a graph-only view.** In Table mode, if a repository's saved layout had a Graph column wider than the current pane, the Graph column filled the entire visible width and pushed every other column — Hash, Message, Author, Date, and their header labels — past the table's clipped right edge, where they couldn't be reached (Table mode has no horizontal scrollbar). The list appeared to show only the Graph column, even though clicking a commit still opened its details normally. Because column widths are stored per repository, a single affected repo showed this while every other repo looked fine. The Graph column now shrinks as a last resort — only when every other column is already at its minimum width and the table still overflows — so the other columns always stay visible. Existing layouts self-correct on load (no reset needed); previously the only workaround was **"Reset column widths to defaults"**.

## [5.1.3] - 2026-06-27

### Performance
- **Fast scrolling no longer leaves blank rows.** Flicking through history quickly — especially with a high-resolution, free-spinning mouse wheel (e.g. Logitech MX Master) — could outrun rendering and leave rows blank until scrolling stopped. The cause, present since the very first release, was that every visible commit row eagerly built its entire right-click context menu up front — including all of its dialogs and live store subscriptions — which made each row far too expensive to render fast enough to keep pace with a quick scroll. Context menus are now built lazily, only when you actually right-click a row, so rows render dramatically cheaper and the graph stays filled while scrolling at any speed. As a bonus, this also cuts re-render work on filtering and refresh, since visible rows no longer each carry their menu's store subscriptions.

## [5.1.2] - 2026-06-26

### Fixed
- **Long toast notifications no longer overflow off-screen.** Error/success notifications that contained long, unbreakable tokens (e.g. file paths or URLs in a merge-conflict message) could blow past the notification box and run off the right edge of the view. The message now wraps within the box, preserves its line breaks, and scrolls vertically when very long.

### Performance
- **Signature column verifies much faster and fills in row-by-row.** On large repositories the Signature column previously verified commits one at a time and only revealed a whole batch (~50 rows) at once after a long pause, so on a slower machine the column could appear stuck for 10–30 seconds at a time and take minutes to finish. Verification now runs several commits in parallel (scaled to your CPU cores, visible rows first) and streams each verdict to the column as it resolves, so glyphs appear progressively, row-by-row, and the whole repository completes far sooner.

## [5.1.1] - 2026-06-23

### Changed
- **"Verifying" spinner in the Signature column.** A commit that is known to be signed but whose verification verdict hasn't returned yet now shows a brief spinner in its Signature column cell instead of a blank cell, so a signed-but-not-yet-verified commit is no longer momentarily mistaken for an unsigned one. The spinner resolves to the appropriate glyph as soon as the async verdict lands.

## [5.1.0] - 2026-06-11

### Added
- **Copy `.env` files into a new worktree.** The Create Worktree dialog has a new opt-in checkbox, **"Copy .env files into the new worktree"**. Because `git worktree add` only checks out tracked files, gitignored secrets like `.env` and `.env.local` never appear in a new worktree and normally have to be copied by hand — this does it for you. The checkbox is unchecked by default and only enabled when gitignored `.env*` files actually exist, listing the files that will be copied; otherwise it's disabled with a hint (`no .env* file found` / `no .env* file is git-ignored`).
  - **Detection uses `git check-ignore`** (not `.gitignore` text parsing), so it correctly respects patterns, negations, nested `.gitignore` files, and global excludes.
  - **Security guard:** files are re-validated against the *new* worktree's branch before copying — any `.env*` file the target branch does **not** git-ignore is skipped (so a copied secret can never land as an untracked, commit-eligible file), and the dialog reports which files were left out and why.

### Documentation
- **Clearer signature-verification help.** Rewrote `docs/signing-verification.md` for readability: split the per-state and glyph reference into clean tables, reorganized SSH/GPG setup into numbered steps with `Bash`/`PowerShell` variants, and added a note that local verification requires `gpg` or OpenSSH 8.1+ (`ssh-keygen`) on your `PATH`.

## [5.0.4] - 2026-06-11

### Changed
- **Clearer worktree panel badge.** The badge marking the main worktree in the Worktree panel now reads **`main worktree`** instead of just `main`, making it less likely to be mistaken for the `main` branch.

## [5.0.3] - 2026-06-10

### Added
- **Date format shortcut in the commit table.** The Date column header now has a small gear icon — clicking it opens VS Code settings filtered directly to the **Speedy Git: Date Format** and **Date Format Custom** settings, so you can adjust how commit dates display without hunting through the full settings list.

### Internal
- Extended the `openSettings` RPC with an optional `query` so settings can be deep-linked to specific settings; extracted a shared `HeaderIconButton` for the commit table header's icon buttons.

## [5.0.2] - 2026-06-09

### Fixed
- **GitHub author avatars now load far more reliably.** Avatars no longer get stuck blank with no way to recover. Several issues were addressed:
  - Avatars for commits authored with a GitHub no-reply email now resolve instantly and offline, with no API call and no rate-limit cost.
  - Failed avatar lookups are now cached briefly, so a refresh, fetch, or pull no longer keeps re-spending the GitHub rate limit on the same unresolved authors — which previously left avatars stuck blank until the hourly reset.
  - When signed in to GitHub in VS Code, avatar lookups now use your session automatically, raising the rate limit from 60 to 5000 requests/hour.
  - The Output log now reports how many avatars resolved and warns, with guidance, when the unauthenticated rate limit is the reason avatars are missing.

### Internal
- Reworked `GitHubAvatarService`: optional authenticated requests, offline no-reply-email resolution, positive/negative TTL caching, and a single rate-limit policy shared by the fetch gate and the user-facing warning.
- Avatar-service initialization in `RepoDataLoader` now coalesces concurrent loads onto one attempt and retries after a transient or early failure (e.g. once `origin` is added), instead of latching off for the session.

## [5.0.1] - 2026-06-08
- Put v5.0.0 to release

## [5.0.0] - pre-release - 2026-06-07

### Added
- **Git worktrees** — keep several branches checked out side-by-side, each in its own folder and IDE window, without disturbing your main working tree.
  - **Create worktree…** from the right-click menu of any branch, commit, or tag. The dialog pre-fills the source ref and a suggested target folder, shows a live preview of the exact `git worktree add …` command, and opens the new worktree in a new IDE window. Branches already checked out elsewhere default to "create a new branch" mode (git forbids one branch in two worktrees), and remote-only branch badges create a local tracking branch named after the remote branch.
  - **Worktree panel** lists every worktree for the repository — folder path, branch (or detached), short HEAD, and which is the main worktree — with **Open in new window** and **Remove worktree…** actions. The main worktree is marked and cannot be removed.
  - **Prune** button removes stale worktree records, showing a confirmation that lists the entries to be pruned before running.
  - **Remove worktree…** optionally deletes the worktree's branch alongside the worktree folder.
- **At-a-glance worktree indicators in the graph** (Phase 2): branch-linked worktrees now show a worktree icon **inside the branch badge** (with the worktree path in its tooltip), and branchless worktrees render a dedicated **`detached {folder}`** badge — collapsing to `detached ×N` when several share the same commit. Branches with a linked worktree are prioritized into the visible ref slots so the indicator never hides behind the overflow badge. All worktree actions live in the right-click menu, grouped together and separated from unrelated actions.

### Changed
- The old low-contrast worktree popover badge (the unlabeled icon wedged between the branch badge and commit message) has been **removed** in favor of the new in-badge icon and `detached` badges. Worktree actions moved entirely to the established right-click model used by every other ref.
- The Worktree panel gained a **manual refresh** button next to Prune (reloads records without a full graph reload) and **zebra-striped rows** for easier scanning of multi-worktree lists. Refresh and Prune are disabled while a worktree-list request is in flight.

### Internal
- Refactored the backend webview host: `WebviewProvider` is now a thin compatibility facade, with panel lifecycle, runtime state, repo-bound git service registry, persisted UI state, repo data loading, refresh coordination, VS Code editor commands, operation guards, and typed RPC routing split into focused `src/webview/` modules.
- RPC handling is now registered through an exhaustive typed handler map grouped by feature area, so adding a new request type fails TypeScript until a handler is wired. Handlers resolve repo-bound git services from `GitServiceRegistry` at request time to avoid stale service references after repo and submodule navigation.
- Added focused unit coverage for the extracted webview modules, including persistence healing, auto-refresh deferral, initial/deferred data loading, stale branch-filter cleanup, commit fingerprint optimization, panel/editor command wiring, operation-in-progress checks, router dispatch, and selected handler behavior.

## [4.4.1] - 2026-06-04

### Performance
- Opening the graph in parent repos with many submodules is now substantially lighter. The initial graph render now waits only for commits and branches; uncommitted-change details, remotes, worktrees, stashes, operation state, submodule selector data, and avatars hydrate afterward in the background.
- The author list for the Filter panel is now loaded on demand when the Filter panel opens instead of during graph startup. This avoids an unbounded author-history scan on every open.
- Parent-repo uncommitted status now uses `git status --ignore-submodules=dirty`, so dirty submodule working trees do not force a parent status walk across every submodule.
- Submodule selector data is now read from `.gitmodules` plus local initialization checks instead of `git submodule status`, avoiding the expensive per-submodule status pass during graph open.

### Fixed
- Repo and submodule switches now clear stale deferred repo data while normal refreshes retain the previous hydrated data until background updates arrive, avoiding brief UI flicker during refresh.

## [4.4.0] - 2026-06-04

### Added
- The **Commit Details** panel now shows each commit's full signature state — Verified, Bad Signature, Signed (key not trusted / key missing / expired or revoked), Signed-not-verified-locally, or No signature — along with the signer, key id, fingerprint, and signature format (SSH or GPG). Verification uses your local git only; no host API is ever called.
- New optional **Signature** history-table column (hidden by default). When enabled it shows a compact glyph per commit — verified, problem, or "signed but cannot verify" — with a blank cell for unsigned commits. It resizes, reorders, hides, and persists like every other column.
- A **help affordance** next to the signature display and the Signature column header opens bundled, offline setup documentation covering SSH allowed-signers setup, importing and trusting GitHub's GPG key, the meaning of each state, and why a commit GitHub calls "Verified" may not verify locally until your trust stores are configured.

### Changed
- Signature verification states are now modeled as a single flat 7-state enum, replacing the previous good/bad/unknown/none model plus a separate "verification unavailable" flag.

### Fixed
- An SSH-signed commit on a machine with no `gpg.ssh.allowedSignersFile` is now reported as **Signed, not verified locally** instead of **unsigned**. Signature presence is detected from the commit object itself, independently of git's verification verdict, so a signed commit is never mislabeled as unsigned.
- Signature glyphs now populate on their own when the working tree has uncommitted changes. Previously the synthetic "uncommitted" (and stash) rows were sent for verification, which raised an "Invalid commit hash: UNCOMMITTED" error and left the visible signed commits blank until each row was clicked. Those non-commit rows are now skipped.
- A single unverifiable or unknown commit no longer blanks the glyphs for the rest of the visible rows; signature lookups are resilient and skip only the affected commit.

### Performance
- All signature work is excluded from the default history load — keeping the Signature column hidden incurs zero signature cost. When enabled, verification runs asynchronously and viewport-first (visible rows first), is cached per commit hash, and never re-runs during scrolling, so scrolling stays as responsive as with the column hidden.
- Cached signature results now survive a history refresh (e.g. an auto-refresh after saving a file). Glyphs no longer blank out and re-verify on every refresh; only brand-new commits are verified, while already-seen commits resolve instantly from cache.

## [4.3.4] - 2026-06-03

### Fixed
- The **Checkout Commit** confirmation dialog now shows the developer command preview (`git checkout <hash>`), matching the Checkout Branch dialog and every other operation dialog. Previously the dialog confirmed a detached-HEAD checkout without previewing the underlying git command.

## [4.3.3] - 2026-05-27

### Added
- New **Speedy Git: Status Bar Text** setting (`speedyGit.statusBarText`) for choosing the label of the status bar item. Two options: `Icon + text` (default — shows `$(zap) Speedy Git`) and `Icon only` (shows just `$(zap)`). The choice applies immediately on save with no reload.

### Fixed
- Default git graph no longer surfaces tool-owned refs (e.g., Jujutsu's `refs/jj/keep/*`, notes, replace refs, Gerrit refs) as side branches with blank commit messages. The default commit and author queries now list `HEAD`, branches, remotes, and tags explicitly instead of using `git log --all`, so only refs the extension actually models are traversed. `HEAD` is included explicitly so detached checkouts remain visible even when no branch or tag names the checked-out commit. Stashes continue to be fetched separately via `GitStashService` and injected into the graph.
- Ref-decoration parsing now classifies fully-qualified refs strictly by namespace — `refs/heads/*` → branch, `refs/remotes/*` → remote, `refs/tags/*` → tag, `refs/stash` → stash — and ignores anything else. Previously, unknown fully-qualified refs that slipped into a decoration line could be misclassified as local branches, exposing branch-only right-click actions on refs that are not branches.
- Commit Details panel author badge is now readable across light, dark, and high-contrast themes. The badge inside the Commit Details panel previously used `--vscode-badge-foreground` against the panel background, producing low contrast in some themes. It now inherits the surrounding text color and drops the badge-coloured border, while the same `AuthorBadge` component continues to render with full badge styling in the filter panel.

### Internal
- `AuthorBadge` accepts two new optional props — `inheritTextColor` (default `false`) and `showBorder` (default `true`) — so the same component can render either as a standalone badge (filter panel, default) or as inline text inside a metadata row (Commit Details panel).
- `ExtensionController` now treats the status bar text setting independently from webview settings: changes to `speedyGit.statusBarText` only refresh the status bar item, while changes to webview-visible settings (`graphColors`, `dateFormat`, `dateFormatCustom`, `showRemoteBranches`, `showTags`, `batchCommitSize`, `overScan`) re-send `userSettings` to the webview. Renamed the predicate to `didSpeedyGitWebviewSettingsChange` to reflect the narrower scope, and added `overScan` to the watched list so virtual-scroll overscan changes propagate without a graph refresh.
- Added `parseQualifiedRef(refName)` helper in `gitParsers.ts` plus regression tests covering each accepted namespace and the rejection of unrecognized ones. `GitLogService.test.ts` extended to assert the new explicit ref-set arguments on the default log and `getAuthors` queries.

### Credits
- Graph ref-namespace hardening contributed by [@singularitti](https://github.com/singularitti) in [#130](https://github.com/onlineeric/speedy-git-ext/pull/130), status bar text setting in [#131](https://github.com/onlineeric/speedy-git-ext/pull/131), and Commit Details author badge theme fix in [#132](https://github.com/onlineeric/speedy-git-ext/pull/132). Third, fourth, and fifth contributions in a row — thank you!

## [4.3.2] - 2026-05-25

### Fixed
- Table view: dragging the separator between **Message** and the column to its right (default: **Author**) no longer makes the Message column silently absorb the motion. Previously, each pointer move was applied on top of the latest layout — so the inverted delta meant for the right neighbour also shrank Message, leaving Message visibly smaller after a brief drag even though Message has no draggable preferred width. The pointer-down handler now snapshots the effective widths of every visible column into a fixed baseline (`materializeCommitTableEffectiveWidths`), and each pointer move computes the new widths from that snapshot using a single shared `resizeCommitTableColumnPair` helper. Message stays put; only the two columns adjacent to the dragged separator change.
- Table view: a column can no longer be dragged so wide that its neighbours collapse below their minimum widths, which previously produced an "unrecoverable" layout where the only way out was to reset the layout entirely. Both during drag and at load time, each `preferredWidth` is now clamped against a per-column ceiling defined as `containerWidth − Σ(other visible columns' min widths)`. At load time the backend applies the same ceiling against an assumed 4000 px container, healing any oversized values that may have been persisted by older builds.

### Added
- "Reset column widths to defaults" item in the table-view settings popover (shown only when the commit list is in table mode). Restores every column's `preferredWidth` to its factory default in one click, without touching column order or visibility. Renders as a full-width text button under the column list, separated by a divider so it cannot be confused with a column toggle.

### Internal
- Added `resizeCommitTableColumnPair({ layout, leftColumnId, rightColumnId, leftStartWidth, rightStartWidth, deltaX })` to `commitTableLayout.ts` — a pure helper that clamps `deltaX` against both neighbours' minimum widths and returns a new layout with the two columns adjusted symmetrically. Unit-tested across fixed-baseline non-accumulation, Message-doesn't-absorb-the-delta, growth via an oversized neighbour, and clamping at both the left and right column minimums.
- Added `computeColumnMaxWidth(columns, columnId, containerWidth)` — derives the per-column ceiling used while dragging so the resize session knows the upper bound at pointer-down time. Mirrored on the backend via a `HEALING_ASSUMED_CONTAINER_WIDTH = 4000` constant when validating persisted layouts.
- Added `materializeCommitTableEffectiveWidths(layout, resolvedColumns)` — produces a new layout where every column's `preferredWidth` equals its current `effectiveWidth` (clamped to its minimum, rounded to an integer). Used as the fixed baseline for paired resizing so accumulated pointer moves cannot drift the layout.
- Moved `COMMIT_TABLE_MIN_WIDTHS` from `webview-ui/src/utils/commitTableLayout.ts` into `shared/types.ts` so the backend `validateCommitTableLayout` healing logic and the frontend resize logic share one source of truth. The webview util re-exports the symbol so existing imports continue to work unchanged.
- Extracted `healPersistedColumnWidth(columnId, rawWidth)` helper in `WebviewProvider.ts` to flatten the nested `Math.min`/`Math.max` clamping previously inlined inside `validateCommitTableLayout`. `computeHealingMaxWidth` now reads from a precomputed `SUM_OF_ALL_MIN_WIDTHS` constant instead of re-walking the per-column map on every call.
- Added unit tests for `computeColumnMaxWidth` (correct ceiling, fallback to column min when the container is too small, consistency with `resolveCommitTableLayout` after growing a column to the ceiling) and `materializeCommitTableEffectiveWidths` (captures surplus message width, immutability of the input, fractional rounding, and the min-width clamp on pathological inputs).
- Added unit tests for the backend healing path in `WebviewProvider.test.ts` covering: oversized persisted widths clamped to the healing ceiling, sub-minimum values raised to the minimum, fractional widths rounded, reasonable widths preserved unchanged, and `NaN` values falling back to the default.
- Fixed unrelated minor spacing inconsistency on the **Reset** item inside the view-mode popover so it visually aligns with the other items in the same list.

### Credits
- Column resize safety fixes (paired-baseline resize and per-column max-width clamping) and the "Reset column widths to defaults" action contributed by [@singularitti](https://github.com/singularitti) in [#128](https://github.com/onlineeric/speedy-git-ext/pull/128). Thank you for the second contribution!

## [4.3.1] - 2026-05-24

### Fixed
- Table view: the separator between the **Message** column and the column to its right (default: **Author**) is now an active drag handle. Previously, dragging it produced no visible change because the handler targeted the Message column, which absorbs surplus container width and therefore cannot be resized by adjusting its own preferred width. The handler now targets the *next* column with an inverted delta, so the dragged boundary follows the cursor. The same logic cascades to every separator at or after Message (e.g., **Author │ Date**), so all interior boundaries are now independently draggable. Particularly noticeable on macOS, where the rightmost handle previously sat awkwardly against the VS Code window edge.
- Accessibility: the `aria-label` and `title` on each separator button now name the column actually being resized, not the column the button sits inside. After the resize-target change, the button inside the Message cell was announcing "Resize Message column" while the drag actually resized Author — confusing for screen-reader users and anyone relying on the tooltip.

### Changed
- Table view: the **Date** column is now left-aligned, matching the alignment of the Author and Message columns. Previously it was right-aligned.

### Internal
- Extracted `resolveResizeTarget(columns, index)` from `CommitTableHeader.tsx` into the shared `commitTableLayout.ts` utility module so the Message-column carve-out logic lives in exactly one place; the separator label, double-click handler, and pointer-down handler all derive from the same call and cannot drift apart.
- Added unit tests for `resolveResizeTarget` covering the carve-out across four layouts: default order (graph, hash, message, author, date), Message hidden, Message reordered to the last position, and Message reordered to second position. Each layout asserts the target column and `isReverse` value for every separator index.

### Credits
- Column resize behavior fix and date column left-alignment contributed by [@singularitti](https://github.com/singularitti) in [#126](https://github.com/onlineeric/speedy-git-ext/pull/126). First external contribution — thank you!

## [4.3.0] - 2026-05-22

### Added
- **Revert Commit** now opens a dialog with three revert modes — **Commit now**, **Stage only**, and **Edit message** — replacing the previous direct-action menu item. The mode selector uses radio buttons (Cherry-Pick dialog conventions) and each label shows the equivalent git flag (`--no-edit`, `--no-commit`, or "(no flag; opens editor natively)") in a muted monospaced style next to the description.
- **Commit now** mode preserves today's behavior: creates a new revert commit on the current branch with git's default revert message. Conflicts continue to set `REVERT_HEAD` and surface the existing **Continue Revert** / **Abort Revert** context menu items for recovery.
- **Stage only** mode applies the inverse of the selected commit to the working tree and index without creating a commit, so the changes can be reviewed, combined with other edits, or amended into another commit via the Source Control panel. Conflicts in this mode do **not** enter revert-in-progress state — users resolve them in the Source Control panel and commit manually.
- **Edit message** mode opens a multi-line text area pre-filled with git's standard default revert message (`Revert "<subject>"`, blank line, `This reverts commit <full-hash>.`) and creates the revert commit with exactly the text the user typed. Confirm is disabled while the message is empty or whitespace-only; if the inverse changes turn out to be empty, the typed message is offered back so it can be retried or copied rather than silently lost.
- Live single-line command preview at the bottom of the dialog updates as the mode (and, for merge commits, the mainline parent) changes — `git revert --no-edit [-m N] <hash>` for Commit now, `git revert --no-commit [-m N] <hash>` for Stage only, and the canonical `git revert [-m N] <hash>` for Edit message. The preview is selectable and has a Copy button.
- Merge-commit revert is now handled inside the same dialog: the mainline-parent picker appears inline (one merged dialog, not two sequential dialogs), and the confirm button stays disabled until a parent is chosen. The previous standalone `RevertParentDialog` is removed.
- The dialog remembers the mode the user last confirmed with for the lifetime of the session, so reopening the dialog pre-selects that mode.

### Changed
- The dirty-working-tree precondition is now applied uniformly across all three modes — Commit now, Stage only, and Edit message all refuse to run when the working tree has uncommitted changes, with the same explanatory error used previously. Users must commit, stash, or discard local changes before any revert mode runs (no relaxation for the non-committing modes).

## [4.2.1] - 2026-05-21

### Fixed
- HEAD bullseye indicator no longer appears on the wrong commit. The previous build surfaced `<remote>/HEAD` (e.g. `origin/HEAD`) as a normal remote-branch badge, and right-clicking it → **Fast-forward Local Branch from Remote** ran `git fetch origin HEAD:HEAD`, which silently created a stray local branch named `HEAD` (`refs/heads/HEAD`). Once present, every subsequent git command produced `warning: refname 'HEAD' is ambiguous` and Speedy Git painted the HEAD bullseye on whatever commit that stray ref happened to point at — visible even after refresh, fetch, checkout, or IDE restart.
- `<remote>/HEAD` is git's symbolic ref for the remote's default branch, not a real branch, so it is now filtered out of commit decorations and the branch list — no badge, no right-click menu, no Compare entry. Matches how Git Graph, GitLens, GitKraken, and Sourcetree handle it.
- Defensive guards added at the service layer: `fastForwardFromRemote`, `createBranch`, and `renameBranch` now reject `HEAD` as a local branch name, so even if a future UI path passes it through, the extension refuses the write instead of creating another stray `refs/heads/HEAD`.
- Users who already have the stray ref from a previous version can remove it with `git update-ref -d refs/heads/HEAD` (the bullseye disappears on next refresh). `git branch -d HEAD` does not work because git resolves `HEAD` to its symbolic ref instead of the literal branch.

## [4.2.0] - 2026-05-19

### Added
- Three new options for the **Speedy Git: Date Format** setting (`speedyGit.dateFormat`):
  - `absolute-date` — `YYYY-MM-DD` (e.g. `2026-05-19`)
  - `system` — follows the OS locale via `toLocaleString()`
  - `custom` — user-supplied [date-fns format tokens](https://date-fns.org/docs/format)
- New `speedyGit.dateFormatCustom` setting holding the token string used when `dateFormat` is `custom` (e.g. `yyyy-MM-dd HH:mm`, `MMM d, yyyy`). Invalid or empty token strings silently fall back to the `relative` format so the graph never breaks on a typo.
- VS Code settings dropdown now shows per-option descriptions via `enumDescriptions`, and the custom-token setting cross-links to `#speedyGit.dateFormat#` for one-click navigation.

### Fixed
- Date column in Table view now auto-resizes when the date format changes — switching from `absolute` (`YYYY-MM-DD HH:mm`) to a shorter format (`relative`, `absolute-date`) shrinks the column, and switching to a longer format expands it. Previously the persisted column width was sized for the original format and never recalculated.
- Double-click on the date column edge now produces a width that actually fits the current format. The hardcoded 140px minimum (sized for `YYYY-MM-DD HH:mm`) was clamping every shorter format; the date column minimum is now 64px so short formats like `relative` ("3h ago", "just now") can drag down to a sensible width.
- Auto-fit column measurement now reads the **actual rendered font** (VS Code's `--vscode-font-family` / `--vscode-editor-font-family`) instead of the generic `sans-serif` / `monospace` fallbacks, so widths are correct on macOS (SF Pro / `-apple-system`) where the system UI font renders meaningfully wider than Windows' Segoe UI. A small 4px safety pad absorbs `canvas.measureText` subpixel rounding so columns no longer truncate by 1–2px after auto-fit.

## [4.1.1] - 2026-05-18

### Fixed
- Date column no longer wraps to two lines (Classic view) or gets truncated (Table view) on macOS and other environments where the system UI font renders wider than Windows' Segoe UI. The Classic-view date span widened from 96px to 128px and gained `whitespace-nowrap`; the Table-view date column minimum and default widths increased from 120px to 140px, giving the absolute format `YYYY-MM-DD HH:mm` enough headroom across platforms.
- Table view now expands the Message column to fill any surplus container width, so all columns span to the right edge of the panel instead of leaving an empty strip when the panel is wider than the sum of preferred column widths.

## [4.1.0] - 2026-05-15

### Added
- "Create Branch Here..." dialog now includes a **Checkout this branch after creating** checkbox (off by default), so a new branch can be created and switched to in a single step.
- Live `git` command preview in the Create Branch dialog showing either `git branch <name> <hash>` or `git branch <name> <hash> && git checkout <name>` depending on the checkbox state, matching the preview pattern used by other dialogs.
- When the checkout step fails after a successful branch creation (e.g., uncommitted changes would be overwritten), the branch is still kept and the git error message is surfaced through the standard error notification, so the user can resolve the working-tree state and check it out manually.
- "Fast-forward Local Branch from Remote" right-click menu now also appears on **remote-only** branch badges — selecting it creates a local branch from the remote tip and sets the remote as its upstream, all without checkout (no working-tree or current-branch side effects).
- On the remote-only-badge path only, the fast-forward operation also sets upstream tracking (`git branch --set-upstream-to=<remote>/<branch> <branch>`) after the fetch, so the newly created local branch is immediately wired up to its remote counterpart. Established local branches keep any pre-existing upstream config untouched, and the dialog's command preview reflects whether the set-upstream step will run.
- Dialog copy adapts to context — when the local branch already exists the description says "Update local branch …", and when it will be newly created it says "Create local branch … from <remote>/<branch> and set it as the upstream".

### Changed
- Fast-forward menu visibility now uses commit-hash matching instead of name-only: the menu shows on local-only and remote-only badges and on visually separate local/remote pairs that point to different commits (where a fast-forward is meaningful), and is hidden on truly merged badges (local and remote at the same commit) where it would be a no-op.

## [4.0.2] - 2026-05-13

### Fixed
- Compare panel option changes no longer dismiss the currently displayed compare result in the Commit Details panel. Changing Base, Target, 2-dot / 3-dot mode, or swapping slots now updates only the compare-panel draft state; the details panel updates only when clicking **Compare** or **Reset**.
- Fetch from remote no longer stays disabled after closing and reopening the extension panel. The panel lifecycle now resets the initial-load state correctly, and incoming initial data always clears the webview loading flag so users do not need to restart the IDE to recover.

## [4.0.1] - 2026-05-12

### Added
Release v4.0.0 pre-release version to release version.

### Fixed
- "Rebase Current Branch onto This" (branch context menu) and "Rebase Current Branch onto This Commit" / "Start Interactive Rebase from Here" (commit context menu) no longer disappear intermittently. The visibility check previously hid the items whenever the global `loading` flag was true — and that flag flips on briefly during every `getCommits` refresh (any branch / author / date / text filter change), creating a short window where right-clicking would yield a menu missing the rebase entries.
- These items now stay visible whenever they are structurally applicable (not the current branch / HEAD commit, not detached HEAD, not the same target hash) and are *disabled* — not hidden — while an operation is in progress, matching the existing "Checkout this commit" pattern.
- Rebase items are now also correctly disabled during a cherry-pick or revert in progress (previously the click would fall through and fail at the git layer with "another git operation is already in progress").

## [4.0.0] - pre-release - 2026-05-10

### Added
- **Compare Refs (A vs B)** — new "Compare" toggle panel alongside Filter and Search for inspecting the diff between any two commit-ish references in the active repository.
- Two slot comboboxes (**Base** and **Target**) that accept commits (full or short hash), local branches, remote branches, tags, the `HEAD` sentinel, the `Working Tree` sentinel, and `git rev-parse`-compatible typed expressions (e.g., `HEAD~3`, `origin/main^2`).
- Lazy ref resolution — branches, tags, and typed expressions are stored by user intent and resolved to a hash at Compare-click time, so branch movement or fetched updates between slot fill and Compare are reflected in the result. Only raw pasted hashes are stored as resolved hashes.
- Recently-used items surfaced at the top of each slot's dropdown (per-session, cleared on repo switch).
- Two-dot / three-dot toggle with smart defaults — three-dot when both slots are branches or tags (PR-style "what Target adds since branching off Base"), two-dot when at least one slot is a commit hash or typed expression. Three-dot is automatically disabled when either slot is `Working Tree`.
- Automatic fallback to two-dot with an inline notice when a three-dot comparison resolves to two refs with no common ancestor.
- Swap (⇄) button to exchange Base and Target, per-slot clear (✕) affordances, and a **Reset** button next to Compare that clears both slots, the mode override, recents, and any showing result in one click.
- Right-click entry points on commit rows, branch labels, tag labels, and the uncommitted pseudo-row: **Set as Compare Base** and **Compare with Base** — selecting either also opens the Compare panel as the active toggle so users immediately see slot state.
- **Compare these commits** menu item on multi-selections of ≥2 commits — fills Base with the oldest selected commit, Target with the newest, and runs immediately. Non-contiguous selections collapse to their endpoints.
- Visual **B** and **T** badges on graph rows whose commits match Base or Target, appearing immediately on slot fill (no wait for a comparison to run). Markers coexist with existing branch/tag/HEAD chips.
- Compare result rendered in the existing Commit Details panel with a header naming both ends and the active mode (2-dot or 3-dot); selecting a single commit row dismisses the result and returns to single-commit details.
- Working-tree comparisons auto-refresh on the same signal as the graph — edit a file and the diff updates on the next tick. Ref-vs-ref comparisons stay frozen as a snapshot.
- "No changes" empty state when Base and Target are content-identical (not an error), and a **Cancel** affordance on the loading indicator that aborts the in-flight git diff and leaves slots intact for retry.
- Toolbar Compare button uses the existing three-state convention: default (idle), light blue (panel open), light yellow (panel closed but at least one slot filled) so pending state is never lost behind a closed panel.
- Within-session persistence of slots and mode across panel close/open and graph refreshes; slots clear automatically on active-repo switch and on VS Code window reload.

### Changed
- Default `speedyGit.overScan` lowered from `50` to `20`. Profiling on large repos showed the row count is the only knob that materially affects scroll smoothness — fewer rendered DOM rows means less browser style recalculation, which dominated the trace. Existing user overrides are unaffected.

### Internal
- Extracted pure data-transformation helpers out of `webview-ui/src/stores/graphStore.ts` into focused utility modules with unit tests: `computeHiddenCommitHashes` → `commitVisibility.ts`; `mergeStashesIntoCommits`, `mergeUncommittedIntoCommits`, `computeMergedTopology`, and `UncommittedContext` → `mergedCommits.ts`; `joinRepoPath` → `repoPath.ts`. `graphStore.ts` shrank from 1216 → 1051 lines with no behavior change.
- Added a reusable `createReachabilityChecker(commits)` factory that builds the commit map once and answers repeated reachability checks; `CommitTooltip` and `CommitContextMenu` now memoize one checker per `mergedCommits` change instead of rebuilding an O(n) map on every call.
- `GraphCell` now receives `graphColors` as a prop instead of subscribing to the Zustand store, aligning with the prop-drilled `userSettings` pattern used by `CommitRow` and `CommitTableRow`. Added a shared `resolvePalette(graphColors)` helper in `colorUtils.ts` so the empty-palette fallback lives in one place.
- Extracted a small `PromiseSettledResult<T>` unwrap helper in `WebviewProvider.sendInitialData` to consolidate the eight inline settled-result unwraps and standardize error logging without changing the public message protocol.
- Removed two debug-only `useEffect` blocks in `MultiSelectDropdown.tsx` that logged mount/unmount and open-state changes; clears the lingering lint warnings.

## [3.2.0] - 2026-05-08

### Added
- Right-click any non-current local branch badge to "Fast-forward Local Branch from Remote" — updates the local branch to its remote tip without checkout, leaving your current branch and working tree untouched and creating no stash.
- The fast-forward dialog auto-picks the remote (prefers `origin`, falls back to the first remote alphabetically) and shows a live `git fetch <remote> <branch>:<branch>` preview before you confirm.
- Diverged-branch and missing-remote-ref failures surface git's error message verbatim through the standard error toast; the local branch is left unchanged. No force-update option is offered.

## [3.1.3] - 2026-05-07

### Fixed
- Auto-refresh now updates the graph after IDE-initiated git operations that change refs without changing commits — e.g., creating, renaming, or deleting a branch from VS Code's Source Control panel, or HEAD moving via an external checkout. Previously the new branch label only appeared after a manual refresh because the commit-fingerprint optimization compared commit hashes only, missing ref-only changes and sending `commits=null` to the webview, which kept stale `refs` on each commit.
- Commit fingerprint now incorporates each commit's refs (type, remote, name) so any branch/tag/HEAD change on an unchanged commit list correctly invalidates the cache and triggers a full refresh.

### Internal
- Added regression tests in `WebviewProvider.test.ts` covering the fingerprint behavior for ref-only changes (branch add/remove, HEAD move, tag add, remote disambiguation), preventing future regressions to the auto-refresh path.

## [3.1.2] - 2026-04-30

### Fixed
- Repo selector no longer lists the same repository twice when VS Code's git API reports an identical path string more than once — paths reachable through different strings (symlinks, junctions, sync-mount mirrors) are still treated as separate entries to match VS Code's own workspace behavior

### Internal
- `GitRepoDiscoveryService` now logs the raw repository paths from VS Code's git API whenever duplicate path strings are detected, to aid diagnosing repo-selector duplicate reports

## [3.1.1] - 2026-04-29

### Fixed
- Repo selector trigger no longer renders blank when a submodule shares its basename with the parent repo and the parent is itself the workspace folder — the parent now falls back to its basename instead of an empty disambiguated path

## [3.1.0] - 2026-04-28

### Added
- Submodule selector control next to the repo selector for parent repos that have at least one initialized submodule — defaults to the parent option and lists direct submodules alphabetically by name (case-insensitive)
- Switch directly between two submodules of the same parent in a single selection via the submodule selector, without returning to the parent first
- Repo selector is now a filterable combo box with a text-filter input at the top of the dropdown — type a partial substring to narrow the list using case-insensitive matching, matching the existing branches filter style
- Submodule selector is also a filterable combo box with identical layout, filter behavior, and keyboard/focus contract as the repo selector and branches filter
- Left-to-right reset chain across the top menu — changing the repo selector resets the submodule selector to the parent option (or hides it) and clears the filter/search group's content; changing the submodule selector clears only the filter/search group's content
- Filter and search panels keep their open/closed toggle state across these resets — only the panel content is cleared, never the user's panel-layout choice

### Changed
- A submodule reached via a parent's submodule selector now produces a graph view identical to the same submodule reached as an auto-discovered sub-repo in the repo selector — same commits, same controls, same git operation behavior, with no special header or modal "submodule mode"
- Submodule selector always starts at the parent option on panel reload and VS Code restart; previously-selected submodules are not persisted across sessions or repo selector changes

### Removed
- Removed the submodule header row that previously appeared above the graph for parent repos with submodules
- Removed the "Back to parent" button — navigate via the submodule selector instead
- Removed the legacy `<repo> / Current` title formatting that accompanied the header row
- Removed specially-added submodule entries from the repo selector (e.g., `<parent>-submodules/<submodule>`); only auto-discovered sub-repo entries remain, eliminating duplicate listings for the same submodule

## [3.0.1] - 2026-04-16

### Fixed
- Interactive rebase no longer fails on Windows with "command not found" — temp script paths passed to Git's shell (GIT_SEQUENCE_EDITOR, GIT_EDITOR) are now normalized to forward slashes, preventing Git Bash from stripping backslashes

## [3.0.0] - 2026-04-14
- Included everything in v2.3.x - Uncommitted Node feature, which only published as pre-release
- Performance tuning to start the extension fast, removed unnecessary and redundant data fetching.

## [2.3.4] - pre-release - 2026-04-14

### Changed
Performance tracing version

## [2.3.3] - pre-release - 2026-04-13

### Changed
- Initial graph load now delivers all data (commits, branches, stashes, uncommitted changes, and metadata) in a single coordinated update — the graph appears fully settled in one visual step after the loading indicator, with no flicker or progressive element appearance
- Graph refresh keeps the current graph visible and interactive with a subtle toolbar spinner while fetching new data, then updates in-place in a single visual transition — no more blank screen or intermediate partial states during refresh
- Graph topology (lane assignments, connections, colors) now computed exactly once per load or refresh cycle instead of three times, reducing CPU usage especially on large repositories

### Fixed
- Partial data source failures during load no longer cause a blank screen — the graph renders with all successfully fetched data and shows a non-blocking notification listing which data source(s) failed

## [2.3.2] - pre-release - 2026-04-13

### Fixed
- Uncommitted node now appears nearly instantly after the git graph loads, instead of taking 8–10 seconds on large repos — uncommitted data is fetched in parallel with the commit log rather than sequentially after it
- Replaced 5 sequential git commands for uncommitted status with a single `git status --porcelain=v2` plus 2 numstat commands running in parallel, cutting process spawns and redundant working-tree scans
- Conflict detection now runs in parallel with file status commands instead of waiting for them to finish
- All post-commit metadata fetches (branches, authors, remotes, submodules, worktrees) now run in parallel instead of one-by-one, reducing total load time on initial load and every post-operation refresh (checkout, stash, tag, fetch, etc.)
- Commit details panel loads faster — file list and line-count stats now fetched in parallel instead of sequentially
- Revert state check now runs in parallel with metadata fetches instead of waiting for them to complete
- Removed redundant duplicate submodule data fetch in submodule init/update operations

## [2.3.1] - pre-release - 2026-04-12

### Added
- File picker dialog now renders file rows with the same layout, status badges, and per-file added/deleted line counts (+N −N) as the commit details panel, providing a consistent file browsing experience across the extension
- List and tree view toggle on each section title bar (staged / unstaged) in the file picker dialog — both toggles control a single shared view mode that stays in sync with the commit details panel
- View mode preference shared between the file picker dialog and the commit details panel; changing it in either place is immediately reflected in the other with no extra steps
- Tree view folder checkboxes with cascading select/deselect and tri-state indicators (unchecked / partially checked / fully checked) based on descendant selection state
- Click anywhere on a file row (file name, status badge, or line counts) to toggle its selection in both list and tree views, not just the checkbox
- View mode preference persists across dialog open/close cycles and editor reloads using the existing persistence mechanism
- File selection state preserved when toggling between list and tree views — switching view mode never clears checked files
- File action icons (open diff, open file) hidden in the dialog context since the dialog serves a selection purpose

## [2.3.0] - pre-release - 2026-04-11

### Added
- Uncommitted changes node at the top of the git graph showing current working tree state (staged, unstaged, and untracked files) as a visually distinct node connected to HEAD
- Dynamic node label with categorized file count summary — e.g., "Uncommitted Changes (3 staged, 2 modified, 1 untracked)" — zero-count categories omitted automatically
- Click the uncommitted node to inspect all changed files in the commit details panel with correct status badges, in both list and tree view modes
- Click any file in the uncommitted node's details panel to open a diff view showing changes against HEAD, or full content for untracked files
- Uncommitted node auto-refreshes when files are saved, staged, or modified — appears when changes exist, disappears when the working tree is clean
- Details panel stays open and auto-updates its content when the uncommitted node refreshes, preserving the user's selection
- Uncommitted node is exempt from author, date, and text filters (always visible when changes exist), but respects branch filters — hidden when the current branch is excluded
- Right-clicking the uncommitted node shows a minimal context menu instead of the standard commit actions, preventing irrelevant operations
- Works in all repository states including detached HEAD, during rebase, and during merge conflicts
- Staged and unstaged file changes displayed in separate "Staged Changes" and "Unstaged Changes" sections in the details panel, each with an accurate file count — see at a glance what will be committed vs. what won't
- Stage or unstage individual files via action buttons next to each file in the details panel, with instant section updates; on uncommitted-node file rows the stage/unstage arrow is always visible (no hover required) for one-click access, while Copy path, Open file, and Open current version icons remain hover-only
- "Stage All" and "Unstage All" bulk action buttons on section headers for batch operations across all files in a section
- Discard individual unstaged file changes with a confirmation dialog warning about permanent data loss; untracked files are deleted from disk upon confirmation
- Uncommitted node right-click context menu with operations: Stash Everything… (opens a confirmation dialog with optional message input before any stash is created), Stage All Changes, Unstage All Changes, Discard All Unstaged Changes, and Open Source Control Panel — the "Stash Everything…" label with trailing ellipsis prevents visual confusion with "Stage All Changes" and gives users a safe exit on misclick
- Context menu items conditionally shown or hidden based on current state (e.g., "Stage All" hidden when no unstaged changes exist)
- Multi-select file picker dialog ("Select files for...") from the context menu with a single action radio group (Stage, Unstage, Discard, Stash with message) so users pick a subset of files and choose one unambiguous action
- Live git command preview on every radio row in the file picker dialog (greyed out on disabled rows), with a copy-to-clipboard button shown only on the currently selected row
- Single contextual action button in the file picker dialog whose label and affected-file count update with the selected radio (e.g., `Stage (2)`, `Unstage (3)`, `Discard (2)`, `Stash (5)`); the button is hidden entirely when no files are selected, leaving only Close
- Smart default radio selection on each selection change: Stage when enabled, Unstage when only staged files are selected, none pre-selected when no files are picked
- Stash-with-message row in the file picker dialog includes an inline message input that auto-selects the Stash radio when clicked; empty messages are auto-replaced with `Stash of <N> files from <branch>` so every stash stays identifiable
- Selective stashes that include untracked files automatically run `git add && git stash push` so untracked files end up inside the stash entry instead of being silently dropped; the command preview shows both steps joined with `&&` to match exactly what executes
- Selective stashes always include every renamed-file pair (even when not explicitly selected) to prevent broken half-rename stash entries; the Stash row shows a persistent inline note when renamed files are present
- Per-file Discard confirmation dialog with a scoped title ("Discard Selected Changes"), file count in the description, count-aware action button (`Discard (N)`), and an extra warning when the discard includes untracked files that will be permanently deleted
- After a successful action in the file picker dialog, the dialog stays open, refreshes the file list, preserves the user's prior selection (silently pruning paths that no longer exist), and re-evaluates the radio group — the default radio flips intelligently (e.g., Stage → Unstage) so the next click can immediately undo or chain another action on the same set
- Busy state on the file picker action button while a git command is executing: the action button, file checkboxes, and radio group are all disabled, while Close stays enabled and dismisses the dialog without attempting to cancel the running command
- Inline error banner at the top of the file picker dialog when an action fails, showing the git error message while preserving the file selection and radio choice; failed add-then-stash flows explicitly identify which step failed (`git add` vs `git stash push`) and describe the resulting working-tree state
- "Open file at this commit" icon removed from uncommitted-node file rows (it was redundant — identical to "Open current version" for the working tree); the icon remains present and functional on every regular commit
- Clicking the disabled stash-message text input in the "Select files for…" dialog auto-selects the Stash radio and focuses the field, so the click is never a dead-end interaction
- Disabled action rows in the "Select files for…" dialog still render their command preview in a greyed-out style, so users can see what each action *would* do before changing their selection
- Command preview rows in the "Select files for…" dialog omit the redundant "Command preview:" lead-in label when the radio name already identifies the command, keeping each row visually compact
- Dual-state files (a single path with both staged content and additional working-tree edits) are correctly counted on both the staged and unstaged side of the file picker dialog, and a single such file selected alone qualifies as a "mixed" selection that enables all four action radios
- Merge conflict state display: a "Merge Conflicts" section appears above staged and unstaged sections during merge, rebase, or cherry-pick conflicts, listing conflicted files with an "open file" button for resolution via VS Code's native merge editor
- Staged file content viewing shows the git index version rather than the working tree version, so users can verify exactly what will be committed
- All destructive operation dialogs (discard, stash) include a git command preview, consistent with existing extension dialog patterns
- Partially staged files appear in both Staged and Unstaged sections simultaneously, reflecting git's per-hunk staging model
- Single list/tree view toggle in the top section header applies to all sections (staged, unstaged, conflicts) simultaneously

## [2.2.1] - 2026-04-08

#### Fixed
- Text and author filters now automatically prefetch more commits when all cached commits are hidden, instead of showing an empty graph with no way to load more
- "Load more commits" button replaces the "keep scrolling" message in the gap indicator, providing a clear action when few or no visible commits prevent scrolling
- Scroll-past-gap handler no longer auto-triggers when content is too short to scroll, preventing runaway fetching that loaded the entire repository
- Text filter now correctly shows "No commits match the current filters" instead of "No commits found" in the empty state
- Empty state displays "Loading…" during active prefetch instead of prematurely showing the no-results message

## [2.2.0] - 2026-04-07

#### Added
- Message text filter in the Filter panel — type to hide commits whose message doesn't match, narrowing the graph to only matching results with case-insensitive plain text matching
- Hash prefix matching in the Message filter — commits whose hash starts with the entered text (4+ characters) are also shown
- Clear button on the Message filter field to remove the filter text in a single click
- Text filter combines with existing Author, Date Range, and Branch filters using AND logic for precise multi-criteria filtering
- Debounced text input for responsive filtering without excessive recalculation during typing
- Text filter automatically applies to newly loaded commit batches as they arrive via scroll prefetch
- Stash entries remain visible regardless of Message filter value, consistent with existing filter behavior
- "Reset All" clears the Message filter text along with all other resettable filters
- Search navigation (Next/Prev buttons and F3/Shift+F3 hotkeys) now selects the matched commit, so closing the search panel leaves the last navigated match selected

#### Fixed
- Search panel focus: closing the panel via Esc, Ctrl+F, or Close button no longer loses keyboard focus — hotkeys continue to work immediately after closing

## [2.1.1] - 2026-04-06
No changes - justs a patch release to publish the pre-release 2.1.0 to the marketplace after testing.

## [2.1.0] - pre-release - 2026-04-06

#### Added
- Advanced filter panel accessible from the toolbar filter toggle, with author, date range, and branch filter sections
- Author filter with multi-select dropdown — filter commits by one or more authors, with search by name and email, avatar and email display per option, and "All Authors" to clear selections
- Selected author badges displayed in the filter panel with remove buttons for quick filter management
- Reusable author badge component (avatar icon + name) shared between the filter panel and commit details panel
- Date range filter using react-datepicker with calendar dropdown, optional 24-hour time input, and manual typing support (YYYY-MM-DD or YYYY-MM-DD HH:mm format)
- Date input validation rejects time-only and malformed entries with a red border indicator; clear button on each field removes the filter value with a single click
- Branch filter badges in the filter panel reusing RefLabel with graph-line colors and combined badges for local+remote pairs, each with a remove button
- "Reset All" button clears author and date range filters while preserving branch selections; disabled when no resettable filters are active
- Right-click context menu on author names, dates, and branch badges in the commit list for quick add/remove filter actions
- Filter icon color reflects combined state: yellow when any filter is active, blue when panel is open, gray when inactive
- All filter types combined with AND logic; empty result set displays a "No commits match the current filters" message
- Badge areas (branch and author) independently scroll when exceeding approximately 3–4 lines, keeping other filter panel sections visible
- All filter state resets to defaults on each session/panel open via a centralized reset mechanism to prevent partial resets
- Dotted lines in the git graph connect visible commits through filtered-out gaps, preserving visual branch continuity with matching lane colors
- Tooltip on dotted line segments shows the count of hidden commits in the gap
- Instant graph updates when toggling visibility filters — client-side author filtering with no backend data reload
- Stash entries remain visible regardless of active visibility filters
- Filter-aware scroll prefetch: automatically loads more batches when visible commits are sparse, stops after 3 consecutive empty batches, and shows a gap indicator with filtered-out count and scroll-to-continue action

## [2.0.0] - 2026-04-04

### Added
- Table-style commit list view with resizable columns, column reordering, and column visibility controls — customize which commit metadata (graph, hash, message, author, date) is shown and how wide each column appears.
- Double-click a column boundary to auto-fit the column width to its widest content across all loaded commits.
- Column chooser to show or hide optional columns; hidden columns restore with their last saved width and position when re-enabled.
- Per-repository column layout preferences (widths, order, visibility) persist across sessions and webview reloads.
- Commit list settings popover in the toolbar for switching between classic and table-style views and configuring table columns, operating independently from filter/search/compare panels.
- Icon-only buttons for all control bar actions (Filter, Search, Refresh, Fetch, Compare, Manage Remotes, Settings) with tooltips on hover, replacing text labels for a cleaner toolbar.
- Toggle panel below the control bar that displays one widget at a time — click Filter, Search, or Compare to open the corresponding panel; click again to close.
- Clicking a different toggle button while a panel is open switches to the new widget automatically.
- Toggle button color states: inactive (gray), active/panel-open (highlighted), and a distinct filter-applied color on the Filter button when filters are active but the panel is closed.
- Filter and Compare placeholder panels within the toggle panel, ready for future functionality.
- Existing search widget relocated into the toggle panel with identical highlight and clear-on-close behavior.

### Changed
- Default commit list view is now the table-style layout for new and upgrading users.
- Toolbar separators between icon-button groups now render as full-height vertical dividers matching adjacent button height.
- Message column acts as the primary flexible column, shrinking first when space is tight and expanding back toward the user's preferred width as space returns.

## [1.6.1] - 2026-04-01

### Added
- Speedy Git now explicitly notifies VS Code's Source Control panel to refresh after every extension-initiated git operation (checkout, fetch, push, pull, stash, merge, rebase, cherry-pick, revert, reset, tag, remote, and worktree operations), keeping the Source Control panel in sync immediately rather than waiting for filesystem watcher detection.
- `speedyGit.overScan` setting controls how many commit rows are rendered above and below the visible graph viewport. Increase for smoother fast-scroll experience; decrease to reduce DOM node count on lower-end hardware. Changes apply immediately without reloading.

### Changed
- Extension display name and panel title unified to "Speedy Git" across all surfaces (package.json, panel title, webview title, and tooltips), removing the redundant "Graph" suffix.
- `speedyGit.overScan` default raised from `10` to `50` for smoother scrolling out of the box; maximum capped at `200` in both the settings schema and the normalizer.
- `CommitRow` now receives `userSettings` as a prop from `GraphContainer` instead of subscribing to the Zustand store independently — eliminates one store subscription per visible row, reducing unnecessary re-renders during settings changes.
- Graph scroll container background explicitly set to `--vscode-list-background` to stay consistent with VS Code theme colors.

## [1.6.0] - 2026-03-31

### Added
- Commit details panel in bottom position now automatically switches to a side-by-side layout (commit details on the left, files changed on the right) when the panel is wide enough, making better use of horizontal space.
- Responsive layout automatically falls back to the original stacked arrangement (details above, files below) when the bottom panel width is too narrow for a comfortable split.
- Layout re-evaluates and transitions seamlessly as the panel is resized, with no manual toggle or setting required.
- Both sections in side-by-side mode scale their widths responsively to the available panel space rather than using fixed sizes.
- Right-side panel position continues to use the original stacked arrangement in all cases, preserving existing behavior.
- Branch filter dropdown now supports multi-select — select multiple branches to view only commits reachable from the selected set, with the graph updating immediately after each toggle.
- Text filter in the branch dropdown works alongside multi-select: type to narrow the list, select from filtered results, and clear the filter without losing selections.
- Check indicators next to each branch in the dropdown visually distinguish selected from unselected branches.
- Trigger button label reflects the current selection state: "All Branches" when none selected, the branch name when one is selected, or "3 branches selected" when multiple are selected.
- Dropdown stays open after each selection or deselection, closing only on Escape or click-outside, for efficient multi-branch workflows.
- "All Branches" option at the top of the dropdown clears all selections and returns to the unfiltered graph view.
- Branch selections automatically reconcile when the branch list changes (e.g., after fetch or prune) — deleted branches are silently removed from the selection.
- Full keyboard navigation preserved in multi-select mode: Tab to enter list, arrow keys to navigate, Enter to toggle selection, type-to-redirect back to filter input.

### Changed
- Fetch button now shows "Fetching..." label with a disabled state while the fetch operation is in progress, re-enabling automatically on success, error, or after a 30-second safety timeout.
- Filter updates (getCommits, fetch, refresh) now retain the existing `maxCount` value instead of allowing incoming filter payloads to overwrite it, preventing the loaded commit count from resetting unexpectedly during filter changes.

### Fixed
- Switching repositories now fully resets the branch filter to "All Branches" in both the dropdown UI and the underlying commit query, preventing stale branch-filtered results from carrying across repos or reappearing when switching back.

## [1.5.1] - 2026-03-30

### Fixed
- README screenshots (main screenshot, source control icon, status bar button) now render correctly on the VS Code Marketplace and Open VSX listing pages — previously excluded from the package by `.vscodeignore`.
- Fixed broken LICENSE link in README that pointed to `LICENSE` instead of `LICENSE.md`.

## [1.5.0] - 2026-03-30

### Added
- Commit details panel now remembers its position (bottom or right), file change view mode (list or tree), and panel size across panel close/reopen and VS Code reload.
- Panel UI preferences are restored instantly on reopen with no flash of default settings.
- Panel height (bottom position) and width (right position) are stored independently, so switching positions preserves the last-used size for each orientation.
- All toolbar icons (position toggle, view mode toggle) correctly reflect the restored state after reopening.
- Graceful fallback to defaults when stored preferences are missing or corrupted, with automatic recovery on next user interaction.
- Backtick-delimited text in commit messages (e.g., `functionName`) now renders with inline code styling (grey background, no visible backticks) across the commit list, details panel subject, and details panel body.
- Multiple inline code segments in a single commit message each render independently with their own styling.
- Unpaired backticks and empty backtick pairs render as literal characters with no special styling.
- Squash merge option (`--squash`) added to the merge dialog as the first checkbox, allowing all branch changes to be combined into a single staged change without creating a merge commit.
- Merge dialog option labels now display git flags (`--squash`, `--no-commit`, `--no-ff`) with inline code styling (grey background) to visually distinguish flags from descriptive text.

## [1.4.0] - 2026-03-28

### Added
- Hover tooltip on commit graph nodes: hover over any commit circle/dot for 200ms to see a detailed popup showing all branches, tags, stashes, and HEAD that contain the commit in their history — matching standard Git UI tools like SourceTree and GitLens.
- Worktree status in the tooltip displaying the absolute path when a commit is checked out in an active git worktree; omitted when not applicable.
- Clickable external reference links in the tooltip for GitHub PR numbers and issue tracker IDs found in commit messages, auto-detected from the git remote URL.
- Interactive tooltip: move the cursor into the tooltip to scroll long reference lists or click external links without the tooltip dismissing.
- Tooltip auto-repositions to stay fully visible within the webview viewport and adapts to VS Code dark, light, and high contrast themes.
- References area in the tooltip is split into conditional HEAD, Branches, Tags, and Stashes subsections with separators, making large mixed ref sets easier to scan.
- Tooltip ref badges preserve per-reference lane colors, so containing refs from different lanes remain visually distinguishable instead of sharing one fallback color.

## [1.3.0] - 2026-03-26

### Added
- Live git command preview across all major dialogs (Merge, Cherry-Pick, Rebase, Reset, Drop Commit, Checkout with Pull, Tag Creation, Delete Branch, Delete Remote Branch, Delete Tag, Drop Stash, Stash & Checkout, and Rename Branch), showing the equivalent CLI command that updates reactively as options change.
- One-click copy button on every command preview to copy the exact git command to the clipboard, with brief "Copied!" visual feedback.
- Cherry-pick command preview displays abbreviated commit hashes for readability and suppresses `-x` when `--no-commit` is active, accurately reflecting flag interactions.
- Drop Commit command preview shows `git rebase -i <hash>~1` with a comment clarifying the commit to be dropped.
- Checkout with Pull command preview displays `git checkout <branch> && git pull` or just `git checkout <branch>` depending on the pull toggle.
- Tag Creation command preview switches between lightweight and annotated tag command variants based on whether an annotation message is entered.
- Delete Branch, Force Delete Branch, and Delete Remote Branch confirmation dialogs now show the corresponding `git branch -d`, `git branch -D`, or `git push --delete` command.
- "Also delete remote branch" checkbox in the delete branch confirmation dialog when the branch has a remote counterpart, allowing local and remote deletion in a single action (unchecked by default to prevent accidental remote deletion).
- The remote-delete checkbox also appears in the force-delete dialog for unmerged branches with a remote counterpart.
- Command preview in the delete dialog updates dynamically when the remote-delete checkbox is toggled, showing the additional `git push --delete` command.

### Fixed
- Checking out a local branch that has a remote counterpart (even when diverged) now correctly shows the checkout-with-pull dialog, preventing users from unknowingly working on outdated code.
- Checking out a remote branch that already has a local counterpart now correctly shows the checkout-with-pull dialog instead of silently creating a new tracking branch.

### Changed
- Push dialog command preview refactored from inline implementation to shared, centralized components with no visual or behavioral changes.

## [1.2.1] - 2026-03-24

### Changed
- Commit details panel in right-side position now supports drag-to-resize width, matching the existing bottom panel height resize behavior, with a maximum width cap that preserves at least 200px for the graph area.
- Toolbar action buttons reordered to Refresh, Fetch, Search for a more logical workflow (refresh local state first, then fetch remote, then search).
- "Manage Remotes..." text button replaced with a compact cloud icon button, moved next to the settings gear to reduce toolbar clutter.
- Panel header "move" button now displays an icon with a descriptive label ("Move to right" or "Move to bottom") instead of a bare arrow symbol.
- Panel header close and move buttons are larger for easier click targeting.

### Fixed
- Close button in the commit details panel header now renders a proper X icon instead of garbled text caused by a Unicode rendering issue.
- Switching repositories via the dropdown now immediately closes the commit details panel and clears the selected commit highlight, preventing stale commit information from a different repository from being displayed.

## [1.2.0] - 2026-03-24

### Added
- Push Branch dialog with configurable options: `--set-upstream / -u` checkbox (on by default), push mode selection (Normal, `--force-with-lease`, `--force`), and remote dropdown for multi-remote repositories.
- Live command preview at the bottom of the push dialog showing the fully constructed `git push` command, updating in real time as options change.
- Copy button next to the command preview to copy the exact git command to the clipboard for manual terminal use.
- Yellow warning message and visual cues on the dialog when a force push mode (`--force` or `--force-with-lease`) is selected.
- Loading indicator with disabled controls while a push operation is in progress; dialog closes automatically on completion with a success or error notification.
- Consistent push workflow across all entry points in the extension — every "Push Branch" action opens the same dialog with the same options.

## [1.1.2] - 2026-03-23

### Fixed
- Stash commits no longer pull their parent onto the stash lane — stashes now render as dead-end leaf nodes with a short stub connecting to the parent's actual lane, matching standard git graph tools.
- Unrelated branch commits no longer visually stack on top of stash lines or other branch lines when lanes are freed by cross-lane connections — a new busy-lane tracking mechanism prevents lane reuse while a connection line still passes through.

## [1.1.1] - 2026-03-21

### Fixed
- Auto-refresh no longer fires when nothing has changed — a lightweight commit fingerprint check skips redundant updates, eliminating constant screen flashing during idle.
- Right-click context menus (commit, branch, stash) are no longer closed by auto-refresh. Auto-refresh now updates the graph in-place without unmounting the graph container or showing a loading screen.
- Increased watcher debounce (500ms → 1000ms) and added a 2-second minimum interval between refresh cycles to prevent refresh spam during rapid git operations (rebase, multi-file staging).
- Multi-commit selection and last-clicked state are now preserved across auto-refresh when the selected commits still exist in the updated graph.
- Graph lines from two different branches no longer overlap on the same lane when both branches share a common parent and one is a merge commit — each branch now renders on its own distinct lane.

## [1.1.0] - 2026-03-20

### Added
- Badge colors (branch, tag, stash) now match the commit's graph lane color, so users can visually associate each badge with its graph line at a glance.
- Badge text color automatically adjusts between light and dark to stay readable on any lane color background.
- Overflow "+N" badge and HEAD indicator also use the commit's lane color for visual consistency across the entire row.
- Badge colors update immediately when the graph color palette is changed in settings, staying in sync with graph lines without requiring a reload.
- Per-file addition and deletion counts (green/red) on each file row in the commit details panel, showing at a glance which files had the most churn.
- One-click file actions on hover: copy relative path (with inline checkmark feedback), open file at the selected commit revision (read-only), and open current working tree version.
- List/tree view toggle for the file changes panel — tree view groups files by directory hierarchy with collapsible folders, all expanded by default.
- Automatic folder compaction in tree view: single-child intermediate folders are merged into one node (e.g., `src/components/ui/buttons/`) to reduce nesting depth.
- Renamed files displayed with arrow notation (e.g., `newName.ts ← oldName.ts`) with the old path in muted style.
- Binary file changes show a "binary" indicator instead of line change counts.
- All file panel enhancements (per-file counts, action icons, tree view) apply consistently to both committed and uncommitted changes.

### Changed
- File changes header now shows only the total file count (e.g., "4 files changed") without aggregate addition/deletion totals.

## [1.0.6] - 2026-03-19

### Fixed
- VSIX packaging now excludes non-runtime and development-only folders (`test-repo`, `.claude`, `.codex`, `.specify`, `docs`, `scripts`, `specs`, and `webview-ui` source/config files) to reduce package size and avoid publishing internal artifacts.
- Extension packaging and publishing scripts now run with `--no-dependencies`, preventing dependency-scanning side effects from re-introducing ignored files.
- Production packaging no longer includes stale `dist/extension.js.map`; the production extension build now removes leftover source map files before bundling.

## [1.0.5] - 2026-03-19

### Added
- GitHub profile avatars for commit authors, with automatic Gravatar fallback when a GitHub avatar is unavailable or the repository is not hosted on GitHub.
- GitHub avatar caching per author email with 24-hour expiration to minimize API calls and keep avatars fresh.
- Automatic GitHub API rate limit handling — pauses avatar requests when the limit is reached and resumes after reset, falling back to Gravatar seamlessly.
- Dropdown arrow icon on the branch filter input, matching the nested repo dropdown style for better discoverability.
- Wider branch filter dropdown to display longer branch names (up to 60 characters) without truncation.
- Always-on auto-refresh for graph state changes triggered from VS Code Source Control actions and external git operations, with event coalescing via debounce.
- Auto-refresh now preserves selection/scroll state, keeps the details panel open unless the selected commit no longer exists, and defers updates while the webview is hidden until it becomes visible.
- Subtle refresh loading feedback in the toolbar: refresh/fetch actions show in-progress state and are disabled during active refresh.

### Fixed
- Branch filter now persists across all graph-refreshing actions (pull, push, fetch, rebase, checkout, cherry-pick, search, refresh button) via a centralized refresh method.
- Branch filter automatically clears when the filtered branch is deleted, showing the full graph instead of stale results.
- Branch badge context menu now shows `Rebase Current Branch onto This` in the same valid scenarios as commit-row rebase, including rebasing onto ancestor branches.
- Branch badge rebase visibility now correctly hides for self-target, detached HEAD, same-HEAD target, and in-progress rebase states; local and remote target branches remain supported.

## [1.0.4] - 2026-03-17

### Fixed
- Stash internal commits (index, untracked) no longer pollute the git graph — `refs/stash` is now excluded from the main log query since stashes are already fetched and displayed separately via the dedicated stash service.
- Latest stash entry no longer appears as a duplicate merge node in the graph.
- Stash refs appearing in commit decorations are now correctly identified as stash type instead of being misclassified as local branches.
- Right-clicking a stash label on a commit row now shows the stash context menu (Apply, Pop, Drop) instead of an empty menu.
- Stash commit rows now display the author name, avatar, and badge — previously blank because author data was not fetched from git.

## [1.0.3] - 2026-03-17

### Added
- Branch filter dropdown now includes a text input at the top for real-time, case-insensitive filtering — quickly find a branch in repositories with dozens or hundreds of branches.
- Filtered branch list preserves Local and Remote groupings; groups with no matches are hidden automatically.
- "All Branches" option always visible in the dropdown to reset the filter at any time.
- Keyboard-first branch selection: type to filter → Tab to move focus into the list → Up/Down arrows to navigate → Enter to select (combobox pattern, consistent with VS Code Command Palette).
- While the list is focused, typing any character automatically returns focus to the text input and appends the character, so filtering resumes without needing Shift+Tab.
- Clicking a branch in the list selects it and closes the dropdown; clicking outside closes it without changing the selection.
- Escape closes the dropdown and clears the filter text without changing the selected branch.
- Dropdown trigger displays the currently selected branch name (or "All Branches") in the closed state.
- Long branch names are truncated with ellipsis when they exceed the dropdown width.
- Dropdown styling uses VS Code theme variables for seamless integration with light and dark themes.

## [1.0.2] - 2026-03-16

### Fixed
- Branch and commit checkout no longer forces stashing when uncommitted changes don't conflict with the target, matching native `git checkout` behavior.
- Conflicting uncommitted changes now trigger a "Stash & Checkout" / "Cancel" dialog only when git actually rejects the checkout, instead of pre-emptively prompting on any dirty working tree.
- Checkout conflict detection applies consistently to both branch checkout and commit checkout (detached HEAD) operations.
- Non-conflict checkout errors (e.g., invalid ref) now show a distinct error message without offering the stash option.

## [1.0.1] - 2026-03-16

### Added
- "Checkout this commit" option in the commit row right-click context menu to check out any commit directly, entering detached HEAD state.
- Confirmation dialog before commit checkout identifies the commit by its short hash and explicitly warns about detached HEAD state, with Confirm and Cancel actions.
- When uncommitted changes exist, a stash prompt appears after confirming the detached HEAD dialog — preventing accidental data loss before the checkout completes.
- Graph HEAD indicator updates automatically after a successful commit checkout to reflect the new detached HEAD position.
- "Checkout this commit" is disabled while any git operation is in progress (loading, rebase, cherry-pick, or revert), consistent with Revert Commit and Drop Commit behavior.

## [1.0.0] - 2026-03-14

### Added
- Customizable graph line colors via `speedyGit.graphColors` setting with a default 10-color Material Design palette; changes apply instantly without manual refresh.
- Configurable date display format (`speedyGit.dateFormat`): choose between relative ("2 hours ago") and absolute ("2026-03-13 14:30") timestamps.
- Author avatars fetched from Gravatar with generated-initials fallback when no Gravatar image is available; toggle visibility with `speedyGit.avatars.enabled`.
- Settings to hide remote branch labels (`speedyGit.showRemoteBranches`) and tag labels (`speedyGit.showTags`) from the graph.
- All settings changes propagate to the graph in real time — no manual refresh or reload required.
- Invalid or empty settings values gracefully fall back to sensible defaults.
- Client-side search widget (toolbar button or Ctrl/Cmd+F) that filters loaded commits by message text, commit hash, or author name with instant, debounced results.
- Search match counter ("3 of 15") with Next/Previous navigation that auto-scrolls the virtual list to each match.
- Keyboard navigation: arrow keys to move between commits, Enter to open commit details, Escape to close panels, R to refresh the graph.
- All keyboard shortcuts registered through VS Code's keybinding system, fully customizable in the Keyboard Shortcuts editor.
- Submodule status display in the parent repository graph showing each submodule's checked-out commit hash and clean/dirty state.
- In-panel navigation from parent repository to submodule graph with a "Back to parent" breadcrumb — no extra panels opened.
- "Update Submodule" context menu action to sync a submodule to the parent's recorded commit ref.
- Detection of uninitialized submodules with an "Initialize Submodule" context menu action.

## [0.7.0] - 2026-03-12

### Added
- Revert any commit via right-click context menu, creating a new commit that undoes the selected commit's changes without rewriting history.
- Merge commit revert displays a parent selection dialog showing each parent's number, short hash, and commit message for precise undo targeting.
- Revert conflict detection with "Abort Revert" and "Continue Revert" notification actions; conflict resolution uses VS Code's built-in merge editor.
- Revert blocked with a warning when uncommitted changes exist, prompting the user to commit or stash first.
- GPG and SSH commit signature verification displayed on-demand in the commit details panel when selecting a commit.
- Signature status uses a simplified 4-level model: Good (green "Verified"), Bad (red "Invalid Signature"), Unknown (yellow "Unverified"), and None (no signature section shown).
- Signature details show signer name, key ID, and signature format (GPG or SSH); data is cached within the session and cleared on graph refresh.
- Graceful fallback ("Verification unavailable") when GPG or SSH verification tools are not installed on the system.
- Drop any non-merge, non-root commit on the current branch via right-click "Drop Commit" context menu item.
- Drop commit confirmation dialog warns about history rewriting; includes an additional force-push warning for already-pushed commits.
- Drop commit uses interactive rebase under the hood with full conflict handling (Abort Rebase / Continue Rebase actions).
- "Drop Commit" automatically disabled for merge commits, root commits, and commits not on the current branch.
- Revert and drop operations blocked when another Git operation (rebase, merge, cherry-pick) is already in progress.

## [0.6.0] - 2026-03-12

### Added
- Merge dialog now includes a "No commits, stage changes only" checkbox and a merge strategy toggle (Fast forward if possible / Create a new commit even if fast forward is possible) for full control over merge history.
- Checking out a remote-only branch automatically creates a local tracking branch (e.g., `origin/branch-1` → `branch-1`) without requiring a dialog.
- Checking out a branch that has both local and remote counterparts shows a dialog with a Pull / No pull toggle (Pull selected by default).
- If `git pull` fails due to an unreachable remote during checkout, an error notification is shown with a "Checkout without pull" fallback action.
- When initiating a checkout with uncommitted local changes that would be overwritten, the extension prompts to stash changes first; declining aborts the checkout with no changes made.
- "Merge into Current Branch" and "Checkout Branch" context menu items are hidden when right-clicking the currently checked-out branch.

### Fixed
- Loaded commit count now resets correctly when the branch filter changes, ensuring infinite scroll resumes properly for the newly selected branch filter.

## [0.5.0] - 2026-03-10

### Added
- Branch labels now display a branch icon, making it instantly clear whether a label is a local branch, remote branch, or merged local+remote pair.
- Tag labels now display a tag icon for quick visual identification.
- When a local branch and its remote counterpart (`origin/<name>`) share the same commit, they are merged into a single label (e.g., `main ⇄ origin`) instead of two separate labels, reducing visual clutter for tracked branches.
- When a local branch matches multiple remotes, all remote host names are listed in one merged label (e.g., `main ⇄ origin, upstream`); full qualified names are available on hover.
- The currently checked-out commit (HEAD) is highlighted with a visually larger graph node dot for immediate identification in long commit lists.
- A HEAD indicator icon appears as the first element on the checked-out commit's row, before any branch/tag labels and the commit message.
- HEAD visual indicators (enlarged dot and icon) update automatically after checkout operations, including detached HEAD state.

## [0.4.0] - 2026-03-10

### Added
- Commit counter in the top bar now shows `{n} loaded commits` (e.g., `2000 loaded commits`), reflecting the total commits fetched from the repository regardless of any active branch or author filter.
- Repo selector dropdown in the top menu lists all git repositories detected by VSCode (matching the Source Control panel list and order); hidden automatically when only one repo is present.
- Switching repositories via the dropdown reloads the commit graph in-panel without closing or reopening it; a loading overlay covers the graph area while the top menu remains fully interactive.
- Branch and author filters reset to "All Branches" automatically whenever the active repository changes.
- Repository list in the dropdown updates dynamically when repos are added to or removed from the workspace; if the currently displayed repo is removed, Speedy Git switches to the next available repo and shows a notification.
- Repositories sharing the same folder name are disambiguated in the dropdown using their relative path from the workspace root (e.g., `apps/packages` vs `libs/packages`).
- Lightning bolt icon ("Open in Speedy Git") in the Source Control panel inline actions for each detected repository; clicking it opens or focuses Speedy Git on that repo without resetting filters if the repo is already shown.
- `⚡ Speedy Git` button in the VS Code status bar opens or focuses the Speedy Git panel; hidden when no git repositories are detected in the workspace.
- In multi-root workspaces, clicking the status bar button opens Speedy Git for the repository of the currently active editor file.

## [0.3.0] - 2026-03-06

### Added
- Configurable batch commit size via VS Code Settings (`speedyGit.batchCommitSize`, default 500).
- Gear icon button in the toolbar opens the extension's Settings section directly.
- Background prefetch: the next batch loads automatically when the scroll position enters the last loaded batch, eliminating visible pauses during normal scrolling.
- Monotonic generation counter discards stale in-flight fetch results when filters change or a refresh is triggered mid-load.
- "Retry" action on the VS Code error notification when a batch fetch fails.
- Added this Changelog file to document future changes.

## [0.2.0] - 2026-03-05

### Added
- Extension icon and marketplace branding.
- Reset current branch to any commit with three modes: Soft (keep staged), Mixed (keep unstaged), and Hard (discard all changes).
- Cherry-pick: single-commit and multi-commit selection, with `-x` (append source reference) and `--no-commit` (stage only) options.
- Cherry-pick conflict detection: pauses with a banner showing conflicted files and provides Continue / Abort actions.
- Standard rebase: rebase the current branch onto any other branch via right-click context menu on the target branch label.
- Interactive rebase: drag-and-drop commit reordering with pick, squash, fixup, reword, and drop actions.
- Rebase conflict handling: pauses with a conflict banner and provides Continue / Abort actions.

### Fixed
- Dependency updates and rebase stability improvements.

## [0.1.0] - 2026-02-28

### Added
- Interactive Git history graph with virtual scrolling via `@tanstack/react-virtual`.
- Branch operations: create, rename, delete, checkout (local and remote tracking), and merge.
- Tag operations: create lightweight and annotated tags, delete, and push to remote.
- Stash operations: apply, pop, and drop stash entries displayed inline in the graph.
- Commit details panel (bottom or right) with file change list and diff viewer.
- Remote operations: fetch and push with upstream configuration.
- Pull operation for the currently checked-out branch (HEAD) via right-click context menu on the branch label.
- Remote management dialog: add, remove, and edit remotes without leaving the extension.
