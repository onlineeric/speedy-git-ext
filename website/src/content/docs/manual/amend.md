---
title: Amend the last commit
description: Fix the message of your last commit, or add files you forgot.
---

Use this right after a commit, when you see a typing mistake in the message or a file that is missing.

![The Amend Last Commit dialog](../../../assets/manual/amend/dialog.png)

1. To add changes, [stage](/manual/uncommitted-changes/) the files first.
2. Right-click the commit you have checked out and choose **Amend Last Commit...**.
3. Edit the message.
4. Check **Include 1 staged file in this commit** if you want to add your staged files. Without it, they stay staged.
5. Click **Amend Commit**.

Only the last commit can be amended. To correct an older one, create a [fixup commit](/manual/fixup/) or use an
[interactive rebase](/manual/interactive-rebase/).

## When the commit is already on a remote

:::caution
Amending replaces the commit with a new one. If you have pushed it, your branch and the remote no longer agree until you force
push. Do not do this on a branch that other people use.
:::

The dialog warns you. Check **Force Push after amended** to push right away. This uses `--force-with-lease`, which refuses if
somebody else has pushed in the meantime. If it is not clear which remote the branch belongs to, the dialog asks you to use
[Push](/manual/push/) afterwards.

## Good to know

- A signed commit gets a new signature if you sign commits. Otherwise the new commit has no signature.
- If your repository runs hooks when you commit, this can take a while. **Cancel wait** stops the waiting, but not the hooks.
- If a hook refuses the commit, the dialog stays open with your message.
