---
title: 筛选 branch
description: 只显示你正在处理的 branch。
---

活跃的仓库（repository）可能有数百个 branch（分支）。工具栏的第三个下拉菜单，让图形只显示你选择的 branch。

![列出 local 与 remote branch 的列表](../../../../assets/manual/filter-branches/list.png)

## 选择 branch

1. 单击 **All Branches**（所有分支）。
2. 输入部分名称来缩短列表。
3. 单击每个要查看的 branch。列表会保持打开，方便你选择多个。
4. 单击列表以外的地方，或按 `Esc`，即可关闭列表。

![在缩短的列表中选择一个 branch](../../../../assets/manual/filter-branches/chosen.png)

勾号表示已选择的 branch，星号（`*`）表示你当前所在的 branch。local（本地）与 remote（远程）branch 是列表中不同的条目：`main` 在你的电脑上，`origin/main` 在 remote 上。

图形现在会显示所选的 branch，以及它们包含的所有 commit（提交）。不属于这些 branch 的行会隐藏，其中可能包括你的 stash（储藏）和未提交的变更。

![只有一个 branch 的图形](../../../../assets/manual/filter-branches/one-branch.png)

使用 branch 筛选时，**Filter**（筛选）按钮是黄色。[筛选面板](/zh-cn/manual/filter-panel/)会列出所选的 branch，点击 **×** 可逐一移除。

### 最上方的两个命令

| 命令 | 功能 |
| --- | --- |
| **All Branches**（所有分支） | 清除 branch 筛选 |
| **Select all Local Branches**（选择所有本地分支） | 加入你电脑上的所有 branch。已选择的 remote branch 会保留 |

## 使用 branch 的标记

你也可以从图形加入 branch：在它的标记上右键单击，选择 **Add branch to filter**（将分支加入筛选）。同名的 local 和 remote branch 会一起加入。若要移除，在同一个菜单中选择 **Remove branch from filter**（从筛选中移除分支）。

![branch 右键菜单中的 Add branch to filter](../../../../assets/manual/filter-branches/badge-menu.png)

## 补充说明

- 筛选只属于这个图形标签页。关闭标签页或切换到另一个仓库后，筛选就会结束。
- 如果所选的 branch 被删除，它会自动从筛选中移除。
- 工具栏的 **HEAD**（当前位置）仍会带你到当前的 commit。如果该 commit 被筛选隐藏，会以较淡的颜色显示。
