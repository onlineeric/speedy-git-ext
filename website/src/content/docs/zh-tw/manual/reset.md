---
title: Reset
description: 將目前的 branch 移回較早的 commit。
---

reset（重設）會將 branch（分支）移到另一個 commit（提交），之後的 commit 不再屬於這個 branch。你可以用它復原最近的 commit，或從某個確定的位置重新開始。

![三種 reset](../../../../assets/manual/reset/menu.png)

1. 在 branch 要移到的 commit 上按右鍵。
2. 指向 **Reset Current Branch to Here**（將目前分支重設到這裡），選擇如何處理你的變更。

| 選項 | 之後的 commit | 你的檔案 |
| --- | --- | --- |
| **Soft (keep staged)**（保留為已暫存） | 離開 branch | 不變。復原的內容會是 stage（暫存）狀態，可以重新 commit |
| **Mixed (keep unstaged)**（保留為未暫存） | 離開 branch | 不變。沒有任何內容在 stage 中 |
| **Hard (discard all)**（全部捨棄） | 離開 branch | 恢復為這個 commit 的內容，未 commit 的變更會遺失 |

**Soft** 和 **Mixed** 會立即執行；但如果 branch 也在 remote（遠端）上，Speedy Git 會先提醒你之後需要 force push（強制推送）。**Hard** 一定會先詢問。

![hard reset 前的確認](../../../../assets/manual/reset/hard.png)

:::danger
**Hard** 會捨棄 Git 追蹤的檔案中，所有已 stage 和未 stage 的變更，而且無法取回。如果不確定，請先 [stash](/zh-tw/manual/stashes/)（貯藏）。
:::

如果確認期間 branch 移動了，Speedy Git 不會 reset，並會告訴你。

## 找回 commit

離開 branch 的 commit 不會立即刪除。Git 會保留數週，你可以在終端機中用 `git reflog` 找到它們。複製 hash（雜湊值），再執行 `git branch rescue <hash>`，即可讓 commit 重新擁有 branch。

如果其他人已經取得這些 commit，請改用 [Revert](/zh-tw/manual/revert/)（還原）。
