---
title: 移除 worktree
description: 完成後刪除 worktree 的資料夾，也可以一併刪除 branch。
---

工作完成後，即可移除 worktree（工作目錄樹）。其 branch（分支）上的 commit（提交）仍會保留在儲存庫（repository）中。

![Remove Worktree 對話框](../../../../assets/manual/worktree-remove/dialog.png)

1. 按工具列的 **Worktrees**（工作目錄樹），再按該列的 **Remove**（移除）。也可以在圖形中的標記上按右鍵，選擇 **Remove Worktree…**（移除工作目錄樹）。
2. 選擇需要的選項。
3. 按 **Remove**。

| 選項 | 使用時機 |
| --- | --- |
| **Force remove**（強制移除） | worktree 有尚未 commit 的變更、新檔案或 submodule（子模組）。沒有勾選時，Git 會拒絕 |
| **Also delete branch**（同時刪除分支） | 也不再需要這個 branch，例如已經 merge（合併） |
| **Force delete branch**（強制刪除分支） | branch 有尚未 merge 的 commit，而且你願意失去它們。勾選 **Also delete branch** 後才會出現 |

:::danger
- Git 忽略的檔案（例如 `.env`）會隨資料夾一起刪除，即使沒有勾選 **Force remove** 也一樣。
- **Force remove** 會刪除該資料夾中尚未 commit 的變更。
- **Force delete branch** 可能會遺失 commit。
- 如果 worktree 顯示 **detached**（分離），請先為你在那裡建立的 commit [建立 branch](/zh-tw/manual/branches/#建立-branch)。它們不屬於任何 branch，否則會遺失。
:::

對話框會執行 `git worktree remove <資料夾>`，勾選 **Force remove** 時加上 `--force`，之後再以 `git branch -d` 或 `-D` 刪除 branch。

![同時移除 worktree 和 branch](../../../../assets/manual/worktree-remove/with-branch.png)

如果資料夾已移除，但 branch 沒有刪除，對話框會保持開啟。勾選 **Force delete branch** 並按 **Delete Branch**（刪除分支），或按 **Close**（關閉）保留 branch。

請先關閉顯示該 worktree 的 VS Code 視窗，否則那個視窗會停留在已不存在的資料夾。
