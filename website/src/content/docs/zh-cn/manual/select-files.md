---
title: 选择文件
description: 只对你选择的文件进行 stage、unstage、放弃或 stash。
---

只想处理部分文件，而不是全部时，请使用这个对话框。

![已选择两个文件，准备 stage](../../../../assets/manual/select-files/stage.png)

## 选择文件和操作

1. 在 **Uncommitted Changes**（未提交的变更）行上右键单击，选择 **Select files for...**（选择文件）。
2. 勾选文件。勾选 **Staged**（已暂存）或 **Unstaged**（未暂存）旁的复选框，可选中整个列表。
3. 选择操作。每个操作都会显示即将执行的 Git 命令。
4. 点击下方的按钮。按钮会显示操作和文件数量，例如 **Stage (2)**。

| 操作 | 适用于 | 功能 |
| --- | --- | --- |
| **Stage**（暂存） | 未暂存的文件 | 加入下一个 commit（提交） |
| **Unstage**（取消暂存） | 已暂存的文件 | 从下一个 commit 中移出 |
| **Discard**（放弃） | 未暂存的文件 | 放弃变更，并删除未跟踪的文件。执行前会再次确认 |
| **Stash with message**（储藏并附上消息） | 所有文件 | 存入新的 [stash](/zh-cn/manual/stashes/)（储藏） |

如果勾选的文件都不适用，该操作会显示为灰色。对话框会保持打开，让你继续处理其他文件。完成后，点击 **Close**（关闭）。

每个列表旁的两个图标可切换列表和文件夹树视图。在树视图中，可以勾选整个文件夹。

## 只 stash 部分文件

![附有消息的 stash 操作](../../../../assets/manual/select-files/stash.png)

选择 **Stash with message** 并输入消息，留空则会自动生成。其他文件保持不变。

如果你重命名了文件，请改用 [Stash Everything…](/zh-cn/manual/stashes/#创建-stash)（储藏所有变更）。如果包含已 stage 的重命名，Git 就无法只 stash 部分文件。

:::caution
请分两次放弃已修改的文件和新文件（标记为 **U**）。在 5.27.2 版中，一起放弃会删除新文件，但其他文件的变更仍会保留。
:::

:::danger
Git 不会保留放弃的变更。
:::
