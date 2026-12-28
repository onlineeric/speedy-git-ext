---
title: 未提交的变更
description: 查看、stage 和放弃尚未 commit 的变更。
---

当你修改文件后，图形最上方会出现 **Uncommitted Changes**（未提交的变更）这一行，显示 staged（已暂存）、modified（已修改）和 untracked（未跟踪）文件的数量。单击即可查看。

![Uncommitted Changes 行，以及详细信息面板中的文件](../../../../assets/manual/uncommitted-changes/overview.png)

面板有两个列表：

- **Staged Changes**（已暂存的变更）会成为下一个 commit（提交）的内容。
- **Unstaged Changes**（未暂存的变更）则不会。Git 尚未跟踪的新文件也在这里，标记为 **U**。

merge（合并）、rebase（变基）或 cherry-pick（拣选）中途停下时，会有第三个列表列出冲突的文件。请参阅[解决冲突](/zh-cn/manual/resolve-conflicts/)。

Speedy Git 不会创建普通的 commit。stage（暂存）文件后，请在 VS Code 的 **Source Control**（源代码管理）视图中输入消息并进行 commit。

## 处理一个文件

单击文件名即可打开 diff（差异）。名称后的图标还有其他功能：

| 图标 | 功能 |
| --- | --- |
| **↑ Stage file**（暂存文件） | 将文件移到 **Staged Changes** |
| **↓ Unstage file**（取消暂存文件） | 将文件移回 |
| **Discard changes**（放弃变更，垃圾桶） | 确认后，放弃尚未 stage 的变更 |
| **Copy relative path**（复制相对路径） | 复制文件的路径 |
| **Open current version**（打开当前版本） | 在编辑器中打开文件 |

最后两个图标在鼠标停在文件上时才会出现。

列表上方的 **Stage All**（全部暂存）和 **Unstage All**（全部取消暂存）会移动所有文件。旁边的图标会在一个编辑器中打开该列表的所有 diff。

## 放弃变更

![放弃一个文件前的确认对话框](../../../../assets/manual/uncommitted-changes/discard.png)

放弃后，文件会恢复为已 stage 的版本；如果没有 stage，则恢复为已 commit 的版本。未跟踪的新文件会被删除。

:::danger
Git 不会保留放弃的变更。如果之后可能需要，请改用 [stash](/zh-cn/manual/stashes/)（储藏）。
:::

## 处理所有文件

在 **Uncommitted Changes** 行上右键单击。

![Uncommitted Changes 行的右键菜单](../../../../assets/manual/uncommitted-changes/menu.png)

| 命令 | 功能 | Git 命令 |
| --- | --- | --- |
| **Stage All Changes**（暂存所有变更） | stage 所有文件，包括新文件 | `git add -A` |
| **Unstage All Changes**（取消暂存所有变更） | 清空 staged 列表，文件内容不变 | `git reset HEAD` |
| **Select files for...**（选择文件） | 先[选择文件](/zh-cn/manual/select-files/) | |
| **Stash Everything…**（储藏所有变更） | [储藏所有变更](/zh-cn/manual/stashes/)，留待之后使用 | `git stash push --include-untracked` |
| **Discard All Unstaged Changes**（放弃所有未暂存的变更） | 放弃所有尚未 stage 的内容 | `git checkout -- . && git clean -fd` |
| **Set as Compare Base**（设为比较基准）和 **Compare with Base**（与基准比较） | 将你的文件与其他内容[比较](/zh-cn/manual/compare/) | |
| **Refresh**（刷新） | 重新读取仓库（repository） | |

只有在有可处理的内容时，命令才会出现。

![放弃所有未暂存变更前的确认对话框](../../../../assets/manual/uncommitted-changes/discard-all.png)

:::danger
**Discard All**（全部放弃）也会删除所有未跟踪的文件。Git 忽略的文件不受影响。
:::
