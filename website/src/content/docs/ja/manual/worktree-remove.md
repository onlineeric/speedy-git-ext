---
title: ワークツリーを削除する
description: 作業が終わったワークツリーのフォルダーを削除します。ブランチも一緒に削除できます。
---

作業が終わったら、ワークツリー（worktree）を削除できます。ブランチ（branch）のコミット（commit）はリポジトリ（repository）に残ります。

![Remove Worktree ダイアログ](../../../../assets/manual/worktree-remove/dialog.png)

1. ツールバーの **Worktrees**（ワークツリー）をクリックし、対象の行の **Remove**（削除）をクリックします。または、グラフのバッジを右クリックし、**Remove Worktree…**（ワークツリーを削除）を選びます。
2. 必要なオプションを選びます。
3. **Remove** をクリックします。

| オプション | 使う場面 |
| --- | --- |
| **Force remove**（強制的に削除） | コミットしていない変更、新しいファイル、サブモジュール（submodule）がある場合。チェックがないと Git は拒否します |
| **Also delete branch**（ブランチも削除） | マージ（merge）済みなど、ブランチも不要な場合 |
| **Force delete branch**（ブランチを強制的に削除） | マージしていないコミットを失ってもよい場合。**Also delete branch** にチェックを入れると表示されます |

:::danger
- `.env` など Git が無視するファイルは、**Force remove** を使わなくてもフォルダーと一緒に削除されます。
- **Force remove** は、フォルダーの未コミットの変更を削除します。
- **Force delete branch** を使うと、コミットが失われることがあります。
- ワークツリーが **detached**（切り離し）の場合は、そこで作成したコミットのために、先に[ブランチを作成](/ja/manual/branches/#ブランチを作成する)してください。どのブランチにも属さないため、そのままでは失われます。
:::

実行されるのは `git worktree remove <フォルダー>` です。**Force remove** では `--force` が付きます。続いて `git branch -d` または `-D` でブランチを削除します。

![ワークツリーとブランチを一緒に削除する](../../../../assets/manual/worktree-remove/with-branch.png)

フォルダーは削除されたのにブランチが残った場合、ダイアログは開いたままになります。**Force delete branch** にチェックを入れて **Delete Branch**（ブランチを削除）をクリックするか、**Close**（閉じる）をクリックしてブランチを残します。

先に、そのワークツリーを表示している VS Code ウィンドウを閉じてください。閉じないと、存在しないフォルダーを開いたままになります。
