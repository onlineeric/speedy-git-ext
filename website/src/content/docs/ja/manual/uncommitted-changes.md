---
title: 未コミットの変更
description: まだコミットしていない変更を確認し、ステージまたは破棄します。
---

ファイルを変更すると、グラフの一番上に **Uncommitted Changes**（未コミットの変更）という行が表示されます。staged（ステージ済み）、modified（変更あり）、untracked（未追跡）のファイル数がわかります。クリックすると、ファイルの一覧が開きます。

![Uncommitted Changes の行と、詳細パネルに表示されたファイル](../../../../assets/manual/uncommitted-changes/overview.png)

パネルには二つの一覧があります。

- **Staged Changes**（ステージ済みの変更）は、次のコミット（commit）に含まれます。
- **Unstaged Changes**（ステージしていない変更）は含まれません。Git がまだ追跡していない新しいファイルもここにあり、**U** と表示されます。

マージ（merge）、リベース（rebase）、チェリーピック（cherry-pick）が途中で止まっている間は、競合したファイルの一覧も表示されます。[競合を解決する](/ja/manual/resolve-conflicts/)をご覧ください。

Speedy Git には、通常のコミットを作成する機能はありません。ファイルをステージ（stage）したら、VS Code の **Source Control**（ソース管理）ビューでメッセージを入力してコミットします。

## 一つのファイルを操作する

ファイル名をクリックすると差分が開きます。名前の後のアイコンでは、次の操作ができます。

| アイコン | 機能 |
| --- | --- |
| **↑ Stage file**（ファイルをステージ） | ファイルを **Staged Changes** に移します |
| **↓ Unstage file**（ステージを取り消す） | 元の一覧に戻します |
| **Discard changes**（変更を破棄、ごみ箱） | 確認の後、ステージしていない変更を破棄します |
| **Copy relative path**（相対パスをコピー） | ファイルのパスをコピーします |
| **Open current version**（現在の版を開く） | ファイルをエディターで開きます |

最後の二つは、ファイルにマウスを合わせると表示されます。

一覧の上の **Stage All**（すべてステージ）と **Unstage All**（すべて取り消す）は、すべてのファイルを移します。その横のアイコンをクリックすると、一覧のすべての差分が一つのエディターで開きます。

## 変更を破棄する

![一つのファイルの変更を破棄する前の確認](../../../../assets/manual/uncommitted-changes/discard.png)

破棄すると、ファイルはステージ済みの版に戻ります。ステージしていない場合は、コミット済みの版に戻ります。未追跡の新しいファイルは削除されます。

:::danger
破棄した変更は Git に残りません。後で必要になりそうな場合は、代わりに[スタッシュ（stash）](/ja/manual/stashes/)を使ってください。
:::

## すべてのファイルを操作する

**Uncommitted Changes** の行を右クリックします。

![Uncommitted Changes の行の右クリックメニュー](../../../../assets/manual/uncommitted-changes/menu.png)

| コマンド | 機能 | Git コマンド |
| --- | --- | --- |
| **Stage All Changes**（すべての変更をステージ） | 新しいファイルも含めて、すべてステージします | `git add -A` |
| **Unstage All Changes**（すべてのステージを取り消す） | ステージ済みの一覧を空にします。ファイルの内容は変わりません | `git reset HEAD` |
| **Select files for...**（ファイルを選択） | 先に[ファイルを選びます](/ja/manual/select-files/) | |
| **Stash Everything…**（すべてスタッシュ） | [すべての変更を退避](/ja/manual/stashes/)します | `git stash push --include-untracked` |
| **Discard All Unstaged Changes**（ステージしていない変更をすべて破棄） | ステージしていないものをすべて破棄します | `git checkout -- . && git clean -fd` |
| **Set as Compare Base**（比較の基準に設定）、**Compare with Base**（基準と比較） | ファイルをほかの項目と[比較](/ja/manual/compare/)します | |
| **Refresh**（更新） | リポジトリ（repository）を読み直します | |

コマンドは、対象がある場合だけ表示されます。

![ステージしていない変更をすべて破棄する前の確認](../../../../assets/manual/uncommitted-changes/discard-all.png)

:::danger
**Discard All**（すべて破棄）は、未追跡のファイルもすべて削除します。Git が無視するファイルは削除されません。
:::
