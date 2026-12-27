---
title: Tag
description: 建立、push 和刪除 tag。
---

tag（標籤）為 commit（提交）加上固定的名稱，例如用 `v1.2.0` 標示一個版本。

## 建立 tag

1. 在 commit 上按右鍵，選擇 **Create Tag Here...**（在此建立標籤）。
2. 輸入名稱。
3. 如有需要，輸入訊息。
4. 保持勾選 **Also push to remote**（同時推送到遠端），即可將 tag 一併送到 remote（遠端）。
5. 按 **Create Tag**（建立標籤）。

![Create Tag 對話框](../../../../assets/manual/tags/create.png)

| 內容 | 結果 |
| --- | --- |
| 有訊息 | *annotated*（附註）tag，會記錄建立者和時間。發布版本時通常使用這種 |
| 沒有訊息 | *lightweight*（輕量）tag，只有名稱 |

將滑鼠停在 tag 的標記上，即可閱讀訊息。

**Force**（強制）會取代 remote 上同名的 tag，請先閱讀 [Push 一個 tag](#push-一個-tag) 中的警告。如果 push（推送）失敗，新的 tag 仍會留在你的電腦上。

## Push 一個 tag

之前建立的 tag 會留在你的電腦上，直到你 push 為止。在標記上按右鍵，選擇 **Push Tag**（推送標籤），再按 **Push**（推送）。

![Push Tag 對話框](../../../../assets/manual/tags/push.png)

如果 remote 在另一個 commit 上已有同名的 tag，push 會失敗。勾選 **Force** 可取代 remote 上的 tag。

:::caution
其他人可能已經在使用舊的 tag，而 Git 不會為他們更新。
:::

如果儲存庫（repository）有多個 remote，tag 會送到 `origin`；沒有 `origin` 時，則送到依字母順序排列的第一個 remote。

## 刪除 tag

在 tag 的標記上按右鍵，選擇 **Delete Tag**（刪除標籤）。**Also delete from remote**（同時從遠端刪除）預設為勾選，取消勾選則只刪除你電腦上的 tag。

![Delete Tag 對話框](../../../../assets/manual/tags/delete.png)

刪除 tag 不會刪除 commit。

## Tag 的其他操作

- [merge](/zh-tw/manual/merge/)（合併）到你的 branch（分支）
- [在獨立的資料夾中開啟](/zh-tw/manual/worktree-create/)
- 與另一個 tag [比較](/zh-tw/manual/compare/)，例如查看兩個版本之間的變更
