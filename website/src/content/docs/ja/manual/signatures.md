---
title: 署名
description: コミットを本当に作成した人と、署名を検証できない理由を確認します。
---

署名されたコミット（commit）は、誰が作成したか、その後に変更されていないかを証明します。Speedy Git は、お使いのコンピューターの Git と、信頼している鍵だけを使って署名を確認します。GitHub などのサーバーには問い合わせません。

![グラフの右にある Signature 列](../../../../assets/manual/signatures/column.png)

## Signature 列を表示する

1. ツールバーの **View**（表示）をクリックします。
2. **Signature**（署名）にチェックを入れて、ダイアログを閉じます。

グラフでの列名は **Sig** です。コミットごとにアイコンが一つ表示されます。

| アイコン | 意味 |
| --- | --- |
| 緑 | 検証済み。信頼している人による有効な署名です |
| 赤 | 不正な署名。コミットと一致しません |
| 黄 | 署名されていますが、お使いの Git では確認できません |
| 回転する円 | 確認中です |
| 空白 | 署名されていません |

:::note
署名の確認はバックグラウンドで行われます。大きなリポジトリ（repository）では CPU の負荷が高くなることがあります。動作が遅くなる場合は、列を非表示にしてください。
:::

実際の色は、エディターのテーマによって決まります。

## 一つの署名を確認する

コミットをクリックします。[詳細パネル](/ja/manual/commit-details/)に、確認の結果、**GPG** と **SSH** のどちらの署名か、わかる場合は署名者と鍵が表示されます。

![許可された署名者の一覧にない鍵で署名されたコミット](../../../../assets/manual/signatures/unknown.png)

| 表示 | 対処 |
| --- | --- |
| **Verified**（検証済み） | 対処は不要です。コミットを信頼できます |
| **Bad Signature**（不正な署名） | 信頼しないでください。署名後に変更された可能性があります |
| **Signed, signer not in your allowedSignersFile**（署名者が許可リストにない） | 署名者の SSH 鍵を、許可された署名者のファイルに追加します |
| **Signed, signer's public key not in your keyring**（署名者の公開鍵がない） | 署名者の GPG 鍵をインポートします |
| **Signed, signer's public key not trusted**（署名者の公開鍵を信頼していない） | その鍵を信頼することを GPG に設定します |
| **Signed, expired or revoked**（期限切れまたは失効） | 署名または鍵が無効になっています。署名者に確認してください |
| **Signed, not verified locally**（ローカルで未検証） | Git が判定できませんでした。SSH の場合は、許可された署名者のファイルが設定されていないことがほとんどです |
| **No signature**（署名なし） | コミットは署名されていません |

## SSH 署名を検証する

Git には、誰の鍵を信頼するかを記したファイルが必要です。一人につき 1 行、メールアドレスと公開鍵を書きます。

```text
alice@example.com ssh-ed25519 AAAA…
```

次に、ファイルの場所を Git に設定します。

```bash
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
```

## GPG 署名を検証する

署名者の公開鍵をインポートし、信頼の度合いを設定します。

```bash
gpg --import alice.gpg
gpg --edit-key alice@example.com trust
```

署名の横や列の見出しにある **ⓘ** アイコンをクリックすると、詳しい説明がエディター内で開きます。

## GitHub と結果が違う理由

GitHub は、利用者がアカウントに登録した鍵を信頼します。お使いのコンピューターは、自分で追加した鍵だけを信頼します。そのため、鍵を追加するまでは、GitHub で **Verified** のコミットが Speedy Git ではそうならないことがあります。
