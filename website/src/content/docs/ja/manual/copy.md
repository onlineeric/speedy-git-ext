---
title: コピー
description: ハッシュ、メッセージ、名前、ファイルのパス、Git コマンドをコピーします。
---

Speedy Git に表示される内容のほとんどはコピーでき、ターミナル、チャット、プルリクエスト（pull request）に貼り付けられます。

![ブランチの Copy サブメニュー](../../../../assets/manual/copy/menu.png)

## 右クリックメニューからコピーする

コミット（commit）、ブランチ（branch）、タグ（tag）を右クリックし、メニューの一番下の **Copy**（コピー）を開きます。

| コマンド | コピーされる内容 |
| --- | --- |
| **Copy Commit Hash**（コミットハッシュをコピー） | 40 文字の完全なハッシュ（hash） |
| **Copy Short Hash**（短いハッシュをコピー） | グラフに表示されている短いハッシュ |
| **Copy Commit Message**（コミットメッセージをコピー） | メッセージの 1 行目 |
| **Copy Branch Name**（ブランチ名をコピー）または **Copy Tag Name**（タグ名をコピー） | 名前。リモートブランチ（remote branch）では、`origin/main` のようにリモート名も含まれます |

スタッシュ（stash）のコマンドは **Copy Commit Hash** だけです。

## 詳細パネルからコピーする

コミットをクリックして[詳細](/ja/manual/commit-details/)を開きます。

- コミット、親、子のハッシュをクリックすると、完全なハッシュがコピーされます。
- ファイルにマウスを合わせて **Copy relative path**（相対パスをコピー）をクリックすると、リポジトリ（repository）内でのファイルの場所がコピーされます。
- メッセージの残りの部分は、文字を選択して `Ctrl+C`（Mac では `Cmd+C`）を押すとコピーできます。

## ダイアログの Git コマンド

変更を行うダイアログのほとんどに **Command preview**（コマンドのプレビュー）が表示されます。選んだオプションで実行される Git コマンドです。横の **Copy** をクリックすると、自分で実行したり、共有したりできます。

![Merge Branch ダイアログのコマンドのプレビュー](../../../../assets/manual/copy/command.png)
