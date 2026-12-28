---
title: 筛选仓库
description: 将图形切换到文件夹中的另一个仓库。
---

当你打开的文件夹含有多个 Git 仓库（repository）时，工具栏的第一个下拉菜单可以选择图形要显示哪一个。

![仓库列表](../../../../assets/manual/filter-repositories/list.png)

## 切换到另一个仓库

1. 单击第一个下拉菜单，它显示当前仓库的名称。
2. 列表很长时，输入部分名称来缩短列表。
3. 单击要切换的仓库。

图形会显示该仓库，编辑器标签页也会改用它的名称。

![切换到另一个仓库后的图形](../../../../assets/manual/filter-repositories/switched.png)

若要使用键盘，在文本框中按 `Tab`，用 `↑` 和 `↓` 移动，再按 `Enter`。

:::note
切换后，branch（分支）、作者、日期和消息的筛选，以及搜索和比较都会清除，因为它们属于前一个仓库。
:::

## 如果没有看到下拉菜单

至少有两个仓库时，才会出现这个下拉菜单。Speedy Git 显示的是编辑器找到的仓库，**Source Control**（源代码管理）视图也会列出它们。如果其中缺少某个仓库：

- 在编辑器中打开它的文件夹，或用 **File > Add Folder to Workspace...**（文件 > 将文件夹添加到工作区）添加它。
- 如果它位于较深的子文件夹，请调高编辑器设置 `git.repositoryScanMaxDepth`。

编辑器也可能把 submodule（子模块）列为仓库。在这里选择它，会单独显示该 submodule。若要在仓库与其 submodule 之间切换，请使用[第二个下拉菜单](/zh-cn/manual/filter-submodules/)。

## 同时查看两个仓库

每个图形标签页都有自己的仓库。点击工具栏的 **New Tab**（新标签页），再在新标签页选择另一个仓库。请参阅[多个图形标签页](/zh-cn/manual/graph-tabs/)。
