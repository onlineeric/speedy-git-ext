---
title: Fast-forward a branch
description: Bring a local branch up to date with its remote branch without checking it out.
---

You are working on one branch, and another one is behind its remote. Fast-forwarding moves that other branch to the newest commit, while
your current branch and your files stay as they are.

![The Fast-forward Local Branch from Remote dialog](../../../assets/manual/fast-forward/dialog.png)

1. Right-click the badge of the local branch, or of its remote branch, and choose **Fast-forward Local Branch from Remote**.
2. Click **Fast-forward**.

![The command in the menu of release/1.1](../../../assets/manual/fast-forward/menu.png)

Speedy Git runs `git fetch origin release/1.1:release/1.1`. This gets the newest commits from the remote, also those that the graph does
not show yet.

![release/1.1 is now on the same commit as origin/release/1.1](../../../assets/manual/fast-forward/after.png)

## What happens in other cases

| Where you right-click | What the command does |
| --- | --- |
| A remote branch that you do not have locally | Creates the local branch and connects it to the remote one, without checking it out |
| The remote branch of the branch you have checked out | Does a [pull](/manual/pull/) instead, because your files must change too. The button in the dialog is **Pull** |
| A branch that is on the same commit as its remote branch | The command is not in the menu. If you expect new commits, [fetch](/manual/fetch/) first |

A local badge uses the `origin` remote if there is one. For another remote, right-click the badge of the remote branch.

## If it fails

- **Your local branch has commits of its own.** Git refuses, and nothing is lost. Check out the branch, then [pull](/manual/pull/) or
  [rebase](/manual/rebase/).
- **The branch is checked out in another worktree.** Git refuses, because it would change the files there. Pull in that
  [worktree](/manual/worktree-open/) instead.
- **The branch is not on the remote.** [Push](/manual/push/) it first.
