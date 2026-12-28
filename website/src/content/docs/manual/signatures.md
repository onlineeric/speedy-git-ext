---
title: Signatures
description: Check who really made a commit, and why a signature may not be verified.
---

A signed commit proves who made it and that nobody has changed it since. Speedy Git checks signatures with Git on your
computer and the keys that you trust. It does not ask GitHub or any other server.

![The Signature column, at the right of the graph](../../../assets/manual/signatures/column.png)

## Show the Signature column

1. Click **View** in the toolbar.
2. Check **Signature**, then close the dialog.

In the graph, the column's header is **Sig**. It shows one icon per commit:

| Icon | Meaning |
| --- | --- |
| Green | Verified: a valid signature from someone you trust |
| Red | Bad signature: it does not match the commit |
| Yellow | Signed, but Git on your computer cannot confirm it |
| Turning circle | Still being checked |
| Empty | Not signed |

:::note
Checking signatures runs in the background and can use a lot of processor time in a large repository. Hide the column if
your computer becomes slow.
:::

The colors come from your editor's theme.

## Read one signature

Click a commit. The [details panel](/manual/commit-details/) shows the result, whether it is a **GPG** or **SSH** signature,
and the signer and key if they are known.

![A commit signed with a key that is not in the list of allowed signers](../../../assets/manual/signatures/unknown.png)

| Label | What to do |
| --- | --- |
| **Verified** | Nothing. You can trust the commit |
| **Bad Signature** | Do not trust it. The commit may have been changed after it was signed |
| **Signed, signer not in your allowedSignersFile** | Add the signer's SSH key to your file of allowed signers |
| **Signed, signer's public key not in your keyring** | Import the signer's GPG key |
| **Signed, signer's public key not trusted** | Tell GPG that you trust the key |
| **Signed, expired or revoked** | The signature or its key is no longer valid. Ask the signer |
| **Signed, not verified locally** | Git could not decide. For SSH, usually no file of allowed signers is set |
| **No signature** | The commit is not signed |

## Verify SSH signatures

Git needs a file that lists whose keys you trust. Add one line for each person, with an email address and a public key:

```text
alice@example.com ssh-ed25519 AAAA…
```

Then tell Git where the file is:

```bash
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
```

## Verify GPG signatures

Import the signer's public key, then set how much you trust it:

```bash
gpg --import alice.gpg
gpg --edit-key alice@example.com trust
```

The **ⓘ** icon next to a signature, and in the column's header, opens a longer guide inside your editor.

## Why GitHub may disagree

GitHub trusts the keys that people upload to their accounts. Your computer trusts only the keys that you added. A commit can
therefore be **Verified** on GitHub and not in Speedy Git until you add the key.
