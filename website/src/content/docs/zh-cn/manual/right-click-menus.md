---
title: 右键菜单
description: Speedy Git 右键菜单中的所有命令。
---

在图形中的项目上右键单击，就能看到可以对它做什么。本页列出所有菜单，方便你查找命令的位置。

![commit 的右键菜单](../../../../assets/manual/right-click-menus/commit.png)

菜单只会显示适合该项目的命令。例如，只有当前 checkout（检出）的 commit（提交）才有 **Amend Last Commit...**（修改上次提交）。灰色的命令暂时无法使用，例如正在 rebase（变基）的时候。红色的命令可能会移除内容。

## Commit

在 commit 的行上右键单击，避开它的标记。

| 命令 | 功能 |
| --- | --- |
| [**Checkout this commit**](/zh-cn/manual/checkout/)（检出此提交） | 把文件切换到这个 commit，不使用任何 branch（分支） |
| [**Amend Last Commit...**](/zh-cn/manual/amend/)（修改上次提交） | 修改最后一个 commit |
| [**Cherry-Pick Commit**](/zh-cn/manual/cherry-pick/)（拣选提交）或 **Cherry-Pick Selected Commits**（拣选所选的提交） | 把这个 commit 复制到当前的 branch。选择多个 commit 时，会全部复制 |
| [**Merge into Current Branch**](/zh-cn/manual/merge/)（合并到当前分支） | 合并这个 commit 及它之前的所有内容 |
| [**Create Fixup Commit...**](/zh-cn/manual/fixup/)（创建修正提交） | 创建一个之后会并入这个 commit 的 commit |
| [**Rebase Current Branch onto This Commit**](/zh-cn/manual/rebase/)（将当前分支变基到此提交） | 移动你的 branch，让它从这里开始 |
| [**Interactive Rebase onto This Commit**](/zh-cn/manual/interactive-rebase/)（交互式变基到此提交） | 对这个 commit 之后的 commit 重新排序、合并、修改消息或移除 |
| [**Revert Commit**](/zh-cn/manual/revert/)（还原提交） | 创建新的 commit，抵消这个 commit 的变更 |
| [**Drop Commit**](/zh-cn/manual/drop/)（移除提交） | 从当前的 branch 移除这个 commit |
| [**Reset Current Branch to Here**](/zh-cn/manual/reset/)（将当前分支重置到此处） | 把当前的 branch 移到这个 commit。可选择 **Soft**、**Mixed** 或 **Hard** |
| [**Set as Compare Base**](/zh-cn/manual/compare/)（设为比较基准）与 **Compare with Base**（与基准比较） | 将这个 commit 与另一个比较 |
| [**Compare these commits**](/zh-cn/manual/compare/)（比较这些提交） | 比较所选 commit 中最旧和最新的两个 |
| [**Create Branch Here...**](/zh-cn/manual/branches/)（在此创建分支）与 [**Create Tag Here...**](/zh-cn/manual/tags/)（在此创建标签） | 在这个 commit 创建 branch 或 tag（标签） |
| [**Create worktree…**](/zh-cn/manual/worktree-create/)（创建工作树） | 在独立的文件夹中打开这个 commit |
| [**Copy**](/zh-cn/manual/copy/)（复制） | 复制 commit 的完整 hash（哈希值）、短 hash 或消息 |

当 merge（合并）或 revert（还原）正在等待你处理时，菜单也会有对应的 **Continue**（继续）和 **Abort**（中止）。请参阅[解决冲突](/zh-cn/manual/resolve-conflicts/)。

:::danger
使用 **Reset Current Branch to Here** 的 **Hard (discard all)**（全部放弃）会放弃你尚未 commit 的变更。Speedy Git 会先请你确认。
:::

## Branch

在 branch 标记上右键单击。第一组命令用于这个 branch，下方是标记所在 commit 的命令。

![branch 的右键菜单](../../../../assets/manual/right-click-menus/branch.png)

