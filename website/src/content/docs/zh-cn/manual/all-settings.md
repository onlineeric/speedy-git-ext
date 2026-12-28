---
title: 所有设置
description: Speedy Git 的每个设置及其默认值。
---

点击工具栏的 **Settings**（设置）会打开编辑器的设置，并只显示 Speedy Git 的设置。更改会立即生效。

![编辑器中的 Speedy Git 设置](../../../../assets/manual/all-settings/settings.png)

与其他设置相同，你可以选择 **User**（用户）应用到所有项目，或选择 **Workspace**（工作区）只应用到打开的项目。

## 图形

| 设置 | 功能 | 默认值 |
| --- | --- | --- |
| `speedyGit.batchCommitSize` | 每次加载多少个 commit（提交），范围为 1 到 10000。数字较小时，图形打开较快；数字较大时，滚动时加载次数较少 | `500` |
| `speedyGit.overScan` | 在可见范围上下各预先准备多少行，范围为 0 到 200。如果快速滚动时看到空白行，请调高 | `20` |
| `speedyGit.graphColors` | 线条和标记的颜色，使用十六进制颜色代码。依次使用，用完后从头开始 | 10 种颜色 |
| `speedyGit.showRemoteBranches` | 显示 remote（远程）branch（分支）的标记 | 打开 |
| `speedyGit.showTags` | 显示 tag（标签）的标记 | 打开 |

## 日期

| 设置 | 功能 | 默认值 |
| --- | --- | --- |
| `speedyGit.dateFormat` | 图形中日期的显示方式，请参见下表 | `relative` |
| `speedyGit.dateFormatCustom` | 自定义格式，在 `dateFormat` 为 `custom` 时使用。如果格式无效，会以 `relative` 显示 | 空白 |

| 值 | 示例 |
| --- | --- |
| `relative` | 3h ago |
| `absolute` | 2026-05-18 14:32 |
| `absolute-date` | 2026-05-18 |
| `system` | 你的操作系统的格式 |
| `custom` | `MMM d, yyyy` 显示为 May 18, 2026 |

自定义格式使用 [date-fns 的格式标记](https://date-fns.org/docs/format)。

## 工具栏与状态栏

| 设置 | 功能 | 默认值 |
| --- | --- | --- |
| `speedyGit.toolbar.showLabels` | 显示[工具栏](/zh-cn/manual/toolbar/)按钮下方的文字 | 打开 |
| `speedyGit.toolbar.showRemoteButton` | 显示 **Remote**（远程）按钮 | 打开 |
| `speedyGit.statusBarText` | 状态栏按钮显示的内容：`iconAndText`（图标和文字）或只有 `icon`（图标） | `iconAndText` |

## 作者与链接

| 设置 | 功能 | 默认值 |
| --- | --- | --- |
| `speedyGit.avatars.enabled` | 显示[作者头像](/zh-cn/manual/avatars/) | 打开 |
| `speedyGit.avatars.refreshDays` | 图片保留多少天后再重新查询，范围为 1 到 365 | `30` |
| `speedyGit.autolinks.remoteProvider.enabled` | 将 GitHub 和 GitLab 的引用变成[链接](/zh-cn/manual/autolinks/) | 打开 |
| `speedyGit.autolinks.custom` | 你自己的链接规则 | 空白 |

链接规则在 `settings.json` 中的写法如下：

```json
"speedyGit.autolinks.custom": [
  { "prefix": "TASK-", "url": "https://jira.example.com/browse/TASK-<num>" }
]
```

## Worktree

| 设置 | 功能 | 默认值 |
| --- | --- | --- |
| `speedyGit.worktree.basePath` | [新 worktree](/zh-cn/manual/worktree-create/)（工作树）的文件夹。`${repoName}` 代表仓库（repository）的名称 | `../${repoName}.worktrees` |
| `speedyGit.worktree.folderNameStyle` | `feat/x` 这类 branch 的文件夹：`nested` 会创建 `feat/x`，`flat` 会创建 `feat-x` | `nested` |

## Git 与隐私

| 设置 | 功能 | 默认值 |
| --- | --- | --- |
| `speedyGit.git.timeoutSeconds` | Git 命令最多可以运行多少秒。最小值为 15，`0` 表示没有限制 | `60` |
| `speedyGit.telemetry.enabled` | 发送匿名使用统计。只有在编辑器本身的遥测设置也允许时才会发送。请参阅[隐私](/zh-cn/privacy/) | 打开 |

图形的列不在此列表中，请在[视图设置](/zh-cn/manual/view-settings/)中选择。
