---
title: 疑難排解
description: Speedy Git 常見問題的解答。
---

## 圖形

### 缺少某些 commit

圖形可能使用了篩選。顯示所有 branch（分支）時，工具列左側的 branch 清單會顯示 **All Branches**（所有分支）。**Filter**（篩選）按鈕變成黃色，表示正在使用 branch、作者或日期篩選。請開啟[篩選面板](/zh-tw/manual/filter-panel/)，按 **Reset All**（全部重設）。

訊息篩選也會隱藏 commit（提交），但不會讓按鈕變成黃色。

### 沒有出現其他人的新 commit

按工具列的 **Fetch**（擷取）。Speedy Git 也會自動 fetch，但失敗時不會通知。按下按鈕後則會顯示原因。如果 Git 需要密碼，請在終端機執行一次 `git fetch`，讓 Git 詢問並記住密碼。

### 捲動時看到空白列

在[設定](/zh-tw/manual/all-settings/)中調高 `speedyGit.overScan`。

### 欄位太窄或不見了

按工具列的 **View**（檢視）。勾選該欄位，或按 **Reset column widths to defaults**（將欄寬重設為預設值）。

### 作者顯示縮寫而不是圖片

Speedy Git 找不到圖片，或尚未查詢。請參閱[作者圖片](/zh-tw/manual/avatars/)。

## 指令

### 指令呈灰色或不見了

| 情況 | 原因 |
| --- | --- |
| 大多數指令呈灰色 | 有 merge（合併）、rebase（重定基底）、cherry-pick（揀選）或 revert（還原）正在等待你處理。請[繼續或中止](/zh-tw/manual/resolve-conflicts/) |
| **Fetch** 無法使用 | 儲存庫（repository）沒有 [remote](/zh-tw/manual/manage-remotes/)（遠端），或仍在載入中。把滑鼠停在按鈕上可了解更多 |
| 沒有 **Drop Commit**（移除提交） | 該 commit 不在你的 branch 上，或之後有 merge。merge 本身和第一個 commit 也無法移除。請參閱 [Drop](/zh-tw/manual/drop/) |
| 沒有 **Pull Branch**（拉取分支） | 只能 pull（拉取）已 checkout（簽出）的 branch。其他 branch 請使用 [fast-forward](/zh-tw/manual/fast-forward/)（快轉） |
| 在 [fixup](/zh-tw/manual/fixup/)（修正）中無法選擇 **Amend**（修改）和 **Reword**（改寫訊息） | 你的 Git 版本低於 2.32。請執行 `git --version` 確認 |

### Git 指令在一分鐘後停止

執行超過 60 秒的指令會被 Speedy Git 停止。如果儲存庫非常大，或 hook 較慢，請調高 [Git 指令逾時](/zh-tw/manual/view-settings/#git-指令逾時)。

### push 被拒絕

其他人已經 push（推送），或你改寫了歷史。請參閱[如果 push 被拒絕](/zh-tw/manual/push/#如果-push-被拒絕)。

### rebase 或 cherry-pick 停下了，但沒有 Continue 按鈕

這可能發生在連結的 worktree（工作目錄樹）或 submodule（子模組）中。請修正並 stage（暫存）檔案，然後在該資料夾的終端機執行 `git rebase --continue` 或 `git cherry-pick --continue`。如要恢復原狀，請將 `--continue` 改為 `--abort`。

### 我遺失了一個 commit

它幾乎一定還在。請參閱[找回 commit](/zh-tw/manual/reset/#找回-commit)。

## 編輯器

### Ctrl+Shift+G 開啟了其他功能

許多編輯器將相同的按鍵用於 **Source Control**（原始檔控制）。請在編輯器中開啟 **Keyboard Shortcuts**（鍵盤快速鍵），搜尋 `Speedy Git`，並選擇其他按鍵。

### 我想看 Git 的訊息

開啟編輯器的 **Output**（輸出）檢視，在清單中選擇 **Speedy Git**。它會顯示失敗的 Git 指令及其輸出。

## 仍然無法解決？

請[尋求協助](/zh-tw/support/)。該頁也說明了回報時應包含的資料。
