---
title: 篩選 submodule
description: 在儲存庫與它的 submodule 之間切換圖形。
---

submodule（子模組）是儲存庫（repository）中的另一個儲存庫，有自己的歷史。工具列的第二個下拉選單，可以在主要的儲存庫（稱為父儲存庫，parent）與它的 submodule 之間切換圖形。

![父儲存庫和它的兩個 submodule](../../../../assets/manual/filter-submodules/list.png)

## 查看 submodule

1. 按一下第二個下拉選單。第一項是父儲存庫，標示為 **(parent)**。
2. 清單很長時，輸入部分名稱來縮短清單。
3. 按一下要查看的 submodule。

圖形會顯示該 submodule 自己的 commit（提交）和 branch（分支）。之後的所有操作，例如 checkout（簽出）或 fetch（擷取），都在 submodule 中進行，而不是父儲存庫。

![submodule 的圖形](../../../../assets/manual/filter-submodules/submodule.png)

若要返回，再次開啟下拉選單，選擇標示為 **(parent)** 的名稱。

:::note
切換後，篩選、搜尋和比較都會清除。
:::

## 如果沒有看到下拉選單

儲存庫至少有一個可以使用的 submodule 時，才會出現這個下拉選單。剛 clone（複製）的儲存庫，submodule 可能仍是空資料夾。請在終端機執行以下指令下載，再按 **Refresh**（重新整理）：

```bash
git submodule update --init
```

## 父儲存庫中變更了的 submodule

父儲存庫只記住它使用 submodule 的哪一個 commit。因此在 [Commit 詳細資料](/zh-tw/manual/commit-details/)中，變更了的 submodule 會有 **SUB** 標示，而 diff（差異）只顯示一個 commit hash（雜湊值）換成了另一個。
