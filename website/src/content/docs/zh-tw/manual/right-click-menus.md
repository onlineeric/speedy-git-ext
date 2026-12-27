---
title: 右鍵選單
description: Speedy Git 右鍵選單中的所有指令。
---

在圖形中的項目上按右鍵，就能看到可以對它做什麼。本頁列出所有選單，方便你尋找指令的位置。

![commit 的右鍵選單](../../../../assets/manual/right-click-menus/commit.png)

選單只會顯示適合該項目的指令。例如，只有目前 checkout（簽出）的 commit（提交）才有 **Amend Last Commit...**。灰色的指令暫時無法使用，例如正在 rebase（重定基底）的時候。紅色的指令可能會移除內容。

## Commit

在 commit 的列上按右鍵，避開它的標記。

| 指令 | 功能 |
| --- | --- |
| [**Checkout this commit**](/zh-tw/manual/checkout/)（簽出此提交） | 把檔案切換到這個 commit，不使用任何 branch（分支） |
| [**Amend Last Commit...**](/zh-tw/manual/amend/)（修改上次提交） | 修改最後一個 commit |
| [**Cherry-Pick Commit**](/zh-tw/manual/cherry-pick/)（揀選提交）或 **Cherry-Pick Selected Commits**（揀選所選的提交） | 把這個 commit 複製到目前的 branch。選取多個 commit 時，會全部複製 |
| [**Merge into Current Branch**](/zh-tw/manual/merge/)（合併到目前分支） | 合併這個 commit 及它之前的所有內容 |
| [**Create Fixup Commit...**](/zh-tw/manual/fixup/)（建立修正提交） | 建立一個之後會併入這個 commit 的 commit |
| [**Rebase Current Branch onto This Commit**](/zh-tw/manual/rebase/)（將目前分支重定基底到此提交） | 移動你的 branch，讓它從這裡開始 |
| [**Interactive Rebase onto This Commit**](/zh-tw/manual/interactive-rebase/)（互動式重定基底到此提交） | 重新排序、合併、改寫或移除這個 commit 之後的 commit |
| [**Revert Commit**](/zh-tw/manual/revert/)（還原提交） | 建立新的 commit，抵銷這個 commit 的變更 |
| [**Drop Commit**](/zh-tw/manual/drop/)（移除提交） | 從目前的 branch 移除這個 commit |
| [**Reset Current Branch to Here**](/zh-tw/manual/reset/)（將目前分支重設到此處） | 把目前的 branch 移到這個 commit。可選擇 **Soft**、**Mixed** 或 **Hard** |
| [**Set as Compare Base**](/zh-tw/manual/compare/)（設為比較基準）與 **Compare with Base**（與基準比較） | 將這個 commit 與另一個比較 |
| [**Compare these commits**](/zh-tw/manual/compare/)（比較這些提交） | 比較所選 commit 中最舊和最新的兩個 |
| [**Create Branch Here...**](/zh-tw/manual/branches/)（在此建立分支）與 [**Create Tag Here...**](/zh-tw/manual/tags/)（在此建立標籤） | 在這個 commit 建立 branch 或 tag（標籤） |
| [**Create worktree…**](/zh-tw/manual/worktree-create/)（建立工作目錄樹） | 在獨立的資料夾中開啟這個 commit |
| [**Copy**](/zh-tw/manual/copy/)（複製） | 複製 commit 的完整 hash（雜湊值）、短 hash 或訊息 |

當 merge（合併）或 revert（還原）正在等待你處理時，選單也會有對應的 **Continue**（繼續）和 **Abort**（中止）。請參閱[解決衝突](/zh-tw/manual/resolve-conflicts/)。

:::danger
使用 **Reset Current Branch to Here** 的 **Hard (discard all)**（全部捨棄）會捨棄你尚未 commit 的變更。Speedy Git 會先請你確認。
:::

## Branch

在 branch 標記上按右鍵。第一組指令用於這個 branch，下方是標記所在 commit 的指令。

![branch 的右鍵選單](../../../../assets/manual/right-click-menus/branch.png)

