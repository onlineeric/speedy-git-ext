---
title: 清理 worktree
description: 清除資料夾已不存在的 worktree。
---

如果你自行刪除了 worktree（工作目錄樹）的資料夾，Git 仍會記得它，而它的 branch（分支）也會一直被占用。prune（清理）會移除這些殘留的記錄。

![資料夾已不存在、標示為失效的 worktree](../../../../assets/manual/worktree-prune/stale.png)

1. 按工具列的 **Worktrees**（工作目錄樹）。沒有資料夾的 worktree 會標示為 **STALE**（失效）。
2. 按面板右上角的 **Prune**（清理）。
3. 確認資料夾清單，再按 **Prune**。

![Prune Worktrees 對話框](../../../../assets/manual/worktree-prune/dialog.png)

這會執行 `git worktree prune`，不會刪除任何檔案或 branch，只會移除記錄和遺留的空資料夾。如果沒有失效的 worktree，對話框會告訴你。如果只想清除其中一個，請改按該列的 **Remove**（移除）。

位於未連接磁碟上的資料夾，也會被視為不存在。如果仍需要該 worktree，請先連接磁碟再清理。

按 **Prune** 旁的圓形箭頭，可重新讀取清單。
