---
title: Commit 詳細資料
description: 查看 commit 的作者、原因和變更內容。
---

詳細資料面板顯示一個 commit（提交）的所有資訊：訊息、作者、簽章和變更的檔案。你可以從這裡開啟每項變更的 diff（差異）。

![圖形下方的詳細資料面板](../../../../assets/manual/commit-details/overview.png)

## 開啟和關閉面板

1. 按一下圖形中的 commit。
2. 按 `↑` 或 `↓`，移到上一列或下一列的 commit。
3. 按 `Esc`，或按面板中的 **×**，即可關閉。

按 **Move**（移動），可以把面板放在圖形右側或下方。拖曳面板邊緣可調整大小。Speedy Git 會記住這兩項設定。

![圖形右側的詳細資料面板](../../../../assets/manual/commit-details/right.png)

## 閱讀 commit 資訊

![hash、父 commit、作者、日期、訊息和簽章](../../../../assets/manual/commit-details/information.png)

| 列 | 內容 |
| --- | --- |
| **Hash**（雜湊值） | commit 的完整 hash。按一下即可複製 |
| **Parent**（父提交） | 這個 commit 的前一個 commit。merge（合併）有兩個或更多 |
| **Child**（子提交） | 直接建立在這個 commit 之後的 commit，已載入時才會顯示 |
| **Author**（作者） | 撰寫變更的人。把滑鼠停在名字上可看到電子郵件地址 |
| **Date**（日期） | 撰寫變更的時間 |
| **Committer**（提交者） | 建立 commit 的人。與作者不同時才會顯示 |

這些列的下方是 commit 訊息的其餘部分。如果已設定[自動連結](/zh-tw/manual/autolinks/)，`#123` 或工作單編號等參照會成為連結。

### 前往父 commit 或子 commit

按 hash 旁的目標圖示，可跳到該 commit。按 hash 本身則會複製它。

![有兩個父 commit 和三個子 commit 的 merge](../../../../assets/manual/commit-details/merge.png)

如果可能缺少部分子 commit，例如因為使用了日期篩選，面板會顯示提示。

### 檢查簽章

| 標示 | 意思 |
| --- | --- |
| **Verified**（已驗證） | 簽章有效，而且你信任簽署者 |
| **Bad Signature**（簽章錯誤） | 簽章與 commit 不符。請勿信任它 |
| **Signed, …**（已簽署） | commit 已簽署，但你電腦上的 Git 無法確認。標示會說明原因 |
| **No signature**（沒有簽章） | commit 沒有簽署 |

按 **ⓘ** 圖示，可閱讀檢查簽章的方式，也可以參閱[簽章](/zh-tw/manual/signatures/)。

## 查看變更內容

![變更的檔案清單，滑鼠所在的檔案顯示圖示](../../../../assets/manual/commit-details/files-list.png)

按一下檔案名稱，即可開啟它的 diff。已刪除的檔案則會開啟最後的版本。若要編輯檔案，請按 diff 右上角的 **Open File**（開啟檔案）。

檔案前的字母表示它的變化：**M** 修改、**A** 新增、**D** 刪除、**R** 重新命名、**C** 複製、**U** 未追蹤。名稱後的數字是新增和刪除的行數。**SUB** 標示表示 submodule（子模組），它的 diff 只顯示指向哪個 commit。

把滑鼠停在檔案上，會看到更多圖示，由左至右為：

| 圖示 | 功能 |
| --- | --- |
| **Copy relative path**（複製相對路徑） | 複製檔案在儲存庫（repository）內的路徑 |
| **Open file at this commit**（開啟此提交的檔案） | 開啟這個 commit 當時的完整檔案 |
| **Open current version**（開啟目前版本） | 開啟檔案目前的版本，可以直接編輯 |

### 切換清單與樹狀檢視

檔案上方的兩個圖示可切換 **List view**（清單檢視）和 **Tree view**（樹狀檢視）。在樹狀檢視中，按一下資料夾可展開或收合。

![同一批檔案的樹狀檢視](../../../../assets/manual/commit-details/files-tree.png)

### 一次開啟所有變更

按檔案上方最後一個圖示 **Open Changes**（開啟變更）。這個 commit 的所有 diff 會一起在同一個分頁開啟。

![在同一個分頁查看 commit 的所有變更](../../../../assets/manual/commit-details/open-changes.png)

## 查看未提交的變更

按圖形最上方的 **Uncommitted Changes**（未提交的變更）。面板會把檔案分為 **Staged Changes**（已暫存的變更）和 **Unstaged Changes**（未暫存的變更）。在 merge、rebase（重定基底）或 cherry-pick（揀選）期間，有衝突的檔案會列在最前面。

![已暫存和未暫存的檔案](../../../../assets/manual/commit-details/uncommitted.png)

| 控制項 | 功能 |
| --- | --- |
| **Stage file**（暫存檔案，向上箭頭） | 把檔案加入下一個 commit |
| **Unstage file**（取消暫存，向下箭頭） | 從下一個 commit 移除檔案。你的變更會保留 |
| **Discard changes**（捨棄變更，垃圾桶） | 捨棄檔案中未暫存的變更 |
| **Stage All**（全部暫存）與 **Unstage All**（全部取消暫存） | 對該組的所有檔案執行相同操作 |

:::danger
**Discard changes** 無法復原。對於未追蹤的檔案或資料夾，它會刪除該檔案，或資料夾中未追蹤的檔案。Speedy Git 會先請你確認，並顯示即將執行的 Git 指令。
:::

其他準備 commit 的方式，請參閱[未提交的變更](/zh-tw/manual/uncommitted-changes/)。

## 查看 stash 的內容

按一下 [stash](/zh-tw/manual/stashes/)（貯藏）即可查看它的變更。一併收起來的新檔案會另外列在 **Untracked Files**（未追蹤的檔案）下。
