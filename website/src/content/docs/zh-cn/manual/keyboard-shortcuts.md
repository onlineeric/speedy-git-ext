---
title: 键盘快捷键
description: Speedy Git 中可使用的所有按键。
---

## 在编辑器的任何地方

| 按键 | 功能 |
| --- | --- |
| `Ctrl+Shift+G`（Mac 为 `Cmd+Shift+G`） | 打开图形，或回到上次使用的图形 |

如要更改，或为 **Open New Graph Tab**（打开新的图形标签页）指定按键，请在编辑器中打开 **Keyboard Shortcuts**（键盘快捷键），搜索 `Speedy Git`。

## 在图形中

如果按键没有作用，请先单击图形中的任一行。

| 按键 | 功能 |
| --- | --- |
| `↓` 或 `↑` | 移到下一个或上一个 commit（提交），并显示它的[详细信息](/zh-cn/manual/commit-details/) |
| `Enter` | 打开所选 commit 的详细信息 |
| `Esc` | 关闭详细信息。再按一次可关闭打开的面板，例如 **Filter**（筛选）。在文本框中时，会关闭面板并保留详细信息 |
| `R` | 重新读取仓库（repository） |
| `Ctrl+F`（`Cmd+F`） | 打开或关闭[搜索](/zh-cn/manual/search/) |
| `F3` | 转到下一个搜索结果 |
| `Shift+F3` | 转到上一个搜索结果 |

## 使用鼠标

| 操作 | 功能 |
| --- | --- |
| 单击行 | 显示该 commit 的详细信息 |
| `Ctrl`+单击（`Cmd`+单击） | 将 commit 加入选择范围，或从中移除 |
| `Shift`+单击 | 选择两个 commit 之间的所有 commit |
| 双击 branch（分支）标记 | [checkout](/zh-cn/manual/checkout/)（检出）该 branch |
| 右键单击 | 打开行、标记、日期、作者或按钮的[菜单](/zh-cn/manual/right-click-menus/) |

## 在列表、菜单和对话框中

| 位置 | 按键 | 功能 |
| --- | --- | --- |
| 仓库、submodule（子模块）、branch、作者和比较列表 | 输入文字 | 只列出包含该文字的名称 |
| | `Tab`，再按 `↓` 或 `↑` | 进入列表并移动 |
| | `Enter` | 选择高亮的条目 |
| | `Esc` | 关闭列表 |
| 菜单 | `↓`、`↑`、`Enter` | 移动并选择 |
| | `→` 和 `←` | 打开和关闭子菜单 |
| 对话框 | `Tab` | 移到下一个字段或按钮 |
| | `Esc` | 关闭对话框，不执行任何操作。在 **Settings**（设置）中，请先保存或放弃变更 |
| | `Enter` | 在单行文本框（例如 branch 名称）中时，确认对话框 |
| Settings 对话框的标签页 | `←`、`→`、`Home`、`End` | 切换标签页 |
| 工具栏的 **More**（更多）菜单 | `↓`、`↑`、`Esc` | 在按钮之间移动，或关闭菜单 |
| 视图设置中的列，以及 interactive rebase（交互式变基）中的 commit | `Space`，再按 `↓` 或 `↑`，再按 `Space` | 拿起该项、移动并放下。请先用 `Tab` 移到它的手柄 |
