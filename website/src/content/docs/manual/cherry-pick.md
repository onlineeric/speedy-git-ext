---
title: Cherry-pick
description: Copy one or more commits onto the branch you are on.
---

Cherry-picking copies a commit from another branch, for example to bring a bug fix into a release. The original commit stays
where it is, and the copy gets a hash of its own.

![The Cherry-Pick dialog](../../../assets/manual/cherry-pick/dialog.png)

## Copy one commit

1. Check out the branch that should get the commit.
2. Right-click the commit and choose **Cherry-Pick Commit**.
3. Choose the options you need, and click **Cherry-Pick**.

| Option | What it does | Git option |
| --- | --- | --- |
| **Append source commit reference** | Adds the hash of the original commit to the message. Has no effect when you only stage | `-x` |
| **Stage changes only (do not commit)** | Puts the changes in your staged files, so you can edit them and commit yourself | `--no-commit` |

Speedy Git remembers both options until you close the graph.

## Copy several commits

1. Hold `Ctrl` (`Cmd` on a Mac) and click each commit, or hold `Shift` and click to select a range.
2. Right-click one of them and choose **Cherry-Pick Selected Commits**.

![Two selected commits, and the command that copies both](../../../assets/manual/cherry-pick/several.png)

The oldest commit is copied first. If the selection contains a merge, the command is gray: copy that merge by itself.

## Copy a merge

A merge has two or more parents, and Git needs to know which one to compare it with. Choose the parent that is the branch the
merge was made into, usually **Parent 1**. The copy then contains everything the merge brought in.

![Choosing the mainline parent of a merge](../../../assets/manual/cherry-pick/merge.png)

If the changes do not fit your branch, Git stops and asks you to [resolve the conflicts](/manual/resolve-conflicts/). If your
branch already has the changes, nothing is committed and a message says so. If a yellow bar appears
afterwards, click **Abort**. This cancels the whole cherry-pick, including commits that were already copied.
