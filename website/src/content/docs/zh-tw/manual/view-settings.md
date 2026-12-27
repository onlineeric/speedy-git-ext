---
title: 檢視設定
description: 選擇圖形的欄位，以及 Git 指令可執行多久。
---

工具列的 **View**（檢視）按鈕會開啟查看圖形時可能想更改的設定。也可以按 **Author**（作者）欄標題中的齒輪。[登入 GitHub](/zh-tw/manual/avatars/#登入-github) 後，齒輪就不再顯示。

![Settings 對話框的 View 分頁](../../../../assets/manual/view-settings/view.png)

## 欄位

| 目的 | 操作 |
| --- | --- |
| 顯示或隱藏欄位 | 使用旁邊的核取方塊 |
| 移動欄位 | 拖曳左側的把手 |
| 更改寬度 | 在圖形中拖曳欄位標題的邊緣。在邊緣按兩下可配合內容調整 |
| 還原所有寬度 | 按 **Reset column widths to defaults**（將欄寬重設為預設值） |

**Graph**（圖形）一律顯示，而且永遠在最前面。**Author Date**（作者日期）是變更最初寫下的時間。**Commit Date**（提交日期）是 commit（提交）建立的時間，例如由之後的 rebase（重定基底）建立。

**Signature**（簽章）欄會檢查它顯示的每個 commit。在大型儲存庫（repository）中，這可能會讓電腦持續忙碌，因此只在需要時顯示。請參閱[簽章](/zh-tw/manual/signatures/)。

Speedy Git 會分別記住每個儲存庫的欄位設定。

此分頁的右側與作者圖片有關，請參閱[作者圖片](/zh-tw/manual/avatars/)。**AutoLinks**（自動連結）分頁的說明在[自動連結](/zh-tw/manual/autolinks/)。

## Git 指令逾時

![Git 分頁，有尚未儲存的變更](../../../../assets/manual/view-settings/git.png)

執行超過 60 秒的 Git 指令會被 Speedy Git 停止。如果儲存庫非常大，或 hook 需要較長時間，請在 **Git** 分頁調高 **Git command timeout**（Git 指令逾時）。最小值為 15。設為 `0` 時，指令永遠不會被停止，但卡住的指令會一直執行，直到你重新載入視窗。

## 儲存變更

核取方塊會立即生效。**AutoLinks** 和 **Git** 分頁中的文字與數字則需要儲存：

- 分頁上的圓點和底部的文字會顯示哪些尚未儲存。
- **Save**（儲存）和 **Save and Close**（儲存並關閉）會保留變更。**Discard and Close**（捨棄並關閉）會放棄變更。
- 在此之前，按 `Esc` 或在外面按一下都不會關閉對話框。

其他可以更改的項目，請參閱[所有設定](/zh-tw/manual/all-settings/)。
