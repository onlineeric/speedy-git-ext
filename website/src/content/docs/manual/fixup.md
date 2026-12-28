---
title: Fixup commits
description: Correct an older commit in two steps, without editing history right away.
---

A fixup commit says "this belongs to that older commit". You create it now, and a later [rebase](/manual/rebase/) combines the
two. This is useful while your work is being reviewed: reviewers see each correction, and the final history is clean.

![The Create Fixup Commit dialog](../../../assets/manual/fixup/dialog.png)

## Create one

1. [Stage](/manual/uncommitted-changes/) the changes that correct the older commit.
2. Right-click that older commit and choose **Create Fixup Commit...**.
3. Choose a kind and what to include.
4. Click **Create Commit**.

![Create Fixup Commit... in a commit's right-click menu](../../../assets/manual/fixup/menu.png)

| Kind | Changes | Message of the older commit | Git option |
| --- | --- | --- | --- |
| **Fixup** | Adds yours | Stays the same | `--fixup` |
| **Squash** | Adds yours | Combined with this commit's message. You can add your own text | `--squash` |
| **Amend** | Adds yours | Replaced by the message you type | `--fixup=amend:` |
| **Reword** | None | Replaced by the message you type | `--fixup=reword:` |

**Amend** and **Reword** need Git 2.32 or later.

| Include | What goes into the commit |
| --- | --- |
| **Staged changes only** | The files you have staged |
| **All tracked changes** | Every change in files that Git already knows |

New, untracked files are never included. Stage them first.

If nothing is staged, **All tracked changes** is already chosen, so check that you want them all. If nothing has changed at all, only
**Amend** and **Reword** can be used.

![Replacing only the message of an older commit](../../../assets/manual/fixup/reword.png)

The new commit appears at the top of your branch. Its message starts with `fixup!`, `squash!` or `amend!`, followed by the first
line of the older commit. Do not change that line: Git uses it to find the older commit.

## Combine them

Start a [rebase](/manual/rebase/) or an [interactive rebase](/manual/interactive-rebase/) from a commit **before** the older one.
Speedy Git finds the fixup commits and checks **Autosquash** for you.

:::caution
The rebase rewrites history. If you have pushed the branch, you need to force push afterwards.
:::

If the older commit is not part of your current branch, the dialog warns you, because no rebase of this branch can combine them.
