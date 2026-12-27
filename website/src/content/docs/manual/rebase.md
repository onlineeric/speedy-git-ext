---
title: Rebase
description: Move your commits so that they start from another branch or commit.
---

Rebasing takes the commits of your current branch and writes them again on top of another branch. The history becomes a straight
line, as if you had started your work today.

| Before | After |
| --- | --- |
| ![The three latest commits of main start from an older commit](../../../assets/manual/rebase/before.png) | ![The same three commits follow the wishlist commit](../../../assets/manual/rebase/after.png) |

1. [Commit](/manual/uncommitted-changes/) or [stash](/manual/stashes/) your changes. Git cannot rebase while files are modified.
2. Right-click the badge of the branch you want to build on, and choose **Rebase Current Branch onto This**. For a commit, right-click
   its row and choose **Rebase Current Branch onto This Commit**.
3. Choose options if you need them, and click **Rebase**.

![The Rebase Current Branch dialog](../../../assets/manual/rebase/dialog.png)

| Option | What it does |
| --- | --- |
| **Ignore Date** | Gives the rebased commits the current time. Otherwise they keep their author dates |
| **Autosquash fixup/squash commits** | Combines [fixup commits](/manual/fixup/) with the commits they correct. It is checked for you when there are any |

:::caution
Every rebased commit gets a new hash. If you have pushed the branch, you need to force push afterwards. Do not rebase a branch that
other people work on.
:::

If a warning says that a fixup commit won't be applied, the commit it corrects is not among the rebased ones. Rebase onto an earlier
commit instead.

Merge commits are left out: only the ordinary commits are written again.

If a commit does not fit in its new place, Git stops and asks you to [resolve the conflicts](/manual/resolve-conflicts/). You can also
abort, and the branch is as before.

If your branch, or the one you are building on, moved while the dialog was open, Speedy Git does not start the rebase and tells you.

To change, combine or remove commits on the way, use an [interactive rebase](/manual/interactive-rebase/).
