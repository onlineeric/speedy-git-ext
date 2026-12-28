---
title: 复制
description: 复制 hash、消息、名称、文件路径和 Git 命令。
---

你在 Speedy Git 中看到的内容大多可以复制，再粘贴到终端、聊天窗口或 pull request（拉取请求）。

![branch 的 Copy 子菜单](../../../../assets/manual/copy/menu.png)

## 从右键菜单复制

在 commit（提交）、branch（分支）或 tag（标签）上右键单击，打开菜单底部的 **Copy**（复制）。

| 命令 | 复制的内容 |
| --- | --- |
| **Copy Commit Hash**（复制提交哈希值） | 完整的 hash（哈希值），共 40 个字符 |
| **Copy Short Hash**（复制短哈希值） | 图形中显示的短 hash |
| **Copy Commit Message**（复制提交消息） | 消息的第一行 |
| **Copy Branch Name**（复制分支名称）或 **Copy Tag Name**（复制标签名称） | 名称。remote（远程）branch 会包含 remote 的名称，例如 `origin/main` |

stash（储藏）只有一个命令：**Copy Commit Hash**。

## 从详细信息面板复制

单击 commit，打开[详细信息](/zh-cn/manual/commit-details/)。

- 单击 commit、父 commit 或子 commit 的 hash，即可复制完整的 hash。
- 将鼠标停在文件上，点击 **Copy relative path**（复制相对路径），可复制文件在仓库（repository）中的位置。
- 要复制消息的其他部分，请选择文字，再按 `Ctrl+C`（Mac 为 `Cmd+C`）。

## 对话框中的 Git 命令

大多数会变更内容的对话框都会显示 **Command preview**（命令预览），也就是按你所选的选项将要执行的 Git 命令。点击旁边的 **Copy**，即可自行执行或分享给别人。

![Merge Branch 对话框中的命令预览](../../../../assets/manual/copy/command.png)
