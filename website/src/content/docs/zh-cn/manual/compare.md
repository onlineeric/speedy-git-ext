---
title: 比较
description: 查看任意两个 commit、branch、tag 或你自己的文件之间的差异。
---

比较功能会显示历史中两个位置之间有哪些文件不同：两个 branch（分支）、一个 tag（标签）和一个 commit（提交），或是你尚未 commit 的文件和其中任何一个。

![branch 从 main 分出后的变更](../../../../assets/manual/compare/result.png)

## 比较两个位置

1. 点击工具栏的 **Compare**（比较）。
2. 打开 **Base**（基准）列表，选择起点，例如 `main`。输入部分名称可缩短列表。
3. 打开 **Target**（目标）列表，选择要比较的对象。
4. 点击 **Compare**。

变更的文件会显示在详细信息面板。单击文件可打开 diff（差异），点击文件上方的 **Open Changes**（打开变更）可在一个标签页中查看全部。图形中的 **B** 标记基准，**T** 标记目标。

![可以比较的项目列表](../../../../assets/manual/compare/list.png)

除了 branch 和 tag，列表还有：

| 项目 | 说明 |
| --- | --- |
| **Working Tree**（工作目录） | 你当前的文件，包括尚未 commit 的变更，但不包括 Git 尚未跟踪的新文件。保存文件后，结果会自动更新 |
| **HEAD**（当前位置） | 你当前 checkout（检出）的 commit |
| 标有 **recent**（最近）的条目 | 你之前比较过的项目 |
| 你输入的其他内容 | Git 能识别的 hash（哈希值）或表达式，例如 `HEAD~3` |

## 选择 2-dot 或 3-dot

| 选项 | 显示的内容 |
| --- | --- |
| **2-dot**（两点） | 基准与目标之间的所有差异 |
| **3-dot**（三点） | 只有两者分开之后，目标所做的变更。pull request（拉取请求）显示的就是这种结果 |

比较两个 branch 或 tag 时，默认为 **3-dot**，其他情况则为 **2-dot**。**Working Tree** 不能使用 **3-dot**。如果两者没有共同的祖先，会显示 **2-dot** 的结果并附上说明。

![Base、Target，以及 2-dot 与 3-dot 的选项](../../../../assets/manual/compare/panel.png)

两个列表之间的箭头可交换两边。**Reset**（重置）会清除面板和结果。

## 从图形比较

1. 在 commit、branch、tag 或 **Uncommitted Changes**（未提交的变更）上右键单击，选择 **Set as Compare Base**（设为比较基准）。
2. 在另一项上右键单击，选择 **Compare with Base**（与基准比较）。

![branch 右键菜单中的 Compare with Base](../../../../assets/manual/compare/menu.png)

你也可以用 `Ctrl` 或 `Shift` 选择多个 commit，在其中一个上右键单击，选择 **Compare these commits**（比较这些提交），比较其中最旧和最新的 commit。

stash（储藏）不能比较。
