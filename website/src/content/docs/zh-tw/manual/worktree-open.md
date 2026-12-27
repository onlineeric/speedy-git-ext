---
title: 開啟 worktree
description: 查看儲存庫的所有 worktree，並在獨立的視窗中開啟。
---

按工具列的 **Worktrees**（工作目錄樹），即可查看這個儲存庫（repository）的所有資料夾。

![圖形上方的 Worktrees 面板](../../../../assets/manual/worktree-open/panel.png)

每一列顯示 branch（分支）、commit（提交）和資料夾。如果顯示 **detached**（分離）而不是 branch 名稱，表示直接 checkout（簽出）了某個 commit，沒有使用 branch。

| 標示 | 意思 |
| --- | --- |
| **MAIN WORKTREE**（主要工作目錄樹） | clone 或建立儲存庫時的資料夾 |
| **YOU ARE HERE**（你在這裡） | 這個圖形顯示的資料夾 |
| **STALE**（失效） | 資料夾已不存在。請參閱[清理 worktree](/zh-tw/manual/worktree-prune/) |

| 按鈕 | 功能 |
| --- | --- |
| **Open**（開啟） | 在新的 VS Code 視窗中開啟資料夾 |
| **Reveal**（顯示） | 在電腦的檔案管理員中顯示資料夾 |
| **Remove**（移除） | [移除](/zh-tw/manual/worktree-remove/) worktree（工作目錄樹）。主要的 worktree 和你目前所在的 worktree 無法移除 |

## 從圖形開啟

如果 branch 已在主要 worktree 以外的 worktree 中 checkout，它的標記會有外框，最後還有 **Worktrees** 圖示。在標記上按右鍵，選擇 **Open Worktree in New Window**（在新視窗中開啟工作目錄樹）。

![branch 右鍵選單中的 Open Worktree in New Window](../../../../assets/manual/worktree-open/menu.png)

沒有 branch 的 worktree 有自己的標記，顯示 **detached** 和資料夾名稱。在上面按右鍵可使用相同的指令。

如果 worktree 屬於你的工作區，也可以在[儲存庫清單](/zh-tw/manual/filter-repositories/)中選擇它，在這個圖形中查看。
