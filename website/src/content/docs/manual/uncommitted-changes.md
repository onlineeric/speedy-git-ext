---
title: Uncommitted changes
description: See, stage and discard the changes you have not committed yet.
---

When you change files, a row named **Uncommitted Changes** appears at the top of the graph. It counts your staged,
modified and untracked files. Click it to see them.

![The Uncommitted Changes row and its files in the details panel](../../../assets/manual/uncommitted-changes/overview.png)

The panel has two lists:

- **Staged Changes** will be part of your next commit.
- **Unstaged Changes** will not. New files that Git does not track yet are here too, marked **U**.

During a merge, rebase or cherry-pick that stopped, a third list shows the files with conflicts. See
[Resolve conflicts](/manual/resolve-conflicts/).

Speedy Git does not create ordinary commits. When your files are staged, write the message and commit in VS Code's
**Source Control** view.

## Work with one file

Click a file name to open its diff. The icons after the name do more:

| Icon | What it does |
| --- | --- |
| **↑ Stage file** | Moves the file to **Staged Changes** |
| **↓ Unstage file** | Moves it back |
| **Discard changes** (trash can) | Throws away the unstaged changes, after asking you |
| **Copy relative path** | Copies the file's path |
| **Open current version** | Opens the file in the editor |

The last two appear while the mouse is over the file.

**Stage All** and **Unstage All** above the lists move every file. The icon next to them opens all diffs of the list in one
editor.

## Discard changes

![The dialog that asks before it discards one file](../../../assets/manual/uncommitted-changes/discard.png)

Discarding brings back the staged version of the file, or the committed version if nothing is staged. A new, untracked
file is deleted.

:::danger
Git keeps no copy of discarded changes. If you may need them later, [stash](/manual/stashes/) them instead.
:::

## Work with all files

Right-click the **Uncommitted Changes** row.

![The right-click menu of the Uncommitted Changes row](../../../assets/manual/uncommitted-changes/menu.png)

| Command | What it does | Git command |
| --- | --- | --- |
| **Stage All Changes** | Stages everything, new files included | `git add -A` |
| **Unstage All Changes** | Empties the staged list. Your files stay as they are | `git reset HEAD` |
| **Select files for...** | Lets you [choose files](/manual/select-files/) first | |
| **Stash Everything…** | [Puts all changes away](/manual/stashes/) for later | `git stash push --include-untracked` |
| **Discard All Unstaged Changes** | Throws away everything that is not staged | `git checkout -- . && git clean -fd` |
| **Set as Compare Base** and **Compare with Base** | [Compares](/manual/compare/) your files with something else | |
| **Refresh** | Reads the repository again | |

A command appears only when it has something to work on.

![The dialog that asks before it discards all unstaged changes](../../../assets/manual/uncommitted-changes/discard-all.png)

:::danger
**Discard All** also deletes every untracked file. Files that Git ignores are safe.
:::
