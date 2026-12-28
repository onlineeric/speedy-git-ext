---
title: 开始使用
description: 安装 Speedy Git，并打开第一个图形。
---

Speedy Git 在 VS Code、Grok Build (Cursor) 及其他兼容编辑器中，以图形显示 Git 仓库（repository）的历史。本页说明从安装到看见第一个图形的步骤。

![编辑器中的图形，下方状态栏有 Speedy Git](../../../../assets/manual/getting-started/graph.png)

## 安装

| 编辑器 | 安装来源 |
| --- | --- |
| <span class="vscode-icon"></span>VS Code | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=onlineeric.speedy-git-ext) |
| <span class="cursor-icon"></span>Grok Build (Cursor)、<span class="antigravity-icon"></span>Antigravity IDE、Kiro、code-server、Devin Desktop (Windsurf) 及其他兼容编辑器 | [Open VSX Registry](https://open-vsx.org/extension/onlineeric/speedy-git-ext) |

最简单的方法是在编辑器中打开 **Extensions**（扩展）视图，然后搜索 `Speedy Git`。电脑必须已安装 Git。

## 打开图形

先打开含有 Git 仓库的文件夹，然后使用以下任何一种方法：

- 按 `Ctrl+Shift+G`，Mac 则按 `Cmd+Shift+G`。
- 单击窗口底部状态栏的 **Speedy Git**。
- 打开 Command Palette（命令面板），运行 **Speedy Git: Show Speedy Git**。
- 在 **Source Control**（源代码管理）视图中，点击仓库旁的闪电图标 **Open in Speedy Git**（在 Speedy Git 中打开）。

![Source Control 视图，仓库名称旁有闪电图标](../../../../assets/manual/getting-started/source-control.png)

图形会在编辑器标签页中打开。如果已有打开的图形，前三种方法会回到你最后使用的那一个；闪电图标则会回到该仓库的图形，没有的话就打开新的。

:::note
许多编辑器也用 `Ctrl+Shift+G` 打开 **Source Control** 视图。若要改用其他快捷键，请在编辑器中打开 **Keyboard Shortcuts**（键盘快捷键），然后搜索 `Speedy Git`。
:::

## 认识界面

| 部分 | 用途 |
| --- | --- |
| 最上方的一排按钮 | 选择显示内容，并打开各个面板和设置。请参阅[工具栏](/zh-cn/manual/toolbar/) |
| 每一行 | 一个 commit（提交）。单击可查看[它变更了什么](/zh-cn/manual/commit-details/) |
| 彩色线条 | branch（分支）如何分开与合并 |
| 消息前的标记 | branch、tag（标签）和 stash（储藏）。[帮助与新闻](/zh-cn/manual/help-and-news/)解释各个图标 |
| 第一行 **Uncommitted Changes**（未提交的变更） | 你尚未 commit 的工作 |

对 commit、branch 或 tag 能做的事，几乎都在它的[右键菜单](/zh-cn/manual/right-click-menus/)中。

本手册说明的是 Speedy Git 6.0.0。较新版本的界面可能略有不同，[更新日志](/zh-cn/changelog/)列出了变更内容。如果遇到问题，请参阅[疑难解答](/zh-cn/manual/troubleshooting/)。
