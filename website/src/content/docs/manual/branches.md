---
title: Branches
description: Create, rename and delete branches.
---

A branch is a line of work with a name. This page is about the branches themselves. To switch between them, see
[Checkout](/manual/checkout/).

![The right-click menu of a branch](../../../assets/manual/branches/menu.png)

## Create a branch

1. Right-click the commit where the branch should start, and choose **Create Branch Here...**.
2. Type a name. If something in the name is not allowed, a message tells you what.
3. Check **Checkout this branch after creating** if you want to start working on it.
4. Click **Create Branch**.

![The Create Branch dialog](../../../assets/manual/branches/create.png)

The new branch is only on your computer until you [push](/manual/push/) it. If you use VS Code's `git.branchPrefix`
setting, the name starts with that prefix.

## Rename a branch

Right-click the badge of a local branch, choose **Rename Branch...**, type the new name and
click **OK**.

![The Rename Branch dialog](../../../assets/manual/branches/rename.png)

This changes only the branch on your computer. A branch on the remote keeps its old name.

## Delete a branch

1. Right-click the badge of a local branch and choose **Delete Branch**. You cannot delete the branch you are on.
2. Check **Also delete remote branch** if you want to delete it on the remote too.
3. Click **Delete**.

![The Delete Branch dialog](../../../assets/manual/branches/delete.png)

If the branch has commits that are not merged, Git refuses. Speedy Git then asks whether to delete it by force.

![The Force Delete Branch dialog](../../../assets/manual/branches/force-delete.png)

:::danger
**Force Delete** can lose the commits that are only on this branch.
:::

To delete only the branch on the remote, right-click a remote badge, such as `origin/feature/wishlist`, and choose **Delete
Remote Branch**. Everybody who uses the remote is affected.

Click **Fetch** in the toolbar first, to see commits that others have pushed to it.

If the branch moved in your repository while the dialog was open, Speedy Git deletes nothing, so you can look at it again.

## Other things you can do with a branch

- [Merge](/manual/merge/) it, or [rebase](/manual/rebase/) onto it
- [Push](/manual/push/), [pull](/manual/pull/) or [fast-forward](/manual/fast-forward/) it
- [Show only this branch](/manual/filter-branches/) in the graph
- [Open it in its own folder](/manual/worktree-create/)
- [Compare](/manual/compare/) it with another branch
