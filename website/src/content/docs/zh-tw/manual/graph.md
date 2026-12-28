---
title: 圖形
description: 認識 commit 圖形的列、線條、標記和欄位。
---

圖形顯示儲存庫（repository）的歷史，最新的在最上面。每一列是一個 commit（提交），彩色線條表示 branch（分支）在哪裡分開和合併。

![commit 圖形](../../../../assets/manual/graph/overview.png)

## 看懂線條

| 你看到的 | 意思 |
| --- | --- |
| 實心圓點 | 一個 commit |
| 空心圓 | merge（合併）：有兩個以上 父 commit的 commit |
| 較大的圓點 | HEAD（目前位置），也就是你目前 checkout（簽出）的 commit |
| 最上方的虛線圓 | 你尚未 commit 的變更 |
| 虛線 | 兩列之間有 commit 被篩選隱藏。未提交變更下方的短虛線則連到 HEAD |

訊息前的標記是 branch、tag（標籤）和 stash（貯藏）。圖示的意思請參閱[說明與最新消息](/zh-tw/manual/help-and-news/)。標記太多、放不下時，其餘的會收在帶有數字的 **+** 標記中，按一下即可查看。

將滑鼠停在標記上可看到更多資訊，例如哪些 remote（遠端）有這個 branch，或 tag 的訊息。

## 查看 commit 屬於哪裡

將滑鼠停在圓點上。提示會列出包含這個 commit 的所有 branch、tag 和 stash，並顯示 HEAD 是否包含它。提示也會列出 checkout 這個 commit 的 worktree（工作目錄樹），以及訊息第一行中的連結。

![commit 的提示，列出包含它的 branch、tag 和 stash](../../../../assets/manual/graph/tooltip.png)

## 移動

| 目的 | 做法 |
| --- | --- |
| 開啟 commit 的[詳細資料](/zh-tw/manual/commit-details/) | 按一下該列 |
| 移到下一個或上一個 commit | 按 `↓` 或 `↑` |
| 前往目前 checkout 的 commit | 按工具列的 **HEAD** |
| 載入較舊的 commit | 向下捲動 |
| 重新讀取儲存庫 | 按 `R` |

連續載入數次都沒有符合篩選的 commit 時，圖形下方會顯示略過了多少個。按 **Load more commits**（載入更多提交）可以往更早的歷史尋找。

## 選取多個 commit

按住 `Ctrl`（Mac 為 `Cmd`）再按一下，可逐一加入 commit；按住 `Shift` 再按一下，可選取一段範圍。接著在其中一個上按右鍵，即可[比較](/zh-tw/manual/compare/)或 cherry-pick（揀選）它們。

![選取三個 commit](../../../../assets/manual/graph/selection.png)

## 選擇欄位

按工具列的 **View**（檢視）可顯示、隱藏和重新排列欄位。**Graph**（圖形）永遠在最前面。

有兩個欄位一開始是隱藏的：

- **Commit Date**（提交日期）是建立 commit 的時間，**Author Date**（作者日期）是最初寫下變更的時間。經過 rebase（重定基底）、amend（修改）或 cherry-pick 之後，兩者會不同。
- **Signature**（簽章）顯示 commit 的[簽章](/zh-tw/manual/signatures/)是否可信。在圖形中，欄位名稱顯示為 **Sig**。

![顯示 Commit Date 欄位的圖形](../../../../assets/manual/graph/commit-date.png)

拖曳兩個欄位名稱之間的線可調整寬度，按兩下則會配合內容自動調整。Speedy Git 會分別記住每個儲存庫的欄位設定。

日期欄位旁的齒輪會開啟日期格式的設定。**Author**（作者）旁的齒輪會開啟[作者圖片](/zh-tw/manual/avatars/)設定，登入 GitHub 後就會消失。