| 命令 | 功能 |
| --- | --- |
| [**Checkout**](/zh-cn/manual/checkout/)（检出）加上 branch 名称 | 切换到这个 branch |
| [**Merge into Current Branch**](/zh-cn/manual/merge/)（合并到当前分支） | 把这个 branch 合并到你当前的 branch |
| [**Rebase Current Branch onto This**](/zh-cn/manual/rebase/)（将当前分支变基到此） | 移动你的 branch，让它从这个 branch 的末端开始 |
| [**Rename Branch...**](/zh-cn/manual/branches/)（重命名分支） | 为 local branch（本地分支）重命名 |
| **Add branch to filter**（将分支加入筛选）或 **Remove branch from filter**（从筛选中移除分支） | 只显示选择的 branch。请参阅[筛选 branch](/zh-cn/manual/filter-branches/) |
| [**Delete Branch**](/zh-cn/manual/branches/)（删除分支）或 **Delete Remote Branch**（删除远程分支） | 删除你电脑上或 remote（远程）上的 branch |
| [**Push Branch**](/zh-cn/manual/push/)（推送分支）与 [**Pull Branch**](/zh-cn/manual/pull/)（拉取分支） | 把 commit 送到 remote，或为当前的 branch 获取 commit |
| [**Fast-forward Local Branch from Remote**](/zh-cn/manual/fast-forward/)（从远程快进本地分支） | 不必 checkout，就能更新 local branch |
| [**Create worktree…**](/zh-cn/manual/worktree-create/)（创建工作树） | 在独立的文件夹中打开这个 branch |
| [**Open Worktree in New Window**](/zh-cn/manual/worktree-open/)（在新窗口打开工作树）与 [**Remove Worktree…**](/zh-cn/manual/worktree-remove/)（移除工作树） | 适用于已在 worktree（工作树）中 checkout 的 branch |
| [**Set as Compare Base**](/zh-cn/manual/compare/) 与 **Compare with Base** | 将这个 branch 与另一个 branch、tag 或 commit 比较 |
| [**Copy**](/zh-cn/manual/copy/)（复制） | 复制 branch 名称，或其 commit 的 hash 或消息 |

## Tag

![tag 的右键菜单](../../../../assets/manual/right-click-menus/tag.png)

tag 的菜单有 [**Merge into Current Branch**](/zh-cn/manual/merge/)、[**Push Tag**](/zh-cn/manual/tags/)（推送标签）、[**Delete Tag**](/zh-cn/manual/tags/)（删除标签）、[**Create worktree…**](/zh-cn/manual/worktree-create/)、两个比较命令和 [**Copy Tag Name**](/zh-cn/manual/copy/)（复制标签名称），以及与 branch 菜单相同的 commit 命令。

## Stash

![stash 的右键菜单](../../../../assets/manual/right-click-menus/stash.png)

| 命令 | 功能 |
| --- | --- |
| [**Apply Stash**](/zh-cn/manual/stashes/)（应用储藏） | 恢复变更，并保留 stash（储藏） |
| [**Pop Stash**](/zh-cn/manual/stashes/)（取出储藏） | 恢复变更，并移除 stash |
| [**Drop Stash**](/zh-cn/manual/stashes/)（删除储藏） | 不应用，直接删除 stash |
| [**Copy Commit Hash**](/zh-cn/manual/copy/)（复制提交哈希值） | 复制 stash 的 hash |

## 未提交的变更

![Uncommitted Changes 行的右键菜单](../../../../assets/manual/right-click-menus/uncommitted.png)

| 命令 | 功能 |
| --- | --- |
| [**Stage All Changes**](/zh-cn/manual/uncommitted-changes/)（暂存所有变更）与 [**Unstage All Changes**](/zh-cn/manual/uncommitted-changes/)（取消暂存所有变更） | 为下一个 commit 选择全部变更，或全部不选 |
| [**Select files for...**](/zh-cn/manual/select-files/)（选择文件以进行…） | 只对你挑选的文件 stage（暂存）、unstage、stash 或放弃 |
| [**Stash Everything…**](/zh-cn/manual/stashes/)（储藏全部） | 把所有变更先收起来，之后再用 |
| [**Discard All Unstaged Changes**](/zh-cn/manual/uncommitted-changes/)（放弃所有未暂存的变更） | 放弃所有尚未 stage 的变更 |
| [**Set as Compare Base**](/zh-cn/manual/compare/) 与 **Compare with Base** | 将你的文件与 commit、branch 或 tag 比较 |
| **Refresh**（刷新） | 重新读取仓库（repository） |

## Worktree

有些 worktree 中 checkout 的是 commit 而不是 branch，它们有自己的标记。这个标记的菜单有 [**Open Worktree in New Window**](/zh-cn/manual/worktree-open/) 和 [**Remove Worktree…**](/zh-cn/manual/worktree-remove/)。

## 作者、日期和工具栏

| 右键单击的位置 | 命令 |
| --- | --- |
| **Author**（作者）列的名字 | **Add Author to filter**（将作者加入筛选）或 **Remove Author from filter**（从筛选中移除作者） |
| **Commit Date**（提交日期）列的日期 | **Filter from this date**（从此日期开始筛选）与 **Filter to this date**（筛选到此日期为止）。此列默认隐藏，可在 **View**（视图）中设为显示 |
| 任何工具栏按钮 | **Hide Labels**（隐藏文字）或 **Show Labels**（显示文字）；右侧的按钮还有 **Hide Remote Button**（隐藏 Remote 按钮）或 **Show Remote Button**（显示 Remote 按钮） |

筛选方式请参阅[筛选面板](/zh-cn/manual/filter-panel/)，按钮文字请参阅[工具栏](/zh-cn/manual/toolbar/#隐藏按钮文字)。
