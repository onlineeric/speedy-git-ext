---
title: 签名
description: 确认 commit 真正的作者，以及签名无法验证的原因。
---

经过签名的 commit（提交）能证明是谁创建的，而且之后没有人改过。Speedy Git 使用你电脑上的 Git 和你信任的密钥检查签名，不会询问 GitHub 或任何其他服务器。

![图形右侧的 Signature 列](../../../../assets/manual/signatures/column.png)

## 显示 Signature 列

1. 点击工具栏的 **View**（视图）。
2. 勾选 **Signature**（签名），然后关闭对话框。

在图形中，列名称显示为 **Sig**。列会为每个 commit 显示一个图标：

| 图标 | 意思 |
| --- | --- |
| 绿色 | 已验证：签名有效，而且你信任签名者 |
| 红色 | 签名错误：与 commit 不符 |
| 黄色 | 已签名，但你电脑上的 Git 无法确认 |
| 转动的圆圈 | 正在检查 |
| 空白 | 未签名 |

:::note
签名检查在后台运行，在大型仓库（repository）中可能使用大量 CPU。如果电脑变慢，请隐藏该列。
:::

实际颜色取决于编辑器的主题。

## 查看单个签名

单击 commit。[详细信息面板](/zh-cn/manual/commit-details/)会显示检查结果、签名类型是 **GPG** 还是 **SSH**，以及已知的签名者和密钥。

![使用不在允许列表中的密钥签名的 commit](../../../../assets/manual/signatures/unknown.png)

| 标记 | 该怎么做 |
| --- | --- |
| **Verified**（已验证） | 无需处理，可以信任这个 commit |
| **Bad Signature**（签名错误） | 请勿信任。commit 可能在签名后遭到更改 |
| **Signed, signer not in your allowedSignersFile**（签名者不在允许列表中） | 将签名者的 SSH 密钥加入你的允许签名者文件 |
| **Signed, signer's public key not in your keyring**（没有签名者的公钥） | 导入签名者的 GPG 密钥 |
| **Signed, signer's public key not trusted**（不信任签名者的公钥） | 告诉 GPG 你信任这个密钥 |
| **Signed, expired or revoked**（已过期或已吊销） | 签名或密钥已失效，请询问签名者 |
| **Signed, not verified locally**（未在本地验证） | Git 无法判断。如果是 SSH，通常是没有设置允许签名者文件 |
| **No signature**（没有签名） | commit 未签名 |

## 验证 SSH 签名

Git 需要一个文件，列出你信任哪些人的密钥。每个人一行，包含电子邮件地址和公钥：

```text
alice@example.com ssh-ed25519 AAAA…
```

然后告诉 Git 文件的位置：

```bash
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
```

## 验证 GPG 签名

导入签名者的公钥，再设置信任程度：

```bash
gpg --import alice.gpg
gpg --edit-key alice@example.com trust
```

点击签名旁或列标题中的 **ⓘ** 图标，可在编辑器中打开更详细的说明。

## 为什么结果可能与 GitHub 不同

GitHub 信任用户上传到账号的密钥，你的电脑只信任你加入的密钥。因此，在你加入密钥之前，同一个 commit 可能在 GitHub 上是 **Verified**，在 Speedy Git 中则不是。
