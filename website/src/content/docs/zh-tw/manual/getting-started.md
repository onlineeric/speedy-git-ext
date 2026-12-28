---
title: 開始使用
description: 安裝 Speedy Git，並開啟第一個圖形。
---

Speedy Git 在 VS Code、Grok Build (Cursor) 及其他相容編輯器中，以圖形顯示 Git 儲存庫（repository）的歷史。本頁說明從安裝到看見第一個圖形的步驟。

![編輯器中的圖形，下方狀態列有 Speedy Git](../../../../assets/manual/getting-started/graph.png)

## 安裝

| 編輯器 | 安裝來源 |
| --- | --- |
| <span class="vscode-icon"></span>VS Code | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=onlineeric.speedy-git-ext) |
| <span class="cursor-icon"></span>Grok Build (Cursor)、<span class="antigravity-icon"></span>Antigravity IDE、Kiro、code-server、Devin Desktop (Windsurf) 及其他相容編輯器 | [Open VSX Registry](https://open-vsx.org/extension/onlineeric/speedy-git-ext) |

最簡單的方法是在編輯器開啟 **Extensions**（延伸模組）檢視，然後搜尋 `Speedy Git`。電腦必須已安裝 Git。

## 開啟圖形

先開啟含有 Git 儲存庫的資料夾，然後使用以下任何一種方法：

- 按 `Ctrl+Shift+G`，Mac 則按 `Cmd+Shift+G`。
- 按一下視窗底部狀態列的 **Speedy Git**。
- 開啟 Command Palette（命令選擇區），執行 **Speedy Git: Show Speedy Git**。
- 在 **Source Control**（原始檔控制）檢視中，按儲存庫旁的閃電圖示 **Open in Speedy Git**（在 Speedy Git 開啟）。

![Source Control 檢視，儲存庫名稱旁有閃電圖示](../../../../assets/manual/getting-started/source-control.png)

圖形會在編輯器分頁中開啟。如果已有開啟的圖形，前三種方法會回到你最後使用的那一個；閃電圖示則會回到該儲存庫的圖形，沒有的話就開啟新的。

:::note
許多編輯器也用 `Ctrl+Shift+G` 開啟 **Source Control** 檢視。若要改用其他快速鍵，請在編輯器開啟 **Keyboard Shortcuts**（鍵盤快速鍵），然後搜尋 `Speedy Git`。
:::

## 認識畫面

| 部分 | 用途 |
| --- | --- |
| 最上方的一排按鈕 | 選擇顯示內容，並開啟各個面板和設定。請參閱[工具列](/zh-tw/manual/toolbar/) |
| 每一列 | 一個 commit（提交）。按一下可查看[它變更了什麼](/zh-tw/manual/commit-details/) |
| 彩色線條 | branch（分支）如何分開與合併 |
| 訊息前的標記 | branch、tag（標籤）和 stash（貯藏）。[說明與最新消息](/zh-tw/manual/help-and-news/)解釋各個圖示 |
| 第一列 **Uncommitted Changes**（未提交的變更） | 你尚未 commit 的工作 |

對 commit、branch 或 tag 能做的事，幾乎都在它的[右鍵選單](/zh-tw/manual/right-click-menus/)中。

本手冊說明的是 Speedy Git 6.0.0。較新版本的畫面可能略有不同，[更新紀錄](/zh-tw/changelog/)列出了變更內容。如果遇到問題，請參閱[疑難排解](/zh-tw/manual/troubleshooting/)。
