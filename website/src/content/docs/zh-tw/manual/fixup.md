---
title: Fixup commit
description: 分兩步驟修正較舊的 commit，不必立即改寫歷史。
---

fixup（修正）commit（提交）的意思是「這屬於那個較舊的 commit」。你現在建立它，之後再用 [rebase](/zh-tw/manual/rebase/)（重定基底）將兩者合而為一。這在程式碼審查期間很有用：審查者能看到每次修正，而最後的歷史依然整潔。

![Create Fixup Commit 對話框](../../../../assets/manual/fixup/dialog.png)

## 建立步驟

1. [stage](/zh-tw/manual/uncommitted-changes/)（暫存）用來修正舊 commit 的變更。
2. 在那個較舊的 commit 上按右鍵，選擇 **Create Fixup Commit...**（建立修正提交）。
3. 選擇類型和要包含的內容。
4. 按 **Create Commit**（建立提交）。

![commit 右鍵選單中的 Create Fixup Commit...](../../../../assets/manual/fixup/menu.png)

| 類型 | 變更 | 舊 commit 的訊息 | Git 選項 |
| --- | --- | --- | --- |
| **Fixup**（修正） | 加入你的變更 | 保持不變 | `--fixup` |
| **Squash**（壓縮） | 加入你的變更 | 與這個 commit 的訊息合併，可以加上自己的文字 | `--squash` |
| **Amend**（修改） | 加入你的變更 | 由你輸入的訊息取代 | `--fixup=amend:` |
| **Reword**（改寫訊息） | 無 | 由你輸入的訊息取代 | `--fixup=reword:` |

**Amend** 和 **Reword** 需要 Git 2.32 或更新版本。

| 包含內容 | 會加入 commit 的內容 |
| --- | --- |
| **Staged changes only**（只有已暫存的變更） | 你已 stage 的檔案 |
| **All tracked changes**（所有已追蹤的變更） | Git 已知檔案中的所有變更 |

未追蹤的新檔案一定不會包含在內，請先 stage。

如果沒有任何已 stage 的檔案，會預先選擇 **All tracked changes**，請確認你要全部包含。如果沒有任何變更，則只能使用 **Amend** 和 **Reword**。

![只取代舊 commit 的訊息](../../../../assets/manual/fixup/reword.png)

新的 commit 會出現在 branch（分支）的最上方。它的訊息以 `fixup!`、`squash!` 或 `amend!` 開頭，後面是舊 commit 的第一行。請勿更改這一行，Git 靠它找到舊的 commit。

## 合而為一

從舊 commit **之前**的 commit 開始 [rebase](/zh-tw/manual/rebase/) 或 [interactive rebase](/zh-tw/manual/interactive-rebase/)（互動式重定基底）。Speedy Git 會找到 fixup commit，並自動勾選 **Autosquash**（自動壓縮）。

:::caution
rebase 會改寫歷史。如果 branch 已經 push（推送），之後需要 force push（強制推送）。
:::

如果舊的 commit 不在目前的 branch 上，對話框會提醒你，因為在這個 branch 上 rebase 無法將它們合併。
