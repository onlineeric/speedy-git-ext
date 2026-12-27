---
title: 支援
description: 在哪裡尋求 Speedy Git 的協助，以及常見問題的解答。
---

提問、回報問題和建議新功能，都請到 [GitHub Issues](https://github.com/onlineeric/speedy-git-ext/issues)。請先搜尋，因為可能已有人問過。建立新的 issue 需要免費的 GitHub 帳號。

## 回報問題

請提供以下資料，讓問題更快找到原因：

- Speedy Git 的版本。它顯示在工具列 **Help**（說明）對話框的底部。
- 你的編輯器及其版本，例如 VS Code 或 Cursor。
- 你的作業系統。
- 重現問題的步驟。

:::caution
issue 是公開的。張貼螢幕截圖或記錄之前，請移除私人的儲存庫（repository）名稱、branch（分支）名稱、地址和程式碼。
:::

## 常見問題

### 缺少某些 commit

圖形可能使用了篩選。查看工具列左側的 branch 清單：顯示所有 branch 時，它的文字是 **All Branches**（所有分支）。**Filter**（篩選）按鈕變成黃色，表示正在使用 branch、作者或日期篩選。請參閱[篩選面板](/zh-tw/manual/filter-panel/)。

### Fetch 按鈕無法使用

可能是儲存庫沒有 remote（遠端），或 fetch（擷取）正在執行。把滑鼠停在按鈕上即可知道原因。若要新增 remote，按 **Remote**。

### Git 指令在一分鐘後停止

執行超過 60 秒的 Git 指令會被 Speedy Git 停止。如果儲存庫非常大，或 commit（提交）hook 較慢，請開啟工具列的 **View**（檢視），選擇 **Git** 分頁，調高 **Git command timeout**（Git 指令逾時）。設為 0 即沒有時間限制。

### 作者圖片顯示為英文縮寫

找不到作者電子郵件地址對應的圖片時，Speedy Git 會顯示縮寫。要使用 GitHub 的圖片，儲存庫的 `origin` remote 必須在 github.com。新的圖片會在背景逐漸出現。
