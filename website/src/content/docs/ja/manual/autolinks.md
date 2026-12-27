---
title: 自動リンク
description: コミットメッセージ内の Issue 番号やチケット番号をリンクにします。
---

コミット（commit）メッセージに `#42` や `TASK-130` のような Issue やチケットの番号があると、Speedy Git はそれをリンクにできます。クリックすると、ブラウザーでそのページが開きます。

![コミットの一覧でリンクになったチケット番号](../../../../assets/manual/autolinks/links.png)

リンクは、コミットの一覧と[詳細パネル](/ja/manual/commit-details/)で使えます。コミットのツールチップにも一覧が表示されます。

## GitHub と GitLab

リポジトリ（repository）のリモート（remote）が github.com または gitlab.com にある場合、次のリンクは自動で使えます。

| メッセージ内の文字 | GitHub の場合 | GitLab の場合 |
| --- | --- | --- |
| `#123` | Issue またはプルリクエスト（pull request） | Issue |
| `GH-123` | Issue またはプルリクエスト | リンクになりません |
| `!123` | リンクになりません | マージリクエスト（merge request） |
| `owner/repo#123` | 別のリポジトリの同じもの | 別のプロジェクトの Issue。`group/project!123` はそのプロジェクトのマージリクエスト |

リモートが複数ある場合は `upstream`、なければ `origin` が使われます。ほかのサーバーは、リンク先が確実にわからないため、リンクになりません。その場合は自分で規則を追加してください。

これらのリンクをオフにするには、ツールバーの **View**（表示）をクリックし、**AutoLinks**（自動リンク）タブで **GitHub and GitLab references**（GitHub と GitLab の参照）のチェックを外します。

## 自分で追加する

![AutoLinks タブで BUG- の規則を追加する](../../../../assets/manual/autolinks/add.png)

1. ツールバーの **View** をクリックし、**AutoLinks** タブを開きます。
2. **Add autolink**（自動リンクを追加）をクリックします。
3. `BUG-` のように、番号の前の文字を入力します。
4. チケットの URL を、番号の部分を `<num>` にして入力します。例：`https://bugs.example.com/view?id=<num>`
5. **Save**（保存）をクリックします。規則を削除するには、横の **×** をクリックし、もう一度保存します。

| 項目 | 動作 |
| --- | --- |
| **Ignore case**（大文字と小文字を区別しない） | `BUG-` で `bug-7` や `Bug-7` もリンクになります。区別するには、チェックを外します |
| 番号の前に空白がある | 文字を二重引用符で囲みます。`"Bug "` は `Bug 7` をリンクにします |
| 同じ文字に合う規則が二つある | 同じ文字を二度保存することはできません。自分の規則は GitHub や GitLab より優先されます |
| バッククォートで囲まれた文字 | コードなので、リンクになりません |

規則は `speedyGit.autolinks.custom` という設定に保存されます。GitLens の `gitlens.autolinks` と同じ形式なので、そこから一覧をコピーできます。番号に英字と数字の両方を使うチケットの場合は、この設定で規則に `"alphanumeric": true` を加えることもできます。
