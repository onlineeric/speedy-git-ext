---
title: 自动链接
description: 将 commit 消息中的 issue 编号和工单编号变成链接。
---

当 commit（提交）消息提到 issue 或工单，例如 `#42` 或 `TASK-130`，Speedy Git 可以将它变成链接。单击即可在浏览器中打开该页面。

![commit 列表中以链接显示的工单编号](../../../../assets/manual/autolinks/links.png)

链接可在 commit 列表和[详细信息面板](/zh-cn/manual/commit-details/)中使用。commit 的工具提示也会列出它们。

## GitHub 和 GitLab

当仓库（repository）的 remote（远程）位于 github.com 或 gitlab.com 时，这些链接会自动生效。

| 消息中的文字 | 在 GitHub | 在 GitLab |
| --- | --- | --- |
| `#123` | issue 或 pull request（拉取请求） | issue |
| `GH-123` | issue 或 pull request | 不会链接 |
| `!123` | 不会链接 | merge request（合并请求） |
| `owner/repo#123` | 另一个仓库中的同类内容 | 另一个项目中的 issue。`group/project!123` 则是该项目的 merge request |

如果有多个 remote，Speedy Git 会使用 `upstream`，否则使用 `origin`。它不会为其他服务器加上链接，因为无法确定链接应指向哪里。这种情况请自行添加规则。

如要关闭这些链接，请点击工具栏的 **View**（视图），打开 **AutoLinks**（自动链接）标签页，取消勾选 **GitHub and GitLab references**（GitHub 和 GitLab 引用）。

## 添加自己的规则

![在 AutoLinks 标签页添加 BUG- 的规则](../../../../assets/manual/autolinks/add.png)

1. 点击工具栏的 **View**，打开 **AutoLinks** 标签页。
2. 点击 **Add autolink**（添加自动链接）。
3. 输入编号前的文字，例如 `BUG-`。
4. 输入工单的网址，并用 `<num>` 代替编号，例如 `https://bugs.example.com/view?id=<num>`。
5. 点击 **Save**（保存）。如要移除规则，请点击旁边的 **×**，再保存一次。

| 细节 | 说明 |
| --- | --- |
| **Ignore case**（忽略大小写） | `BUG-` 也会链接 `bug-7` 和 `Bug-7`。取消勾选则大小写必须相同 |
| 编号前有空格 | 将文字放在双引号中：`"Bug "` 会链接 `Bug 7` |
| 两条规则匹配相同的文字 | 相同的前缀无法保存两次。你自己的规则优先于 GitHub 和 GitLab |
| 反引号中的文字 | 不会链接，因为那是代码 |

规则保存在 `speedyGit.autolinks.custom` 设置中。它的格式与 GitLens 的 `gitlens.autolinks` 相同，因此可以从那里复制列表。如果工单编号同时使用字母和数字，也可以在该设置中为规则加上 `"alphanumeric": true`。
