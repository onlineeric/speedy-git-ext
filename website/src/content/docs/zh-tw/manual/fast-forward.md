---
title: Fast-forward 一個 branch
description: 不需 checkout，即可讓 local branch 與它的 remote branch 同步到最新。
---

你正在一個 branch（分支）上工作，而另一個 branch 落後於它的 remote（遠端）。fast-forward（快轉）會將另一個 branch 移到最新的 commit（提交），你目前的 branch 和檔案都保持不變。

![Fast-forward Local Branch from Remote 對話框](../../../../assets/manual/fast-forward/dialog.png)

1. 在 local（本機）branch 或它的 remote branch 的標記上按右鍵，選擇 **Fast-forward Local Branch from Remote**（從遠端快轉本機分支）。
2. 按 **Fast-forward**（快轉）。

![release/1.1 選單中的指令](../../../../assets/manual/fast-forward/menu.png)

Speedy Git 會執行 `git fetch origin release/1.1:release/1.1`。這會從 remote 取得最新的 commit，包括圖形中尚未顯示的。

![release/1.1 現在與 origin/release/1.1 位於同一個 commit](../../../../assets/manual/fast-forward/after.png)

## 其他情況

| 按右鍵的位置 | 指令的作用 |
| --- | --- |
| 你沒有對應 local branch 的 remote branch | 建立 local branch 並與 remote branch 相連，但不會 checkout（簽出） |
| 目前已 checkout 的 branch 的 remote branch | 改為執行 [pull](/zh-tw/manual/pull/)（拉取），因為你的檔案也必須改變。對話框的按鈕會是 **Pull** |
| 與 remote branch 位於同一個 commit 的 branch | 選單中沒有這個指令。如果你預期有新的 commit，請先 [fetch](/zh-tw/manual/fetch/)（擷取） |

使用 local 標記時，如果有 `origin` 就會使用它。如要使用其他 remote，請在 remote branch 的標記上按右鍵。

## 如果失敗

- **local branch 有自己的 commit。** Git 會拒絕，不會遺失任何內容。請 checkout 該 branch，再 [pull](/zh-tw/manual/pull/) 或 [rebase](/zh-tw/manual/rebase/)（重定基底）。
- **該 branch 已在另一個 worktree（工作目錄樹）中 checkout。** Git 會拒絕，因為那裡的檔案會改變。請改在該 [worktree](/zh-tw/manual/worktree-open/) 中 pull。
- **該 branch 不在 remote 上。** 請先 [push](/zh-tw/manual/push/)（推送）。
