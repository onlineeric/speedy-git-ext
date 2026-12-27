---
title: プライバシー
description: Speedy Git 拡張機能とこの Web サイトが収集する情報と、その停止方法。
---

## 拡張機能

### 利用統計

Speedy Git は、エラーを見つけ、改善点を決めるために、匿名の利用統計を収集します。含まれる情報は次のとおりです。

- 使われた機能、成功したかどうか、標準のエラーコード
- 操作にかかった時間。コミット（commit）の数は、おおまかな範囲だけ
- エディター、OS、Speedy Git のバージョン
- Speedy Git の一部の設定で選ばれている値
- VS Code が提供する、匿名のマシン識別子とセッション識別子

次の情報は決して含まれません。

- リポジトリ（repository）やワークスペースの名前とパス、リモートのアドレス
- ブランチ（branch）、タグ（tag）、スタッシュ（stash）、ワークツリー（worktree）の名前
- コミットのハッシュ（hash）、メッセージ、変更内容
- 作者の名前、メールアドレス、画像
- ファイル名、Git の設定、Git の出力
- 検索文字列など、入力した内容

**停止するには、** 設定で `speedyGit.telemetry.enabled` をオフにするか、エディター全体のテレメトリをオフにします。どちらか一方で、すべての収集がすぐに止まります。

**送信内容を確認するには、** 出力チャンネル **Speedy Git Telemetry** を開きます。すべてのイベントが記録されます。[telemetry.json](https://github.com/onlineeric/speedy-git-ext/blob/main/telemetry.json) には、送信される可能性のあるすべてのイベントが載っています。

### ほかのサービスとの接続

| サービス | タイミング | 送信される情報 |
| --- | --- | --- |
| お使いの Git リモート（remote） | フェッチ（fetch）、プル（pull）、プッシュ（push）をしたとき。グラフを開いたときや戻ったときは、バックグラウンドで | Git 自体が送る情報 |
| GitHub | 作者の画像を探すとき（`origin` が github.com にある場合） | リポジトリの名前と、その作者のコミットのハッシュ |
| Gravatar | GitHub からまだ得られていない作者の画像を探すとき | 作者のメールアドレスの MD5 ハッシュ |

`speedyGit.avatars.enabled` をオフにすると、画像は表示されません。GitHub や Gravatar への問い合わせも行われません。

GitHub へのサインインは任意です。Speedy Git は、作者の画像を探すためだけに使います。

## この Web サイト

この Web サイトには、解析用のコード、広告、フォームはありません。選んだテーマは、お使いのブラウザーに保存されます。

サイトは Cloudflare でホストされています。ページを届けるために、Cloudflare は IP アドレスなどの技術的な情報を処理します。私たちに提供されるのは訪問者の統計の合計だけで、個人に関する情報は含まれません。[Cloudflare のプライバシーポリシー](https://www.cloudflare.com/privacypolicy/)を参照してください。

## 質問

[GitHub Issues](https://github.com/onlineeric/speedy-git-ext/issues) で質問してください。Issue は公開されるため、個人情報は書かないでください。
