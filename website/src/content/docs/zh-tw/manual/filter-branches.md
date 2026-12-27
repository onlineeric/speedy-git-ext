---
title: 篩選 branch
description: 只顯示你正在處理的 branch。
---

忙碌的儲存庫（repository）可能有數百個 branch（分支）。工具列的第三個下拉選單，讓圖形只顯示你選擇的 branch。

![列出 local 與 remote branch 的清單](../../../../assets/manual/filter-branches/list.png)

## 選擇 branch

1. 按一下 **All Branches**（所有分支）。
2. 輸入部分名稱來縮短清單。
3. 按一下每個要查看的 branch。清單會保持開啟，方便你選擇多個。
4. 按一下清單以外的地方，或按 `Esc`，即可關閉清單。

![在縮短的清單中選擇一個 branch](../../../../assets/manual/filter-branches/chosen.png)

勾號表示已選擇的 branch，星號（`*`）表示你目前所在的 branch。local（本機）與 remote（遠端）branch 是分開的項目：`main` 在你的電腦上，`origin/main` 在 remote 上。

圖形現在會顯示所選的 branch，以及它們包含的所有 commit（提交）。不屬於這些 branch 的列會隱藏，其中可能包括你的 stash（貯藏）和未提交的變更。

![只有一個 branch 的圖形](../../../../assets/manual/filter-branches/one-branch.png)

使用 branch 篩選時，**Filter**（篩選）按鈕是黃色。[篩選面板](/zh-tw/manual/filter-panel/)會列出所選的 branch，按 **×** 可逐一移除。

### 最上方的兩個指令

| 指令 | 功能 |
| --- | --- |
| **All Branches**（所有分支） | 清除 branch 篩選 |
| **Select all Local Branches**（選擇所有本機分支） | 加入你電腦上的所有 branch。已選擇的 remote branch 會保留 |

## 使用 branch 的標記

你也可以從圖形加入 branch：在它的標記上按右鍵，選擇 **Add branch to filter**（將分支加入篩選）。同名的 local 和 remote branch 會一起加入。若要移除，在同一個選單中選擇 **Remove branch from filter**（從篩選移除分支）。

![branch 右鍵選單中的 Add branch to filter](../../../../assets/manual/filter-branches/badge-menu.png)

## 補充說明

- 篩選只屬於這個圖形分頁。關閉分頁或切換到另一個儲存庫後，篩選就會結束。
- 如果所選的 branch 被刪除，它會自動從篩選中移除。
- 工具列的 **HEAD**（目前位置）仍會帶你到目前的 commit。如果該 commit 被篩選隱藏，會以較淡的顏色顯示。
