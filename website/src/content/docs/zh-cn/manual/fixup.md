---
title: Fixup commit
description: 分两步修正较旧的 commit，不必立即改写历史。
---

fixup（修正）commit（提交）的意思是“这属于那个较旧的 commit”。你现在创建它，之后再用 [rebase](/zh-cn/manual/rebase/)（变基）将两者合为一个。这在代码审查期间很有用：审查者能看到每次修正，而最后的历史依然整洁。

![Create Fixup Commit 对话框](../../../../assets/manual/fixup/dialog.png)

## 创建步骤

1. [stage](/zh-cn/manual/uncommitted-changes/)（暂存）用来修正旧 commit 的变更。
2. 在那个较旧的 commit 上右键单击，选择 **Create Fixup Commit...**（创建修正提交）。
3. 选择类型和要包含的内容。
4. 点击 **Create Commit**（创建提交）。

![commit 右键菜单中的 Create Fixup Commit...](../../../../assets/manual/fixup/menu.png)

| 类型 | 变更 | 旧 commit 的消息 | Git 选项 |
| --- | --- | --- | --- |
| **Fixup**（修正） | 加入你的变更 | 保持不变 | `--fixup` |
| **Squash**（压缩） | 加入你的变更 | 与这个 commit 的消息合并，可以加上自己的文字 | `--squash` |
| **Amend**（修改） | 加入你的变更 | 由你输入的消息替换 | `--fixup=amend:` |
| **Reword**（改写消息） | 无 | 由你输入的消息替换 | `--fixup=reword:` |

**Amend** 和 **Reword** 需要 Git 2.32 或更新版本。

| 包含内容 | 会加入 commit 的内容 |
| --- | --- |
| **Staged changes only**（只有已暂存的变更） | 你已 stage 的文件 |
| **All tracked changes**（所有已跟踪的变更） | Git 已知文件中的所有变更 |

未跟踪的新文件始终不会包含在内，请先 stage。

如果没有任何已 stage 的文件，会预先选择 **All tracked changes**，请确认你要全部包含。如果没有任何变更，则只能使用 **Amend** 和 **Reword**。

![只替换旧 commit 的消息](../../../../assets/manual/fixup/reword.png)

新的 commit 会出现在 branch（分支）的最上方。它的消息以 `fixup!`、`squash!` 或 `amend!` 开头，后面是旧 commit 的第一行。请勿更改这一行，Git 靠它找到旧的 commit。

## 合为一个

从旧 commit **之前**的 commit 开始 [rebase](/zh-cn/manual/rebase/) 或 [interactive rebase](/zh-cn/manual/interactive-rebase/)（交互式变基）。Speedy Git 会找到 fixup commit，并自动勾选 **Autosquash**（自动压缩）。

:::caution
rebase 会改写历史。如果 branch 已经 push（推送），之后需要 force push（强制推送）。
:::

如果旧的 commit 不在当前的 branch 上，对话框会提醒你，因为在这个 branch 上 rebase 无法将它们合并。
