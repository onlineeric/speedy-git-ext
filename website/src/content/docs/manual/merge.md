---
title: Merge
description: Bring the work of another branch into the one you are on.
---

Merging adds everything that another branch has, and yours does not, to your current branch.

![The Merge Branch dialog](../../../assets/manual/merge/dialog.png)

1. [Check out](/manual/checkout/) the branch that should get the changes.
2. Right-click the badge of the other branch and choose **Merge into Current Branch**. You can also merge a remote branch, a tag or a
   single commit's row.
3. Choose options if you need them, and click **Merge**.

![The graph after merging release/1.1 into main](../../../assets/manual/merge/result.png)

The new commit at the top has two parents, and the lines of both branches meet there. If your branch has no commits of its own since
the two split, Git only moves it forward. This is called a *fast-forward*, and no new commit is needed.

## Options

| Option | What it does |
| --- | --- |
| **--squash** | Combines all incoming changes into one staged change, without a merge commit. Commit it yourself afterwards |
| **--no-commit** | Merges, but stops before the commit, so you can look at the result first |
| **--no-ff** | Always creates a merge commit, also when Git could fast-forward |

**--no-commit** also turns on **--no-ff**. Do not combine **--squash** with either of them, because Git refuses.

After **--no-commit**, commit in VS Code's **Source Control** view. Or right-click a commit and choose **Continue Merge** or **Abort
Merge**.

If both branches changed the same lines, Git stops and asks you to [resolve the conflicts](/manual/resolve-conflicts/).

## Merge or rebase?

A merge keeps the history as it happened, and is safe on shared branches. A [rebase](/manual/rebase/) gives a straight line, but
rewrites your commits.
