---
title: Stash
description: 暂时储藏变更，之后再恢复。
---

stash（储藏）会为你保存未完成的变更，让你在干净的文件上处理其他工作。图形会在创建 stash 时所在的 commit（提交）上显示它。

![图形中的新 stash，以及详细信息面板中的文件](../../../../assets/manual/stashes/details.png)

## 创建 stash

1. 在 **Uncommitted Changes**（未提交的变更）行上右键单击，选择 **Stash Everything…**（储藏所有变更）。
2. 输入消息，方便之后辨认。也可以留空。
3. 点击 **Stash**（储藏）。

![Stash Everything 对话框](../../../../assets/manual/stashes/create.png)

这会储藏所有变更，包括未跟踪的文件。如果只想 stash 部分文件，请使用[选择文件](/zh-cn/manual/select-files/#只-stash-部分文件)。

## 查看 stash 的内容

单击 stash 的行。[详细信息面板](/zh-cn/manual/commit-details/)会列出其中的文件，未跟踪的文件有自己的列表。单击文件名即可打开 diff（差异）。

## 恢复变更

在 stash 的行或标记上右键单击。

![stash 的右键菜单](../../../../assets/manual/stashes/menu.png)

| 命令 | 功能 | Git 命令 |
| --- | --- | --- |
| **Apply Stash**（应用储藏） | 恢复变更，并保留 stash | `git stash apply` |
| **Pop Stash**（取出储藏） | 恢复变更，并移除 stash | `git stash pop` |
| **Drop Stash**（删除储藏） | 不使用，直接删除 stash | `git stash drop` |
| **Copy Commit Hash**（复制提交哈希值） | 复制 stash 的 hash（哈希值） | |

**Apply Stash** 和 **Pop Stash** 会立即在你当前的 branch（分支）上执行。现有文件中已 stage（暂存）的变更，恢复后会变成未 stage。

- 如果相同的文件有尚未 commit 的变更，Git 会拒绝，不做任何更改。请先 commit 或 stash 那些变更。
- 如果较新的 commit 改过这些文件，Git 可能会在文件中标记冲突。

这两种情况都会保留 stash，即使使用 **Pop Stash** 也一样。

## 删除 stash

![删除 stash 前的确认对话框](../../../../assets/manual/stashes/drop.png)

:::danger
**Drop Stash** 无法撤销。
:::

`stash@{0}` 中的数字是 stash 在列表中的位置，`0` 是最新的。添加或移除 stash 后，数字会改变。
