---
title: 管理 remote
description: 新增、修改和移除儲存庫的 remote。
---

remote（遠端）是儲存庫（repository）的另一份副本，通常位於 GitHub 等伺服器上。大多數儲存庫只有一個，名為 `origin`。例如使用 fork（分叉）時，就需要第二個。

![有兩個 remote 的 Manage Remotes 對話框](../../../../assets/manual/manage-remotes/list.png)

按工具列的 **Remote**（遠端）開啟清單。如果沒有這個按鈕，請在工具列的 **View**（檢視）或 **Help**（說明）上按右鍵，選擇 **Show Remote Button**（顯示遠端按鈕）。

## 新增 remote

1. 按 **Add Remote...**（新增遠端）。
2. 輸入 **Name**（名稱）和 **URL**（網址）。URL 就是你執行 `git clone` 時使用的位址。
3. 按 **Add**（新增）。

![新增名為 bob 的 remote](../../../../assets/manual/manage-remotes/add.png)

Speedy Git 會立即從新的 remote fetch（擷取），它的 branch（分支）會以 `bob/main` 等名稱出現在圖形中。如果沒有出現，請檢查 URL，再按 [Fetch](/zh-tw/manual/fetch/) 查看 Git 的訊息。

## 修改位址

1. 按 remote 旁的 **Edit**（編輯）。
2. 修改 **URL**，然後按 **Save**（儲存）。

![編輯 remote 的 URL](../../../../assets/manual/manage-remotes/edit.png)

這裡無法更改名稱。如要重新命名 remote，請在終端機中使用 `git remote rename <old> <new>`。

## 移除 remote

按 **Remove**（移除）並確認。

![移除 remote 之前的確認](../../../../assets/manual/manage-remotes/remove.png)

這會從圖形中移除該 remote 和它的 branch。你的 local（本機）branch 和其中的 commit（提交）會保留，但不再與該 remote 相連。伺服器本身不受影響。

## 會使用哪一個 remote？

[Push Branch](/zh-tw/manual/push/)（推送分支）可讓你選擇，並預設為 `origin`。[tag](/zh-tw/manual/tags/)（標籤）的指令，以及從 local 標記進行的 [fast-forward](/zh-tw/manual/fast-forward/)（快轉），一律使用 `origin`。如果沒有 `origin`，則使用按字母順序的第一個。[Pull Branch](/zh-tw/manual/pull/)（拉取分支）使用該 branch 的 upstream（上游）。
