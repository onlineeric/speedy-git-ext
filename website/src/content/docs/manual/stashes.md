---
title: Stashes
description: Put your changes away for later, and bring them back.
---

A stash keeps unfinished changes for you, so you can work on something else with clean files. Stashes appear in the graph,
each on the commit where you made it.

![A new stash in the graph, with its files in the details panel](../../../assets/manual/stashes/details.png)

## Create a stash

1. Right-click the **Uncommitted Changes** row and choose **Stash Everything…**.
2. Type a message, so you can recognize the stash later. You can leave it empty.
3. Click **Stash**.

![The Stash Everything dialog](../../../assets/manual/stashes/create.png)

This puts away all your changes, untracked files included. To stash only some files, use
[Select files](/manual/select-files/#stash-only-some-files).

## Look inside a stash

Click the stash's row. The [details panel](/manual/commit-details/) lists its files, with untracked files in a list of their
own. Click a file name to open its diff.

## Bring the changes back

Right-click the stash's row or badge.

![The right-click menu of a stash](../../../assets/manual/stashes/menu.png)

| Command | What it does | Git command |
| --- | --- | --- |
| **Apply Stash** | Brings the changes back and keeps the stash | `git stash apply` |
| **Pop Stash** | Brings the changes back and removes the stash | `git stash pop` |
| **Drop Stash** | Deletes the stash without using it | `git stash drop` |
| **Copy Commit Hash** | Copies the stash's hash | |

**Apply Stash** and **Pop Stash** start at once, on the branch you are on now. Staged changes to
existing files come back unstaged.

- If the same files have uncommitted changes, Git refuses and changes nothing. Commit or stash those changes first.
- If the files were changed by newer commits, Git may mark a conflict in them.

In both cases the stash is kept, also after **Pop Stash**.

## Delete a stash

![The dialog that asks before it drops a stash](../../../assets/manual/stashes/drop.png)

:::danger
You cannot undo **Drop Stash**.
:::

The number in `stash@{0}` is the stash's place in the list, and `0` is the newest. The numbers change when you add or remove
a stash.
