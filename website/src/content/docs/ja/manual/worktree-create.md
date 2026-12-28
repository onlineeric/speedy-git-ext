---
title: ワークツリーを作成する
description: 二つのブランチを、それぞれのフォルダーで同時に扱います。
---

ワークツリー（worktree）は、同じリポジトリ（repository）のもう一つのフォルダーで、別のブランチ（branch）をチェックアウト（checkout）したものです。作業途中のファイルに触れずに、別のフォルダーで不具合を修正できます。

![Create Worktree ダイアログ](../../../../assets/manual/worktree-create/new-branch.png)

## 作成する

1. コミット（commit）、またはブランチやタグ（tag）のバッジを右クリックし、**Create worktree…**（ワークツリーを作成）を選びます。
2. 新しいフォルダーでチェックアウトするものを選びます。
3. フォルダーを確認し、必要に応じて変更します。
4. **Create Worktree**（ワークツリーを作成）をクリックします。ワークツリーが新しい VS Code ウィンドウで開きます。

![コミットの右クリックメニューにある Create worktree…](../../../../assets/manual/worktree-create/menu.png)

## チェックアウトするものを選ぶ

| 選択肢 | 動作 |
| --- | --- |
| **Use existing branch**（既存のブランチを使う） | クリックしたローカル（local）ブランチをチェックアウトします。ローカルブランチの場合だけ選べます |
| **Create a new branch**（新しいブランチを作成） | そこから始まるブランチを作成します。下に新しい名前を入力します |
| **Detached HEAD at**（切り離された HEAD）と名前 | ブランチを使わずにコミットをチェックアウトします。古い版を見るときに便利です |

一つのブランチは、一つのワークツリーでしかチェックアウトできません。すでに別のワークツリーで開いている場合は **Use existing branch** が灰色になります。**Open the worktree in new window**（新しいウィンドウでワークツリーを開く）をクリックすると、そのワークツリーが開きます。メインのフォルダーでチェックアウト中のブランチも、Git が拒否します。代わりに **Create a new branch** を選んでください。

## フォルダーを選ぶ

ワークツリーは、最初は `my-app.worktrees` のような、リポジトリの隣のフォルダーに作成されます。ブランチ名にスラッシュがある場合は、二つのフォルダーから選べます。

| 選択肢 | `feature/checkout-flow` のフォルダー |
| --- | --- |
| **Nested path**（階層のあるパス） | `my-app.worktrees/feature/checkout-flow` |
| **Flatten path**（一階層のパス） | `my-app.worktrees/feature-checkout-flow` |

![既存のブランチと一階層のフォルダー](../../../../assets/manual/worktree-create/existing-branch.png)

提案されたフォルダーがすでにある場合は、名前に数字が付きます。まだ存在しないフォルダーのパスを、自分で入力することもできます。ブランチ名やチェックアウトするものを変更すると、入力したパスは置き換えられます。

実行されるのは `git worktree add` です。ダイアログにコマンド全体が表示されます。

選択を次回も使うには、**Use Flatten path by default**（一階層のパスを標準にする）または **Use Nested path by default**（階層のあるパスを標準にする）をクリックします。このリンクは、選択が保存済みの設定と異なる場合だけ表示されます。別の場所に作成するには、[設定](/ja/manual/all-settings/)で `speedyGit.worktree.basePath` を変更します。

## .env ファイルをコピーする

新しいワークツリーには、Git が管理しているファイルしかありません。**Copy git ignored .env\* files into the new worktree**（Git が無視する .env\* ファイルを新しいワークツリーにコピー）にチェックを入れると、`.env` や `.env.local` などのローカル設定も持ち込めます。コピーされるのは、リポジトリの一番上の階層にあるファイルだけです。ない場合は灰色になります。パッケージは、新しいフォルダーで自分でインストールしてください。
