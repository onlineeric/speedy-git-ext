---
title: 视图设置
description: 选择图形的列，以及 Git 命令可以运行多久。
---

工具栏的 **View**（视图）按钮会打开查看图形时可能想更改的设置。也可以点击 **Author**（作者）列标题中的齿轮。[登录 GitHub](/zh-cn/manual/avatars/#登录-github) 后，齿轮就不再显示。

![Settings 对话框的 View 标签页](../../../../assets/manual/view-settings/view.png)

## 列

| 目的 | 操作 |
| --- | --- |
| 显示或隐藏列 | 使用旁边的复选框 |
| 移动列 | 拖动左侧的手柄 |
| 更改宽度 | 在图形中拖动列标题的边缘。在边缘双击可按内容自动调整 |
| 撤销所有宽度更改 | 点击 **Reset column widths to defaults**（将列宽重置为默认值） |

**Graph**（图形）始终显示，而且永远在最前面。**Author Date**（作者日期）是变更最初写下的时间。**Commit Date**（提交日期）是 commit（提交）创建的时间，例如由之后的 rebase（变基）创建。

**Signature**（签名）列会检查它显示的每个 commit。在大型仓库（repository）中，这可能会让电脑持续忙碌，因此只在需要时显示。请参阅[签名](/zh-cn/manual/signatures/)。

Speedy Git 会分别记住每个仓库的列设置。

此标签页的右侧与作者头像有关，请参阅[作者头像](/zh-cn/manual/avatars/)。**AutoLinks**（自动链接）标签页的说明在[自动链接](/zh-cn/manual/autolinks/)。

## Git 命令超时

![Git 标签页，有尚未保存的更改](../../../../assets/manual/view-settings/git.png)

运行超过 60 秒的 Git 命令会被 Speedy Git 停止。如果仓库非常大，或 hook 需要较长时间，请在 **Git** 标签页调高 **Git command timeout**（Git 命令超时）。最小值为 15。设为 `0` 时，命令永远不会被停止，但卡住的命令会一直运行，直到你重新加载窗口。

## 保存更改

复选框会立即生效。**AutoLinks** 和 **Git** 标签页中的文字与数字则需要保存：

- 标签页上的圆点和底部的文字会显示哪些尚未保存。
- **Save**（保存）和 **Save and Close**（保存并关闭）会保留更改。**Discard and Close**（放弃并关闭）会放弃更改。
- 在此之前，按 `Esc` 或在外面单击都不会关闭对话框。

其他可以更改的内容，请参阅[所有设置](/zh-cn/manual/all-settings/)。
