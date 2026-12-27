---
title: 建立 worktree
description: 在各自的資料夾中，同時處理兩個 branch。
---

worktree（工作目錄樹）是同一個儲存庫（repository）的另一個資料夾，其中 checkout（簽出）了另一個 branch（分支）。你可以在那裡修正錯誤，而這裡未完成的工作不受影響。

![Create Worktree 對話框](../../../../assets/manual/worktree-create/new-branch.png)

## 建立步驟

1. 在 commit（提交）上，或在 branch、tag（標籤）的標記上按右鍵，選擇 **Create worktree…**（建立工作目錄樹）。
2. 選擇要在新資料夾中 checkout 的內容。
3. 確認資料夾，如有需要可以修改。
4. 按 **Create Worktree**（建立工作目錄樹）。worktree 會在新的 VS Code 視窗中開啟。

![commit 右鍵選單中的 Create worktree…](../../../../assets/manual/worktree-create/menu.png)

## 選擇要 checkout 的內容

| 選項 | 功能 |
| --- | --- |
| **Use existing branch**（使用現有分支） | checkout 你所選的 local（本機）branch。只適用於 local branch |
| **Create a new branch**（建立新分支） | 建立從該處開始的 branch。請在下方輸入新名稱 |
| **Detached HEAD at**（分離的 HEAD）加上名稱 | 直接 checkout 該 commit，不使用 branch。適合查看舊版本 |

一個 branch 只能在一個 worktree 中 checkout。如果已在某個 worktree 中開啟，**Use existing branch** 會呈灰色，按 **Open the worktree in new window**（在新視窗中開啟工作目錄樹）即可前往。Git 也會拒絕目前在主要資料夾中 checkout 的 branch，請改選 **Create a new branch**。

## 選擇資料夾

worktree 預設放在儲存庫旁邊的資料夾，例如 `my-app.worktrees`。如果 branch 名稱含有斜線，可以選擇兩種資料夾：

| 選項 | `feature/checkout-flow` 的資料夾 |
| --- | --- |
| **Nested path**（巢狀路徑） | `my-app.worktrees/feature/checkout-flow` |
| **Flatten path**（單層路徑） | `my-app.worktrees/feature-checkout-flow` |

![現有的 branch 與單層資料夾](../../../../assets/manual/worktree-create/existing-branch.png)

如果建議的資料夾已存在，Speedy Git 會在名稱後加上數字。你也可以輸入自己的路徑，但必須是尚不存在的資料夾。變更 branch 名稱或要 checkout 的內容後，輸入的路徑會被取代。

對話框會執行 `git worktree add`，並顯示完整的指令。

若要保留選擇供下次使用，按 **Use Flatten path by default**（預設使用單層路徑）或 **Use Nested path by default**（預設使用巢狀路徑）。只有當你的選擇與已儲存的不同時，才會出現這個連結。如要將 worktree 放在其他位置，請在[設定](/zh-tw/manual/all-settings/)中變更 `speedyGit.worktree.basePath`。

## 複製 .env 檔案

新的 worktree 只有 Git 知道的檔案。勾選 **Copy git ignored .env\* files into the new worktree**（將 Git 忽略的 .env\* 檔案複製到新的工作目錄樹），即可帶入 `.env` 和 `.env.local` 等本機設定。只會複製儲存庫最上層的檔案；沒有這類檔案時，方塊會呈灰色。套件需要你自行在新資料夾中安裝。
