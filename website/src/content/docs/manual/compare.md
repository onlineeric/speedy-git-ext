---
title: Compare
description: See the differences between any two commits, branches, tags or your own files.
---

Compare shows which files differ between two points in your history: two branches, a tag and a commit, or your
uncommitted files and any of them.

![The changes on a branch since it left main](../../../assets/manual/compare/result.png)

## Compare two points

1. Click **Compare** in the toolbar.
2. Open the **Base** list and choose where to start, for example `main`. Type part of a name to shorten the list.
3. Open the **Target** list and choose what to compare it with.
4. Click **Compare**.

The changed files appear in the details panel. Click a file to open its diff, or click **Open Changes** above the files to
see them all in one tab. In the graph, a **B** marks the base and a **T** marks the target.

![The list of what you can compare](../../../assets/manual/compare/list.png)

Besides branches and tags, the lists offer:

| Item | What it is |
| --- | --- |
| **Working Tree** | Your files as they are now, with your uncommitted changes. New files that Git does not track yet are not included. The result updates by itself when you save a file |
| **HEAD** | The commit you have checked out |
| Items marked **recent** | What you compared before |
| Anything else you type | A hash or an expression that Git understands, such as `HEAD~3` |

## Choose 2-dot or 3-dot

| Choice | What it shows |
| --- | --- |
| **2-dot** | Every difference between the base and the target |
| **3-dot** | Only what the target changed since the two split. A pull request shows the same |

Speedy Git starts with **3-dot** for two branches or tags, and with **2-dot** for everything else. **3-dot** is not available
for **Working Tree**. If the two have no common ancestor, you get the **2-dot** result and a note says so.

![Base, Target, and the choice between 2-dot and 3-dot](../../../assets/manual/compare/panel.png)

The arrows between the lists swap the two sides. **Reset** clears the panel and the result.

## Compare from the graph

1. Right-click a commit, branch, tag or **Uncommitted Changes**, and choose **Set as Compare Base**.
2. Right-click another one and choose **Compare with Base**.

![Compare with Base in a branch's right-click menu](../../../assets/manual/compare/menu.png)

You can also select several commits with `Ctrl` or `Shift`, right-click one of them and choose **Compare these commits**. This
compares the oldest with the newest.

Stashes cannot be compared.
