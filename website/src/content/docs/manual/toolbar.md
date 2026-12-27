---
title: Toolbar
description: What every button in the Speedy Git toolbar does.
---

The toolbar is the row at the top of every graph. It chooses what the graph shows, keeps it up to date, and
opens the settings and help.

![A graph with the toolbar at the top](../../../assets/manual/toolbar/overview.png)

## Choose what to show

![Three dropdowns, then Filter, Search, Compare and Worktrees](../../../assets/manual/toolbar/views.png)

| Control | What it does |
| --- | --- |
| First dropdown | [Chooses the repository](/manual/filter-repositories/), when the open folder contains several |
| Second dropdown | [Chooses the parent repository or a submodule](/manual/filter-submodules/), when there are submodules |
| **All Branches** | [Limits the graph to the branches you choose](/manual/filter-branches/) |
| **Filter** | Opens [a panel](/manual/filter-panel/) to filter by author, commit date and message |
| **Search** | Opens [a panel](/manual/search/) to find commits, authors, branches and tags |
| **Compare** | Opens [a panel](/manual/compare/) to compare two commits, branches or tags, or your working tree |
| **Worktrees** | Lists the [worktrees](/manual/worktree-open/) of the repository |

Only one of the four panels is open at a time. Click its button again, or press `Esc`, to close it. If the
commit details are open too, the first `Esc` closes those.

A button's color tells you about its panel:

- **Blue:** the panel is open.
- **Yellow:** the panel is closed, but still matters. **Filter** is yellow when a branch, author or date filter is on,
  **Compare** when you have picked something to compare, and **Worktrees** when this graph shows a linked worktree.

The exact colors come from your editor's theme.

## Update and navigate

![Refresh, Fetch, HEAD and New Tab](../../../assets/manual/toolbar/actions.png)

| Button | What it does |
| --- | --- |
| **Refresh** | Reads the repository again. You rarely need it, because the graph follows changes by itself. The `R` key does the same |
| **Fetch** | [Gets new commits](/manual/fetch/) from all remotes, and removes remote branches that no longer exist there. Your own branches do not change |
| **HEAD** | Jumps to the commit you have checked out, even if it is not loaded yet |
| **New Tab** | Opens [another graph](/manual/graph-tabs/) in its own editor tab, with its own filters and scroll position |

Speedy Git also fetches in the background when you open a graph or return to one, at most once a minute. The arrow
in the **Fetch** button moves while a fetch is running, and the button is disabled until it ends. It is also disabled
when the repository has no remote.

## Settings and help

![The number of loaded commits, then View, Remote, Settings, News, Manuals and Help](../../../assets/manual/toolbar/options.png)

| Item | What it does |
| --- | --- |
| **1000 loaded** | How many commits are loaded. More load as you scroll down |
| **View** | Opens the [View settings](/manual/view-settings/): columns and their order, author pictures, automatic links and the time limit for Git commands |
| **Remote** | [Adds, edits and removes remotes](/manual/manage-remotes/) |
| **Settings** | Opens the [Speedy Git section](/manual/all-settings/) of your editor's settings |
| **News** | Shows the [release notes](/manual/help-and-news/#read-the-release-notes) of each version |
| **Manuals** | Opens this manual in your browser |
| **Help** | [Explains the badges](/manual/help-and-news/) in the graph, and links to this website and support |

## Hide the labels

To save space, right-click any toolbar button and choose **Hide Labels**. This hides the text under every
button. Choose **Show Labels** to bring it back.

![The right-click menu of a toolbar button](../../../assets/manual/toolbar/labels-menu.png)

To hide the **Remote** button, right-click a button in the right group, such as **View** or **Help**, and choose
**Hide Remote Button**.

## In a narrow window

When there is not enough room, buttons move into **More** menus, shown as three dots. The right group moves first.
**Refresh**, **Fetch** and **HEAD** stay visible the longest.

![A narrow graph with the More menu open](../../../assets/manual/toolbar/narrow.png)
