---
title: 隱私權
description: Speedy Git 擴充功能和本網站收集哪些資料，以及如何關閉。
---

## 擴充功能

### 使用統計

Speedy Git 會收集匿名的使用統計，用來找出錯誤和決定改善方向。統計會傳送到 Microsoft 的 Azure Application Insights 服務，內容包括：

- 使用了哪些功能、是否成功或被取消，以及標準錯誤代碼
- 操作和啟動所需的時間；commit（提交）數量只以大約範圍表示
- 開啟了多少個儲存庫（repository）和資料夾，以及大約開啟了多少個圖形
- 編輯器、作業系統和 Speedy Git 及其版本，以及編輯器是在你的電腦上、網頁上還是遠端執行
- 你對部分 Speedy Git 設定的選擇
- VS Code 提供的匿名裝置識別碼和工作階段識別碼

絕不包括：

- 儲存庫或工作區的名稱和路徑，以及遠端網址
- branch（分支）、tag（標籤）、stash（貯藏）和 worktree（工作目錄樹）的名稱
- commit 的 hash（雜湊值）、訊息或變更
- 作者的姓名、電子郵件地址或圖片
- 檔案名稱、Git 設定或 Git 輸出
- 你輸入的任何內容，例如搜尋文字

**若要關閉，** 在設定中把 `speedyGit.telemetry.enabled` 設為關閉，或關閉整個編輯器的遙測。關閉任何一個，都會立即停止所有收集。

**若要查看傳送的內容，** 開啟 **Speedy Git Telemetry** 輸出頻道，它會記錄每個事件。編輯器、版本和識別碼等值，會在傳送時加入每個事件。[telemetry.json](https://github.com/onlineeric/speedy-git-ext/blob/main/telemetry.json) 列出所有可能的事件。

### 與其他服務的連線

| 服務 | 時機 | 傳送的內容 |
| --- | --- | --- |
| 你的 Git remote（遠端） | 你執行 fetch（擷取）、pull（拉取）或 push（推送）時；以及開啟或回到圖形時，在背景執行 | Git 本身傳送的資料 |
| GitHub | 尋找作者圖片時，而且 `origin` 位於 github.com | 儲存庫的名稱，以及該作者其中一個 commit 的 hash |
| Gravatar | 尋找 GitHub 沒有提供或尚未提供的作者圖片時 | 作者電子郵件地址的 MD5 雜湊值 |

把 `speedyGit.avatars.enabled` 設為關閉，就不會顯示圖片，Speedy Git 也不會再發出新的圖片要求。

**News**（最新消息）中的版本說明可能會顯示貢獻者的 GitHub 圖片。開啟說明時，會從 GitHub 載入這些圖片。

登入 GitHub 並非必要。GitHub 會要求你授予儲存庫的存取權，包括私人儲存庫，因為沒有更小而又適用的權限。Speedy Git 會在每次查詢圖片時將登入資訊傳送給 GitHub，不作其他用途。

## 本網站

本網站沒有分析程式碼、廣告或表單。你選擇的佈景主題儲存在你自己的瀏覽器中。

本網站由 Cloudflare 代管。為了傳送網頁，Cloudflare 會處理你的 IP 位址等技術資料。它只向我們提供訪客統計的總數，不會提供個別訪客的資料。請參閱 [Cloudflare 的隱私權政策](https://www.cloudflare.com/privacypolicy/)。

## 有疑問嗎？

請在 [GitHub Issues](https://github.com/onlineeric/speedy-git-ext/issues) 提出。issue 是公開的，請勿填寫個人資料。
