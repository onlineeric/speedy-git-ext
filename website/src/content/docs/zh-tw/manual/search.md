---
title: 搜尋
description: 依訊息、作者、hash、branch 或 tag 尋找 commit。
---

搜尋會標示符合文字的 commit（提交），並讓你在它們之間跳轉。它不像[篩選](/zh-tw/manual/filter-panel/)，不會隱藏其他 commit。

![兩個同時包含這兩個詞的 commit](../../../../assets/manual/search/words.png)

## 尋找 commit

1. 按工具列的 **Search**（搜尋），或按 `Ctrl+F`（Mac 為 `Cmd+F`）。
2. 輸入一個或多個詞。符合的 commit 會醒目顯示，並出現 **1 of 2** 之類的計數。
3. 按 **Next (F3)**（下一個）或 **Prev (Shift+F3)**（上一個）跳到各個 commit 並開啟它的詳細資料，也可以使用這些按鍵。
4. 完成後，按 **Close (Esc)**（關閉），或在搜尋框中按 `Esc`。

## 搜尋範圍

| 部分 | 符合條件 |
| --- | --- |
| 訊息 | 第一行 |
| 作者 | 名稱或電子郵件地址 |
| hash（雜湊值） | hash 的開頭，至少 4 個字元 |
| branch（分支）、tag（標籤）和 stash（貯藏） | 標記中的名稱 |

每個詞都必須出現在 commit 的某個部分，順序和位置不限。例如，`alice newsletter` 會找到 Alice 所寫、與 newsletter 有關的 commit。大小寫沒有差別。

要尋找相連的詞，請加上引號：`"address form"`。

![搜尋完整的詞組](../../../../assets/manual/search/phrase.png)

## 找不到 commit 時

- 搜尋只會查看已載入的 commit。面板會顯示數量，例如 **No results in 1000 loaded commits**（在已載入的 1000 個提交中沒有結果）。向下捲動可載入更多。
- 不會搜尋被篩選隱藏的 commit。
- 在設定中隱藏的 tag 或 remote（遠端）branch 不會列入搜尋。
