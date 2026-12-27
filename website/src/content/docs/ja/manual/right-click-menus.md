---
title: 右クリックメニュー
description: Speedy Git の右クリックメニューにあるすべてのコマンド。
---

グラフ内の項目を右クリックすると、その項目に対してできることが表示されます。このページでは、コマンドの場所がわからないときのために、すべてのメニューを一覧にしています。

![コミットの右クリックメニュー](../../../../assets/manual/right-click-menus/commit.png)

メニューには、クリックした項目に使えるコマンドだけが表示されます。たとえば **Amend Last Commit...** は、チェックアウト（checkout）中のコミット（commit）にだけ表示されます。灰色のコマンドは、リベース（rebase）の途中などの理由で、今は使えません。赤いコマンドは、何かを削除する可能性があります。

## コミット

バッジ以外の場所で、コミットの行を右クリックします。

| コマンド | 機能 |
| --- | --- |
| **Checkout this commit**（このコミットをチェックアウト） | ブランチ（branch）を使わずに、ファイルをこのコミットの状態に切り替えます |
| **Amend Last Commit...**（最後のコミットを修正） | 最後のコミットを修正します |
| **Cherry-Pick Commit**（コミットをチェリーピック）または **Cherry-Pick Selected Commits**（選択したコミットをチェリーピック） | コミットを現在のブランチにコピーします。複数のコミットを選択している場合は、すべてコピーします |
| **Merge into Current Branch**（現在のブランチにマージ） | このコミットと、それより前のすべての内容をマージ（merge）します |
| **Create Fixup Commit...**（fixup コミットを作成） | 後でこのコミットにまとめるためのコミットを作成します |
| **Rebase Current Branch onto This Commit**（現在のブランチをこのコミットにリベース） | 現在のブランチを、このコミットから始まるように移動します |
| **Interactive Rebase onto This Commit**（このコミットに対話的リベース） | このコミットより後のコミットを並べ替え、統合、書き換え、削除できます |
| **Revert Commit**（コミットをリバート） | このコミットの変更を取り消す、新しいコミットを作成します |
| **Drop Commit**（コミットを削除） | 現在のブランチからコミットを削除します |
| **Reset Current Branch to Here**（現在のブランチをここにリセット） | 現在のブランチをこのコミットに移動します。**Soft**、**Mixed**、**Hard** から選びます |
| **Set as Compare Base**（比較の基準に設定）と **Compare with Base**（基準と比較） | このコミットを別のコミットと比較します |
| **Compare these commits**（これらのコミットを比較） | 選択したコミットのうち、最も古いものと最も新しいものを比較します |
| **Create Branch Here...**（ここにブランチを作成）と **Create Tag Here...**（ここにタグを作成） | このコミットにブランチまたはタグ（tag）を作成します |
| **Create worktree…**（ワークツリーを作成） | このコミットを専用のフォルダーで開きます |
| **Copy**（コピー） | コミットの完全なハッシュ（hash）、短いハッシュ、メッセージをコピーします |

マージやリバート（revert）が操作を待っている間は、それぞれの **Continue**（続行）と **Abort**（中止）も表示されます。

:::danger
**Reset Current Branch to Here** の **Hard (discard all)**（すべて破棄）を使うと、未コミットの変更が失われます。実行前に確認画面が表示されます。
:::

## ブランチ

ブランチのバッジを右クリックします。最初のグループはブランチに対するコマンドです。その下には、バッジが付いているコミットのコマンドが並びます。

![ブランチの右クリックメニュー](../../../../assets/manual/right-click-menus/branch.png)

