---
title: リベース
description: 自分のコミットを、別のブランチやコミットの上に移します。
---

リベース（rebase）は、現在のブランチ（branch）のコミット（commit）を、別のブランチの上に書き直します。今日作業を始めたかのように、履歴が一直線になります。

| 前 | 後 |
| --- | --- |
| ![main の最新の三つのコミットが古いコミットから始まっている](../../../../assets/manual/rebase/before.png) | ![同じ三つのコミットが wishlist のコミットの後に続いている](../../../../assets/manual/rebase/after.png) |

1. 先に変更を[コミット](/ja/manual/uncommitted-changes/)または[スタッシュ（stash）](/ja/manual/stashes/)します。変更中のファイルがあると、Git はリベースできません。
2. 土台にしたいブランチのバッジを右クリックし、**Rebase Current Branch onto This**（現在のブランチをこの上にリベース）を選びます。コミットの場合は、その行を右クリックし、**Rebase Current Branch onto This Commit**（現在のブランチをこのコミットの上にリベース）を選びます。
3. 必要に応じてオプションを選び、**Rebase**（リベース）をクリックします。

![Rebase Current Branch ダイアログ](../../../../assets/manual/rebase/dialog.png)

| オプション | 機能 |
| --- | --- |
| **Ignore Date**（日付を無視） | リベースしたコミットの日時を現在にします。選ばない場合、作者日は変わりません |
| **Autosquash fixup/squash commits**（fixup/squash コミットを自動でまとめる） | [fixup コミット](/ja/manual/fixup/)を、直す対象のコミットとまとめます。該当するコミットがあると、自動でチェックが入ります |

:::caution
リベースしたコミットは、すべて新しいハッシュ（hash）になります。プッシュ（push）済みのブランチでは、後で強制プッシュ（force push）が必要です。ほかの人が作業しているブランチはリベースしないでください。
:::

fixup コミットが適用されないという警告が出た場合、直す対象のコミットがリベースの範囲に含まれていません。もっと前のコミットの上にリベースしてください。

マージ（merge）コミットは残りません。通常のコミットだけが書き直されます。

コミットが新しい場所に合わない場合、Git は停止し、[競合の解決](/ja/manual/resolve-conflicts/)を求めます。中止して元の状態に戻すこともできます。

ダイアログを開いている間に、現在のブランチまたは土台のブランチが動いた場合、リベースは始まらず、その旨が表示されます。

途中でコミットを変更、結合、削除するには、[対話的リベース（interactive rebase）](/ja/manual/interactive-rebase/)を使います。
