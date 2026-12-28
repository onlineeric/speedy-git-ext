---
title: Push
description: 將你的 commit 傳送到 remote，以及在改寫歷史後 force push。
---

push（推送）會將 branch（分支）的 commit（提交）傳送到 remote（遠端），讓其他人可以取得。

![Push Branch 對話框](../../../../assets/manual/push/dialog.png)

## Push 一個 branch

1. 在 local（本機）branch 的標記上按右鍵，選擇 **Push Branch**（推送分支）。不需要先 checkout（簽出）。
2. 選擇 **Remote**（遠端）。如果有 `origin`，會自動選取。
3. 按 **Execute**（執行）。

![branch 選單中的 Push Branch](../../../../assets/manual/push/menu.png)

請保持勾選 **--set-upstream / -u**（設定上游）。它會將你的 branch 與 remote 上的 branch 相連，[Pull](/zh-tw/manual/pull/)（拉取）需要這個連結。如果要 push 到第二個 remote，但仍想從第一個 pull，請取消勾選。

Speedy Git 會執行對話框底部顯示的指令，例如 `git push -u origin main`。

push 之後，你的 branch 和 remote branch 會共用一個標記。

![main 和 origin/main 在同一個標記中](../../../../assets/manual/push/after.png)

## 如果 push 被拒絕

當 remote 有你的 branch 所沒有的 commit 時，Git 會拒絕 push。請先 [fetch](/zh-tw/manual/fetch/)（擷取）查看它們，checkout 你的 branch 並 [pull](/zh-tw/manual/pull/)，然後再次 push。

如果你剛剛 amend（修改）、rebase（重定基底）或 drop（移除）了已經 push 的 commit，則需要 force push（強制推送）。

## Force push

force push 會以你的 branch 取代 remote 上的 branch。

![選擇 --force-with-lease 的對話框，以及警告](../../../../assets/manual/push/force.png)

| 推送模式 | 功能 |
| --- | --- |
| **Normal**（一般） | 只加入 commit，不會移除任何內容 |
| **--force-with-lease** | 取代 remote branch，但只有在它仍停在你上次 fetch 時的位置才會執行。請選擇這個 |
| **--force** | 無論 remote branch 上有什麼，都會取代 |

:::danger
只存在於 remote branch 的 commit 會從該處消失。force push 之前請先查看圖形：如果 `origin/<branch>` 有其他人的 commit，請先將它們帶入你的 branch。Speedy Git 會自動 fetch，因此 **--force-with-lease** 不會阻止你取代圖形中已顯示的 commit。
:::

如果對話框開啟期間，圖形中的 remote branch 因 fetch 而移動，Speedy Git 不會 force push，並會告訴你。使用 **--force** 時，尚未 fetch 的 commit 會在沒有警告的情況下被覆寫。

如要 push tag（標籤），請參閱 [Tag](/zh-tw/manual/tags/)。如要刪除 remote 上的 branch，請參閱 [Branch](/zh-tw/manual/branches/)。