| コマンド | 機能 |
| --- | --- |
| **Checkout**（チェックアウト）とブランチ名 | そのブランチに切り替えます |
| **Merge into Current Branch**（現在のブランチにマージ） | このブランチを、現在のブランチにマージします |
| **Rebase Current Branch onto This**（現在のブランチをここにリベース） | 現在のブランチを、このブランチの先端から始まるように移動します |
| **Rename Branch...**（ブランチ名を変更） | ローカルブランチ（local branch）の名前を変更します |
| **Add branch to filter**（ブランチをフィルターに追加）または **Remove branch from filter**（ブランチをフィルターから削除） | 選んだブランチだけを表示します。[ブランチを絞り込む](/ja/manual/filter-branches/)を参照してください |
| **Delete Branch**（ブランチを削除）または **Delete Remote Branch**（リモートブランチを削除） | コンピューター上またはリモート（remote）上のブランチを削除します |
| **Push Branch**（ブランチをプッシュ）と **Pull Branch**（ブランチをプル） | コミットをリモートに送るか、現在のブランチのコミットを取得します |
| **Fast-forward Local Branch from Remote**（リモートからローカルブランチを早送り） | チェックアウトせずにローカルブランチを更新します |
| **Create worktree…**（ワークツリーを作成） | このブランチを専用のフォルダーで開きます |
| **Open Worktree in New Window**（ワークツリーを新しいウィンドウで開く）と **Remove Worktree…**（ワークツリーを削除） | すでにワークツリー（worktree）でチェックアウトされているブランチに使います |
| **Set as Compare Base** と **Compare with Base** | このブランチを別のブランチ、タグ、コミットと比較します |
| **Copy**（コピー） | ブランチ名、またはコミットのハッシュやメッセージをコピーします |

## タグ

![タグの右クリックメニュー](../../../../assets/manual/right-click-menus/tag.png)

タグのメニューには、**Merge into Current Branch**、**Push Tag**（タグをプッシュ）、**Delete Tag**（タグを削除）、**Create worktree…**、二つの比較コマンド、**Copy Tag Name**（タグ名をコピー）と、ブランチと同じコミット用のコマンドがあります。

## スタッシュ

![スタッシュの右クリックメニュー](../../../../assets/manual/right-click-menus/stash.png)

| コマンド | 機能 |
| --- | --- |
| **Apply Stash**（スタッシュを適用） | 変更を元に戻し、スタッシュ（stash）は残します |
| **Pop Stash**（スタッシュを取り出す） | 変更を元に戻し、スタッシュを削除します |
| **Drop Stash**（スタッシュを削除） | 使わずにスタッシュを削除します |
| **Copy Commit Hash**（コミットハッシュをコピー） | スタッシュのハッシュをコピーします |

## 未コミットの変更

![Uncommitted Changes 行の右クリックメニュー](../../../../assets/manual/right-click-menus/uncommitted.png)

| コマンド | 機能 |
| --- | --- |
| **Stage All Changes**（すべての変更をステージ）と **Unstage All Changes**（すべてのステージを解除） | 次のコミットに、すべての変更を含めるか、すべて外します |
| **Select files for...**（ファイルを選んで実行） | 選んだファイルだけをステージ（stage）、ステージ解除、スタッシュ、破棄します |
| **Stash Everything…**（すべてをスタッシュ） | すべての変更を、後で使えるように退避します |
| **Discard All Unstaged Changes**（ステージしていない変更をすべて破棄） | ステージしていない変更をすべて破棄します |
| **Set as Compare Base** と **Compare with Base** | 現在のファイルをコミット、ブランチ、タグと比較します |
| **Refresh**（更新） | リポジトリ（repository）を読み直します |

## ワークツリー

ブランチではなくコミットをチェックアウトしているワークツリーには、専用のバッジが付きます。そのメニューには **Open Worktree in New Window** と **Remove Worktree…** があります。

## 作者、日付、ツールバー

| 右クリックする場所 | コマンド |
| --- | --- |
| **Author**（作者）列の名前 | **Add Author to filter**（作者をフィルターに追加）または **Remove Author from filter**（作者をフィルターから削除） |
| **Commit Date**（コミット日）列の日付 | **Filter from this date**（この日付以降に絞り込む）と **Filter to this date**（この日付以前に絞り込む）。この列は、**View** で有効にするまで表示されません |
| ツールバーのボタン | **Hide Labels**（文字を隠す）または **Show Labels**（文字を表示）。右側のボタンでは **Hide Remote Button**（Remote ボタンを隠す）または **Show Remote Button**（Remote ボタンを表示）も選べます |

フィルターについては[フィルターパネル](/ja/manual/filter-panel/)、ボタンの文字については[ツールバー](/ja/manual/toolbar/#ボタンの文字を隠す)を参照してください。
