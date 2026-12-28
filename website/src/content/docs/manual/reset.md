---
title: Reset
description: Move the current branch back to an earlier commit.
---

Resetting moves your branch to another commit. Commits after it are no longer part of the branch. Use it to undo your latest
commits, or to start over from a known point.

![The three kinds of reset](../../../assets/manual/reset/menu.png)

1. Right-click the commit where the branch should be.
2. Point at **Reset Current Branch to Here** and choose what happens to your changes.

| Choice | Commits after this one | Your files |
| --- | --- | --- |
| **Soft (keep staged)** | Leave the branch | Do not change. The undone work is staged, ready to commit again |
| **Mixed (keep unstaged)** | Leave the branch | Do not change. Nothing is staged |
| **Hard (discard all)** | Leave the branch | Go back to this commit. Uncommitted changes are lost |

**Soft** and **Mixed** start at once, unless the branch is also on a remote. Then Speedy Git first reminds you that you will need to
force push. **Hard** always asks.

![The question before a hard reset](../../../assets/manual/reset/hard.png)

:::danger
**Hard** throws away every staged and unstaged change in the files that Git tracks. Nothing can bring them back.
[Stash](/manual/stashes/) them first if you are not sure.
:::

If the branch moved while the question was open, Speedy Git does not reset it and tells you.

## Get a commit back

Commits that leave a branch are not deleted at once. Git keeps them for some weeks, and you can find them with `git reflog` in a
terminal. Copy the hash, then run `git branch rescue <hash>` to give the commit a branch again.

If other people already have the commits, use [Revert](/manual/revert/) instead.
