---
title: Filter branches
description: Show only the branches you are working with.
---

A busy repository can have hundreds of branches. The third dropdown in the toolbar limits the graph to the ones you
choose.

![The branch list with local and remote branches](../../../assets/manual/filter-branches/list.png)

## Choose branches

1. Click **All Branches**.
2. Type part of a name to shorten the list.
3. Click each branch you want to see. The list stays open, so you can choose several.
4. Click outside the list, or press `Esc`, to close it.

![Choosing one branch in a shortened list](../../../assets/manual/filter-branches/chosen.png)

A tick marks each chosen branch, and an asterisk (`*`) marks the branch you are on. Local and remote branches are separate
entries: `main` is on your computer, and `origin/main` is on the remote.

The graph now shows the chosen branches and all commits they contain. Rows that do not belong to them are hidden, which
can include your stashes and uncommitted changes.

![The graph with only one branch](../../../assets/manual/filter-branches/one-branch.png)

While a branch filter is on, the **Filter** button is yellow. The [Filter panel](/manual/filter-panel/) shows the chosen
branches, each with a **×** to remove it.

### The two commands at the top

| Command | What it does |
| --- | --- |
| **All Branches** | Removes the branch filter |
| **Select all Local Branches** | Adds every branch that is on your computer. Remote branches you already chose stay chosen |

## Use a branch's badge

You can also add a branch from the graph: right-click its badge and choose **Add branch to filter**. This adds the local
and the remote branch of that name together. Choose **Remove branch from filter** in the same menu to take them out.

![Add branch to filter in the right-click menu of a branch](../../../assets/manual/filter-branches/badge-menu.png)

## Good to know

- The filter belongs to this graph tab. It ends when you close the tab or switch to another repository.
- If a chosen branch is deleted, it leaves the filter by itself.
- **HEAD** in the toolbar still takes you to your current commit. If the filter hides that commit, it is shown dimmed.
