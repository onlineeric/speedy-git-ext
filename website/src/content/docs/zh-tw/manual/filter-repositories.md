---
title: 篩選儲存庫
description: 將圖形切換到資料夾中的另一個儲存庫。
---

當你開啟的資料夾含有多個 Git 儲存庫（repository）時，工具列的第一個下拉選單可以選擇圖形要顯示哪一個。

![儲存庫清單](../../../../assets/manual/filter-repositories/list.png)

## 切換到另一個儲存庫

1. 按一下第一個下拉選單，它顯示目前儲存庫的名稱。
2. 清單很長時，輸入部分名稱來縮短清單。
3. 按一下要切換的儲存庫。

圖形會顯示該儲存庫，編輯器分頁也會改用它的名稱。

![切換到另一個儲存庫後的圖形](../../../../assets/manual/filter-repositories/switched.png)

若要使用鍵盤，在文字方塊中按 `Tab`，用 `↑` 和 `↓` 移動，再按 `Enter`。

:::note
切換後，branch（分支）、作者、日期和訊息的篩選，以及搜尋和比較都會清除，因為它們屬於前一個儲存庫。
:::

## 如果沒有看到下拉選單

至少有兩個儲存庫時，才會出現這個下拉選單。Speedy Git 顯示的是編輯器找到的儲存庫，**Source Control**（原始檔控制）檢視也會列出它們。如果缺少某個儲存庫：

- 在編輯器中開啟它的資料夾，或用 **File > Add Folder to Workspace...**（將資料夾新增至工作區）加入。
- 如果它位於較深的子資料夾，請調高編輯器設定 `git.repositoryScanMaxDepth`。

編輯器也可能把 submodule（子模組）列為儲存庫。在這裡選擇它，會單獨顯示該 submodule。若要在儲存庫與其 submodule 之間切換，請使用[第二個下拉選單](/zh-tw/manual/filter-submodules/)。

## 同時查看兩個儲存庫

每個圖形分頁都有自己的儲存庫。按工具列的 **New Tab**（新分頁），再在新分頁選擇另一個儲存庫。請參閱[多個圖形分頁](/zh-tw/manual/graph-tabs/)。
