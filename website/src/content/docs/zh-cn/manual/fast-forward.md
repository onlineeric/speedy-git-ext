---
title: Fast-forward 一个 branch
description: 无需 checkout，即可让 local branch 与它的 remote branch 同步到最新。
---

你正在一个 branch（分支）上工作，而另一个 branch 落后于它的 remote（远程）。fast-forward（快进）会将另一个 branch 移到最新的 commit（提交），你当前的 branch 和文件都保持不变。

![Fast-forward Local Branch from Remote 对话框](../../../../assets/manual/fast-forward/dialog.png)

1. 在 local（本地）branch 或它的 remote branch 的标记上右键单击，选择 **Fast-forward Local Branch from Remote**（从远程快进本地分支）。
2. 点击 **Fast-forward**（快进）。

![release/1.1 菜单中的命令](../../../../assets/manual/fast-forward/menu.png)

Speedy Git 会执行 `git fetch origin release/1.1:release/1.1`。这会从 remote 获取最新的 commit，包括图形中尚未显示的。

![release/1.1 现在与 origin/release/1.1 位于同一个 commit](../../../../assets/manual/fast-forward/after.png)

## 其他情况

| 右键单击的位置 | 命令的作用 |
| --- | --- |
| 你没有对应 local branch 的 remote branch | 创建 local branch 并与 remote branch 相连，但不会 checkout（检出） |
| 当前已 checkout 的 branch 的 remote branch | 改为执行 [pull](/zh-cn/manual/pull/)（拉取），因为你的文件也必须改变。对话框的按钮会是 **Pull** |
| 与 remote branch 位于同一个 commit 的 branch | 菜单中没有这个命令。如果你预期有新的 commit，请先 [fetch](/zh-cn/manual/fetch/)（抓取） |

使用 local 标记时，如果有 `origin` 就会使用它。如要使用其他 remote，请在 remote branch 的标记上右键单击。

## 如果失败

- **local branch 有自己的 commit。** Git 会拒绝，不会丢失任何内容。请 checkout 该 branch，再 [pull](/zh-cn/manual/pull/) 或 [rebase](/zh-cn/manual/rebase/)（变基）。
- **该 branch 已在另一个 worktree（工作树）中 checkout。** Git 会拒绝，因为那里的文件会改变。请改在该 [worktree](/zh-cn/manual/worktree-open/) 中 pull。
- **该 branch 不在 remote 上。** 请先 [push](/zh-cn/manual/push/)（推送）。
