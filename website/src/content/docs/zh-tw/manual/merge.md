---
title: Merge
description: 將另一個 branch 的工作帶入目前的 branch。
---

merge（合併）會將另一個 branch（分支）有、而你沒有的所有內容，加入目前的 branch。

![Merge Branch 對話框](../../../../assets/manual/merge/dialog.png)

1. [checkout](/zh-tw/manual/checkout/)（簽出）要接收變更的 branch。
2. 在另一個 branch 的標記上按右鍵，選擇 **Merge into Current Branch**（合併到目前分支）。也可以合併 remote（遠端）branch、tag（標籤），或單一 commit（提交）的列。
3. 如有需要，選擇選項，再按 **Merge**（合併）。

![將 release/1.1 合併到 main 之後的圖形](../../../../assets/manual/merge/result.png)

最上方的新 commit 有兩個父 commit，兩個 branch 的線在那裡會合。如果分開之後，你的 branch 沒有自己的 commit，Git 只會將它往前移動。這稱為 *fast-forward*（快轉），不需要新的 commit。

## 選項

| 選項 | 功能 |
| --- | --- |
| **--squash** | 將所有帶入的變更合成一份已 stage（暫存）的變更，不建立 merge commit。之後請自行 commit |
| **--no-commit** | 執行 merge，但在 commit 前停下，讓你先查看結果 |
| **--no-ff** | 一定建立 merge commit，即使 Git 可以 fast-forward |

勾選 **--no-commit** 會同時啟用 **--no-ff**。請勿將 **--squash** 與這兩者之一併用，Git 會拒絕執行。

使用 **--no-commit** 之後，請在 VS Code 的 **Source Control**（原始檔控制）檢視中 commit。也可以在 commit 上按右鍵，選擇 **Continue Merge**（繼續合併）或 **Abort Merge**（中止合併）。

如果兩個 branch 修改了相同的行，Git 會停下來，要求你[解決衝突](/zh-tw/manual/resolve-conflicts/)。

## Merge 還是 rebase？

merge 會保留歷史的原貌，在共用的 branch 上也很安全。[rebase](/zh-tw/manual/rebase/)（重定基底）會讓歷史成為一直線，但會改寫你的 commit。
