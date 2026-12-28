---
title: Tag
description: 创建、push 和删除 tag。
---

tag（标签）为 commit（提交）加上固定的名称，例如用 `v1.2.0` 标记一个版本。

## 创建 tag

1. 在 commit 上右键单击，选择 **Create Tag Here...**（在此创建标签）。
2. 输入名称。
3. 如有需要，输入消息。
4. 保持勾选 **Also push to remote**（同时推送到远程），即可将 tag 一并送到 remote（远程）。
5. 点击 **Create Tag**（创建标签）。

![Create Tag 对话框](../../../../assets/manual/tags/create.png)

| 内容 | 结果 |
| --- | --- |
| 有消息 | *annotated*（附注）tag，会记录创建者和时间。发布版本时通常使用这种 |
| 没有消息 | *lightweight*（轻量）tag，只有名称 |

将鼠标停在 tag 的标记上，即可阅读消息。

**Force**（强制）会替换 remote 上同名的 tag，请先阅读 [Push 一个 tag](#push-一个-tag) 中的警告。如果 push（推送）失败，新的 tag 仍会留在你的电脑上。

## Push 一个 tag

之前创建的 tag 会留在你的电脑上，直到你 push 为止。在标记上右键单击，选择 **Push Tag**（推送标签），再点击 **Push**（推送）。

![Push Tag 对话框](../../../../assets/manual/tags/push.png)

如果 remote 在另一个 commit 上已有同名的 tag，push 会失败。勾选 **Force** 可替换 remote 上的 tag。

:::caution
其他人可能已经在使用旧的 tag，而 Git 不会为他们更新。
:::

如果仓库（repository）有多个 remote，tag 会推送到 `origin`；没有 `origin` 时，则推送到按字母顺序排列的第一个 remote。

## 删除 tag

在 tag 的标记上右键单击，选择 **Delete Tag**（删除标签）。**Also delete from remote**（同时从远程删除）默认为勾选，取消勾选则只删除你电脑上的 tag。

![Delete Tag 对话框](../../../../assets/manual/tags/delete.png)

删除 tag 不会删除 commit。

## Tag 的其他操作

- [merge](/zh-cn/manual/merge/)（合并）到你的 branch（分支）
- [在独立的文件夹中打开](/zh-cn/manual/worktree-create/)
- 与另一个 tag [比较](/zh-cn/manual/compare/)，例如查看两个版本之间的变更
