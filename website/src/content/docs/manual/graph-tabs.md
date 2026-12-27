---
title: Multiple graph tabs
description: Open several graphs, each with its own repository, filters and position.
---

You can open as many graphs as you like, each in its own editor tab. Use this to keep two repositories open, or to look at
one repository in two ways.

![Two graph tabs, one for each repository](../../../assets/manual/graph-tabs/tabs.png)

## Open another graph

Click **New Tab** in the toolbar, or run **Speedy Git: Open New Graph Tab** from the Command Palette. The new graph shows
the same repository, without the filters or search of the first. If the first shows a submodule, the new one starts at its
parent repository. Choose another repository in its
[first dropdown](/manual/filter-repositories/) if you want one.

Each tab is named after the repository or submodule it shows.

## See two graphs side by side

Split the editor as you would for a file: click the split icon at the top right of the tab, or press `Ctrl+\` (`Cmd+\` on a
Mac). A new graph opens next to the first. You can also drag a graph tab to the side of the window.

![Two graphs side by side](../../../assets/manual/graph-tabs/side-by-side.png)

## What each tab keeps for itself

| Separate for every tab | The same in every tab |
| --- | --- |
| Repository and submodule | The settings, such as colors and date format |
| Branch, author, date and message filters | Author pictures |
| Search and comparison | The repository itself |
| Selected commit and scroll position | |

Tabs of the same repository all follow its changes. When you commit or fetch in one, the others update too. A tab in the
background catches up when you return to it.

While a Git operation started in one tab is running, other tabs of the same folder show a short notice next to the number
of loaded commits. You can keep using them.

## Go back to a graph

`Ctrl+Shift+G` and the **Speedy Git** button in the status bar take you to the graph you used last. If one is open,
they do not open another, and they do not change what it shows.
