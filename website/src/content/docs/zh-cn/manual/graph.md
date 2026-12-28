---
title: 图形
description: 认识 commit 图形的行、线条、标记和列。
---

图形显示仓库（repository）的历史，最新的在最上面。每一行是一个 commit（提交），彩色线条表示 branch（分支）在哪里分开和合并。

![commit 图形](../../../../assets/manual/graph/overview.png)

## 看懂线条

| 你看到的 | 意思 |
| --- | --- |
| 实心圆点 | 一个 commit |
| 空心圆 | merge（合并）：有两个或更多父 commit 的 commit |
| 较大的圆点 | HEAD（当前位置），也就是你当前 checkout（检出）的 commit |
| 最上方的虚线圆 | 你尚未 commit 的变更 |
| 虚线 | 两行之间有 commit 被筛选隐藏。未提交变更下方的短虚线则连到 HEAD |

消息前的标记是 branch、tag（标签）和 stash（储藏）。图标的意思请参阅[帮助与新闻](/zh-cn/manual/help-and-news/)。标记太多、放不下时，其余的会收在带有数字的 **+** 标记中，单击即可查看。

将鼠标停在标记上可看到更多信息，例如哪些 remote（远程）有这个 branch，或 tag 的消息。

## 查看 commit 属于哪里

将鼠标停在圆点上。提示会列出包含这个 commit 的所有 branch、tag 和 stash，并显示 HEAD 是否包含它。提示也会列出 checkout 这个 commit 的 worktree（工作树），以及消息第一行中的链接。

![commit 的提示，列出包含它的 branch、tag 和 stash](../../../../assets/manual/graph/tooltip.png)

## 移动

| 目的 | 做法 |
| --- | --- |
| 打开 commit 的[详细信息](/zh-cn/manual/commit-details/) | 单击该行 |
| 移到下一个或上一个 commit | 按 `↓` 或 `↑` |
| 转到当前 checkout 的 commit | 点击工具栏的 **HEAD** |
| 加载较旧的 commit | 向下滚动 |
| 重新读取仓库 | 按 `R` |

连续加载数次都没有符合筛选的 commit 时，图形下方会显示跳过了多少个。点击 **Load more commits**（加载更多提交）可以往更早的历史查找。

## 选取多个 commit

按住 `Ctrl`（Mac 为 `Cmd`）再单击，可逐一加入 commit；按住 `Shift` 再单击，可选取一段范围。接着在其中一个上右键单击，即可[比较](/zh-cn/manual/compare/)或 cherry-pick（拣选）它们。

![选取三个 commit](../../../../assets/manual/graph/selection.png)

## 选择列

点击工具栏的 **View**（视图）可显示、隐藏和重新排列列。**Graph**（图形）永远在最前面。

有两个列一开始是隐藏的：

- **Commit Date**（提交日期）是创建 commit 的时间，**Author Date**（作者日期）是最初写下变更的时间。经过 rebase（变基）、amend（修改）或 cherry-pick 之后，两者会不同。
- **Signature**（签名）显示 commit 的[签名](/zh-cn/manual/signatures/)是否可信。在图形中，列名称显示为 **Sig**。

![显示 Commit Date 列的图形](../../../../assets/manual/graph/commit-date.png)

拖动两个列名称之间的线可调整宽度，双击则会配合内容自动调整。Speedy Git 会分别记住每个仓库的列设置。

日期列旁的齿轮会打开日期格式的设置。**Author**（作者）旁的齿轮会打开[作者头像](/zh-cn/manual/avatars/)设置，登录 GitHub 后就会消失。
