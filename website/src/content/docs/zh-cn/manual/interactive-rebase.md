---
title: Interactive rebase
description: 在分享之前，重新排序、合并、改写消息或移除 commit。
---

interactive rebase（交互式变基）让你一次整理一连串的 commit（提交）。

![第一步，fixup commit 已放在正确的位置](../../../../assets/manual/interactive-rebase/edit.png)

## 开始

1. 先 [commit](/zh-cn/manual/uncommitted-changes/) 或 [stash](/zh-cn/manual/stashes/)（储藏）你的变更。文件有修改时，Git 无法 rebase。
2. 在第一个要修改的 commit 的**前一个** commit 上右键单击，选择 **Interactive Rebase onto This Commit**（交互式变基到此提交）。

你所选的 commit 不会改变。列表会显示它之后的 commit，**最旧的在最上面**。

:::caution
请选择**当前 branch（分支）**上的 commit，而且它与 branch 末端之间不能有 merge（合并）。如果列表中有 merge，Git 会停在那里，而你只能中止。如要将 commit 移到另一个 branch 上，请使用 [Rebase](/zh-cn/manual/rebase/)。
:::

## 1. Configure（设置）

拖动左侧的手柄可移动 commit，并为每个 commit 选择操作：

| 操作 | 功能 |
| --- | --- |
| **pick**（保留） | 保留 commit |
| **reword**（改写消息） | 保留 commit，并使用新的消息。请在出现的框中输入 |
| **squash**（压缩） | 与上方的 commit 合为一个，并合并消息 |
| **fixup**（修正） | 与上方的 commit 合为一个，并放弃自己的消息 |
| **drop**（移除） | 移除 commit 和它的变更 |

第一个 commit 不能选 **squash** 或 **fixup**，因为上方没有 commit。蓝色线条会连接即将合为一个的 commit。拖动时，它们会一起移动。

如果列表中有 [fixup commit](/zh-cn/manual/fixup/)，**Autosquash fixup/squash/amend commits**（自动压缩修正提交）会自动勾选，而且它们已放在要修正的 commit 下方。取消勾选即可自行安排。如果 fixup commit 要修正的 commit 不在列表中，就无法合为一个，并会出现警告。请从更早的 commit 重新开始。

## 2. Squash Messages（压缩消息）

![编辑合并后 commit 的消息](../../../../assets/manual/interactive-rebase/messages.png)

如果选择了 **squash**，请编辑每个合并后 commit 的消息。否则会跳过这一步。

## 3. Confirm（确认）

![Git 将依次处理的列表](../../../../assets/manual/interactive-rebase/confirm.png)

确认列表后，点击 **Start Rebase**（开始变基）。点击 **Back**（返回）可回到先前的步骤。

:::caution
这会改写历史。如果这些 commit 已经 push（推送），之后需要 force push（强制推送）。请勿在其他人正在使用的 branch 上这样做。
:::

如果某个 commit 不适合新的位置，Git 会停下来，要求你[解决冲突](/zh-cn/manual/resolve-conflicts/)。你也可以中止，branch 会恢复到之前的状态。如果做错了，请参阅[找回 commit](/zh-cn/manual/reset/#找回-commit)。
