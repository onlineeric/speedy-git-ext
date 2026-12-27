---
title: 所有設定
description: Speedy Git 的每個設定及其預設值。
---

按工具列的 **Settings**（設定）會開啟編輯器的設定，並只顯示 Speedy Git 的項目。變更會立即生效。

![編輯器中的 Speedy Git 設定](../../../../assets/manual/all-settings/settings.png)

與其他設定相同，你可以選擇 **User**（使用者）套用到所有專案，或選擇 **Workspace**（工作區）只套用到開啟的專案。

## 圖形

| 設定 | 功能 | 預設值 |
| --- | --- | --- |
| `speedyGit.batchCommitSize` | 每次載入多少個 commit（提交），範圍為 1 到 10000。數字較小時，圖形開啟較快；數字較大時，捲動期間較少載入 | `500` |
| `speedyGit.overScan` | 在可見範圍上下各預先準備多少列，範圍為 0 到 200。如果快速捲動時看到空白列，請調高 | `20` |
| `speedyGit.graphColors` | 線條和標記的顏色，使用十六進位色碼。依序使用，用完後從頭開始 | 10 種顏色 |
| `speedyGit.showRemoteBranches` | 顯示 remote（遠端）branch（分支）的標記 | 開啟 |
| `speedyGit.showTags` | 顯示 tag（標籤）的標記 | 開啟 |

## 日期

| 設定 | 功能 | 預設值 |
| --- | --- | --- |
| `speedyGit.dateFormat` | 圖形中日期的顯示方式，請見下表 | `relative` |
| `speedyGit.dateFormatCustom` | 自訂格式，在 `dateFormat` 為 `custom` 時使用。如果格式無效，會以 `relative` 顯示 | 空白 |

| 值 | 範例 |
| --- | --- |
| `relative` | 3h ago |
| `absolute` | 2026-05-18 14:32 |
| `absolute-date` | 2026-05-18 |
| `system` | 你的作業系統的格式 |
| `custom` | `MMM d, yyyy` 顯示為 May 18, 2026 |

自訂格式使用 [date-fns 的代碼](https://date-fns.org/docs/format)。

## 工具列與狀態列

| 設定 | 功能 | 預設值 |
| --- | --- | --- |
| `speedyGit.toolbar.showLabels` | 顯示[工具列](/zh-tw/manual/toolbar/)按鈕下方的文字 | 開啟 |
| `speedyGit.toolbar.showRemoteButton` | 顯示 **Remote**（遠端）按鈕 | 開啟 |
| `speedyGit.statusBarText` | 狀態列按鈕顯示的內容：`iconAndText`（圖示和文字）或只有 `icon`（圖示） | `iconAndText` |

## 作者與連結

| 設定 | 功能 | 預設值 |
| --- | --- | --- |
| `speedyGit.avatars.enabled` | 顯示[作者圖片](/zh-tw/manual/avatars/) | 開啟 |
| `speedyGit.avatars.refreshDays` | 圖片保留幾天後再重新查詢，範圍為 1 到 365 | `30` |
| `speedyGit.autolinks.remoteProvider.enabled` | 將 GitHub 和 GitLab 的參照變成[連結](/zh-tw/manual/autolinks/) | 開啟 |
| `speedyGit.autolinks.custom` | 你自己的連結規則 | 空白 |

連結規則在 `settings.json` 中的寫法如下：

```json
"speedyGit.autolinks.custom": [
  { "prefix": "TASK-", "url": "https://jira.example.com/browse/TASK-<num>" }
]
```

## Worktree

| 設定 | 功能 | 預設值 |
| --- | --- | --- |
| `speedyGit.worktree.basePath` | [新 worktree](/zh-tw/manual/worktree-create/)（工作目錄樹）的資料夾。`${repoName}` 代表儲存庫（repository）的名稱 | `../${repoName}.worktrees` |
| `speedyGit.worktree.folderNameStyle` | `feat/x` 這類 branch 的資料夾：`nested` 會建立 `feat/x`，`flat` 會建立 `feat-x` | `nested` |

## Git 與隱私權

| 設定 | 功能 | 預設值 |
| --- | --- | --- |
| `speedyGit.git.timeoutSeconds` | Git 指令可執行幾秒。最小值為 15，`0` 表示沒有限制 | `60` |
| `speedyGit.telemetry.enabled` | 傳送匿名使用統計。只有在編輯器本身的遙測設定也允許時才會傳送。請參閱[隱私權](/zh-tw/privacy/) | 開啟 |

圖形的欄位不在此清單中，請在[檢視設定](/zh-tw/manual/view-settings/)中選擇。
