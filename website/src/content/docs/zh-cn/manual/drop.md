---
title: Drop 一个 commit
description: 从 branch 中间移除一个 commit。
---

drop（移除）会从当前的 branch（分支）移除一个 commit（提交）和它的变更，并保留之后的 commit。

![Drop Commit 对话框](../../../../assets/manual/drop/dialog.png)

1. 先 [commit](/zh-cn/manual/uncommitted-changes/) 或 [stash](/zh-cn/manual/stashes/)（储藏）你的变更。文件有修改时，Git 无法 drop commit。
2. 在 commit 上右键单击，选择 **Drop Commit**（移除提交）。
3. 再次点击 **Drop Commit** 确认。

![commit 右键菜单中的 Drop Commit](../../../../assets/manual/drop/menu.png)

:::caution
这会改写历史：被移除的 commit 之后的每个 commit 都会得到新的 hash（哈希值）。如果该 commit 已在 remote（远程）上，对话框会告诉你，之后需要 force push（强制推送）。如果其他人也使用这个 branch，[Revert](/zh-cn/manual/revert/)（还原）是较好的选择。
:::

只有可以单独移除的 commit 才会出现 **Drop Commit**：它必须属于当前的 branch，而且与 branch 末端之间没有 merge（合并）。merge 本身和仓库（repository）的第一个 commit 无法 drop。

如果之后的 commit 需要被移除的变更，Git 会停下来，要求你[解决冲突](/zh-cn/manual/resolve-conflicts/)。你也可以中止，一切会恢复到之前的状态。

如要一次移除多个 commit，请使用 [interactive rebase](/zh-cn/manual/interactive-rebase/)（交互式变基）。如果移除了错误的 commit，请参阅[找回 commit](/zh-cn/manual/reset/#找回-commit)。
