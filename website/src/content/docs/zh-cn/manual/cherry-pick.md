---
title: Cherry-pick
description: 将一个或多个 commit 复制到当前的 branch。
---

cherry-pick（拣选）会从另一个 branch（分支）复制 commit（提交），例如将 bug 修复带到发布版本。原来的 commit 保持不变，副本会有自己的 hash（哈希值）。

![Cherry-Pick 对话框](../../../../assets/manual/cherry-pick/dialog.png)

## 复制一个 commit

1. checkout（检出）要接收 commit 的 branch。
2. 在 commit 上右键单击，选择 **Cherry-Pick Commit**（拣选提交）。
3. 选择需要的选项，再点击 **Cherry-Pick**（拣选）。

| 选项 | 功能 | Git 选项 |
| --- | --- | --- |
| **Append source commit reference**（附加来源提交的引用） | 在消息中加上原本 commit 的 hash。只 stage（暂存）时没有作用 | `-x` |
| **Stage changes only (do not commit)**（只暂存变更，不提交） | 将变更放到已 stage 的文件，让你修改后自行 commit | `--no-commit` |

在你关闭图形之前，Speedy Git 会记住这两个选项。

## 复制多个 commit

1. 按住 `Ctrl`（Mac 为 `Cmd`）并逐个点击 commit，或按住 `Shift` 并点击，选取一段范围。
2. 在其中一个上右键单击，选择 **Cherry-Pick Selected Commits**（拣选所选的提交）。

![选取两个 commit，以及复制它们的命令](../../../../assets/manual/cherry-pick/several.png)

会从最旧的 commit 开始复制。如果选取范围包含 merge（合并），命令会显示为灰色，请单独复制该 merge。

## 复制一个 merge

merge 有两个或更多的父 commit，Git 需要知道要与哪一个比较。请选择当初接收这次合并的 branch 所对应的父 commit，通常是 **Parent 1**（父提交 1）。副本会包含该 merge 带入的所有内容。

![选择 merge 的主线父 commit](../../../../assets/manual/cherry-pick/merge.png)

如果变更与你的 branch 不兼容，Git 会停下来，要求你[解决冲突](/zh-cn/manual/resolve-conflicts/)。如果 branch 已经有这些变更，就不会创建 commit，并显示消息。如果之后出现黄色提示条，请点击 **Abort**（中止）。这会取消整个 cherry-pick，包括已经复制的 commit。
