---
title: 選擇檔案
description: 只對你選擇的檔案進行 stage、unstage、捨棄或 stash。
---

只想處理部分檔案，而不是全部時，請使用這個對話框。

![已選擇兩個檔案，準備 stage](../../../../assets/manual/select-files/stage.png)

## 選擇檔案和動作

1. 在 **Uncommitted Changes**（未提交的變更）列上按右鍵，選擇 **Select files for...**（選擇檔案）。
2. 勾選檔案。勾選 **Staged**（已暫存）或 **Unstaged**（未暫存）旁的方塊，可選取整個清單。
3. 選擇動作。每個動作都會顯示即將執行的 Git 指令。
4. 按下方的按鈕。按鈕會顯示動作和檔案數量，例如 **Stage (2)**。

| 動作 | 適用於 | 功能 |
| --- | --- | --- |
| **Stage**（暫存） | 未暫存的檔案 | 加入下一個 commit（提交） |
| **Unstage**（取消暫存） | 已暫存的檔案 | 從下一個 commit 中移出 |
| **Discard**（捨棄） | 未暫存的檔案 | 捨棄變更，並刪除未追蹤的檔案。執行前會再次確認 |
| **Stash with message**（貯藏並附上訊息） | 所有檔案 | 收進新的 [stash](/zh-tw/manual/stashes/)（貯藏） |

如果勾選的檔案都不適用，該動作會呈灰色。對話框會保持開啟，讓你繼續處理其他檔案。完成後，按 **Close**（關閉）。

每個清單旁的兩個圖示可切換清單和資料夾樹狀檢視。在樹狀檢視中，可以勾選整個資料夾。

## 只 stash 部分檔案

![附有訊息的 stash 動作](../../../../assets/manual/select-files/stash.png)

選擇 **Stash with message** 並輸入訊息，留空則會自動產生。其他檔案保持不變。重新命名的檔案一定會連同舊名稱一起 stash。

:::danger
Git 不會保留捨棄的變更。
:::
