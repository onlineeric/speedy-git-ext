---
title: Fetch
description: 从 remote 获取新的 commit，而不改变你自己的 branch。
---

fetch（抓取）会下载其他人已经 push（推送）的内容，并显示在图形中。你自己的 branch（分支）和文件不会改变，因此随时都可以放心使用。

![origin/main 上有两个新的 commit，以及工具栏的 Fetch 按钮](../../../../assets/manual/fetch/result.png)

## 立即 fetch

点击工具栏的 **Fetch**（抓取）。在 Git 完成之前，箭头会持续移动。

Speedy Git 会执行 `git fetch --all --prune`。它会询问每一个 remote（远程），并移除已不存在于该处的 remote branch 标记。同名的 local（本地）branch 会保留。

## 自动 fetch

在下列情况，Speedy Git 也会在后台 fetch：

- 打开图形或回到图形时
- 切换到另一个仓库（repository）时
- 从其他程序回到编辑器时

每个仓库每分钟最多一次。执行时，**Fetch** 按钮的箭头会移动，而且无法点击。它不会要求输入密码，失败时也不会显示消息。如果没有看到新的 commit（提交），请点击 **Fetch** 查看原因。

## 解读结果

remote branch 的标记上有云朵。在图片中，`origin/main` 领先 `main`：有两个 commit 在 remote 上，但还不在你的 branch 中。

- 如要将它们加入已 checkout（检出）的 branch，请 [pull](/zh-cn/manual/pull/)（拉取）。
- 如要将另一个 branch 往前移动而不 checkout，请 [fast-forward](/zh-cn/manual/fast-forward/)（快进）。

如果仓库没有 remote，**Fetch** 按钮会被禁用。请先[添加一个](/zh-cn/manual/manage-remotes/)。
