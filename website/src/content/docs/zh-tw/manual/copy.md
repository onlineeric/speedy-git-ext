---
title: 複製
description: 複製 hash、訊息、名稱、檔案路徑和 Git 指令。
---

你在 Speedy Git 中看到的內容大多可以複製，再貼到終端機、聊天室或 pull request（拉取請求）。

![branch 的 Copy 子選單](../../../../assets/manual/copy/menu.png)

## 從右鍵選單複製

在 commit（提交）、branch（分支）或 tag（標籤）上按右鍵，開啟選單底部的 **Copy**（複製）。

| 指令 | 複製的內容 |
| --- | --- |
| **Copy Commit Hash**（複製提交雜湊值） | 完整的 hash（雜湊值），共 40 個字元 |
| **Copy Short Hash**（複製短雜湊值） | 圖形中顯示的短 hash |
| **Copy Commit Message**（複製提交訊息） | 訊息的第一行 |
| **Copy Branch Name**（複製分支名稱）或 **Copy Tag Name**（複製標籤名稱） | 名稱。remote（遠端）branch 會包含 remote 的名稱，例如 `origin/main` |

stash（貯藏）只有一個指令：**Copy Commit Hash**。

## 從詳細資料面板複製

按一下 commit，開啟[詳細資料](/zh-tw/manual/commit-details/)。

- 按一下 commit、parent（上層）或 child（下層）的 hash，即可複製完整的 hash。
- 將滑鼠停在檔案上，按 **Copy relative path**（複製相對路徑），可複製檔案在儲存庫（repository）中的位置。
- 要複製訊息的其他部分，請選取文字，再按 `Ctrl+C`（Mac 為 `Cmd+C`）。

## 對話框中的 Git 指令

大多數會變更內容的對話框都會顯示 **Command preview**（指令預覽），也就是依你所選的選項執行的 Git 指令。按旁邊的 **Copy**，即可自行執行或分享給別人。

![Merge Branch 對話框中的指令預覽](../../../../assets/manual/copy/command.png)
