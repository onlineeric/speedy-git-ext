---
title: 隐私
description: Speedy Git 扩展和本网站收集哪些数据，以及如何关闭。
---

## 扩展

### 使用统计

Speedy Git 会收集匿名的使用统计，用来找出错误和决定改善方向。统计会发送到 Microsoft 的 Azure Application Insights 服务，内容包括：

- 使用了哪些功能、是否成功或被取消，以及标准错误代码
- 操作和启动所需的时间；commit（提交）数量只以大约范围表示
- 打开了多少个仓库（repository）和文件夹，以及大约打开了多少个图形
- 编辑器、操作系统和 Speedy Git 及其版本，以及编辑器是在你的电脑上、网页上还是远程运行
- 你对部分 Speedy Git 设置的选择
- VS Code 提供的匿名设备标识符和会话标识符

绝不包括：

- 仓库或工作区的名称和路径，以及远程网址
- branch（分支）、tag（标签）、stash（储藏）和 worktree（工作树）的名称
- commit 的 hash（哈希值）、消息或变更
- 作者的姓名、电子邮件地址或图片
- 文件名称、Git 设置或 Git 输出
- 你输入的任何内容，例如搜索文字

**若要关闭，** 在设置中把 `speedyGit.telemetry.enabled` 设为关闭，或关闭整个编辑器的遥测。关闭任何一个，都会立即停止所有收集。

**若要查看发送的内容，** 打开 **Speedy Git Telemetry** 输出频道，它会记录每个事件。编辑器、版本和标识符等值，会在发送时加入每个事件。[telemetry.json](https://github.com/onlineeric/speedy-git-ext/blob/main/telemetry.json) 列出所有可能的事件。

### 与其他服务的连接

| 服务 | 时机 | 发送的内容 |
| --- | --- | --- |
| 你的 Git remote（远程） | 你运行 fetch（抓取）、pull（拉取）或 push（推送）时；以及打开或回到图形时，在后台运行 | Git 本身发送的数据 |
| GitHub | 查找作者图片时，而且 `origin` 位于 github.com | 仓库的名称，以及该作者其中一个 commit 的 hash |
| Gravatar | 查找 GitHub 没有提供或尚未提供的作者图片时 | 作者电子邮件地址的 MD5 哈希值 |

把 `speedyGit.avatars.enabled` 设为关闭，就不会显示图片，Speedy Git 也不会再发出新的图片请求。

**News**（新闻）中的版本说明可能会显示贡献者的 GitHub 图片。打开说明时，会从 GitHub 加载这些图片。

登录 GitHub 并非必要。GitHub 会要求你授予仓库的访问权，包括私有仓库，因为没有更小而又适用的权限。Speedy Git 会在每次查找图片时将登录信息发送给 GitHub，不作其他用途。

## 本网站

本网站没有分析代码、广告或表单。你选择的主题保存在你自己的浏览器中。

本网站由 Cloudflare 托管。为了发送网页，Cloudflare 会处理你的 IP 地址等技术数据。它只向我们提供访客统计的总数，不会提供个别访客的信息。请参阅 [Cloudflare 的隐私政策](https://www.cloudflare.com/privacypolicy/)。

## 有疑问吗？

请在 [GitHub Issues](https://github.com/onlineeric/speedy-git-ext/issues) 提出。issue 是公开的，请勿填写个人信息。
