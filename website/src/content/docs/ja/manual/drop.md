---
title: コミットを削除する
description: ブランチの途中にあるコミットを一つ取り除きます。
---

削除（drop）は、現在のブランチ（branch）からコミット（commit）とその変更を取り除き、後のコミットは残します。

![Drop Commit ダイアログ](../../../../assets/manual/drop/dialog.png)

1. 先に変更を[コミット](/ja/manual/uncommitted-changes/)または[スタッシュ（stash）](/ja/manual/stashes/)します。変更中のファイルがあると、Git はコミットを削除できません。
2. コミットを右クリックし、**Drop Commit**（コミットを削除）を選びます。
3. もう一度 **Drop Commit** をクリックして確定します。

![コミットの右クリックメニューにある Drop Commit](../../../../assets/manual/drop/menu.png)

:::caution
履歴が書き換わります。削除したコミットより後のコミットは、すべて新しいハッシュ（hash）になります。コミットがリモート（remote）にある場合はその旨が表示され、後で強制プッシュ（force push）が必要です。ほかの人も使うブランチでは、[リバート（revert）](/ja/manual/revert/)のほうが適しています。
:::

**Drop Commit** は、一つずつ取り除けるコミットだけに表示されます。現在のブランチのコミットで、ブランチの先端までの間にマージ（merge）がないものです。マージそのものと、リポジトリ（repository）の最初のコミットは削除できません。

後のコミットが、取り除いた変更を必要とする場合、Git は停止し、[競合の解決](/ja/manual/resolve-conflicts/)を求めます。中止して元の状態に戻すこともできます。

複数のコミットを一度に取り除くには、[対話的リベース（interactive rebase）](/ja/manual/interactive-rebase/)を使います。間違えて削除した場合は、[コミットを取り戻す](/ja/manual/reset/#コミットを取り戻す)をご覧ください。
