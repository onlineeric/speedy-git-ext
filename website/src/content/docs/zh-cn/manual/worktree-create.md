---
title: 创建 worktree
description: 在各自的文件夹中，同时处理两个 branch。
---

worktree（工作树）是同一个仓库（repository）的另一个文件夹，其中 checkout（检出）了另一个 branch（分支）。你可以在那里修复 bug，而这里未完成的工作不受影响。

![Create Worktree 对话框](../../../../assets/manual/worktree-create/new-branch.png)

## 创建步骤

1. 在 commit（提交）上，或在 branch、tag（标签）的标记上右键单击，选择 **Create worktree…**（创建工作树）。
2. 选择要在新文件夹中 checkout 的内容。
3. 确认文件夹，如有需要可以修改。
4. 点击 **Create Worktree**（创建工作树）。worktree 会在新的 VS Code 窗口中打开。

![commit 右键菜单中的 Create worktree…](../../../../assets/manual/worktree-create/menu.png)

## 选择要 checkout 的内容

| 选项 | 功能 |
| --- | --- |
| **Use existing branch**（使用现有分支） | checkout 你所选的 local（本地）branch。只适用于 local branch |
| **Create a new branch**（创建新分支） | 创建从该处开始的 branch。请在下方输入新名称 |
| **Detached HEAD at**（分离的 HEAD）加上名称 | 直接 checkout 该 commit，不使用 branch。适合查看旧版本 |

一个 branch 只能在一个 worktree 中 checkout。如果已在某个 worktree 中打开，**Use existing branch** 会显示为灰色，点击 **Open the worktree in new window**（在新窗口中打开工作树）即可转到那里。Git 也会拒绝当前在主文件夹中 checkout 的 branch，请改选 **Create a new branch**。

## 选择文件夹

worktree 默认放在仓库旁边的文件夹，例如 `my-app.worktrees`。如果 branch 名称含有斜杠，可以选择两种文件夹：

| 选项 | `feature/checkout-flow` 的文件夹 |
| --- | --- |
| **Nested path**（嵌套路径） | `my-app.worktrees/feature/checkout-flow` |
| **Flatten path**（扁平路径） | `my-app.worktrees/feature-checkout-flow` |

![现有的 branch 与扁平文件夹](../../../../assets/manual/worktree-create/existing-branch.png)

如果建议的文件夹已存在，Speedy Git 会在名称后加上数字。你也可以输入自己的路径，但必须是尚不存在的文件夹。更改 branch 名称或要 checkout 的内容后，你输入的路径会被替换。

对话框会执行 `git worktree add`，并显示完整的命令。

若要保留选择供下次使用，点击 **Use Flatten path by default**（默认使用扁平路径）或 **Use Nested path by default**（默认使用嵌套路径）。只有当你的选择与已保存的不同时，才会出现这个链接。如要将 worktree 放在其他位置，请在[设置](/zh-cn/manual/all-settings/)中更改 `speedyGit.worktree.basePath`。

## 复制 .env 文件

新的 worktree 只有 Git 知道的文件。勾选 **Copy git ignored .env\* files into the new worktree**（将 Git 忽略的 .env\* 文件复制到新的工作树），即可带入 `.env` 和 `.env.local` 等本地设置。只会复制仓库顶层的文件；没有这类文件时，复选框会显示为灰色。依赖包需要你自行在新文件夹中安装。
