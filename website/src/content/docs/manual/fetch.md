---
title: Fetch
description: Get new commits from your remotes without changing your own branches.
---

Fetching downloads what other people have pushed, and shows it in the graph. Your own branches and files do not change, so it is
always safe.

![Two new commits on origin/main, and the Fetch button in the toolbar](../../../assets/manual/fetch/result.png)

## Fetch now

Click **Fetch** in the toolbar. The arrow moves until Git has finished.

Speedy Git runs `git fetch --all --prune`. It asks every remote, and removes the badges of remote branches that no longer exist there.
A local branch with the same name stays.

## Fetching by itself

Speedy Git also fetches quietly when you:

- open a graph or return to it,
- switch to another repository,
- come back to your editor from another program.

This happens at most once a minute for each repository. While it runs, the arrow of the **Fetch** button moves
and you cannot click it. It never asks for a password and shows no message if it fails. If new
commits are missing, click **Fetch** to see the reason.

## Read the result

A remote branch has a cloud on its badge. In the picture, `origin/main` is ahead of `main`: two commits are on the remote, and not yet
in your branch.

- To add them to the branch you have checked out, [pull](/manual/pull/).
- To move another branch forward without checking it out, [fast-forward](/manual/fast-forward/) it.

The **Fetch** button is disabled when the repository has no remote. [Add one](/manual/manage-remotes/) first.
