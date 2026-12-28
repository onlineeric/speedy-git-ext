---
title: 簽章
description: 確認 commit 真正的作者，以及簽章無法驗證的原因。
---

經過簽章的 commit（提交）能證明是誰建立的，而且之後沒有人改過。Speedy Git 使用你電腦上的 Git 和你信任的金鑰檢查簽章，不會詢問 GitHub 或任何伺服器。

![圖形右側的 Signature 欄位](../../../../assets/manual/signatures/column.png)

## 顯示 Signature 欄位

1. 按工具列的 **View**（檢視）。
2. 勾選 **Signature**（簽章），然後關閉對話框。

在圖形中，欄位名稱顯示為 **Sig**。欄位會為每個 commit 顯示一個圖示：

| 圖示 | 意思 |
| --- | --- |
| 綠色 | 已驗證：簽章有效，而且你信任簽署者 |
| 紅色 | 簽章錯誤：與 commit 不符 |
| 黃色 | 已簽署，但你電腦上的 Git 無法確認 |
| 轉動的圓圈 | 正在檢查 |
| 空白 | 未簽章 |

:::note
簽章檢查在背景執行，在大型儲存庫（repository）中可能使用大量 CPU。如果電腦變慢，請隱藏這個欄位。
:::

實際顏色取決於編輯器的佈景主題。

## 查看單一簽章

按一下 commit。[詳細資料面板](/zh-tw/manual/commit-details/)會顯示檢查結果、簽章類型是 **GPG** 還是 **SSH**，以及已知的簽署者和金鑰。

![使用不在允許清單中的金鑰簽署的 commit](../../../../assets/manual/signatures/unknown.png)

| 標示 | 該怎麼做 |
| --- | --- |
| **Verified**（已驗證） | 不需處理，可以信任這個 commit |
| **Bad Signature**（簽章錯誤） | 請勿信任。commit 可能在簽章後遭到更改 |
| **Signed, signer not in your allowedSignersFile**（簽署者不在允許清單中） | 將簽署者的 SSH 金鑰加入你的允許簽署者檔案 |
| **Signed, signer's public key not in your keyring**（沒有簽署者的公開金鑰） | 匯入簽署者的 GPG 金鑰 |
| **Signed, signer's public key not trusted**（不信任簽署者的公開金鑰） | 告訴 GPG 你信任這個金鑰 |
| **Signed, expired or revoked**（已過期或撤銷） | 簽章或金鑰已失效，請詢問簽署者 |
| **Signed, not verified locally**（未在本機驗證） | Git 無法判斷。如果是 SSH，通常是沒有設定允許簽署者檔案 |
| **No signature**（沒有簽章） | commit 未簽章 |

## 驗證 SSH 簽章

Git 需要一個檔案，列出你信任哪些人的金鑰。每個人一行，包含電子郵件地址和公開金鑰：

```text
alice@example.com ssh-ed25519 AAAA…
```

然後告訴 Git 檔案的位置：

```bash
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
```

## 驗證 GPG 簽章

匯入簽署者的公開金鑰，再設定信任程度：

```bash
gpg --import alice.gpg
gpg --edit-key alice@example.com trust
```

按簽章旁或欄位標題中的 **ⓘ** 圖示，可在編輯器中開啟更詳細的說明。

## 為什麼結果可能與 GitHub 不同

GitHub 信任使用者上傳到帳號的金鑰，你的電腦只信任你加入的金鑰。因此，在你加入金鑰之前，同一個 commit 可能在 GitHub 上是 **Verified**，在 Speedy Git 中則不是。
