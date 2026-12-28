---
title: Drop 一個 commit
description: 從 branch 中間移除一個 commit。
---

drop（移除）會從目前的 branch（分支）移除一個 commit（提交）和它的變更，並保留之後的 commit。

![Drop Commit 對話框](../../../../assets/manual/drop/dialog.png)

1. 先 [commit](/zh-tw/manual/uncommitted-changes/) 或 [stash](/zh-tw/manual/stashes/)（貯藏）你的變更。檔案有修改時，Git 無法 drop commit。
2. 在 commit 上按右鍵，選擇 **Drop Commit**（移除提交）。
3. 再按一次 **Drop Commit** 確認。

![commit 右鍵選單中的 Drop Commit](../../../../assets/manual/drop/menu.png)

:::caution
這會改寫歷史：被移除的 commit 之後的每個 commit 都會得到新的 hash（雜湊值）。如果該 commit 已在 remote（遠端）上，對話框會告訴你，之後需要 force push（強制推送）。如果其他人也使用這個 branch，[Revert](/zh-tw/manual/revert/)（還原）是較好的選擇。
:::

只有可以單獨移除的 commit 才會出現 **Drop Commit**：它必須屬於目前的 branch，而且與 branch 末端之間沒有 merge（合併）。merge 本身和儲存庫（repository）的第一個 commit 無法 drop。

如果之後的 commit 需要被移除的變更，Git 會停下來，要求你[解決衝突](/zh-tw/manual/resolve-conflicts/)。你也可以中止，一切會恢復原狀。

如要一次移除多個 commit，請使用 [interactive rebase](/zh-tw/manual/interactive-rebase/)（互動式重定基底）。如果移除了錯誤的 commit，請參閱[找回 commit](/zh-tw/manual/reset/#找回-commit)。
