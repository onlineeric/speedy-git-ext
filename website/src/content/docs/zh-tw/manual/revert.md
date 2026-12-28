---
title: Revert
description: 用新的 commit 復原舊的 commit，不改寫歷史。
---

revert（還原）會建立一個新的 commit（提交），內容與舊 commit 相反。歷史保持不變，因此這是復原「其他人已經取得的 commit」的安全方式。

![Revert Commit 對話框](../../../../assets/manual/revert/dialog.png)

## Revert 一個 commit

1. 在 commit 上按右鍵，選擇 **Revert Commit**（還原提交）。
2. 選擇模式。
3. 按 **Revert**（還原）。

| 模式 | 功能 |
| --- | --- |
| **Commit now**（立即提交） | 使用 Git 的預設訊息，立即建立 commit |
| **Stage only**（只暫存） | 將相反的變更放到已 stage（暫存）的檔案，讓你修改後自行 commit |
| **Edit message**（編輯訊息） | 讓你先修改訊息 |

![編輯 revert 的訊息](../../../../assets/manual/revert/message.png)

使用 **Commit now** 和 **Edit message** 時，不能有已 stage 的檔案。請先 commit 或取消 stage。

使用 **Stage only** 之後，在你 commit 之前，其他指令可能呈灰色。如要放棄這次 revert，請在 commit 上按右鍵，選擇 **Abort Revert**（中止還原）。在你關閉圖形之前，Speedy Git 會記住所選的模式。

## Revert 一個 merge

選擇要回到哪一個父 commit。通常是 **Parent 1**（父提交 1），也就是當初 merge（合併）進去的 branch（分支）。選擇之前，**Revert** 會呈灰色。

![選擇 merge 的主線父 commit](../../../../assets/manual/revert/merge.png)

:::note
revert 一個 merge 之後，Git 仍認為該 branch 已經合併。如果之後想取回那些變更，請 revert 這次的 revert。
:::

如果變更已不相容，Git 會停下來，要求你[解決衝突](/zh-tw/manual/resolve-conflicts/)。

如果 commit 只有你自己擁有，使用 [Drop](/zh-tw/manual/drop/)（移除）或 [Reset](/zh-tw/manual/reset/)（重設）可讓歷史更整潔。
