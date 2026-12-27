---
title: Remove a worktree
description: Delete a worktree's folder when you are done with it, and its branch if you like.
---

Remove a worktree when its work is finished. Its commits stay in the repository.

![The Remove Worktree dialog](../../../assets/manual/worktree-remove/dialog.png)

1. Click **Worktrees** in the toolbar, then **Remove** on the worktree's row. Or right-click its badge in the graph and choose
   **Remove Worktree…**.
2. Choose the options you need.
3. Click **Remove**.

| Option | When to use it |
| --- | --- |
| **Force remove** | The worktree has changes that are not committed. Without this option Git refuses |
| **Also delete branch** | You do not need the branch either, for example because it is merged |
| **Force delete branch** | The branch has commits that are not merged, and you want to lose them. It appears when you check **Also delete branch** |

:::danger
**Force remove** deletes the uncommitted changes in that folder. **Force delete branch** can lose commits. Neither can be
undone here.
:::

![Removing a worktree together with its branch](../../../assets/manual/worktree-remove/with-branch.png)

If the folder was removed but the branch was not, the dialog stays open. Check **Force delete branch** and click **Delete
Branch**, or click **Close** to keep the branch.

Close the VS Code window that shows the worktree first. Otherwise that window is left with a folder that no longer exists.
