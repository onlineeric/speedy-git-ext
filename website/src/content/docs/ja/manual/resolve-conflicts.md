---
title: 競合を解決する
description: 途中で止まったマージ、リベース、チェリーピック、リバートを、完了または中止します。
---

二つのコミット（commit）が同じ行を変更していて、Git がどちらかを選べないときに、競合が起こります。Git は途中で止まって待ちます。何も失われず、いつでも元の状態に戻せます。

![途中で止まったリベースと、詳細パネルに表示された競合ファイル](../../../../assets/manual/resolve-conflicts/rebase.png)

## ファイルを直す

1. VS Code の **Source Control**（ソース管理）ビューを開きます。競合したファイルは **Merge Changes**（変更のマージ）の下にあります。
2. ファイルを一つずつ開き、残す内容を選びます。VS Code は両方の版に印を付け、一方または両方を採用するボタンを表示します。
3. ファイルを保存し、**Source Control** ビューの **+** でステージ（stage）します。ステージすると、競合が解決したことが Git に伝わります。
4. 次の説明に従って続行します。

グラフの **Uncommitted Changes**（未コミットの変更）をクリックしても、競合したファイルが表示されます。競合以外に変更がない場合、この行は表示されません。リベース（rebase）中は、黄色いバーにもファイル名が表示されます。

## 続行または中止する

| 止まった操作 | 続行する | 元の状態に戻す |
| --- | --- | --- |
| [リベース](/ja/manual/rebase/)、[対話的リベース（interactive rebase）](/ja/manual/interactive-rebase/)、[削除（drop）](/ja/manual/drop/) | 黄色いバーの **Continue Rebase**（リベースを続行） | 黄色いバーの **Abort**（中止） |
| [チェリーピック（cherry-pick）](/ja/manual/cherry-pick/) | 黄色いバーの **Continue Cherry-Pick**（チェリーピックを続行） | 黄色いバーの **Abort** |
| [マージ（merge）](/ja/manual/merge/)、[プル（pull）](/ja/manual/pull/) | コミットを右クリックし、**Continue Merge**（マージを続行） | コミットを右クリックし、**Abort Merge**（マージを中止） |
| [リバート（revert）](/ja/manual/revert/) | コミットを右クリックし、**Continue Revert**（リバートを続行） | コミットを右クリックし、**Abort Revert**（リバートを中止） |

![コミットの右クリックメニューにある Continue Merge と Abort Merge](../../../../assets/manual/resolve-conflicts/merge.png)

リベースは複数のコミットを書き直すため、何度か止まることがあります。そのたびにファイルを直して続行します。

**Stage only**（ステージのみ）や **--squash** など、コミットしないオプションを選んだ場合は、続行のコマンドがないことがあります。ファイルを直してステージし、**Source Control** ビューでコミットしてください。

## ほかのコマンドが灰色になる理由

操作が待機している間、Speedy Git は、別のマージやリベースのように混乱を招くコマンドを使えなくします。先に続行または中止してください。
