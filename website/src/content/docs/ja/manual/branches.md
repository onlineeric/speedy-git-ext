---
title: ブランチ
description: ブランチを作成、名前変更、削除します。
---

ブランチ（branch）は、名前の付いた作業の流れです。このページでは、ブランチそのものの操作を説明します。切り替え方は[チェックアウト（checkout）](/ja/manual/checkout/)をご覧ください。

![ブランチの右クリックメニュー](../../../../assets/manual/branches/menu.png)

## ブランチを作成する

1. ブランチを始めるコミット（commit）を右クリックし、**Create Branch Here...**（ここにブランチを作成）を選びます。
2. 名前を入力します。使えない文字などがあると、理由が表示されます。
3. すぐに作業を始めるには、**Checkout this branch after creating**（作成後にこのブランチをチェックアウト）にチェックを入れます。
4. **Create Branch**（ブランチを作成）をクリックします。

![Create Branch ダイアログ](../../../../assets/manual/branches/create.png)

新しいブランチは、[プッシュ（push）](/ja/manual/push/)するまでお使いのコンピューターにしかありません。VS Code の `git.branchPrefix` 設定を使っている場合は、名前がその文字列で始まります。

## ブランチの名前を変更する

ローカル（local）ブランチのバッジを右クリックし、**Rename Branch...**（ブランチの名前を変更）を選んで、新しい名前を入力して **OK** をクリックします。

![Rename Branch ダイアログ](../../../../assets/manual/branches/rename.png)

変わるのは、お使いのコンピューターのブランチだけです。リモート（remote）のブランチは古い名前のままです。

## ブランチを削除する

1. ローカルブランチのバッジを右クリックし、**Delete Branch**（ブランチを削除）を選びます。現在のブランチは削除できません。
2. リモートのブランチも削除する場合は、**Also delete remote branch**（リモートブランチも削除）にチェックを入れます。
3. **Delete**（削除）をクリックします。

![Delete Branch ダイアログ](../../../../assets/manual/branches/delete.png)

マージ（merge）されていないコミットがある場合、Git は削除を拒否します。このとき Speedy Git は、強制的に削除するかどうかを確認します。

![Force Delete Branch ダイアログ](../../../../assets/manual/branches/force-delete.png)

:::danger
**Force Delete**（強制削除）を実行すると、このブランチにしかないコミットが失われることがあります。
:::

リモートのブランチだけを削除するには、`origin/feature/wishlist` のようなリモートのバッジを右クリックし、**Delete Remote Branch**（リモートブランチを削除）を選びます。そのリモートを使うすべての人に影響します。先にツールバーの **Fetch**（フェッチ）をクリックし、ほかの人がプッシュしたコミットがないか確認してください。

ダイアログを開いている間に、お使いのリポジトリ（repository）でブランチが動いた場合、Speedy Git は何も削除しません。もう一度内容を確認できます。

## ブランチでできるほかの操作

- [マージ](/ja/manual/merge/)する、またはその上に[リベース（rebase）](/ja/manual/rebase/)する
- [プッシュ](/ja/manual/push/)、[プル（pull）](/ja/manual/pull/)、[早送り（fast-forward）](/ja/manual/fast-forward/)する
- グラフに[そのブランチだけを表示](/ja/manual/filter-branches/)する
- [専用のフォルダーで開く](/ja/manual/worktree-create/)
- 別のブランチと[比較](/ja/manual/compare/)する
