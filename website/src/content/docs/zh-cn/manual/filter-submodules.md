---
title: 筛选 submodule
description: 在仓库与它的 submodule 之间切换图形。
---

submodule（子模块）是仓库（repository）中的另一个仓库，有自己的历史。工具栏的第二个下拉菜单，可以在主要的仓库（称为父仓库，parent）与它的 submodule 之间切换图形。

![父仓库和它的两个 submodule](../../../../assets/manual/filter-submodules/list.png)

## 查看 submodule

1. 单击第二个下拉菜单。第一项是父仓库，标记为 **(parent)**。
2. 列表很长时，输入部分名称来缩短列表。
3. 单击要查看的 submodule。

图形会显示该 submodule 自己的 commit（提交）和 branch（分支）。之后的所有操作，例如 checkout（检出）或 fetch（抓取），都在 submodule 中进行，而不是父仓库。

![submodule 的图形](../../../../assets/manual/filter-submodules/submodule.png)

若要返回，再次打开下拉菜单，选择标记为 **(parent)** 的名称。

:::note
切换后，筛选、搜索和比较都会清除。
:::

## 如果没有看到下拉菜单

仓库至少有一个可以使用的 submodule 时，才会出现这个下拉菜单。刚 clone（克隆）的仓库，submodule 可能仍是空文件夹。请在终端运行以下命令下载，再点击 **Refresh**（刷新）：

```bash
git submodule update --init
```

## 父仓库中变更了的 submodule

父仓库只记住它使用 submodule 的哪一个 commit。因此在 [Commit 详细信息](/zh-cn/manual/commit-details/)中，变更了的 submodule 会有 **SUB** 标记，而 diff（差异）只显示一个 commit hash（哈希值）换成了另一个。
