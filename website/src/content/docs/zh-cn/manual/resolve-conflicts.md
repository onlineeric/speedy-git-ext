---
title: 解决冲突
description: 完成或中止中途停下的 merge、rebase、cherry-pick 或 revert。
---

当两个 commit（提交）修改了相同的行，而 Git 无法决定时，就会发生冲突。Git 会在中途停下来等你处理。你可以修正文件后继续，也可以恢复到之前的状态。

![中途停下的 rebase，详细信息面板中有冲突的文件](../../../../assets/manual/resolve-conflicts/rebase.png)

## 修正文件

1. 打开 VS Code 的 **Source Control**（源代码管理）视图。冲突的文件在 **Merge Changes**（合并变更）下方。
2. 打开每个文件，选择要保留的内容。VS Code 会标记两个版本，并提供接受其中一个或两个的按钮。
3. 保存文件，并在 **Source Control** 视图中点击 **+** 将它 stage（暂存）。stage 就是告诉 Git 冲突已解决。
4. 按照下方说明继续。

在 merge（合并）、rebase（变基）或 cherry-pick（拣选）期间，单击图形中的 **Uncommitted Changes**（未提交的变更），也会列出这些文件。如果除了冲突以外没有其他变更，则不会出现这一行。rebase 期间，黄色提示条也会列出文件名。

## 继续或中止

| 停下的操作 | 继续 | 回到之前的状态 |
| --- | --- | --- |
| [rebase](/zh-cn/manual/rebase/)、[interactive rebase](/zh-cn/manual/interactive-rebase/)（交互式变基）或 [drop](/zh-cn/manual/drop/)（移除） | 黄色提示条中的 **Continue Rebase**（继续变基） | 黄色提示条中的 **Abort**（中止） |
| [cherry-pick](/zh-cn/manual/cherry-pick/) | 黄色提示条中的 **Continue Cherry-Pick**（继续拣选） | 黄色提示条中的 **Abort** |
| [merge](/zh-cn/manual/merge/) 或 [pull](/zh-cn/manual/pull/)（拉取） | 在任一 commit 上右键单击，选择 **Continue Merge**（继续合并） | 在任一 commit 上右键单击，选择 **Abort Merge**（中止合并） |
| [revert](/zh-cn/manual/revert/)（还原） | 在任一 commit 上右键单击，选择 **Continue Revert**（继续还原） | 在任一 commit 上右键单击，选择 **Abort Revert**（中止还原） |

![commit 右键菜单中的 Continue Merge 和 Abort Merge](../../../../assets/manual/resolve-conflicts/merge.png)

rebase，或一次 cherry-pick 多个 commit 时，可能停下不止一次。每次都修正文件后再继续。

如果某个 commit 已经没有任何变更，rebase 也会停下，黄色提示条会说明该 commit 已变为空。点击 **Continue Rebase** 即可跳过它。

使用 **--squash** 的 merge，或使用 **Stage changes only**（只暂存变更）的 cherry-pick，上述命令不会出现或无法使用。请修正文件、stage，然后在 **Source Control** 视图中 commit。

## 为什么其他命令显示为灰色

有操作在等待时，Speedy Git 会禁用可能造成混乱的命令，例如另一个 merge 或 rebase。请先继续或中止。
