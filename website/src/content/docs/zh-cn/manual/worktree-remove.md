---
title: 移除 worktree
description: 完成后删除 worktree 的文件夹，也可以一并删除 branch。
---

工作完成后，即可移除 worktree（工作树）。其 branch（分支）上的 commit（提交）仍会保留在仓库（repository）中。

![Remove Worktree 对话框](../../../../assets/manual/worktree-remove/dialog.png)

1. 点击工具栏的 **Worktrees**（工作树），再点击该 worktree 所在行的 **Remove**（移除）。也可以在图形中该 worktree 的标记上右键单击，选择 **Remove Worktree…**（移除工作树）。
2. 选择需要的选项。
3. 点击 **Remove**。

| 选项 | 适用场景 |
| --- | --- |
| **Force remove**（强制移除） | worktree 有尚未 commit 的变更、新文件或 submodule（子模块）。没有勾选时，Git 会拒绝 |
| **Also delete branch**（同时删除分支） | 也不再需要这个 branch，例如已经 merge（合并） |
| **Force delete branch**（强制删除分支） | branch 有尚未 merge 的 commit，而且你愿意失去它们。勾选 **Also delete branch** 后才会出现 |

:::danger
- Git 忽略的文件（例如 `.env`）会随文件夹一起删除，即使没有勾选 **Force remove** 也一样。
- **Force remove** 会删除该文件夹中尚未 commit 的变更。
- **Force delete branch** 可能会丢失 commit。
- 如果 worktree 显示 **detached**（分离），请先为你在那里创建的 commit [创建 branch](/zh-cn/manual/branches/#创建-branch)。它们不属于任何 branch，否则会丢失。
:::

对话框会执行 `git worktree remove <文件夹>`，勾选 **Force remove** 时加上 `--force`，之后再以 `git branch -d` 或 `-D` 删除 branch。

![同时移除 worktree 和 branch](../../../../assets/manual/worktree-remove/with-branch.png)

如果文件夹已移除，但 branch 没有删除，对话框会保持打开。勾选 **Force delete branch** 并点击 **Delete Branch**（删除分支），或点击 **Close**（关闭）保留 branch。

请先关闭显示该 worktree 的 VS Code 窗口，否则该窗口中打开的将是一个已不存在的文件夹。