| 指令 | 功能 |
| --- | --- |
| [**Checkout**](/zh-tw/manual/checkout/)（簽出）加上 branch 名稱 | 切換到這個 branch |
| [**Merge into Current Branch**](/zh-tw/manual/merge/)（合併到目前分支） | 把這個 branch 合併到你目前的 branch |
| [**Rebase Current Branch onto This**](/zh-tw/manual/rebase/)（將目前分支重定基底到此） | 移動你的 branch，讓它從這個 branch 的末端開始 |
| [**Rename Branch...**](/zh-tw/manual/branches/)（重新命名分支） | 為 local branch（本機分支）重新命名 |
| **Add branch to filter**（將分支加入篩選）或 **Remove branch from filter**（從篩選移除分支） | 只顯示選擇的 branch。請參閱[篩選 branch](/zh-tw/manual/filter-branches/) |
| [**Delete Branch**](/zh-tw/manual/branches/)（刪除分支）或 **Delete Remote Branch**（刪除遠端分支） | 刪除你電腦上或 remote（遠端）上的 branch |
| [**Push Branch**](/zh-tw/manual/push/)（推送分支）與 [**Pull Branch**](/zh-tw/manual/pull/)（拉取分支） | 把 commit 送到 remote，或為目前的 branch 取得 commit |
| [**Fast-forward Local Branch from Remote**](/zh-tw/manual/fast-forward/)（從遠端快轉本機分支） | 不必 checkout，就能更新 local branch |
| [**Create worktree…**](/zh-tw/manual/worktree-create/)（建立工作目錄樹） | 在獨立的資料夾中開啟這個 branch |
| [**Open Worktree in New Window**](/zh-tw/manual/worktree-open/)（在新視窗開啟工作目錄樹）與 [**Remove Worktree…**](/zh-tw/manual/worktree-remove/)（移除工作目錄樹） | 適用於已在 worktree 中 checkout 的 branch |
| [**Set as Compare Base**](/zh-tw/manual/compare/) 與 **Compare with Base** | 將這個 branch 與另一個 branch、tag 或 commit 比較 |
| [**Copy**](/zh-tw/manual/copy/)（複製） | 複製 branch 名稱，或其 commit 的 hash 或訊息 |

## Tag

![tag 的右鍵選單](../../../../assets/manual/right-click-menus/tag.png)

tag 的選單有 [**Merge into Current Branch**](/zh-tw/manual/merge/)、[**Push Tag**](/zh-tw/manual/tags/)（推送標籤）、[**Delete Tag**](/zh-tw/manual/tags/)（刪除標籤）、[**Create worktree…**](/zh-tw/manual/worktree-create/)、兩個比較指令和 [**Copy Tag Name**](/zh-tw/manual/copy/)（複製標籤名稱），以及與 branch 選單相同的 commit 指令。

## Stash

![stash 的右鍵選單](../../../../assets/manual/right-click-menus/stash.png)

| 指令 | 功能 |
| --- | --- |
| [**Apply Stash**](/zh-tw/manual/stashes/)（套用貯藏） | 取回變更，並保留 stash（貯藏） |
| [**Pop Stash**](/zh-tw/manual/stashes/)（取出貯藏） | 取回變更，並移除 stash |
| [**Drop Stash**](/zh-tw/manual/stashes/)（刪除貯藏） | 不使用並直接刪除 stash |
| [**Copy Commit Hash**](/zh-tw/manual/copy/)（複製提交雜湊值） | 複製 stash 的 hash |

## 未提交的變更

![Uncommitted Changes 列的右鍵選單](../../../../assets/manual/right-click-menus/uncommitted.png)

| 指令 | 功能 |
| --- | --- |
| [**Stage All Changes**](/zh-tw/manual/uncommitted-changes/)（暫存所有變更）與 [**Unstage All Changes**](/zh-tw/manual/uncommitted-changes/)（取消暫存所有變更） | 為下一個 commit 選擇全部變更，或全部不選 |
| [**Select files for...**](/zh-tw/manual/select-files/)（選擇檔案以進行…） | 只對你挑選的檔案 stage（暫存）、unstage、stash 或捨棄 |
| [**Stash Everything…**](/zh-tw/manual/stashes/)（貯藏全部） | 把所有變更先收起來，之後再用 |
| [**Discard All Unstaged Changes**](/zh-tw/manual/uncommitted-changes/)（捨棄所有未暫存的變更） | 捨棄所有尚未 stage 的變更 |
| [**Set as Compare Base**](/zh-tw/manual/compare/) 與 **Compare with Base** | 將你的檔案與 commit、branch 或 tag 比較 |
| **Refresh**（重新整理） | 重新讀取儲存庫（repository） |

## Worktree

有些 worktree（工作目錄樹）簽出的是 commit 而不是 branch，它們有自己的標記。這個標記的選單有 [**Open Worktree in New Window**](/zh-tw/manual/worktree-open/) 和 [**Remove Worktree…**](/zh-tw/manual/worktree-remove/)。

## 作者、日期和工具列

| 按右鍵的位置 | 指令 |
| --- | --- |
| **Author**（作者）欄的名字 | **Add Author to filter**（將作者加入篩選）或 **Remove Author from filter**（從篩選移除作者） |
| **Commit Date**（提交日期）欄的日期 | **Filter from this date**（從此日期開始篩選）與 **Filter to this date**（篩選到此日期為止）。此欄預設隱藏，可在 **View** 中開啟 |
| 任何工具列按鈕 | **Hide Labels**（隱藏文字）或 **Show Labels**（顯示文字）；右側的按鈕還有 **Hide Remote Button**（隱藏 Remote 按鈕）或 **Show Remote Button**（顯示 Remote 按鈕） |

篩選方式請參閱[篩選面板](/zh-tw/manual/filter-panel/)，按鈕文字請參閱[工具列](/zh-tw/manual/toolbar/#隱藏按鈕文字)。
