---
title: Troubleshooting
description: Answers to common problems with Speedy Git.
---

## The graph

### Some commits are missing

The graph is probably filtered. The branch list at the left of the toolbar says **All Branches** when every branch is shown. A yellow
**Filter** button means that a branch, author or date filter is on. Open the [filter panel](/manual/filter-panel/) and click **Reset
All**.

A message filter hides commits too, but does not turn the button yellow.

### New commits from other people do not appear

Click **Fetch** in the toolbar. Speedy Git also fetches by itself, but says nothing when that fails. After a click it shows the
reason. If Git needs a password, run `git fetch` once in a terminal, so that Git can ask you and remember it.

### I see empty rows while I scroll

Raise `speedyGit.overScan` in [the settings](/manual/all-settings/).

### A column is too narrow or missing

Click **View** in the toolbar. Check the column, or click **Reset column widths to defaults**.

### Authors show initials instead of pictures

Speedy Git found no picture, or has not asked yet. See [Avatars](/manual/avatars/).

## Commands

### A command is gray or missing

| What you see | Why |
| --- | --- |
| Most commands are gray | A merge, rebase, cherry-pick or revert is waiting for you. [Continue or abort it](/manual/resolve-conflicts/) |
| **Fetch** is disabled | The repository has no [remote](/manual/manage-remotes/), or something is still loading. Hold the mouse over the button to see more |
| **Drop Commit** is missing | The commit is not on your branch, or there is a merge after it. A merge, and the very first commit, cannot be dropped. See [Drop](/manual/drop/) |
| **Pull Branch** is missing | You can pull only the branch you have checked out. For another one, [fast-forward](/manual/fast-forward/) it |
| **Amend** and **Reword** cannot be chosen in a [fixup](/manual/fixup/) | Your Git is older than 2.32. Run `git --version` to check |

### A Git command stops after a minute

Speedy Git stops any command that takes longer than 60 seconds. For a very large repository or slow hooks, raise the
[Git command timeout](/manual/view-settings/#git-command-timeout).

### My push is rejected

Somebody else has pushed, or you rewrote history. See [If the push is rejected](/manual/push/#if-the-push-is-rejected).

### A rebase or cherry-pick stopped, but there is no Continue button

This can happen in a linked worktree or a submodule. Fix and stage the files, then run `git rebase --continue` or
`git cherry-pick --continue` in a terminal in that folder. To go back, use `--abort` instead of `--continue`.

### I lost a commit

It is almost certainly still there. See [Get a commit back](/manual/reset/#get-a-commit-back).

## The editor

### Ctrl+Shift+G opens something else

Many editors use the same keys for **Source Control**. Open **Keyboard Shortcuts** in your editor, search for `Speedy Git`, and choose
other keys.

### I want to see what Git said

Open the **Output** view of your editor and choose **Speedy Git** in its list. It shows the Git commands that failed, and their output.

## Still stuck?

[Ask for help](/support/). The page also says what to include in a report.
