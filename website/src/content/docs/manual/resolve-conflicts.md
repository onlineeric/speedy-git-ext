---
title: Resolve conflicts
description: Finish or abort a merge, rebase, cherry-pick or revert that stopped.
---

A conflict happens when two commits change the same lines and Git cannot choose. Git stops in the middle and waits for you. You can
fix the files and continue, or go back to where you were.

![A rebase that stopped, with the conflicting file in the details panel](../../../assets/manual/resolve-conflicts/rebase.png)

## Fix the files

1. Open VS Code's **Source Control** view. The files with conflicts are under **Merge Changes**.
2. Open each file, and choose what to keep. VS Code marks both versions, and shows buttons to accept one or both.
3. Save the file and stage it with **+** in the **Source Control** view. Staging tells Git that the conflict is solved.
4. Continue, as described below.

During a merge, rebase or cherry-pick, the files are also listed when you click **Uncommitted Changes** in the graph. The row is missing if you have no changes other than the
conflicts. During a rebase, the yellow bar names them too.

## Continue or abort

| What stopped | Continue | Go back to where you were |
| --- | --- | --- |
| [Rebase](/manual/rebase/), [interactive rebase](/manual/interactive-rebase/) or [drop](/manual/drop/) | **Continue Rebase** in the yellow bar | **Abort** in the yellow bar |
| [Cherry-pick](/manual/cherry-pick/) | **Continue Cherry-Pick** in the yellow bar | **Abort** in the yellow bar |
| [Merge](/manual/merge/) or [pull](/manual/pull/) | Right-click any commit, then **Continue Merge** | Right-click any commit, then **Abort Merge** |
| [Revert](/manual/revert/) | Right-click any commit, then **Continue Revert** | Right-click any commit, then **Abort Revert** |

![Continue Merge and Abort Merge in a commit's right-click menu](../../../assets/manual/resolve-conflicts/merge.png)

A rebase, or a cherry-pick of several commits, can stop more than once. Fix the files and continue each time.

A rebase also stops when a commit has nothing left to change. The yellow bar then says that the commit became empty. Click **Continue
Rebase** to leave it out.

After a merge with **--squash**, or a cherry-pick with **Stage changes only**, the commands above are missing or do not work. Fix the
files, stage them and commit in the **Source Control** view.

## Why other commands are gray

While something is waiting, Speedy Git disables commands that could make a mess, such as another merge or rebase. Continue or abort first.
