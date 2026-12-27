---
title: リモートの管理
description: リポジトリのリモートを追加、変更、削除します。
---

リモート（remote）は、リポジトリ（repository）のもう一つのコピーで、通常は GitHub などのサーバーにあります。多くのリポジトリには `origin` という名前のリモートが一つあります。フォーク（fork）を使って作業する場合などには、二つ目が必要です。

![二つのリモートがある Manage Remotes ダイアログ](../../../../assets/manual/manage-remotes/list.png)

ツールバーの **Remote**（リモート）をクリックすると、一覧が開きます。ボタンがない場合は、ツールバーの **View**（表示）または **Help**（ヘルプ）を右クリックし、**Show Remote Button**（リモートボタンを表示）を選びます。

## リモートを追加する

1. **Add Remote...**（リモートを追加）をクリックします。
2. **Name**（名前）と **URL** を入力します。URL は、`git clone` で使うアドレスと同じです。
3. **Add**（追加）をクリックします。

![bob という名前のリモートを追加する](../../../../assets/manual/manage-remotes/add.png)

Speedy Git は新しいリモートからすぐにフェッチ（fetch）し、そのブランチ（branch）が `bob/main` のような名前でグラフに表示されます。表示されない場合は URL を確認し、[Fetch](/ja/manual/fetch/) をクリックして Git のメッセージを見てください。

## アドレスを変更する

1. リモートの横にある **Edit**（編集）をクリックします。
2. **URL** を変更し、**Save**（保存）をクリックします。

![リモートの URL を編集する](../../../../assets/manual/manage-remotes/edit.png)

名前はここでは変更できません。リモートの名前を変えるには、ターミナルで `git remote rename <old> <new>` を使います。

## リモートを削除する

**Remove**（削除）をクリックし、確認します。

![リモートを削除する前の確認](../../../../assets/manual/manage-remotes/remove.png)

グラフから、そのリモートとそのブランチが取り除かれます。ローカルブランチとコミット（commit）は残りますが、そのリモートとの結び付きはなくなります。サーバーには影響しません。

## どのリモートが使われるか

[Push Branch](/ja/manual/push/)（ブランチをプッシュ）ではリモートを選べ、最初は `origin` が選ばれています。[タグ（tag）](/ja/manual/tags/)のコマンドと、ローカルブランチのバッジからの[早送り（fast-forward）](/ja/manual/fast-forward/)は、常に `origin` を使います。`origin` がない場合は、アルファベット順で最初のものが使われます。[Pull Branch](/ja/manual/pull/)（ブランチをプル）は、ブランチの上流（upstream）を使います。
