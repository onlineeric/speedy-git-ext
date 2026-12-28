---
title: 比較
description: 查看任意兩個 commit、branch、tag 或你自己的檔案之間的差異。
---

比較功能會顯示歷史中兩個位置之間有哪些檔案不同：兩個 branch（分支）、一個 tag（標籤）和一個 commit（提交），或是你尚未 commit 的檔案和其中任何一個。

![branch 從 main 分出後的變更](../../../../assets/manual/compare/result.png)

## 比較兩個位置

1. 按工具列的 **Compare**（比較）。
2. 開啟 **Base**（基準）清單，選擇起點，例如 `main`。輸入部分名稱可縮短清單。
3. 開啟 **Target**（目標）清單，選擇要比較的對象。
4. 按 **Compare**。

變更的檔案會顯示在詳細資料面板。按一下檔案可開啟 diff（差異比較），按檔案上方的 **Open Changes**（開啟變更）可在一個分頁中查看全部。圖形中的 **B** 標示基準，**T** 標示目標。

![可以比較的項目清單](../../../../assets/manual/compare/list.png)

除了 branch 和 tag，清單還有：

| 項目 | 說明 |
| --- | --- |
| **Working Tree**（工作目錄） | 你目前的檔案，包括尚未 commit 的變更，但不包括 Git 尚未追蹤的新檔案。儲存檔案後，結果會自動更新 |
| **HEAD**（目前位置） | 你目前 checkout（簽出）的 commit |
| 標有 **recent**（最近）的項目 | 你之前比較過的項目 |
| 你輸入的其他內容 | Git 看得懂的 hash（雜湊值）或表示式，例如 `HEAD~3` |

## 選擇 2-dot 或 3-dot

| 選項 | 顯示的內容 |
| --- | --- |
| **2-dot**（兩點） | 基準與目標之間的所有差異 |
| **3-dot**（三點） | 只有兩者分開之後，目標所做的變更。pull request（拉取請求）顯示的就是這種結果 |

比較兩個 branch 或 tag 時，預設為 **3-dot**，其他情況則為 **2-dot**。**Working Tree** 不能使用 **3-dot**。如果兩者沒有共同的祖先，會顯示 **2-dot** 的結果並附上說明。

![Base、Target，以及 2-dot 與 3-dot 的選項](../../../../assets/manual/compare/panel.png)

兩個清單之間的箭頭可交換兩邊。**Reset**（重設）會清除面板和結果。

## 從圖形比較

1. 在 commit、branch、tag 或 **Uncommitted Changes**（未提交的變更）上按右鍵，選擇 **Set as Compare Base**（設為比較基準）。
2. 在另一個項目上按右鍵，選擇 **Compare with Base**（與基準比較）。

![branch 右鍵選單中的 Compare with Base](../../../../assets/manual/compare/menu.png)

你也可以用 `Ctrl` 或 `Shift` 選取多個 commit，在其中一個上按右鍵，選擇 **Compare these commits**（比較這些提交），比較其中最舊和最新的 commit。

stash（貯藏）不能比較。
