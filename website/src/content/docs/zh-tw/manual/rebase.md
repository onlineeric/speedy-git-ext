---
title: Rebase
description: 移動你的 commit，讓它們從另一個 branch 或 commit 開始。
---

rebase（重定基底）會將目前 branch（分支）的 commit（提交）重新寫在另一個 branch 之上。歷史會成為一直線，就像你今天才開始工作一樣。

| 之前 | 之後 |
| --- | --- |
| ![main 最新的三個 commit 從較舊的 commit 開始](../../../../assets/manual/rebase/before.png) | ![相同的三個 commit 接在 wishlist 的 commit 之後](../../../../assets/manual/rebase/after.png) |

1. 先 [commit](/zh-tw/manual/uncommitted-changes/) 或 [stash](/zh-tw/manual/stashes/)（貯藏）你的變更。檔案有修改時，Git 無法 rebase。
2. 在要作為基礎的 branch 標記上按右鍵，選擇 **Rebase Current Branch onto This**（將目前分支重定基底到此）。如果是 commit，請在它的列上按右鍵，選擇 **Rebase Current Branch onto This Commit**（將目前分支重定基底到此提交）。
3. 如有需要，選擇選項，再按 **Rebase**（重定基底）。

![Rebase Current Branch 對話框](../../../../assets/manual/rebase/dialog.png)

| 選項 | 功能 |
| --- | --- |
| **Ignore Date**（忽略日期） | 將 rebase 後的 commit 設為目前時間。否則會保留作者日期 |
| **Autosquash fixup/squash commits**（自動壓縮修正提交） | 將 [fixup commit](/zh-tw/manual/fixup/)（修正提交）與它們要修正的 commit 合而為一。有這類 commit 時會自動勾選 |

:::caution
每個 rebase 過的 commit 都會得到新的 hash（雜湊值）。如果 branch 已經 push（推送），之後需要 force push（強制推送）。請勿 rebase 其他人正在使用的 branch。
:::

如果警告指出某個 fixup commit 不會套用，表示它要修正的 commit 不在這次 rebase 的範圍內。請改為 rebase 到更早的 commit。

merge（合併）commit 不會保留，只有一般的 commit 會重新寫入。

如果某個 commit 不適合新的位置，Git 會停下來，要求你[解決衝突](/zh-tw/manual/resolve-conflicts/)。你也可以中止，branch 會恢復原狀。

如果對話框開啟期間，你的 branch 或作為基礎的 branch 移動了，Speedy Git 不會開始 rebase，並會告訴你。

如果想在過程中修改、合併或移除 commit，請使用 [interactive rebase](/zh-tw/manual/interactive-rebase/)（互動式重定基底）。
