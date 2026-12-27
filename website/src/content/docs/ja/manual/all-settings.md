---
title: すべての設定
description: Speedy Git のすべての設定と初期値です。
---

ツールバーの **Settings**（設定）をクリックすると、Speedy Git の項目だけに絞り込まれたエディターの設定が開きます。変更はすぐに反映されます。

![エディターに表示された Speedy Git の設定](../../../../assets/manual/all-settings/settings.png)

ほかの設定と同じように、すべてのプロジェクトに使う **User**（ユーザー）か、開いているプロジェクトだけに使う **Workspace**（ワークスペース）を選べます。

## グラフ

| 設定 | 機能 | 初期値 |
| --- | --- | --- |
| `speedyGit.batchCommitSize` | 一度に読み込むコミット（commit）の数です。1 から 10000 まで指定できます。小さいとグラフが早く開き、大きいとスクロール中の読み込みが減ります | `500` |
| `speedyGit.overScan` | 見えている範囲の上下に準備しておく行の数です。0 から 200 まで指定できます。速くスクロールすると空白の行が見える場合は、大きくします | `20` |
| `speedyGit.graphColors` | 線とバッジの色を 16 進数で指定します。順に使われ、最後まで使うと最初に戻ります | 10 色 |
| `speedyGit.showRemoteBranches` | リモート（remote）ブランチ（branch）のバッジを表示します | オン |
| `speedyGit.showTags` | タグ（tag）のバッジを表示します | オン |

## 日付

| 設定 | 機能 | 初期値 |
| --- | --- | --- |
| `speedyGit.dateFormat` | グラフでの日付の表示方法です。次の表をご覧ください | `relative` |
| `speedyGit.dateFormatCustom` | 独自の形式です。`dateFormat` が `custom` のときに使われます。形式が正しくない場合は `relative` で表示されます | 空 |

| 値 | 例 |
| --- | --- |
| `relative` | 3h ago |
| `absolute` | 2026-05-18 14:32 |
| `absolute-date` | 2026-05-18 |
| `system` | OS の形式 |
| `custom` | `MMM d, yyyy` は May 18, 2026 と表示されます |

独自の形式には [date-fns の記号](https://date-fns.org/docs/format)を使います。

## ツールバーとステータスバー

| 設定 | 機能 | 初期値 |
| --- | --- | --- |
| `speedyGit.toolbar.showLabels` | [ツールバー](/ja/manual/toolbar/)のボタンの下に文字を表示します | オン |
| `speedyGit.toolbar.showRemoteButton` | **Remote**（リモート）ボタンを表示します | オン |
| `speedyGit.statusBarText` | ステータスバーのボタンの表示です。`iconAndText`（アイコンと文字）または `icon`（アイコンのみ）を選びます | `iconAndText` |

## 作者とリンク

| 設定 | 機能 | 初期値 |
| --- | --- | --- |
| `speedyGit.avatars.enabled` | [作者の画像](/ja/manual/avatars/)を表示します | オン |
| `speedyGit.avatars.refreshDays` | 画像を保存しておく日数です。過ぎると問い合わせ直します。1 から 365 まで指定できます | `30` |
| `speedyGit.autolinks.remoteProvider.enabled` | GitHub と GitLab の参照を[自動リンク](/ja/manual/autolinks/)にします | オン |
| `speedyGit.autolinks.custom` | 自分で作ったリンクの規則です | 空 |

リンクの規則は、`settings.json` では次のように書きます。

```json
"speedyGit.autolinks.custom": [
  { "prefix": "TASK-", "url": "https://jira.example.com/browse/TASK-<num>" }
]
```

## ワークツリー

| 設定 | 機能 | 初期値 |
| --- | --- | --- |
| `speedyGit.worktree.basePath` | [新しいワークツリー（worktree）](/ja/manual/worktree-create/)を置くフォルダーです。`${repoName}` はリポジトリ（repository）の名前を表します | `../${repoName}.worktrees` |
| `speedyGit.worktree.folderNameStyle` | `feat/x` のようなブランチのフォルダーです。`nested` は `feat/x`、`flat` は `feat-x` を作ります | `nested` |

## Git とプライバシー

| 設定 | 機能 | 初期値 |
| --- | --- | --- |
| `speedyGit.git.timeoutSeconds` | Git コマンドの制限時間（秒）です。最小値は 15 で、`0` は制限なしです | `60` |
| `speedyGit.telemetry.enabled` | 匿名の利用統計を送ります。エディター自体のテレメトリの設定でも許可されている場合だけ送られます。[プライバシー](/ja/privacy/)をご覧ください | オン |

グラフの列はこの一覧にありません。[表示の設定](/ja/manual/view-settings/)で選びます。
