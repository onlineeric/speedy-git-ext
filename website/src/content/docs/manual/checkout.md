---
title: Checkout
description: Switch to another branch or commit.
---

Checking out a branch changes your files to that branch, and your next commits go there. The badge of the branch you are on
has a ring in front of it.

## Check out a branch

Double-click the branch's badge. Or right-click the badge and choose **Checkout** and the branch's name.

![The Checkout command in a branch's right-click menu](../../../assets/manual/checkout/menu.png)

What happens next depends on where the branch exists:

| The branch is | Double-click | **Checkout** in the menu |
| --- | --- | --- |
| Only on your computer | Switches at once | Switches at once |
| On your computer and on a remote | Switches at once, without pulling | Asks whether to pull |
| Only on a remote | Creates a local branch that follows it, and switches | The same |

A remote badge, such as `origin/main`, always asks when you have a local branch with the same name.

## Pull or no pull

![The Checkout Branch dialog](../../../assets/manual/checkout/pull.png)

| Choice | What it does |
| --- | --- |
| **Pull** | Switches, then gets the newest commits from the branch's upstream |
| **No pull** | Only switches |

If the pull fails, for example because the branch has no upstream, you are still on the new branch.

If you clicked a remote badge and your local branch is at a different commit, the dialog says so. Checkout always switches
to your local branch. Choose **Pull** to update it.

## When your changes are in the way

Git refuses to switch when that would overwrite changes you have not committed. Speedy Git then offers to stash them first.

![The Stash Changes dialog](../../../assets/manual/checkout/stash.png)

Click **Stash & Checkout**. Your changes wait in a [stash](/manual/stashes/), and Speedy Git does not bring them back by
itself. Untracked files are not included: if one of them is in the way, move it or
[stash it](/manual/stashes/#create-a-stash) first.

## When the branch is open somewhere else

A branch can be checked out in only one [worktree](/manual/worktree-open/) at a time. Click **Open Worktree** to work on it
in its own window.

![The Branch Already in Use dialog](../../../assets/manual/checkout/worktree.png)

## Check out a commit

Right-click a commit's row and choose **Checkout this commit**, to look at your files as they were then.

![The Checkout Commit dialog](../../../assets/manual/checkout/commit.png)

You are now on no branch. Git calls this a *detached HEAD*. You can look around and run your project safely.

:::caution
Commits you make here belong to no branch and are easy to lose. To keep them,
[create a branch](/manual/branches/#create-a-branch) before you check out something else.
:::
