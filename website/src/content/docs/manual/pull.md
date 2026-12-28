---
title: Pull
description: Bring the newest commits from the remote into the branch you have checked out.
---

Pulling fetches new commits, and adds them to the branch you have checked out. Your files change too.

| Before | After |
| --- | --- |
| ![origin/main is two commits ahead of main](../../../assets/manual/pull/before.png) | ![main and origin/main are on the same commit](../../../assets/manual/pull/after.png) |

## Pull the current branch

1. [Commit](/manual/uncommitted-changes/) or [stash](/manual/stashes/) your changes, so that they cannot get in the way.
2. Right-click the badge of the branch you have checked out, and choose **Pull Branch**. It starts at once, without a dialog.

![Pull Branch in the menu of the current branch](../../../assets/manual/pull/menu.png)

Speedy Git runs `git pull`. Git pulls from the branch's *upstream*, the remote branch it is connected to. If there is none, Git says
that there is no tracking information. [Push](/manual/push/) once with **--set-upstream / -u** to connect them.

You can pull only the branch that you have checked out. For another one, use [Fast-forward](/manual/fast-forward/).

## If both sides have new commits

Git needs to know whether to merge or rebase. If you have not chosen yet, it stops with the message "Need to specify how to reconcile
divergent branches". Choose once in a terminal:

```bash
git config --global pull.rebase false   # merge
git config --global pull.rebase true    # rebase
```

You can also leave the setting alone, and use [Merge](/manual/merge/) or [Rebase](/manual/rebase/) on the badge of the remote branch.
Both let you look at the new commits first.

If the same lines changed on both sides, you need to [resolve the conflicts](/manual/resolve-conflicts/).
