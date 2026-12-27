---
title: The graph
description: Read the rows, lines, badges and columns of the commit graph.
---

The graph shows the history of your repository, newest first. Each row is one commit, and the colored lines show where
branches split and join.

![The commit graph](../../../assets/manual/graph/overview.png)

## Read the lines

| You see | It means |
| --- | --- |
| Filled dot | A commit |
| Ring | A merge: a commit with two or more parents |
| Larger dot | HEAD, the commit you have checked out |
| Dashed ring at the top | Your uncommitted changes |
| Dashed line | A filter hides commits between two rows. The short one under your uncommitted changes leads to HEAD |

The badges before a message are branches, tags and stashes. [Help and News](/manual/help-and-news/) explains their icons.
When they do not all fit, the rest are behind a **+** badge with a number: click it to see them.

Hold the mouse over a badge to read more, such as the remotes that have the branch, or the message of a tag.

## See where a commit belongs

Hold the mouse over a dot. The tooltip lists every branch, tag and stash that contains the commit, and shows whether HEAD
does. It also lists the worktrees that have the commit checked out, and the links in the first line of its
message.

![The tooltip of a commit, with the branches, tag and stash that contain it](../../../assets/manual/graph/tooltip.png)

## Move around

| To | Do this |
| --- | --- |
| Open the [details](/manual/commit-details/) of a commit | Click its row |
| Move to the next or previous commit | Press `↓` or `↑` |
| Go to the commit you have checked out | Click **HEAD** in the toolbar |
| Load older commits | Scroll down |
| Read the repository again | Press `R` |

When a filter finds nothing in several loads in a row, a line under the graph says how many commits it skipped. Click **Load more commits** there to
look further back.

## Select several commits

Hold `Ctrl` (`Cmd` on a Mac) and click to add single commits, or hold `Shift` and click to select a range. Then right-click
one of them to [compare](/manual/compare/) or cherry-pick them.

![Three selected commits](../../../assets/manual/graph/selection.png)

## Choose the columns

Click **View** in the toolbar to show, hide and reorder the columns. **Graph** is always first.

Two columns are hidden at first:

- **Commit Date** shows when a commit was created. **Author Date** shows when the change was first written. They differ
  after a rebase, an amend or a cherry-pick.
- **Signature** shows whether you can trust a commit's [signature](/manual/signatures/). In the graph, its header is
  **Sig**.

![The graph with the Commit Date column](../../../assets/manual/graph/commit-date.png)

Drag the line between two column names to change a width. Double-click it to fit the contents. Speedy Git remembers the
columns for each repository.

The gear next to a date column opens the setting for the date format. The gear next to **Author** opens the
[avatar](/manual/avatars/) settings, and disappears after you sign in to GitHub.
