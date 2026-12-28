---
title: Commit 详细信息
description: 查看 commit 的作者、原因和变更内容。
---

详细信息面板显示一个 commit（提交）的所有信息：消息、作者、签名和变更的文件。你可以从这里打开每项变更的 diff（差异）。

![图形下方的详细信息面板](../../../../assets/manual/commit-details/overview.png)

## 打开和关闭面板

1. 单击图形中的 commit。
2. 按 `↑` 或 `↓`，移到上一行或下一行的 commit。
3. 按 `Esc`，或点击面板中的 **×**，即可关闭。

点击 **Move**（移动），可以把面板放在图形右侧或下方。拖动面板边缘可调整大小。Speedy Git 会记住这两项设置。

![图形右侧的详细信息面板](../../../../assets/manual/commit-details/right.png)

## 阅读 commit 信息

![hash、父 commit、作者、日期、消息和签名](../../../../assets/manual/commit-details/information.png)

| 行 | 内容 |
| --- | --- |
| **Hash**（哈希值） | commit 的完整 hash。单击即可复制 |
| **Parent**（父提交） | 这个 commit 的前一个 commit。merge（合并）有两个或更多 |
| **Child**（子提交） | 直接创建在这个 commit 之后的 commit，已加载时才会显示 |
| **Author**（作者） | 编写变更的人。把鼠标停在名字上可看到电子邮件地址 |
| **Date**（日期） | 编写变更的时间 |
| **Committer**（提交者） | 创建 commit 的人。与作者不同时才会显示 |

这些行的下方是 commit 消息的其余部分。如果已设置[自动链接](/zh-cn/manual/autolinks/)，`#123` 或工单编号等引用会成为链接。

### 转到父 commit 或子 commit

点击 hash 旁的目标图标，可跳到该 commit。点击 hash 本身则会复制它。

![有两个父 commit 和三个子 commit 的 merge](../../../../assets/manual/commit-details/merge.png)

如果可能缺少部分子 commit，例如因为使用了日期筛选，面板会显示提示。

### 检查签名

| 标记 | 意思 |
| --- | --- |
| **Verified**（已验证） | 签名有效，而且你信任签名者 |
| **Bad Signature**（签名错误） | 签名与 commit 不符。请勿信任它 |
| **Signed, …**（已签名） | commit 已签名，但你电脑上的 Git 无法确认。标记会说明原因 |
| **No signature**（没有签名） | commit 没有签名 |

点击 **ⓘ** 图标，可阅读检查签名的方式，也可以参阅[签名](/zh-cn/manual/signatures/)。

## 查看变更内容

![变更的文件列表，鼠标所在的文件显示图标](../../../../assets/manual/commit-details/files-list.png)

单击文件名，即可打开它的 diff。已删除的文件则会打开最后的版本。若要编辑文件，请点击 diff 右上角的 **Open File**（打开文件）。

文件前的字母表示它的变化：**M** 修改、**A** 添加、**D** 删除、**R** 重命名、**C** 复制、**U** 未跟踪。名称后的数字是添加和删除的行数。**SUB** 标记表示 submodule（子模块），它的 diff 只显示指向哪个 commit。

把鼠标停在文件上，会看到更多图标，从左到右为：

| 图标 | 功能 |
| --- | --- |
| **Copy relative path**（复制相对路径） | 复制文件在仓库（repository）内的路径 |
| **Open file at this commit**（打开此提交的文件） | 打开这个 commit 当时的完整文件 |
| **Open current version**（打开当前版本） | 打开文件当前的版本，可以直接编辑 |

### 切换列表与树视图

文件上方的两个图标可切换 **List view**（列表视图）和 **Tree view**（树视图）。在树视图中，单击文件夹可展开或折叠。

![同一批文件的树视图](../../../../assets/manual/commit-details/files-tree.png)

### 一次打开所有变更

点击文件上方最后一个图标 **Open Changes**（打开变更）。这个 commit 的所有 diff 会一起在同一个标签页打开。

![在同一个标签页查看 commit 的所有变更](../../../../assets/manual/commit-details/open-changes.png)

## 查看未提交的变更

点击图形最上方的 **Uncommitted Changes**（未提交的变更）。面板会把文件分为 **Staged Changes**（已暂存的变更）和 **Unstaged Changes**（未暂存的变更）。在 merge、rebase（变基）或 cherry-pick（拣选）期间，有冲突的文件会列在最前面。

![已暂存和未暂存的文件](../../../../assets/manual/commit-details/uncommitted.png)

| 控件 | 功能 |
| --- | --- |
| **Stage file**（暂存文件，向上箭头） | 把文件加入下一个 commit |
| **Unstage file**（取消暂存，向下箭头） | 从下一个 commit 移除文件。你的变更会保留 |
| **Discard changes**（放弃变更，垃圾桶） | 放弃文件中未暂存的变更 |
| **Stage All**（全部暂存）与 **Unstage All**（全部取消暂存） | 对该组的所有文件执行相同操作 |

:::danger
**Discard changes** 无法撤销。对于未跟踪的文件或文件夹，它会删除该文件，或文件夹中未跟踪的文件。Speedy Git 会先请你确认，并显示即将执行的 Git 命令。
:::

其他准备 commit 的方式，请参阅[未提交的变更](/zh-cn/manual/uncommitted-changes/)。

## 查看 stash 的内容

单击 [stash](/zh-cn/manual/stashes/)（储藏）即可查看它的变更。一并储藏的新文件会单独列在 **Untracked Files**（未跟踪的文件）下。
