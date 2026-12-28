---
title: Commit details
description: See who made a commit, why, and what it changed.
---

The details panel shows everything about one commit: its message, author, signature and changed files. From here
you can open each change as a diff.

![The details panel below the graph](../../../assets/manual/commit-details/overview.png)

## Open and close the panel

1. Click a commit in the graph.
2. Press `↑` or `↓` to move to the commit above or below.
3. Press `Esc`, or click **×** in the panel, to close it.

Click **Move** to place the panel on the right of the graph or below it. Drag the panel's edge to resize it. Speedy
Git remembers both.

![The details panel on the right of the graph](../../../assets/manual/commit-details/right.png)

## Read the commit information

![Hash, parent, author, date, message and signature](../../../assets/manual/commit-details/information.png)

| Row | What it shows |
| --- | --- |
| **Hash** | The commit's full hash. Click it to copy it |
| **Parent** | The commit before this one. A merge has two or more |
| **Child** | The commits made directly on top of this one, if any are loaded |
| **Author** | Who wrote the change. Hold the mouse over the name to see the email address |
| **Date** | When the change was written |
| **Committer** | Who created the commit. Shown only when it is someone other than the author |

Below these rows is the rest of the commit message. References such as `#123` or a ticket number are links when
[automatic links](/manual/autolinks/) are set up for them.

### Go to a parent or child

Click the target icon next to a hash to jump to that commit. Click the hash itself to copy it.

![A merge commit with two parents and three children](../../../assets/manual/commit-details/merge.png)

A note appears when some children may be missing, for example because a date filter is on.

### Check the signature

| Label | Meaning |
| --- | --- |
| **Verified** | The signature is valid, and you trust the signer |
| **Bad Signature** | The signature does not match the commit. Do not trust it |
| **Signed, …** | The commit is signed, but Git on your computer cannot confirm it. The label says why |
| **No signature** | The commit is not signed |

Click the **ⓘ** icon to read how signatures are checked, or see [Signatures](/manual/signatures/).

## See what changed

![The list of changed files, with icons on the file under the mouse](../../../assets/manual/commit-details/files-list.png)

Click a file name to open its diff. For a deleted file, the last version opens instead.
To edit the file, click **Open File** at the top right of the diff.

The letter before each file tells you what happened to it: **M** modified, **A** added, **D** deleted, **R** renamed,
**C** copied, **U** untracked. The numbers after the name count added and removed lines. A **SUB** mark means a
submodule, where the diff only shows which commit it points to.

Hold the mouse over a file to see more icons, from left to right:

| Icon | What it does |
| --- | --- |
| **Copy relative path** | Copies the file's path inside the repository |
| **Open file at this commit** | Opens the whole file as it was in this commit |
| **Open current version** | Opens the file as it is now, so you can edit it |

### Switch between list and tree

The two icons above the files switch between **List view** and **Tree view**. In the tree, click a folder to open or
close it.

![The same files in tree view](../../../assets/manual/commit-details/files-tree.png)

### Open all changes at once

Click **Open Changes**, the last icon above the files. All diffs of the commit open together in one tab.

![All changes of a commit in one tab](../../../assets/manual/commit-details/open-changes.png)

## See your uncommitted changes

Click **Uncommitted Changes** at the top of the graph. The panel then groups your files into **Staged Changes** and
**Unstaged Changes**. During a merge, rebase or cherry-pick, files with conflicts are listed first.

![Staged and unstaged files](../../../assets/manual/commit-details/uncommitted.png)

| Control | What it does |
| --- | --- |
| **Stage file** (up arrow) | Adds the file to the next commit |
| **Unstage file** (down arrow) | Takes the file out of the next commit. Your changes stay |
| **Discard changes** (bin) | Throws away the unstaged changes to the file |
| **Stage All** and **Unstage All** | Do the same for every file in the group |

:::danger
**Discard changes** cannot be undone. For an untracked file or folder, it deletes the file or the untracked
files in the folder. Speedy Git asks you to confirm and shows the Git command first.
:::

For more ways to prepare a commit, see [Uncommitted changes](/manual/uncommitted-changes/).

## See what is in a stash

Click a [stash](/manual/stashes/) to see its changes. New files that were stashed are listed separately, under **Untracked Files**.
