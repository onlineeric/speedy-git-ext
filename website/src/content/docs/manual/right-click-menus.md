---
title: Right-click menus
description: Every command in the right-click menus of Speedy Git.
---

Right-click something in the graph to see what you can do with it. This page lists every menu, so you can find a command
when you do not know where it is.

![The right-click menu of a commit](../../../assets/manual/right-click-menus/commit.png)

A menu shows only the commands that make sense for the item you clicked. For example, **Amend Last Commit...** appears
only on the commit you have checked out. A gray command is not available right now, for example because a rebase is in
progress. Commands in red can remove something.

## Commit

Right-click a commit's row, away from its badges.

| Command | What it does |
| --- | --- |
| [**Checkout this commit**](/manual/checkout/) | Switches your files to this commit, without a branch |
| [**Amend Last Commit...**](/manual/amend/) | Changes the last commit |
| [**Cherry-Pick Commit**](/manual/cherry-pick/) or **Cherry-Pick Selected Commits** | Copies the commit onto the current branch. With several commits selected, it copies them all |
| [**Merge into Current Branch**](/manual/merge/) | Merges this commit and everything before it |
| [**Create Fixup Commit...**](/manual/fixup/) | Creates a commit that will later be combined with this one |
| [**Rebase Current Branch onto This Commit**](/manual/rebase/) | Moves your branch so that it starts here |
| [**Interactive Rebase onto This Commit**](/manual/interactive-rebase/) | Lets you reorder, combine, reword or drop the commits after this one |
| [**Revert Commit**](/manual/revert/) | Creates a new commit that undoes this one |
| [**Drop Commit**](/manual/drop/) | Removes the commit from the current branch |
| [**Reset Current Branch to Here**](/manual/reset/) | Moves the current branch to this commit. Choose **Soft**, **Mixed** or **Hard** |
| [**Set as Compare Base**](/manual/compare/) and **Compare with Base** | Compare this commit with another one |
| [**Compare these commits**](/manual/compare/) | Compares the oldest and the newest of the selected commits |
| [**Create Branch Here...**](/manual/branches/) and [**Create Tag Here...**](/manual/tags/) | Create a branch or a tag on this commit |
| [**Create worktree…**](/manual/worktree-create/) | Opens this commit in a folder of its own |
| [**Copy**](/manual/copy/) | Copies the commit's full hash, short hash or message |

While a merge or a revert is waiting for you, the menu also has **Continue** and **Abort** for it. See [Resolve conflicts](/manual/resolve-conflicts/).

:::danger
**Reset Current Branch to Here** with **Hard (discard all)** throws away your uncommitted changes. Speedy Git asks you
to confirm first.
:::

## Branch

Right-click a branch badge. The first group acts on the branch. Below it are the commands for the commit under the badge.

![The right-click menu of a branch](../../../assets/manual/right-click-menus/branch.png)

| Command | What it does |
| --- | --- |
| [**Checkout**](/manual/checkout/) and the branch's name | Switches to the branch |
| [**Merge into Current Branch**](/manual/merge/) | Merges the branch into the one you are on |
| [**Rebase Current Branch onto This**](/manual/rebase/) | Moves your branch so that it starts at the end of this one |
| [**Rename Branch...**](/manual/branches/) | Renames a local branch |
| **Add branch to filter** or **Remove branch from filter** | Shows only the chosen branches. See [Filter branches](/manual/filter-branches/) |
| [**Delete Branch**](/manual/branches/) or **Delete Remote Branch** | Deletes the branch on your computer or on the remote |
| [**Push Branch**](/manual/push/) and [**Pull Branch**](/manual/pull/) | Send commits to the remote, or get them for the current branch |
| [**Fast-forward Local Branch from Remote**](/manual/fast-forward/) | Updates a local branch without checking it out |
| [**Create worktree…**](/manual/worktree-create/) | Opens the branch in a folder of its own |
| [**Open Worktree in New Window**](/manual/worktree-open/) and [**Remove Worktree…**](/manual/worktree-remove/) | For a branch that is already checked out in a worktree |
| [**Set as Compare Base**](/manual/compare/) and **Compare with Base** | Compare this branch with another branch, tag or commit |
| [**Copy**](/manual/copy/) | Copies the branch's name, or the hash or message of its commit |

## Tag

![The right-click menu of a tag](../../../assets/manual/right-click-menus/tag.png)

A tag's menu has [**Merge into Current Branch**](/manual/merge/), [**Push Tag**](/manual/tags/), [**Delete Tag**](/manual/tags/), [**Create worktree…**](/manual/worktree-create/), the two compare
commands and [**Copy Tag Name**](/manual/copy/), and the same commands for the commit as a branch.

## Stash

![The right-click menu of a stash](../../../assets/manual/right-click-menus/stash.png)

| Command | What it does |
| --- | --- |
| [**Apply Stash**](/manual/stashes/) | Brings the changes back and keeps the stash |
| [**Pop Stash**](/manual/stashes/) | Brings the changes back and removes the stash |
| [**Drop Stash**](/manual/stashes/) | Deletes the stash without using it |
| [**Copy Commit Hash**](/manual/copy/) | Copies the stash's hash |

## Uncommitted Changes

![The right-click menu of the Uncommitted Changes row](../../../assets/manual/right-click-menus/uncommitted.png)

| Command | What it does |
| --- | --- |
| [**Stage All Changes**](/manual/uncommitted-changes/) and [**Unstage All Changes**](/manual/uncommitted-changes/) | Choose everything, or nothing, for the next commit |
| [**Select files for...**](/manual/select-files/) | Stages, unstages, stashes or discards only the files you pick |
| [**Stash Everything…**](/manual/stashes/) | Puts all changes away for later |
| [**Discard All Unstaged Changes**](/manual/uncommitted-changes/) | Throws away every change that is not staged |
| [**Set as Compare Base**](/manual/compare/) and **Compare with Base** | Compare your files with a commit, branch or tag |
| **Refresh** | Reads the repository again |

## Worktree

A worktree that has a commit checked out instead of a branch has a badge of its own. Its menu has
[**Open Worktree in New Window**](/manual/worktree-open/) and [**Remove Worktree…**](/manual/worktree-remove/).

## Authors, dates and the toolbar

| Right-click | Commands |
| --- | --- |
| A name in the **Author** column | **Add Author to filter** or **Remove Author from filter** |
| A date in the **Commit Date** column | **Filter from this date** and **Filter to this date**. This column is hidden until you turn it on under **View** |
| Any toolbar button | **Hide Labels** or **Show Labels**, and for the right group **Hide Remote Button** or **Show Remote Button** |

See [Filter panel](/manual/filter-panel/) for the filters, and [Toolbar](/manual/toolbar/#hide-the-labels) for the labels.
