---
title: Prune worktrees
description: Clean up worktrees whose folders no longer exist.
---

If you delete a worktree's folder yourself, Git still remembers it, and its branch stays locked. Pruning removes those
leftover records.

![A worktree whose folder is gone, marked stale](../../../assets/manual/worktree-prune/stale.png)

1. Click **Worktrees** in the toolbar. Worktrees without a folder are marked **STALE**.
2. Click **Prune** at the top right of the panel.
3. Check the list of folders and click **Prune**.

![The Prune Worktrees dialog](../../../assets/manual/worktree-prune/dialog.png)

Pruning runs `git worktree prune`. It deletes no files or branches, only the records and empty folders left
behind. If nothing is stale, the dialog says so. To clear a single stale worktree, click **Remove** on its row instead.

A folder on a drive that is not connected also counts as missing. Connect the drive before you prune if you still need that
worktree.

Click the round arrow next to **Prune** to read the list again.
