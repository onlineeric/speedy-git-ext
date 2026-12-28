---
title: Create a worktree
description: Work on two branches at the same time, each in its own folder.
---

A worktree is a second folder of the same repository, with another branch checked out in it. You can fix a bug there while
your unfinished work stays untouched here.

![The Create Worktree dialog](../../../assets/manual/worktree-create/new-branch.png)

## Create one

1. Right-click a commit, or the badge of a branch or tag, and choose **Create worktree…**.
2. Choose what to check out in the new folder.
3. Check the folder, and change it if you like.
4. Click **Create Worktree**. The worktree opens in a new VS Code window.

![Create worktree… in a commit's right-click menu](../../../assets/manual/worktree-create/menu.png)

## Choose what to check out

| Choice | What it does |
| --- | --- |
| **Use existing branch** | Checks out the local branch you clicked. Only for local branches |
| **Create a new branch** | Creates a branch that starts there. Type a new name below |
| **Detached HEAD at** and a name | Checks out the commit without a branch. Good for looking at an old version |

A branch can be checked out in only one worktree. If yours is already open in one, **Use existing branch** is gray, and
**Open the worktree in new window** takes you there. Git also refuses the branch that is checked out in your main folder:
choose **Create a new branch** instead.

## Choose the folder

By default, worktrees go to a folder next to your repository, such as `my-app.worktrees`. When the branch's name has a
slash, you can choose between two folders:

| Choice | Folder for `feature/checkout-flow` |
| --- | --- |
| **Nested path** | `my-app.worktrees/feature/checkout-flow` |
| **Flatten path** | `my-app.worktrees/feature-checkout-flow` |

![An existing branch and a flat folder](../../../assets/manual/worktree-create/existing-branch.png)

If a suggested folder already exists, Speedy Git adds a number to its name. You can also type a path of your own, to a folder
that does not exist yet. Changing the branch's name or what to check out replaces what you typed.

The dialog runs `git worktree add` and shows the full command.

To keep a choice for next time, click **Use Flatten path by default** or **Use Nested path by default**. The link appears
only when your choice differs from the saved one. To put worktrees somewhere else, change `speedyGit.worktree.basePath`
in the [settings](/manual/all-settings/).

## Copy your .env files

A new worktree has only the files that Git knows. Check **Copy git ignored .env\* files into the new worktree** to bring
your local settings along, such as `.env` and `.env.local`. Only
files at the top of your repository are copied. The box is gray when there are none. Install packages in the new folder
yourself.
