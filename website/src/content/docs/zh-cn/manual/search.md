---
title: 搜索
description: 按消息、作者、hash、branch 或 tag 查找 commit。
---

搜索会标记匹配文字的 commit（提交），并让你在它们之间跳转。它不像[筛选](/zh-cn/manual/filter-panel/)，不会隐藏其他 commit。

![两个同时包含这两个词的 commit](../../../../assets/manual/search/words.png)

## 查找 commit

1. 点击工具栏的 **Search**（搜索），或按 `Ctrl+F`（Mac 为 `Cmd+F`）。
2. 输入一个或多个词。匹配的 commit 会高亮显示，并出现 **1 of 2**（第 1 个，共 2 个）之类的计数。
3. 点击 **Next (F3)**（下一个）或 **Prev (Shift+F3)**（上一个）跳到各个 commit 并打开它的详细信息，也可以使用这些按键。
4. 完成后，点击 **Close (Esc)**（关闭），或在搜索框中按 `Esc`。

## 搜索范围

| 部分 | 符合条件 |
| --- | --- |
| 消息 | 第一行 |
| 作者 | 名称或电子邮件地址 |
| hash（哈希值） | hash 的开头，至少 4 个字符 |
| branch（分支）、tag（标签）和 stash（储藏） | 标记中的名称 |

每个词都必须出现在 commit 的某个部分，顺序和位置不限。例如，`alice newsletter` 会找到 Alice 所写、与 newsletter 有关的 commit。大小写没有差别。

要查找相连的词，请加上引号：`"address form"`。

![搜索完整的词组](../../../../assets/manual/search/phrase.png)

## 找不到 commit 时

- 搜索只会查看已加载的 commit。面板会显示数量，例如 **No results in 1000 loaded commits**（在已加载的 1000 个提交中没有结果）。向下滚动可加载更多。
- 不会搜索被筛选隐藏的 commit。
- 在设置中隐藏的 tag 或 remote（远程）branch 不会列入搜索。
