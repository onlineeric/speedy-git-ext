---
title: 打开 worktree
description: 查看仓库的所有 worktree，并在独立的窗口中打开。
---

点击工具栏的 **Worktrees**（工作树），即可查看这个仓库（repository）的所有文件夹。

![图形上方的 Worktrees 面板](../../../../assets/manual/worktree-open/panel.png)

每一行显示 branch（分支）、commit（提交）和文件夹。如果显示 **detached**（分离）而不是 branch 名称，表示直接 checkout（检出）了某个 commit，没有使用 branch。

| 标记 | 意思 |
| --- | --- |
| **MAIN WORKTREE**（主工作树） | clone 或创建仓库时的文件夹 |
| **YOU ARE HERE**（你在这里） | 这个图形显示的文件夹 |
| **STALE**（失效） | 文件夹已不存在。请参阅[清理 worktree](/zh-cn/manual/worktree-prune/) |

| 按钮 | 功能 |
| --- | --- |
| **Open**（打开） | 在新的 VS Code 窗口中打开文件夹 |
| **Reveal**（显示） | 在电脑的文件管理器中显示文件夹 |
| **Remove**（移除） | [移除](/zh-cn/manual/worktree-remove/) worktree。主 worktree 和你当前所在的 worktree 无法移除 |

## 从图形打开

如果 branch 已在主 worktree 以外的 worktree 中 checkout，它的标记会有外框，末尾还有 **Worktrees** 图标。在标记上右键单击，选择 **Open Worktree in New Window**（在新窗口中打开工作树）。

![branch 右键菜单中的 Open Worktree in New Window](../../../../assets/manual/worktree-open/menu.png)

没有 branch 的 worktree 有自己的标记，显示 **detached** 和文件夹名称。在上面右键单击可使用相同的命令。

如果 worktree 属于你的工作区，也可以在[仓库列表](/zh-cn/manual/filter-repositories/)中选择它，在这个图形中查看。
