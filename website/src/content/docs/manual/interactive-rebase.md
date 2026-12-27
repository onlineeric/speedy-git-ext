---
title: Interactive rebase
description: Reorder, combine, reword or remove commits before you share them.
---

An interactive rebase lets you clean up a series of commits in one go.

![The first step, with a fixup commit already in place](../../../assets/manual/interactive-rebase/edit.png)

## Start

1. [Commit](/manual/uncommitted-changes/) or [stash](/manual/stashes/) your changes. Git cannot rebase while files are modified.
2. Right-click the commit **before** the first one you want to change, and choose **Interactive Rebase onto This Commit**.

The commit you clicked does not change. The list shows the commits after it, with the **oldest at the top**.

:::caution
Click a commit of your **current branch**, with no merge between it and the end of the branch. If the list contains a merge, Git
stops there, and all you can do is abort. To move your commits onto another branch, use [Rebase](/manual/rebase/).
:::

## 1. Configure

Drag the handle at the left to move a commit, and choose an action for each one:

| Action | What it does |
| --- | --- |
| **pick** | Keeps the commit |
| **reword** | Keeps the commit with a new message. Type it in the box that appears |
| **squash** | Combines it with the commit above, and combines the messages |
| **fixup** | Combines it with the commit above, and throws away its message |
| **drop** | Removes the commit and its changes |

The first commit cannot be **squash** or **fixup**, because there is nothing above it. A blue line joins the commits that will become
one. They move together when you drag them.

If the list has [fixup commits](/manual/fixup/), **Autosquash fixup/squash/amend commits** is checked, and they are already below the
commits they correct. Clear the box to place them yourself. A warning tells you when a fixup commit cannot be combined, because the commit it corrects is not in
the list. Start again from an earlier commit.

## 2. Squash Messages

![Editing the message of the combined commit](../../../assets/manual/interactive-rebase/messages.png)

If you chose **squash**, edit the message of each combined commit. Otherwise this step is skipped.

## 3. Confirm

![The list that Git will work through](../../../assets/manual/interactive-rebase/confirm.png)

Check the list and click **Start Rebase**. **Back** takes you to the earlier steps.

:::caution
This rewrites history. If you have pushed these commits, you need to force push afterwards. Do not do this on a branch that other
people work on.
:::

If a commit does not fit in its new place, Git stops and asks you to [resolve the conflicts](/manual/resolve-conflicts/). You can also
abort, and the branch is as before. After a mistake, see [Get a commit back](/manual/reset/#get-a-commit-back).
