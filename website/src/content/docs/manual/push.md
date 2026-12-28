---
title: Push
description: Send your commits to a remote, and force push after rewriting history.
---

Pushing sends the commits of a branch to a remote, so that other people can get them.

![The Push Branch dialog](../../../assets/manual/push/dialog.png)

## Push a branch

1. Right-click the badge of a local branch and choose **Push Branch**. You do not need to check it out first.
2. Choose the **Remote**. `origin` is chosen for you if there is one.
3. Click **Execute**.

![Push Branch in the menu of a branch](../../../assets/manual/push/menu.png)

Leave **--set-upstream / -u** checked. It connects your branch to the one on the remote, and [Pull](/manual/pull/) needs that
connection. Clear it when you push to a second remote, but want to keep pulling from the first.

Speedy Git runs the command shown at the bottom of the dialog, such as `git push -u origin main`.

After the push, your branch and the remote branch share one badge.

![main and origin/main in one badge](../../../assets/manual/push/after.png)

## If the push is rejected

Git refuses a push when the remote has commits that your branch does not have. [Fetch](/manual/fetch/) to see them, check out your branch,
[pull](/manual/pull/) and push again.

If you see this right after you amended, rebased or dropped commits that were already pushed, you need a force push.

## Force push

A force push replaces the branch on the remote with yours.

![The dialog with --force-with-lease chosen, and a warning](../../../assets/manual/push/force.png)

| Push mode | What it does |
| --- | --- |
| **Normal** | Only adds commits. Cannot remove anything |
| **--force-with-lease** | Replaces the remote branch, but only if it is still where it was when you last fetched. Choose this one |
| **--force** | Replaces the remote branch, whatever is there |

:::danger
Commits that are only on the remote branch disappear from it. Look at the graph before you force push: if `origin/<branch>` shows
commits from other people, bring them into your branch first. Speedy Git fetches by itself, so **--force-with-lease** does not stop you
from replacing commits that the graph already shows.
:::

If a fetch moves the remote branch in the graph while the dialog is open, Speedy Git does not force push and tells you. With
**--force**, commits that have not been fetched yet are overwritten without a warning.

To push a tag, see [Tags](/manual/tags/). To delete a branch on a remote, see [Branches](/manual/branches/).
