---
title: 解決衝突
description: 完成或中止中途停下的 merge、rebase、cherry-pick 或 revert。
---

當兩個 commit（提交）修改了相同的行，而 Git 無法決定時，就會發生衝突。Git 會在中途停下來等你處理。你可以修正檔案後繼續，也可以恢復原狀。

![中途停下的 rebase，詳細資料面板中有衝突的檔案](../../../../assets/manual/resolve-conflicts/rebase.png)

## 修正檔案

1. 開啟 VS Code 的 **Source Control**（原始檔控制）檢視。衝突的檔案在 **Merge Changes**（合併變更）下方。
2. 開啟每個檔案，選擇要保留的內容。VS Code 會標示兩個版本，並提供接受其中一個或兩個的按鈕。
3. 儲存檔案，並在 **Source Control** 檢視中按 **+** 將它 stage（暫存）。stage 表示告訴 Git 衝突已解決。
4. 依照下方說明繼續。

在 merge（合併）、rebase（重定基底）或 cherry-pick（揀選）期間，按一下圖形中的 **Uncommitted Changes**（未提交的變更），也會列出這些檔案。如果除了衝突以外沒有其他變更，則不會出現這一列。rebase 期間，黃色橫條也會列出檔案名稱。

## 繼續或中止

| 停下的操作 | 繼續 | 恢復原狀 |
| --- | --- | --- |
| [rebase](/zh-tw/manual/rebase/)、[interactive rebase](/zh-tw/manual/interactive-rebase/)（互動式重定基底）或 [drop](/zh-tw/manual/drop/)（移除） | 黃色橫條中的 **Continue Rebase**（繼續重定基底） | 黃色橫條中的 **Abort**（中止） |
| [cherry-pick](/zh-tw/manual/cherry-pick/) | 黃色橫條中的 **Continue Cherry-Pick**（繼續揀選） | 黃色橫條中的 **Abort** |
| [merge](/zh-tw/manual/merge/)或 [pull](/zh-tw/manual/pull/)（拉取） | 在任一 commit 上按右鍵，選擇 **Continue Merge**（繼續合併） | 在任一 commit 上按右鍵，選擇 **Abort Merge**（中止合併） |
| [revert](/zh-tw/manual/revert/)（還原） | 在任一 commit 上按右鍵，選擇 **Continue Revert**（繼續還原） | 在任一 commit 上按右鍵，選擇 **Abort Revert**（中止還原） |

![commit 右鍵選單中的 Continue Merge 和 Abort Merge](../../../../assets/manual/resolve-conflicts/merge.png)

rebase，或一次 cherry-pick 多個 commit 時，可能停下不只一次。每次都修正檔案後再繼續。

如果某個 commit 已經沒有任何變更，rebase 也會停下，黃色橫條會說明該 commit 已成為空的。按 **Continue Rebase** 即可略過它。

使用 **--squash** 的 merge，或使用 **Stage changes only**（只暫存變更）的 cherry-pick，上述指令不會出現或無法使用。請修正檔案、stage，然後在 **Source Control** 檢視中 commit。

## 為什麼其他指令呈灰色

有操作在等待時，Speedy Git 會停用可能造成混亂的指令，例如另一個 merge 或 rebase。請先繼續或中止。
