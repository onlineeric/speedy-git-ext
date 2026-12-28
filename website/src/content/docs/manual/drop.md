---
title: Drop a commit
description: Remove one commit from the middle of your branch.
---

Dropping removes a commit and its changes from the current branch, and keeps the commits after it.

![The Drop Commit dialog](../../../assets/manual/drop/dialog.png)

1. [Commit](/manual/uncommitted-changes/) or [stash](/manual/stashes/) your changes. Git cannot drop a commit while files are modified.
2. Right-click the commit and choose **Drop Commit**.
3. Click **Drop Commit** again to confirm.

![Drop Commit in a commit's right-click menu](../../../assets/manual/drop/menu.png)

:::caution
This rewrites history: every commit after the dropped one gets a new hash. If the commit is on a remote, the dialog says so, and
you need to force push afterwards. If other people use the branch, [Revert](/manual/revert/) is the better choice.
:::

**Drop Commit** appears only for commits that can be removed one by one: commits of the current branch with no merge between them
and the end of the branch. A merge itself, or the very first commit of the repository, cannot be dropped.

If a later commit needs the changes you removed, Git stops and asks you to [resolve the conflicts](/manual/resolve-conflicts/). You
can also abort, and everything is as before.

To remove several commits at once, use an [interactive rebase](/manual/interactive-rebase/). If you dropped the wrong commit, see
[Get a commit back](/manual/reset/#get-a-commit-back).
