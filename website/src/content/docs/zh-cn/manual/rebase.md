---
title: Rebase
description: 移动你的 commit，让它们从另一个 branch 或 commit 开始。
---

rebase（变基）会将当前 branch（分支）的 commit（提交）重新写在另一个 branch 之上。历史会成为一条直线，就像你今天才开始工作一样。

| 之前 | 之后 |
| --- | --- |
| ![main 最新的三个 commit 从较旧的 commit 开始](../../../../assets/manual/rebase/before.png) | ![相同的三个 commit 接在 wishlist 的 commit 之后](../../../../assets/manual/rebase/after.png) |

1. 先 [commit](/zh-cn/manual/uncommitted-changes/) 或 [stash](/zh-cn/manual/stashes/)（储藏）你的变更。文件有修改时，Git 无法 rebase。
2. 在要作为基础的 branch 标记上右键单击，选择 **Rebase Current Branch onto This**（将当前分支变基到此）。如果是 commit，请在它的行上右键单击，选择 **Rebase Current Branch onto This Commit**（将当前分支变基到此提交）。
3. 如有需要，选择选项，再点击 **Rebase**（变基）。

![Rebase Current Branch 对话框](../../../../assets/manual/rebase/dialog.png)

| 选项 | 功能 |
| --- | --- |
| **Ignore Date**（忽略日期） | 将 rebase 后的 commit 设为当前时间。否则会保留作者日期 |
| **Autosquash fixup/squash commits**（自动压缩修正提交） | 将 [fixup commit](/zh-cn/manual/fixup/)（修正提交）与它们要修正的 commit 合为一个。有这类 commit 时会自动勾选 |

:::caution
每个 rebase 过的 commit 都会得到新的 hash（哈希值）。如果 branch 已经 push（推送），之后需要 force push（强制推送）。请勿 rebase 其他人正在使用的 branch。
:::

如果警告指出某个 fixup commit 不会被应用，表示它要修正的 commit 不在这次 rebase 的范围内。请改为 rebase 到更早的 commit。

merge（合并）commit 不会保留，只有普通的 commit 会重新写入。

如果某个 commit 不适合新的位置，Git 会停下来，要求你[解决冲突](/zh-cn/manual/resolve-conflicts/)。你也可以中止，branch 会恢复到之前的状态。

如果对话框打开期间，你的 branch 或作为基础的 branch 移动了，Speedy Git 不会开始 rebase，并会告诉你。

如果想在过程中修改、合并或移除 commit，请使用 [interactive rebase](/zh-cn/manual/interactive-rebase/)（交互式变基）。
