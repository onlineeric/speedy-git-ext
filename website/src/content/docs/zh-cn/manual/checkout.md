---
title: Checkout
description: 切换到另一个 branch 或 commit。
---

checkout（检出）一个 branch（分支）后，你的文件会变成该 branch 的内容，之后的 commit（提交）也会加到那里。当前所在 branch 的标记前有一个圆环。

## Checkout 一个 branch

双击 branch 的标记，或在标记上右键单击，选择 **Checkout**（检出）加上 branch 名称。

![branch 右键菜单中的 Checkout 命令](../../../../assets/manual/checkout/menu.png)

接下来的行为取决于 branch 在哪里：

| branch 的位置 | 双击 | 菜单中的 **Checkout** |
| --- | --- | --- |
| 只在你的电脑上 | 立即切换 | 立即切换 |
| 在你的电脑和 remote（远程）上 | 立即切换，不 pull（拉取） | 询问是否 pull |
| 只在 remote 上 | 创建跟踪它的 local（本地）branch 并切换 | 相同 |

如果你有同名的 local branch，使用 `origin/main` 这类 remote 标记时总会询问。

## 是否要 pull

![Checkout Branch 对话框](../../../../assets/manual/checkout/pull.png)

| 选项 | 功能 |
| --- | --- |
| **Pull**（拉取） | 切换后，从 branch 的 upstream（上游）获取最新的 commit |
| **No pull**（不拉取） | 只切换 |

如果 pull 失败，例如 branch 没有 upstream，你仍然会切换到新的 branch。

如果你选的是 remote 标记，而 local branch 位于不同的 commit，对话框会提醒你。checkout 总是切换到 local branch，选择 **Pull** 即可更新它。

## 变更阻止切换时

如果切换会覆盖尚未 commit 的变更，Git 会拒绝。这时 Speedy Git 会提议先 stash（储藏）。

![Stash Changes 对话框](../../../../assets/manual/checkout/stash.png)

点击 **Stash & Checkout**（储藏并检出）。你的变更会保存在 [stash](/zh-cn/manual/stashes/) 中，Speedy Git 不会自动恢复。未跟踪的文件不包括在内：如果是它们阻止切换，请先移走或 [stash](/zh-cn/manual/stashes/#创建-stash)。

## Branch 已在其他地方打开时

一个 branch 同时只能在一个 [worktree](/zh-cn/manual/worktree-open/)（工作树）中 checkout。点击 **Open Worktree**（打开工作树），即可在它自己的窗口中工作。

![Branch Already in Use 对话框](../../../../assets/manual/checkout/worktree.png)

## Checkout 一个 commit

在 commit 的行上右键单击，选择 **Checkout this commit**（检出这个提交），即可查看当时的文件。

![Checkout Commit 对话框](../../../../assets/manual/checkout/commit.png)

现在你不在任何 branch 上，Git 称之为 *detached HEAD*（分离的 HEAD）。你可以放心查看和运行项目。

:::caution
在这里创建的 commit 不属于任何 branch，很容易丢失。如要保留，请在 checkout 其他 branch 或 commit 之前[创建 branch](/zh-cn/manual/branches/#创建-branch)。
:::
