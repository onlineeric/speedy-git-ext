---
title: Checkout
description: 切換到另一個 branch 或 commit。
---

checkout（簽出）一個 branch（分支）後，你的檔案會變成該 branch 的內容，之後的 commit（提交）也會加到那裡。目前所在 branch 的標記前有一個圓環。

## Checkout 一個 branch

按兩下 branch 的標記，或在標記上按右鍵，選擇 **Checkout** 加上 branch 名稱。

![branch 右鍵選單中的 Checkout 指令](../../../../assets/manual/checkout/menu.png)

接下來的行為取決於 branch 在哪裡：

| branch 的位置 | 按兩下 | 選單中的 **Checkout** |
| --- | --- | --- |
| 只在你的電腦上 | 立即切換 | 立即切換 |
| 在你的電腦和 remote（遠端）上 | 立即切換，不 pull（拉取） | 詢問是否 pull |
| 只在 remote 上 | 建立追蹤它的 local（本機）branch 並切換 | 相同 |

如果你有同名的 local branch，使用 `origin/main` 這類 remote 標記時一定會詢問。

## 是否要 pull

![Checkout Branch 對話框](../../../../assets/manual/checkout/pull.png)

| 選項 | 功能 |
| --- | --- |
| **Pull**（拉取） | 切換後，從 branch 的 upstream（上游）取得最新的 commit |
| **No pull**（不拉取） | 只切換 |

如果 pull 失敗，例如 branch 沒有 upstream，你仍然會切換到新的 branch。

如果你選的是 remote 標記，而 local branch 位於不同的 commit，對話框會提醒你。checkout 一定會切換到 local branch，選擇 **Pull** 即可更新它。

## 變更阻擋切換時

如果切換會覆蓋尚未 commit 的變更，Git 會拒絕。這時 Speedy Git 會提議先 stash（貯藏）。

![Stash Changes 對話框](../../../../assets/manual/checkout/stash.png)

按 **Stash & Checkout**（貯藏並簽出）。你的變更會保存在 [stash](/zh-tw/manual/stashes/) 中，Speedy Git 不會自動取回。未追蹤的檔案不包括在內：如果是它們阻擋切換，請先移走或 [stash](/zh-tw/manual/stashes/#建立-stash)。

## Branch 已在其他地方開啟時

一個 branch 同時只能在一個 [worktree](/zh-tw/manual/worktree-open/)（工作目錄樹）中 checkout。按 **Open Worktree**（開啟工作目錄樹），即可在它自己的視窗中工作。

![Branch Already in Use 對話框](../../../../assets/manual/checkout/worktree.png)

## Checkout 一個 commit

在 commit 的列上按右鍵，選擇 **Checkout this commit**（簽出這個提交），即可查看當時的檔案。

![Checkout Commit 對話框](../../../../assets/manual/checkout/commit.png)

現在你不在任何 branch 上，Git 稱之為 *detached HEAD*（分離的 HEAD）。你可以放心查看和執行專案。

:::caution
在這裡建立的 commit 不屬於任何 branch，很容易遺失。如要保留，請在 checkout 其他項目之前[建立 branch](/zh-tw/manual/branches/#建立-branch)。
:::
