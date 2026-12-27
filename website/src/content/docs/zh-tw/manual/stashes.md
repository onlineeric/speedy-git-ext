---
title: Stash
description: 暫時收起變更，之後再取回。
---

stash（貯藏）會為你保存未完成的變更，讓你在乾淨的檔案上處理其他工作。圖形會在建立 stash 時所在的 commit（提交）上顯示它。

![圖形中的新 stash，以及詳細資料面板中的檔案](../../../../assets/manual/stashes/details.png)

## 建立 stash

1. 在 **Uncommitted Changes**（未提交的變更）列上按右鍵，選擇 **Stash Everything…**（貯藏所有變更）。
2. 輸入訊息，方便之後辨認。也可以留空。
3. 按 **Stash**（貯藏）。

![Stash Everything 對話框](../../../../assets/manual/stashes/create.png)

這會收起所有變更，包括未追蹤的檔案。如果只想 stash 部分檔案，請使用[選擇檔案](/zh-tw/manual/select-files/#只-stash-部分檔案)。

## 查看 stash 的內容

按一下 stash 的列。[詳細資料面板](/zh-tw/manual/commit-details/)會列出其中的檔案，未追蹤的檔案有自己的清單。按一下檔案名稱即可開啟 diff（差異）。

## 取回變更

在 stash 的列或標記上按右鍵。

![stash 的右鍵選單](../../../../assets/manual/stashes/menu.png)

| 指令 | 功能 | Git 指令 |
| --- | --- | --- |
| **Apply Stash**（套用貯藏） | 取回變更，並保留 stash | `git stash apply` |
| **Pop Stash**（取出貯藏） | 取回變更，並移除 stash | `git stash pop` |
| **Drop Stash**（刪除貯藏） | 不使用，直接刪除 stash | `git stash drop` |
| **Copy Commit Hash**（複製提交雜湊值） | 複製 stash 的 hash（雜湊值） | |

**Apply Stash** 和 **Pop Stash** 會立即在你目前的 branch（分支）上執行。現有檔案中已 stage（暫存）的變更，取回後會變成未 stage。

- 如果相同的檔案有尚未 commit 的變更，Git 會拒絕，不做任何更動。請先 commit 或 stash 那些變更。
- 如果較新的 commit 改過這些檔案，Git 可能會在檔案中標示衝突。

這兩種情況都會保留 stash，即使使用 **Pop Stash** 也一樣。

## 刪除 stash

![刪除 stash 前的確認對話框](../../../../assets/manual/stashes/drop.png)

:::danger
**Drop Stash** 無法復原。
:::

`stash@{0}` 中的數字是 stash 在清單中的位置，`0` 是最新的。新增或移除 stash 後，數字會改變。
