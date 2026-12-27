---
title: 未提交的變更
description: 查看、stage 和捨棄尚未 commit 的變更。
---

當你修改檔案後，圖形最上方會出現 **Uncommitted Changes**（未提交的變更）這一列，並列出 staged（已暫存）、modified（已修改）和 untracked（未追蹤）檔案的數量。按一下即可查看。

![Uncommitted Changes 列，以及詳細資料面板中的檔案](../../../../assets/manual/uncommitted-changes/overview.png)

面板有兩個清單：

- **Staged Changes**（已暫存的變更）會成為下一個 commit（提交）的內容。
- **Unstaged Changes**（未暫存的變更）則不會。Git 尚未追蹤的新檔案也在這裡，標示為 **U**。

merge（合併）、rebase（重定基底）或 cherry-pick（揀選）中途停下時，會有第三個清單列出衝突的檔案。請參閱[解決衝突](/zh-tw/manual/resolve-conflicts/)。

Speedy Git 不會建立一般的 commit。stage（暫存）檔案後，請在 VS Code 的 **Source Control**（原始檔控制）檢視中輸入訊息並 commit。

## 處理一個檔案

按一下檔案名稱即可開啟 diff（差異）。名稱後的圖示還有其他功能：

| 圖示 | 功能 |
| --- | --- |
| **↑ Stage file**（暫存檔案） | 將檔案移到 **Staged Changes** |
| **↓ Unstage file**（取消暫存檔案） | 將檔案移回 |
| **Discard changes**（捨棄變更，垃圾桶） | 確認後，捨棄尚未 stage 的變更 |
| **Copy relative path**（複製相對路徑） | 複製檔案的路徑 |
| **Open current version**（開啟目前版本） | 在編輯器中開啟檔案 |

最後兩個圖示在滑鼠停在檔案上時才會出現。

清單上方的 **Stage All**（全部暫存）和 **Unstage All**（全部取消暫存）會移動所有檔案。旁邊的圖示會在一個編輯器中開啟該清單的所有 diff。

## 捨棄變更

![捨棄一個檔案前的確認對話框](../../../../assets/manual/uncommitted-changes/discard.png)

捨棄後，檔案會恢復為已 stage 的版本；如果沒有 stage，則恢復為已 commit 的版本。未追蹤的新檔案會被刪除。

:::danger
Git 不會保留捨棄的變更。如果之後可能需要，請改用 [stash](/zh-tw/manual/stashes/)（貯藏）。
:::

## 處理所有檔案

在 **Uncommitted Changes** 列上按右鍵。

![Uncommitted Changes 列的右鍵選單](../../../../assets/manual/uncommitted-changes/menu.png)

| 指令 | 功能 | Git 指令 |
| --- | --- | --- |
| **Stage All Changes**（暫存所有變更） | stage 所有檔案，包括新檔案 | `git add -A` |
| **Unstage All Changes**（取消暫存所有變更） | 清空 staged 清單，檔案內容不變 | `git reset HEAD` |
| **Select files for...**（選擇檔案） | 先[選擇檔案](/zh-tw/manual/select-files/) | |
| **Stash Everything…**（貯藏所有變更） | [收起所有變更](/zh-tw/manual/stashes/)，留待之後使用 | `git stash push --include-untracked` |
| **Discard All Unstaged Changes**（捨棄所有未暫存的變更） | 捨棄所有尚未 stage 的內容 | `git checkout -- . && git clean -fd` |
| **Set as Compare Base**（設為比較基準）和 **Compare with Base**（與基準比較） | 將你的檔案與其他項目[比較](/zh-tw/manual/compare/) | |
| **Refresh**（重新整理） | 重新讀取儲存庫（repository） | |

只有在有可處理的內容時，指令才會出現。

![捨棄所有未暫存變更前的確認對話框](../../../../assets/manual/uncommitted-changes/discard-all.png)

:::danger
**Discard All**（全部捨棄）也會刪除所有未追蹤的檔案。Git 忽略的檔案不受影響。
:::
