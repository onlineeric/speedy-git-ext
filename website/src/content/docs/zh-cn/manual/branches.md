---
title: Branch
description: 创建、重命名和删除 branch。
---

branch（分支）是一条有名称的开发线。本页说明 branch 本身的操作。如要在 branch 之间切换，请参阅 [Checkout](/zh-cn/manual/checkout/)（检出）。

![branch 的右键菜单](../../../../assets/manual/branches/menu.png)

## 创建 branch

1. 在 branch 要开始的 commit（提交）上右键单击，选择 **Create Branch Here...**（在此创建分支）。
2. 输入名称。如果名称含有不允许的内容，会出现说明。
3. 如果想立即开始使用，勾选 **Checkout this branch after creating**（创建后检出此分支）。
4. 点击 **Create Branch**（创建分支）。

![Create Branch 对话框](../../../../assets/manual/branches/create.png)

在你 [push](/zh-cn/manual/push/)（推送）之前，新的 branch 只在你的电脑上。如果你使用 VS Code 的 `git.branchPrefix` 设置，名称会以该前缀开头。

## 重命名 branch

在 local（本地）branch 的标记上右键单击，选择 **Rename Branch...**（重命名分支），输入新名称后点击 **OK**（确定）。

![Rename Branch 对话框](../../../../assets/manual/branches/rename.png)

这只会变更你电脑上的 branch，remote（远程）上的 branch 会保留旧名称。

## 删除 branch

1. 在 local branch 的标记上右键单击，选择 **Delete Branch**（删除分支）。当前所在的 branch 无法删除。
2. 如果也要删除 remote 上的 branch，勾选 **Also delete remote branch**（同时删除远程分支）。
3. 点击 **Delete**（删除）。

![Delete Branch 对话框](../../../../assets/manual/branches/delete.png)

如果 branch 有尚未 merge（合并）的 commit，Git 会拒绝。这时 Speedy Git 会询问是否强制删除。

![Force Delete Branch 对话框](../../../../assets/manual/branches/force-delete.png)

:::danger
**Force Delete**（强制删除）可能会丢失只存在于这个 branch 的 commit。
:::

如果只要删除 remote 上的 branch，在 `origin/feature/wishlist` 这类 remote 标记上右键单击，选择 **Delete Remote Branch**（删除远程分支）。所有使用这个 remote 的人都会受到影响。请先点击工具栏的 **Fetch**（抓取），查看其他人是否 push 了新的 commit。

如果对话框打开期间，branch 在你的仓库（repository）中移动了，Speedy Git 就不会删除，让你重新查看。

## Branch 的其他操作

- [merge](/zh-cn/manual/merge/) 它，或 [rebase](/zh-cn/manual/rebase/)（变基）到它上面
- [push](/zh-cn/manual/push/)、[pull](/zh-cn/manual/pull/)（拉取）或 [fast-forward](/zh-cn/manual/fast-forward/)（快进）
- 在图形中[只显示这个 branch](/zh-cn/manual/filter-branches/)
- [在独立的文件夹中打开](/zh-cn/manual/worktree-create/)
- 与另一个 branch [比较](/zh-cn/manual/compare/)
