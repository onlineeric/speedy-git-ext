---
title: 說明與最新消息
description: 查詢標記的意思、取得支援，以及閱讀版本說明。
---

工具列右端有三個按鈕可以解答疑問：**News**（最新消息）顯示每個版本的變更，**Manuals**（使用手冊）在瀏覽器中開啟這份手冊的英文版，**Help**（說明）解釋圖形中的標記並提供支援連結。

## 查看標記圖例

按一下 **Help**。對話框最上方是本網站的連結，接著列出所有標記。

![含有標記圖例的 Help 對話框](../../../../assets/manual/help-and-news/help.png)

圖示遵循同一個規則：分岔表示 branch（分支）在你的電腦上，雲表示它在 remote（遠端）上。同時有兩個圖示，表示兩邊都有。

| 標記 | 意思 |
| --- | --- |
| 分岔 | 不在 remote 上的 local branch（本機分支） |
| 雲 | remote branch（遠端分支），而且本機沒有同名的 branch |
| 分岔和雲 | 兩邊都有這個 branch。如果有多個 remote，雲後面的數字表示數量 |
| 外框和 worktree 圖示 | 這個 branch 已在連結的 worktree（工作目錄樹）中 checkout（簽出） |
| 標記前的圓環 | HEAD（目前位置），也就是你目前 checkout 的 commit（提交） |
| 標籤圖示 | tag（標籤） |
| 沒有圖示 | stash（貯藏） |

當 local branch 和 remote branch 位於不同的 commit 時，你會看到兩個分開的標記。

把滑鼠停在標記上可以看到更多資訊，例如 remote 的名稱或 tag 的訊息。按兩下 branch 標記，即可切換到該 branch。

## 取得支援

在 **Help** 對話框中向下捲動。按一下連結會在瀏覽器中開啟；按一下複製圖示，可複製提問和回報問題的網址。

![GitHub Issues、原始碼、更新紀錄和 Marketplace 的連結](../../../../assets/manual/help-and-news/links.png)

Speedy Git 的版本顯示在左下角，回報問題時請附上。[支援](/zh-tw/support/)頁列出了其他有用的資料。

## 閱讀版本說明

按一下 **News**。對話框會顯示最新的版本說明。按底部的箭頭，可以閱讀較舊或較新的說明。

![其中一個版本的說明](../../../../assets/manual/help-and-news/news.png)

安裝 Speedy Git 或更新到有新說明的版本後，第一次開啟圖形時，這個對話框會自動顯示一次。三秒後才能按 **Close**（關閉）。並非每個版本都有說明，完整清單請看[更新紀錄](/zh-tw/changelog/)。
