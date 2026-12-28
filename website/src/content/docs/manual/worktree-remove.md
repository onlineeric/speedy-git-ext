---
title: Remove a worktree
description: Delete a worktree's folder when you are done with it, and its branch if you like.
---

Remove a worktree when its work is finished. The commits on its branch stay in the repository.

![The Remove Worktree dialog](../../../assets/manual/worktree-remove/dialog.png)

1. Click **Worktrees** in the toolbar, then **Remove** on the worktree's row. Or right-click its badge in the graph and choose
   **Remove Worktree…**.
2. Choose the options you need.
3. Click **Remove**.

| Option | When to use it |
| --- | --- |
| **Force remove** | The worktree has uncommitted changes, new files or submodules. Without this option Git refuses |
| **Also delete branch** | You do not need the branch either, for example because it is merged |
| **Force delete branch** | The branch has commits that are not merged, and you want to lose them. It appears when you check **Also delete branch** |

:::danger
- Files that Git ignores, such as `.env`, are deleted with the folder, also without **Force remove**.
- **Force remove** deletes the uncommitted changes in that folder.
- **Force delete branch** can lose commits.
- If the worktree is **detached**, first [create a branch](/manual/branches/#create-a-branch) for commits you made there. They
  belong to no branch, and are lost otherwise.
:::

The dialog runs `git worktree remove <folder>`, with `--force` for **Force remove**, and then `git branch -d` or `-D` for the
branch.

![Removing a worktree together with its branch](../../../assets/manual/worktree-remove/with-branch.png)

If the folder was removed but the branch was not, the dialog stays open. Check **Force delete branch** and click **Delete
Branch**, or click **Close** to keep the branch.

Close the VS Code window that shows the worktree first. Otherwise that window is left with a folder that no longer exists.
