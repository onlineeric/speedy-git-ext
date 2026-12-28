---
title: Push
description: 将你的 commit 发送到 remote，以及在改写历史后 force push。
---

push（推送）会将 branch（分支）的 commit（提交）发送到 remote（远程），让其他人可以获取。

![Push Branch 对话框](../../../../assets/manual/push/dialog.png)

## Push 一个 branch

1. 在 local（本地）branch 的标记上右键单击，选择 **Push Branch**（推送分支）。无需先 checkout（检出）。
2. 选择 **Remote**（远程）。如果有 `origin`，会自动选取。
3. 点击 **Execute**（执行）。

![branch 菜单中的 Push Branch](../../../../assets/manual/push/menu.png)

请保持勾选 **--set-upstream / -u**（设置上游）。它会将你的 branch 与 remote 上的 branch 相连，[Pull](/zh-cn/manual/pull/)（拉取）需要这个关联。如果要 push 到第二个 remote，但仍想从第一个 pull，请取消勾选。

Speedy Git 会执行对话框底部显示的命令，例如 `git push -u origin main`。

push 之后，你的 branch 和 remote branch 会共享一个标记。

![main 和 origin/main 在同一个标记中](../../../../assets/manual/push/after.png)

## 如果 push 被拒绝

当 remote 有你的 branch 所没有的 commit 时，Git 会拒绝 push。请先 [fetch](/zh-cn/manual/fetch/)（抓取）查看它们，checkout 你的 branch 并 [pull](/zh-cn/manual/pull/)，然后再次 push。

如果在 amend（修改）、rebase（变基）或 drop（移除）已经 push 的 commit 之后立即出现这种情况，则需要 force push（强制推送）。

## Force push

force push 会以你的 branch 替换 remote 上的 branch。

![选择 --force-with-lease 的对话框，以及警告](../../../../assets/manual/push/force.png)

| Push 模式 | 功能 |
| --- | --- |
| **Normal**（普通） | 只添加 commit，无法移除任何内容 |
| **--force-with-lease** | 替换 remote branch，但只有在它仍停在你上次 fetch 时的位置才会执行。请选择这个 |
| **--force** | 无论 remote branch 上有什么，都会替换 |

:::danger
只存在于 remote branch 的 commit 会从该处消失。force push 之前请先查看图形：如果 `origin/<branch>` 有其他人的 commit，请先将它们带入你的 branch。Speedy Git 会自动 fetch，因此 **--force-with-lease** 不会阻止你替换图形中已显示的 commit。
:::

如果对话框打开期间，图形中的 remote branch 因 fetch 而移动，Speedy Git 不会 force push，并会告诉你。使用 **--force** 时，尚未 fetch 的 commit 会在没有警告的情况下被覆盖。

如要 push tag（标签），请参阅 [Tag](/zh-cn/manual/tags/)。如要删除 remote 上的 branch，请参阅 [Branch](/zh-cn/manual/branches/)。
