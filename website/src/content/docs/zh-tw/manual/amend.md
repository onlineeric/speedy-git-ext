---
title: 修改最後一個 commit
description: 修正最後一個 commit 的訊息，或加入漏掉的檔案。
---

剛完成 commit（提交），就發現訊息有錯字或漏了檔案時，可以使用 amend（修改）。

![Amend Last Commit 對話框](../../../../assets/manual/amend/dialog.png)

1. 如果要加入變更，請先 [stage](/zh-tw/manual/uncommitted-changes/)（暫存）檔案。
2. 在目前 checkout（簽出）的 commit 上按右鍵，選擇 **Amend Last Commit...**（修改最後一個提交）。
3. 編輯訊息。
4. 如果要加入已 stage 的檔案，勾選 **Include 1 staged file in this commit**（將 1 個已暫存的檔案加入此提交）。沒有勾選時，檔案會維持 stage 的狀態。
5. 按 **Amend Commit**（修改提交）。

只能 amend 最後一個 commit。如要修正較舊的 commit，請建立 [fixup commit](/zh-tw/manual/fixup/)（修正提交），或使用 [interactive rebase](/zh-tw/manual/interactive-rebase/)（互動式重定基底）。

## 當 commit 已在 remote 上

:::caution
amend 會以新的 commit 取代原本的 commit。如果你已經 push（推送），在 force push（強制推送）之前，你的 branch（分支）會與 remote（遠端）不一致。請勿在其他人使用的 branch 上這樣做。
:::

對話框會提醒你。勾選 **Force Push after amended**（修改後強制推送）即可立即 push。它使用 `--force-with-lease`，如果其他人在這段期間 push 過，就會拒絕。如果無法確定 branch 屬於哪個 remote，對話框會請你之後使用 [Push](/zh-tw/manual/push/)。

## 補充說明

- 如果你會簽署 commit，已簽署的 commit 會得到新的簽章；否則新的 commit 沒有簽章。
- 如果儲存庫（repository）在 commit 時會執行 hook（掛鉤），可能需要一些時間。**Cancel wait**（取消等待）只會停止等待，不會停止 hook。
- 如果 hook 拒絕 commit，對話框會保持開啟，並保留你的訊息。
