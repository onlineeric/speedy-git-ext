---
title: 筛选面板
description: 只显示特定作者、日期或消息的 commit。
---

筛选面板能回答“我上周做了什么？”这类问题。它会隐藏不符合的 commit（提交），并保留其余 commit 之间的线条。

![工具栏下方的筛选面板](../../../../assets/manual/filter-panel/panel.png)

点击工具栏的 **Filter**（筛选）打开或关闭面板。关闭面板不会取消筛选：使用 branch（分支）、作者或日期筛选时，按钮是黄色。只有消息筛选时，按钮颜色不变。

| 行 | 筛选依据 |
| --- | --- |
| **Branches**（分支） | 你选择的 branch。点击 **×** 可移除。加入方法请参阅[筛选 branch](/zh-cn/manual/filter-branches/) |
| **Authors**（作者） | 编写 commit 的人 |
| **Commit date**（提交日期） | commit 创建的时间 |
| **Message**（消息） | 消息第一行的文字，或 hash（哈希值）的开头 |

commit 必须符合每一行的条件才会显示。点击 **Reset All**（全部重置）可清除所有筛选，包括 branch。

## 按作者筛选

1. 打开 **Authors** 列表。
2. 输入部分名字或电子邮件地址来缩短列表。
3. 单击一位或多位作者。只要是其中一位的 commit 都会显示。

![作者列表](../../../../assets/manual/filter-panel/authors.png)

点击 **Me**（我）加入你自己。它使用 Git 设置中的电子邮件地址 `user.email`；没有设置时无法使用。

![一位作者的 commit，虚线跨过隐藏的 commit](../../../../assets/manual/filter-panel/one-author.png)

虚线表示两行之间有隐藏的 commit。

你也可以在 **Author** 列的名字上右键单击，选择 **Add Author to filter**（将作者加入筛选）。

![作者名字的右键菜单](../../../../assets/manual/filter-panel/author-menu.png)

## 按日期筛选

填写 **From**（从）、**To**（到）或两者。你可以在日历中选择日期和时间，也可以直接输入，例如 `2026-12-24` 或 `2026-12-24 09:30`。没有输入时间时，**From** 从当天零点开始，**To** 到当天结束为止。

![选择日期和时间](../../../../assets/manual/filter-panel/date.png)

这里使用的是 commit date（提交日期），不是 author date（作者日期）。commit 之后经过 rebase（变基）、amend（修改）或 cherry-pick（拣选）时，两者会不同。

若要从图形中筛选，先在工具栏的 **View**（视图）中显示 **Commit Date** 列，再在日期上右键单击，选择 **Filter from this date**（从此日期开始筛选）或 **Filter to this date**（筛选到此日期为止）。

## 按消息筛选

输入消息第一行的部分文字，不分大小写。若要用 hash 查找 commit，请输入开头至少四个字符。

如果想查找 commit，但不想隐藏其他 commit，请改用工具栏的 **Search**（搜索）。

## 保留 branch 和 tag

按作者或消息筛选时，branch 末端的 commit 也可能被隐藏。勾选 **Always show badged commits**（始终显示有标记的提交），即可保留所有带有 branch、tag（标签）或 HEAD（当前位置）标记的 commit。

![因为有标记而保留的 commit，以较淡的颜色显示](../../../../assets/manual/filter-panel/badged.png)

这些 commit 的颜色较淡，让你仍能分辨哪些真正符合条件。**Opacity**（不透明度）决定它们显示的深浅：60% 或 40%。Speedy Git 会记住这两项选择。它们不影响 branch 和日期筛选。

## 不符合筛选但仍显示的 commit

当你跳到被筛选隐藏的 commit，例如使用工具栏的 **HEAD**，它会以较淡的颜色显示。面板会列出这些 **revealed commits**（已显示的提交）的数量。点击 **Hide**（隐藏）或更改筛选，即可再次隐藏它们。
