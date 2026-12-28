---
title: Branch
description: 建立、重新命名和刪除 branch。
---

branch（分支）是一條有名稱的工作線。本頁說明 branch 本身的操作。如要在 branch 之間切換，請參閱 [Checkout](/zh-tw/manual/checkout/)（簽出）。

![branch 的右鍵選單](../../../../assets/manual/branches/menu.png)

## 建立 branch

1. 在 branch 要開始的 commit（提交）上按右鍵，選擇 **Create Branch Here...**（在此建立分支）。
2. 輸入名稱。如果名稱含有不允許的內容，會出現說明。
3. 如果想立即開始使用，勾選 **Checkout this branch after creating**（建立後簽出此分支）。
4. 按 **Create Branch**（建立分支）。

![Create Branch 對話框](../../../../assets/manual/branches/create.png)

在你 [push](/zh-tw/manual/push/)（推送）之前，新的 branch 只在你的電腦上。如果你使用 VS Code 的 `git.branchPrefix` 設定，名稱會以該前綴開頭。

## 重新命名 branch

在 local（本機）branch 的標記上按右鍵，選擇 **Rename Branch...**（重新命名分支），輸入新名稱後按 **OK**（確定）。

![Rename Branch 對話框](../../../../assets/manual/branches/rename.png)

這只會變更你電腦上的 branch，remote（遠端）上的 branch 會保留舊名稱。

## 刪除 branch

1. 在 local branch 的標記上按右鍵，選擇 **Delete Branch**（刪除分支）。目前所在的 branch 無法刪除。
2. 如果也要刪除 remote 上的 branch，勾選 **Also delete remote branch**（同時刪除遠端分支）。
3. 按 **Delete**（刪除）。

![Delete Branch 對話框](../../../../assets/manual/branches/delete.png)

如果 branch 有尚未 merge（合併）的 commit，Git 會拒絕。這時 Speedy Git 會詢問是否強制刪除。

![Force Delete Branch 對話框](../../../../assets/manual/branches/force-delete.png)

:::danger
**Force Delete**（強制刪除）可能會遺失只存在於這個 branch 的 commit。
:::

如果只要刪除 remote 上的 branch，在 `origin/feature/wishlist` 這類 remote 標記上按右鍵，選擇 **Delete Remote Branch**（刪除遠端分支）。所有使用這個 remote 的人都會受到影響。請先按工具列的 **Fetch**（擷取），查看其他人是否 push 了新的 commit。

如果對話框開啟期間，branch 在你的儲存庫（repository）中移動了，Speedy Git 就不會刪除，讓你重新查看。

## Branch 的其他操作

- [merge](/zh-tw/manual/merge/) 它，或 [rebase](/zh-tw/manual/rebase/)（重定基底）到它上面
- [push](/zh-tw/manual/push/)、[pull](/zh-tw/manual/pull/)（拉取）或 [fast-forward](/zh-tw/manual/fast-forward/)（快轉）
- 在圖形中[只顯示這個 branch](/zh-tw/manual/filter-branches/)
- [在獨立的資料夾中開啟](/zh-tw/manual/worktree-create/)
- 與另一個 branch [比較](/zh-tw/manual/compare/)
