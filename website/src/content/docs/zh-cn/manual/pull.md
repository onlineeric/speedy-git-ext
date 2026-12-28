---
title: Pull
description: 将 remote 上最新的 commit 带入当前已 checkout 的 branch。
---

pull（拉取）会 fetch（抓取）新的 commit（提交），并加入你已 checkout（检出）的 branch（分支）。你的文件也会随之改变。

| 之前 | 之后 |
| --- | --- |
| ![origin/main 领先 main 两个 commit](../../../../assets/manual/pull/before.png) | ![main 和 origin/main 位于同一个 commit](../../../../assets/manual/pull/after.png) |

## Pull 当前的 branch

1. 先 [commit](/zh-cn/manual/uncommitted-changes/) 或 [stash](/zh-cn/manual/stashes/)（储藏）你的变更，以免造成阻碍。
2. 在已 checkout 的 branch 标记上右键单击，选择 **Pull Branch**（拉取分支）。它会立即开始，不会出现对话框。

![当前 branch 的菜单中的 Pull Branch](../../../../assets/manual/pull/menu.png)

Speedy Git 会执行 `git pull`。Git 会从该 branch 的 *upstream*（上游）pull，也就是与它相连的 remote（远程）branch。如果没有 upstream，Git 会指出没有跟踪信息（no tracking information）。请勾选 **--set-upstream / -u**（设置上游）并 [push](/zh-cn/manual/push/)（推送）一次，将两者相连。

只能 pull 已 checkout 的 branch。其他 branch 请使用 [Fast-forward](/zh-cn/manual/fast-forward/)（快进）。

## 如果两边都有新的 commit

Git 需要知道要 merge（合并）还是 rebase（变基）。如果尚未设置，它会停下并显示“Need to specify how to reconcile divergent branches”（需要指定如何处理分歧的分支）。请在终端中设置一次：

```bash
git config --global pull.rebase false   # merge
git config --global pull.rebase true    # rebase
```

你也可以不更改设置，而在 remote branch 的标记上使用 [Merge](/zh-cn/manual/merge/) 或 [Rebase](/zh-cn/manual/rebase/)。两者都让你先查看新的 commit。

如果两边修改了相同的行，则需要[解决冲突](/zh-cn/manual/resolve-conflicts/)。
