---
title: 工具栏
description: Speedy Git 工具栏上每个按钮的功能。
---

工具栏是每个图形最上方的一排按钮。你可以在这里选择图形显示的内容、更新图形，以及打开设置与帮助。

![上方有工具栏的图形](../../../../assets/manual/toolbar/overview.png)

## 选择显示内容

![三个下拉菜单，接着是 Filter、Search、Compare 和 Worktrees](../../../../assets/manual/toolbar/views.png)

| 控件 | 功能 |
| --- | --- |
| 第一个下拉菜单 | 打开的文件夹含有多个仓库（repository）时，[选择仓库](/zh-cn/manual/filter-repositories/) |
| 第二个下拉菜单 | 有 submodule（子模块）时，[选择父仓库或 submodule](/zh-cn/manual/filter-submodules/) |
| **All Branches**（所有分支） | [只显示你选择的 branch（分支）](/zh-cn/manual/filter-branches/) |
| **Filter**（筛选） | 打开[面板](/zh-cn/manual/filter-panel/)，按作者、commit（提交）日期和消息筛选 |
| **Search**（搜索） | 打开[面板](/zh-cn/manual/search/)，查找 commit、作者、branch 和 tag（标签） |
| **Compare**（比较） | 打开[面板](/zh-cn/manual/compare/)，比较两个 commit、branch 或 tag，或你当前的文件 |
| **Worktrees**（工作树） | 列出仓库的 [worktree](/zh-cn/manual/worktree-open/) |

这四个面板一次只会打开一个。再按一次按钮，或按 `Esc`，即可关闭。如果也开着 commit 详细信息，第一次按 `Esc` 会先关闭它。

按钮的颜色表示面板的状态：

- **蓝色：** 面板已打开。
- **黄色：** 面板已关闭，但仍有作用。使用 branch、作者或日期筛选时，**Filter** 是黄色；选了要比较的项目时，**Compare** 是黄色；图形显示的是链接的 worktree 时，**Worktrees** 是黄色。

实际颜色取决于编辑器的主题。

## 更新与移动

![Refresh、Fetch、HEAD 和 New Tab](../../../../assets/manual/toolbar/actions.png)

| 按钮 | 功能 |
| --- | --- |
| **Refresh**（刷新） | 重新读取仓库。图形会自动更新，所以很少需要使用。也可以按 `R` 键 |
| **Fetch**（抓取） | 从所有 remote（远程）[获取新的 commit](/zh-cn/manual/fetch/)，并移除远程已不存在的 remote branch。你自己的 branch 不会改变 |
| **HEAD**（当前位置） | 跳到你当前 checkout（检出）的 commit，即使它尚未加载 |
| **New Tab**（新标签页） | 在新的编辑器标签页打开[另一个图形](/zh-cn/manual/graph-tabs/)，有自己的筛选条件和滚动位置 |

打开或回到图形时，Speedy Git 也会在后台 fetch，最多每分钟一次。执行时 **Fetch** 按钮的箭头会移动，按钮也会暂时禁用，直到完成。仓库没有 remote 时，这个按钮同样无法使用。

## 设置与帮助

![已加载的 commit 数量，接着是 View、Remote、Settings、News、Manuals 和 Help](../../../../assets/manual/toolbar/options.png)

| 项目 | 功能 |
| --- | --- |
| **1000 loaded**（已加载 1000 个） | 已加载的 commit 数量。向下滚动时会加载更多 |
| **View**（视图） | 打开[视图设置](/zh-cn/manual/view-settings/)：列及其顺序、作者头像、自动链接，以及 Git 命令的时间限制 |
| **Remote**（远程） | [添加、编辑和移除 remote](/zh-cn/manual/manage-remotes/) |
| **Settings**（设置） | 打开编辑器设置中的 [Speedy Git 部分](/zh-cn/manual/all-settings/) |
| **News**（新闻） | 显示每个版本的[版本说明](/zh-cn/manual/help-and-news/#阅读版本说明) |
| **Manuals**（使用手册） | 在浏览器中打开这份手册的英文版 |
| **Help**（帮助） | [解释图形中的标记](/zh-cn/manual/help-and-news/)，并提供本网站与支持的链接 |

## 隐藏按钮文字

若要节省空间，在任何工具栏按钮上右键单击，选择 **Hide Labels**（隐藏文字）。所有按钮下方的文字都会隐藏。选择 **Show Labels**（显示文字）可恢复。

![工具栏按钮的右键菜单](../../../../assets/manual/toolbar/labels-menu.png)

若要隐藏 **Remote** 按钮，在右侧的按钮（例如 **View** 或 **Help**）上右键单击，选择 **Hide Remote Button**（隐藏 Remote 按钮）。

## 窗口较窄时

空间不足时，按钮会移到 **More**（更多）菜单，图标是三个点。右侧的按钮最先移动，**Refresh**、**Fetch** 和 **HEAD** 保留最久。

![较窄的图形，已打开 More 菜单](../../../../assets/manual/toolbar/narrow.png)
