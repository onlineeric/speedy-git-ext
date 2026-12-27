---
title: All settings
description: Every Speedy Git setting, with its default value.
---

Click **Settings** in the toolbar to open your editor's settings, already limited to Speedy Git. Changes work at once.

![The Speedy Git settings in the editor](../../../assets/manual/all-settings/settings.png)

As with other settings, you can choose **User** for all your projects, or **Workspace** for the open one.

## Graph

| Setting | What it does | Default |
| --- | --- | --- |
| `speedyGit.batchCommitSize` | How many commits are loaded at a time, from 1 to 10000. A lower number opens the graph faster. A higher one loads less often while you scroll | `500` |
| `speedyGit.overScan` | How many rows are prepared above and below the visible ones, from 0 to 200. Raise it if you see empty rows while you scroll fast | `20` |
| `speedyGit.graphColors` | The colors of the lines and badges, as hex codes. They are used in order, and then start again | 10 colors |
| `speedyGit.showRemoteBranches` | Shows the badges of remote branches | On |
| `speedyGit.showTags` | Shows the badges of tags | On |

## Dates

| Setting | What it does | Default |
| --- | --- | --- |
| `speedyGit.dateFormat` | How dates look in the graph. See the next table | `relative` |
| `speedyGit.dateFormatCustom` | Your own format, used when `dateFormat` is `custom`. If it is not valid, dates are shown as `relative` | Empty |

| Value | Example |
| --- | --- |
| `relative` | 3h ago |
| `absolute` | 2026-05-18 14:32 |
| `absolute-date` | 2026-05-18 |
| `system` | The format of your operating system |
| `custom` | `MMM d, yyyy` shows May 18, 2026 |

A custom format uses the [tokens of date-fns](https://date-fns.org/docs/format).

## Toolbar and status bar

| Setting | What it does | Default |
| --- | --- | --- |
| `speedyGit.toolbar.showLabels` | Shows the text under the [toolbar](/manual/toolbar/) buttons | On |
| `speedyGit.toolbar.showRemoteButton` | Shows the **Remote** button | On |
| `speedyGit.statusBarText` | What the button in the status bar shows: `iconAndText` or only `icon` | `iconAndText` |

## Authors and links

| Setting | What it does | Default |
| --- | --- | --- |
| `speedyGit.avatars.enabled` | Shows [author pictures](/manual/avatars/) | On |
| `speedyGit.avatars.refreshDays` | How many days a picture is kept before Speedy Git asks again, from 1 to 365 | `30` |
| `speedyGit.autolinks.remoteProvider.enabled` | Makes [links](/manual/autolinks/) of GitHub and GitLab references | On |
| `speedyGit.autolinks.custom` | Your own link rules | Empty |

A link rule looks like this in `settings.json`:

```json
"speedyGit.autolinks.custom": [
  { "prefix": "TASK-", "url": "https://jira.example.com/browse/TASK-<num>" }
]
```

## Worktrees

| Setting | What it does | Default |
| --- | --- | --- |
| `speedyGit.worktree.basePath` | The folder for [new worktrees](/manual/worktree-create/). `${repoName}` stands for the name of the repository | `../${repoName}.worktrees` |
| `speedyGit.worktree.folderNameStyle` | The folder for a branch such as `feat/x`: `nested` makes `feat/x`, `flat` makes `feat-x` | `nested` |

## Git and privacy

| Setting | What it does | Default |
| --- | --- | --- |
| `speedyGit.git.timeoutSeconds` | How many seconds a Git command may run. The smallest value is 15, and `0` means no limit | `60` |
| `speedyGit.telemetry.enabled` | Sends anonymous usage statistics. They are sent only if your editor's own telemetry setting allows it too. See [Privacy](/privacy/) | On |

The columns of the graph are not in this list. Choose them in the [View settings](/manual/view-settings/).
