---
title: Revert
description: 用新的 commit 撤销旧的 commit，不改写历史。
---

revert（还原）会创建一个新的 commit（提交），内容与旧 commit 相反。历史保持不变，因此这是撤销他人已有的 commit 的安全方式。

![Revert Commit 对话框](../../../../assets/manual/revert/dialog.png)

## Revert 一个 commit

1. 在 commit 上右键单击，选择 **Revert Commit**（还原提交）。
2. 选择模式。
3. 点击 **Revert**（还原）。

| 模式 | 功能 |
| --- | --- |
| **Commit now**（立即提交） | 使用 Git 的默认消息，立即创建 commit |
| **Stage only**（只暂存） | 将相反的变更放到已 stage（暂存）的文件，让你修改后自行 commit |
| **Edit message**（编辑消息） | 让你先修改消息 |

![编辑 revert 的消息](../../../../assets/manual/revert/message.png)

使用 **Commit now** 和 **Edit message** 时，不能有已 stage 的文件。请先 commit 或取消 stage。

使用 **Stage only** 之后，在你 commit 之前，其他命令可能显示为灰色。如要放弃这次 revert，请在 commit 上右键单击，选择 **Abort Revert**（中止还原）。在你关闭图形之前，Speedy Git 会记住所选的模式。

## Revert 一个 merge

选择要回到哪一个父 commit。通常是 **Parent 1**（父提交 1），也就是当初接收这次 merge（合并）的 branch（分支）。选择之前，**Revert** 会显示为灰色。

![选择 merge 的主线父 commit](../../../../assets/manual/revert/merge.png)

:::note
revert 一个 merge 之后，Git 仍认为该 branch 已经合并。如果之后想恢复那些变更，请 revert 这次的 revert。
:::

如果变更已不兼容，Git 会停下来，要求你[解决冲突](/zh-cn/manual/resolve-conflicts/)。

如果 commit 只有你自己拥有，使用 [Drop](/zh-cn/manual/drop/)（移除）或 [Reset](/zh-cn/manual/reset/)（重置）可让历史更整洁。
