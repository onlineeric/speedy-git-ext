---
title: Revert
description: Undo a commit with a new commit, without rewriting history.
---

Reverting creates a new commit that does the opposite of an old one. The history stays as it is, so this is the safe way to
undo a commit that other people already have.

![The Revert Commit dialog](../../../assets/manual/revert/dialog.png)

## Revert a commit

1. Right-click the commit and choose **Revert Commit**.
2. Choose a mode.
3. Click **Revert**.

| Mode | What it does |
| --- | --- |
| **Commit now** | Creates the commit at once, with Git's usual message |
| **Stage only** | Puts the opposite changes in your staged files, so you can edit them and commit yourself |
| **Edit message** | Lets you change the message first |

![Editing the message of a revert](../../../assets/manual/revert/message.png)

**Commit now** and **Edit message** need an empty staged list. Commit or unstage your files first.

After **Stage only**, other commands can be gray until you commit. To throw the revert away, right-click a commit and choose **Abort
Revert**. Speedy Git remembers the mode until you close the graph.

## Revert a merge

Choose which parent to go back to. Usually that is **Parent 1**, the branch the merge was made into. **Revert** is gray until
you choose.

![Choosing the mainline parent of a merge](../../../assets/manual/revert/merge.png)

:::note
After you revert a merge, Git still treats the merged branch as merged. If you want its changes back later, revert the revert.
:::

If the changes no longer fit, Git stops and asks you to [resolve the conflicts](/manual/resolve-conflicts/).

To take back a commit that only you have, [Drop](/manual/drop/) or [Reset](/manual/reset/) leaves a cleaner history.
