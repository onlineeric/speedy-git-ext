---
title: はじめに
description: Speedy Git をインストールして、最初のグラフを開きます。
---

Speedy Git は、Git リポジトリ（repository）の履歴を VS Code、Grok Build (Cursor)、その他の互換エディターの中でグラフとして表示します。このページでは、インストールから最初のグラフを表示するまでを説明します。

![エディターに表示したグラフ。下のステータスバーに Speedy Git がある](../../../../assets/manual/getting-started/graph.png)

## インストール

| エディター | インストール元 |
| --- | --- |
| <span class="vscode-icon"></span>VS Code | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=onlineeric.speedy-git-ext) |
| <span class="cursor-icon"></span>Grok Build (Cursor)、<span class="antigravity-icon"></span>Antigravity IDE、Kiro、code-server、Devin Desktop (Windsurf)、その他の互換エディター | [Open VSX Registry](https://open-vsx.org/extension/onlineeric/speedy-git-ext) |

最も簡単な方法は、エディターの **Extensions**（拡張機能）ビューで `Speedy Git` を検索してインストールすることです。Git 本体もコンピューターにインストールされている必要があります。

## グラフを開く

まず Git リポジトリを含むフォルダーを開きます。次に、以下のいずれかを行います。

- `Ctrl+Shift+G` を押します。Mac では `Cmd+Shift+G` です。
- ウィンドウ下部のステータスバーで **Speedy Git** をクリックします。
- Command Palette（コマンドパレット）を開き、**Speedy Git: Show Speedy Git** を実行します。
- **Source Control**（ソース管理）ビューで、リポジトリの横にある稲妻アイコン **Open in Speedy Git**（Speedy Git で開く）をクリックします。

![Source Control ビュー。リポジトリ名の横に稲妻アイコンがある](../../../../assets/manual/getting-started/source-control.png)

グラフはエディターのタブに開きます。すでに開いている場合、最初の三つの方法では最後に使ったグラフに戻ります。稲妻アイコンでは、そのリポジトリのグラフに戻るか、なければ新しく開きます。

:::note
`Ctrl+Shift+G` は、多くのエディターで **Source Control** ビューを開くショートカットでもあります。別のキーにするには、エディターの **Keyboard Shortcuts**（キーボードショートカット）を開いて `Speedy Git` を検索してください。
:::

## 画面の見方

| 部分 | 用途 |
| --- | --- |
| 上部に並ぶボタン | 表示内容を選び、各パネルや設定を開きます。[ツールバー](/ja/manual/toolbar/)を参照してください |
| 各行 | 一つのコミット（commit）です。クリックすると[変更内容](/ja/manual/commit-details/)が表示されます |
| 色付きの線 | ブランチ（branch）の分岐と合流 |
| メッセージの前のバッジ | ブランチ、タグ（tag）、スタッシュ（stash）。アイコンの意味は[ヘルプとニュース](/ja/manual/help-and-news/)で説明しています |
| 先頭の行 **Uncommitted Changes**（未コミットの変更） | まだコミットしていない作業 |

コミット、ブランチ、タグに対する操作のほとんどは、[右クリックメニュー](/ja/manual/right-click-menus/)にあります。

このマニュアルは Speedy Git 6.0.0 について説明しています。新しいバージョンでは、画面が少し異なることがあります。変更点は[変更履歴](/ja/changelog/)をご覧ください。うまく動かない場合は、[トラブルシューティング](/ja/manual/troubleshooting/)をご覧ください。
