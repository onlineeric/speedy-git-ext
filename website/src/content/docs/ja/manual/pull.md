---
title: プル
description: リモートの最新のコミットを、チェックアウト中のブランチに取り込みます。
---

プル（pull）は、新しいコミット（commit）をフェッチ（fetch）し、チェックアウト（checkout）中のブランチ（branch）に加えます。ファイルも変わります。

| 前 | 後 |
| --- | --- |
| ![origin/main が main より二つ進んでいる](../../../../assets/manual/pull/before.png) | ![main と origin/main が同じコミットにある](../../../../assets/manual/pull/after.png) |

## 現在のブランチをプルする

1. 変更が妨げにならないよう、先に[コミット](/ja/manual/uncommitted-changes/)または[スタッシュ（stash）](/ja/manual/stashes/)します。
2. チェックアウト中のブランチのバッジを右クリックし、**Pull Branch**（ブランチをプル）を選びます。ダイアログは出ず、すぐに始まります。

![現在のブランチのメニューにある Pull Branch](../../../../assets/manual/pull/menu.png)

Speedy Git は `git pull` を実行します。Git は、ブランチの*上流*（upstream）、つまり結び付けられたリモート（remote）ブランチからプルします。上流がない場合、Git は追跡情報がない（no tracking information）と表示します。**--set-upstream / -u**（上流を設定）にチェックを入れて一度[プッシュ（push）](/ja/manual/push/)すると、結び付けられます。

プルできるのは、チェックアウト中のブランチだけです。ほかのブランチには[早送り（fast-forward）](/ja/manual/fast-forward/)を使います。

## 両方に新しいコミットがある場合

Git は、マージ（merge）とリベース（rebase）のどちらを使うかを知る必要があります。まだ選んでいない場合は、「Need to specify how to reconcile divergent branches」（分かれたブランチの扱い方を指定してください）と表示して止まります。ターミナルで一度だけ設定します。

```bash
git config --global pull.rebase false   # merge
git config --global pull.rebase true    # rebase
```

設定を変えずに、リモートブランチのバッジから[マージ](/ja/manual/merge/)や[リベース](/ja/manual/rebase/)を使うこともできます。どちらも、先に新しいコミットを確認できます。

両方で同じ行が変更されている場合は、[競合の解決](/ja/manual/resolve-conflicts/)が必要です。
