---
title: 作者头像
description: 作者头像的来源，以及如何获取更多头像。
---

Speedy Git 会在每位作者旁显示一张小图片。如果找不到，则在彩色背景上显示作者姓名的首字母。

## 图片的来源

1. **GitHub**：仓库（repository）必须有名为 `origin` 的 remote（远程），而且位于 github.com。Speedy Git 会询问 GitHub 该作者的某个 commit（提交）属于哪个账号，因此该 commit 必须已经 push（推送）。
2. **Gravatar**：用于没有 GitHub 图片的作者，也包括仍在等待 GitHub 回复时。Speedy Git 发送的是电子邮件地址的哈希值，而不是地址本身。

图片会逐渐出现，大约每秒一张，因此加载图形时无需等待图片。Speedy Git 会保留结果，并在你的所有仓库中使用。

[隐私页面](/zh-cn/privacy/)列出了会向谁发送哪些信息。

## 登录 GitHub

不一定要登录。但如果不登录，GitHub 每小时只回答 60 次查询，而且由你所在网络的所有人共用。如果看到许多首字母，或出现 **GitHub lookup limit reached**（已达 GitHub 查询上限）消息，登录后上限会提高到每小时 5,000 次，只供你使用。

1. 点击工具栏的 **View**（视图），或 **Author**（作者）列标题中的齿轮。
2. 在 **Avatars**（作者头像）下方，点击 **Allow avatar lookup**（允许查找作者头像）。
3. 浏览器会打开 GitHub。允许访问，然后回到编辑器。

GitHub 会请求私有仓库的访问权限，因为同样的查询也必须能在那里使用。Speedy Git 只会用这个登录来查找作者头像。

如要停止，请在同一处点击 **Remove token**（移除令牌）。如要完全收回权限，请使用编辑器的 **Accounts**（账户）菜单。

## 让图片保持最新

| 设置 | 功能 |
| --- | --- |
| **Refresh avatars every** … **days**（每隔多少天更新作者头像） | 结果保留多久后再重新查询。默认为 30 天 |
| **Clear all cached avatars**（清除所有缓存的作者头像） | 清除所有图片并重新查询 |

## 关闭作者头像

在[设置](/zh-cn/manual/all-settings/)中关闭 `speedyGit.avatars.enabled`。图形就只会显示姓名，Speedy Git 也不会向 GitHub 或 Gravatar 查询。
