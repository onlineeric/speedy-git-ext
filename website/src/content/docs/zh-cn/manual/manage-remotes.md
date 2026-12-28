---
title: 管理 remote
description: 添加、修改和移除仓库的 remote。
---

remote（远程）是仓库（repository）的另一份副本，通常位于 GitHub 等服务器上。大多数仓库只有一个，名为 `origin`。例如使用 fork（分叉）时，就需要第二个。

![有两个 remote 的 Manage Remotes 对话框](../../../../assets/manual/manage-remotes/list.png)

点击工具栏的 **Remote**（远程）打开列表。如果没有这个按钮，请在工具栏的 **View**（视图）或 **Help**（帮助）上右键单击，选择 **Show Remote Button**（显示远程按钮）。

## 添加 remote

1. 点击 **Add Remote...**（添加远程）。
2. 输入 **Name**（名称）和 **URL**（网址）。URL 就是你执行 `git clone` 时使用的地址。
3. 点击 **Add**（添加）。

![添加名为 bob 的 remote](../../../../assets/manual/manage-remotes/add.png)

Speedy Git 会立即从新的 remote fetch（抓取），它的 branch（分支）会以 `bob/main` 等名称出现在图形中。如果没有出现，请检查 URL，再点击 [Fetch](/zh-cn/manual/fetch/) 查看 Git 的消息。

## 修改地址

1. 点击 remote 旁的 **Edit**（编辑）。
2. 修改 **URL**，然后点击 **Save**（保存）。

![编辑 remote 的 URL](../../../../assets/manual/manage-remotes/edit.png)

这里无法更改名称。如要重命名 remote，请在终端中使用 `git remote rename <old> <new>`。

## 移除 remote

点击 **Remove**（移除）并确认。

![移除 remote 之前的确认](../../../../assets/manual/manage-remotes/remove.png)

这会从图形中移除该 remote 和它的 branch。你的 local（本地）branch 和其中的 commit（提交）会保留，但不再与该 remote 相连。服务器本身不受影响。

## 会使用哪一个 remote？

[Push Branch](/zh-cn/manual/push/)（推送分支）可让你选择，并默认为 `origin`。[tag](/zh-cn/manual/tags/)（标签）的命令，以及从 local 标记进行的 [fast-forward](/zh-cn/manual/fast-forward/)（快进），一律使用 `origin`。如果没有 `origin`，则使用按字母顺序的第一个。[Pull Branch](/zh-cn/manual/pull/)（拉取分支）使用该 branch 的 upstream（上游）。
