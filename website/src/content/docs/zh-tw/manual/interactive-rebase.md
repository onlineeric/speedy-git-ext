---
title: Interactive rebase
description: 在分享之前，重新排序、合併、改寫訊息或移除 commit。
---

interactive rebase（互動式重定基底）讓你一次整理一連串的 commit（提交）。

![第一步，fixup commit 已放在正確的位置](../../../../assets/manual/interactive-rebase/edit.png)

## 開始

1. 先 [commit](/zh-tw/manual/uncommitted-changes/) 或 [stash](/zh-tw/manual/stashes/)（貯藏）你的變更。檔案有修改時，Git 無法 rebase。
2. 在第一個要修改的 commit 的**前一個** commit 上按右鍵，選擇 **Interactive Rebase onto This Commit**（互動式重定基底到此提交）。

你所選的 commit 不會改變。清單會顯示它之後的 commit，**最舊的在最上面**。

## 1. Configure（設定）

拖曳左側的把手可移動 commit，並為每個 commit 選擇動作：

| 動作 | 功能 |
| --- | --- |
| **pick**（保留） | 保留 commit |
| **reword**（改寫訊息） | 保留 commit，並使用新的訊息。請在出現的方塊中輸入 |
| **squash**（壓縮） | 與上方的 commit 合而為一，並合併訊息 |
| **fixup**（修正） | 與上方的 commit 合而為一，並捨棄自己的訊息 |
| **drop**（移除） | 移除 commit 和它的變更 |

藍色線條會連接即將合而為一的 commit。拖曳時，它們會一起移動。

如果清單中有 [fixup commit](/zh-tw/manual/fixup/)，**Autosquash fixup/squash/amend commits**（自動壓縮修正提交）會自動勾選，而且它們已放在要修正的 commit 下方。取消勾選即可自行安排。

## 2. Squash Messages（壓縮訊息）

![編輯合併後 commit 的訊息](../../../../assets/manual/interactive-rebase/messages.png)

如果選擇了 **squash**，請編輯每個合併後 commit 的訊息。否則會略過這一步。

## 3. Confirm（確認）

![Git 將依序處理的清單](../../../../assets/manual/interactive-rebase/confirm.png)

確認清單後，按 **Start Rebase**（開始重定基底）。按 **Back**（返回）可回到先前的步驟。

:::caution
這會改寫歷史。如果這些 commit 已經 push（推送），之後需要 force push（強制推送）。請勿在其他人正在使用的 branch（分支）上這樣做。
:::

如果某個 commit 不適合新的位置，Git 會停下來，要求你[解決衝突](/zh-tw/manual/resolve-conflicts/)。你也可以中止，branch 會恢復原狀。如果做錯了，請參閱[找回 commit](/zh-tw/manual/reset/#找回-commit)。
