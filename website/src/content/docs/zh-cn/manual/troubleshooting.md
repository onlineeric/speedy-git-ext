---
title: 疑难解答
description: Speedy Git 常见问题的解答。
---

## 图形

### 缺少某些 commit

图形可能使用了筛选。显示所有 branch（分支）时，工具栏左侧的 branch 列表会显示 **All Branches**（所有分支）。**Filter**（筛选）按钮变成黄色，表示正在使用 branch、作者或日期筛选。请打开[筛选面板](/zh-cn/manual/filter-panel/)，点击 **Reset All**（全部重置）。

消息筛选也会隐藏 commit（提交），但不会让按钮变成黄色。

### 没有出现其他人的新 commit

点击工具栏的 **Fetch**（抓取）。Speedy Git 也会自动 fetch，但失败时不会通知。点击按钮后则会显示原因。如果 Git 需要密码，请在终端执行一次 `git fetch`，让 Git 询问并记住密码。

### 滚动时看到空白行

在[设置](/zh-cn/manual/all-settings/)中调高 `speedyGit.overScan`。

### 列太窄或不见了

点击工具栏的 **View**（视图）。勾选该列，或点击 **Reset column widths to defaults**（将列宽重置为默认值）。

### 作者显示首字母而不是图片

Speedy Git 找不到图片，或尚未查询。请参阅[作者头像](/zh-cn/manual/avatars/)。

## 命令

### 命令显示为灰色或不见了

| 情况 | 原因 |
| --- | --- |
| 大多数命令显示为灰色 | 有 merge（合并）、rebase（变基）、cherry-pick（拣选）或 revert（还原）正在等待你处理。请[继续或中止](/zh-cn/manual/resolve-conflicts/) |
| **Fetch** 被禁用 | 仓库（repository）没有 [remote](/zh-cn/manual/manage-remotes/)（远程），或仍在加载中。把鼠标停在按钮上可了解更多 |
| 没有 **Drop Commit**（移除提交） | 该 commit 不在你的 branch 上，或之后有 merge。merge 本身和第一个 commit 也无法移除。请参阅 [Drop](/zh-cn/manual/drop/) |
| 没有 **Pull Branch**（拉取分支） | 只能 pull（拉取）已 checkout（检出）的 branch。其他 branch 请使用 [fast-forward](/zh-cn/manual/fast-forward/)（快进） |
| 在 [fixup](/zh-cn/manual/fixup/)（修正）中无法选择 **Amend**（修改）和 **Reword**（改写消息） | 你的 Git 版本低于 2.32。请执行 `git --version` 确认 |

### Git 命令在一分钟后停止

运行超过 60 秒的命令会被 Speedy Git 停止。如果仓库非常大，或 hook 较慢，请调高 [Git 命令超时](/zh-cn/manual/view-settings/#git-命令超时)。

### push 被拒绝

其他人已经 push（推送），或你改写了历史。请参阅[如果 push 被拒绝](/zh-cn/manual/push/#如果-push-被拒绝)。

### rebase 或 cherry-pick 停下了，但没有 Continue 按钮

这可能发生在链接的 worktree（工作树）或 submodule（子模块）中。请修正并 stage（暂存）文件，然后在该文件夹的终端中执行 `git rebase --continue` 或 `git cherry-pick --continue`。如要恢复到之前的状态，请将 `--continue` 改为 `--abort`。

### 我丢失了一个 commit

它几乎一定还在。请参阅[找回 commit](/zh-cn/manual/reset/#找回-commit)。

## 编辑器

### Ctrl+Shift+G 打开了其他功能

许多编辑器将相同的按键用于 **Source Control**（源代码管理）。请在编辑器中打开 **Keyboard Shortcuts**（键盘快捷键），搜索 `Speedy Git`，并选择其他按键。

### 我想看 Git 的消息

打开编辑器的 **Output**（输出）视图，在列表中选择 **Speedy Git**。它会显示失败的 Git 命令及其输出。

## 仍然无法解决？

请[寻求帮助](/zh-cn/support/)。该页也说明了反馈时应包含的信息。
