---
title: Select files
description: Stage, unstage, discard or stash only the files you choose.
---

Use this dialog when a change belongs to some of your files, but not all of them.

![Two chosen files, ready to be staged](../../../assets/manual/select-files/stage.png)

## Choose files and an action

1. Right-click the **Uncommitted Changes** row and choose **Select files for...**.
2. Check the files. The box next to **Staged** or **Unstaged** checks the whole list.
3. Choose an action. Each one shows the Git command that it will run.
4. Click the button at the bottom. It names the action and counts the files, such as **Stage (2)**.

| Action | Works on | What it does |
| --- | --- | --- |
| **Stage** | Unstaged files | Adds them to your next commit |
| **Unstage** | Staged files | Takes them out of your next commit |
| **Discard** | Unstaged files | Throws away their changes, and deletes untracked files. You are asked once more |
| **Stash with message** | All files | Puts them away in a new [stash](/manual/stashes/) |

An action is gray when none of the checked files fits it. The dialog stays open, so you can go on with other files. Click
**Close** when you are done.

The two icons next to each list switch between a list and a folder tree. In the tree you can check a whole folder.

## Stash only some files

![The stash action with a message](../../../assets/manual/select-files/stash.png)

Choose **Stash with message** and type a message, or leave it empty for an automatic one. The other files stay as they are.

If you have renamed a file, use [Stash Everything…](/manual/stashes/#create-a-stash) instead. Git cannot stash a staged
rename together with only some files.

:::caution
Discard changed files and new files (marked **U**) in two separate steps. In version 5.27.2, discarding both together deletes
the new files but leaves the changes in the others.
:::

:::danger
Git keeps no copy of discarded changes.
:::
