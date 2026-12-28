---
title: 清理 worktree
description: 清除文件夹已不存在的 worktree。
---

如果你自行删除了 worktree（工作树）的文件夹，Git 仍会记得它，而它的 branch（分支）也会一直被占用。prune（清理）会移除这些残留的记录。

![文件夹已不存在、标记为失效的 worktree](../../../../assets/manual/worktree-prune/stale.png)

1. 点击工具栏的 **Worktrees**（工作树）。没有文件夹的 worktree 会标记为 **STALE**（失效）。
2. 点击面板右上角的 **Prune**（清理）。
3. 确认文件夹列表，再点击 **Prune**。

![Prune Worktrees 对话框](../../../../assets/manual/worktree-prune/dialog.png)

这会执行 `git worktree prune`，不会删除任何文件或 branch，只会移除记录和遗留的空文件夹。如果没有失效的 worktree，对话框会告诉你。如果只想清除某个失效的 worktree，请改为点击其所在行的 **Remove**（移除）。

位于未连接磁盘上的文件夹，也会被视为不存在。如果仍需要该 worktree，请先连接磁盘再清理。

点击 **Prune** 旁的圆形箭头，可重新读取列表。
