---
title: Fetch
description: 從 remote 取得新的 commit，而不改變你自己的 branch。
---

fetch（擷取）會下載其他人已經 push（推送）的內容，並顯示在圖形中。你自己的 branch（分支）和檔案不會改變，因此隨時都可以放心使用。

![origin/main 上有兩個新的 commit，以及工具列的 Fetch 按鈕](../../../../assets/manual/fetch/result.png)

## 立即 fetch

按工具列的 **Fetch**（擷取）。在 Git 完成之前，箭頭會持續移動。

Speedy Git 會執行 `git fetch --all --prune`。它會詢問每一個 remote（遠端），並移除已不存在於該處的 remote branch 標記。同名的 local（本機）branch 會保留。

## 自動 fetch

在下列情況，Speedy Git 也會在背景 fetch：

- 開啟圖形或回到圖形時
- 切換到另一個儲存庫（repository）時
- 從其他程式回到編輯器時

每個儲存庫每分鐘最多一次。執行時，**Fetch** 按鈕的箭頭會移動，而且無法按下。它不會要求輸入密碼，失敗時也不會顯示訊息。如果沒有看到新的 commit（提交），請按 **Fetch** 查看原因。

## 解讀結果

remote branch 的標記上有雲朵。在圖片中，`origin/main` 領先 `main`：有兩個 commit 在 remote 上，但還不在你的 branch 中。

- 如要將它們加入已 checkout（簽出）的 branch，請 [pull](/zh-tw/manual/pull/)（拉取）。
- 如要將另一個 branch 往前移動而不 checkout，請 [fast-forward](/zh-tw/manual/fast-forward/)（快轉）。

如果儲存庫沒有 remote，**Fetch** 按鈕會停用。請先[新增一個](/zh-tw/manual/manage-remotes/)。
