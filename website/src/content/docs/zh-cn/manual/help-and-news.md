---
title: 帮助与新闻
description: 查找标记的意思、获取支持，以及阅读版本说明。
---

工具栏右端有三个按钮可以解答疑问：**News**（新闻）显示每个版本的变更，**Manuals**（使用手册）在浏览器中打开这份手册的英文版，**Help**（帮助）解释图形中的标记并提供支持链接。

## 查看标记图例

单击 **Help**。对话框最上方是本网站的链接，接着列出所有标记。

![含有标记图例的 Help 对话框](../../../../assets/manual/help-and-news/help.png)

图标遵循同一个规则：分叉表示 branch（分支）在你的电脑上，云表示它在 remote（远程）上。同时有两个图标，表示两边都有。

| 标记 | 意思 |
| --- | --- |
| 分叉 | 不在 remote 上的 local branch（本地分支） |
| 云 | remote branch（远程分支），而且本地没有同名的 branch |
| 分叉和云 | 两边都有这个 branch。如果有多个 remote，云后面的数字表示数量 |
| 外框和 worktree 图标 | 这个 branch 已在链接的 worktree（工作树）中 checkout（检出） |
| 标记前的圆环 | HEAD（当前位置），也就是你当前 checkout 的 commit（提交） |
| 标签图标 | tag（标签） |
| 没有图标 | stash（储藏） |

当 local branch 和 remote branch 位于不同的 commit 时，你会看到两个分开的标记。

把鼠标停在标记上可以看到更多信息，例如 remote 的名称或 tag 的消息。双击 branch 标记，即可切换到该 branch。

## 获取支持

在 **Help** 对话框中向下滚动。单击链接会在浏览器中打开；单击复制图标，可复制提问和反馈问题的网址。

![GitHub Issues、源代码、更新日志和 Marketplace 的链接](../../../../assets/manual/help-and-news/links.png)

Speedy Git 的版本显示在左下角，反馈问题时请附上。[支持](/zh-cn/support/)页列出了其他有用的信息。

## 阅读版本说明

单击 **News**。对话框会显示最新的版本说明。点击底部的箭头，可以阅读较旧或较新的说明。

![其中一个版本的说明](../../../../assets/manual/help-and-news/news.png)

安装 Speedy Git 或更新到有新说明的版本后，第一次打开图形时，这个对话框会自动显示一次。三秒后才能点击 **Close**（关闭）。并非每个版本都有说明，完整列表请看[更新日志](/zh-cn/changelog/)。
