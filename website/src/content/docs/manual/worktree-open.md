---
title: Open a worktree
description: See all worktrees of a repository, and open one in its own window.
---

Click **Worktrees** in the toolbar to see every folder of this repository.

![The Worktrees panel above the graph](../../../assets/manual/worktree-open/panel.png)

Each row shows the branch, the commit and the folder. **detached** instead of a branch name means that a commit is checked
out without a branch.

| Mark | Meaning |
| --- | --- |
| **MAIN WORKTREE** | The folder where the repository was cloned or created |
| **YOU ARE HERE** | The folder that this graph shows |
| **STALE** | The folder is gone. See [Prune worktrees](/manual/worktree-prune/) |

| Button | What it does |
| --- | --- |
| **Open** | Opens the folder in a new VS Code window |
| **Reveal** | Shows the folder in your computer's file manager |
| **Remove** | [Removes](/manual/worktree-remove/) the worktree. The main worktree and the one you are in cannot be removed |

## Open one from the graph

A branch that is checked out in a worktree, other than the main one, has an outline and the **Worktrees** icon at the end of
its badge. Right-click the badge and choose
**Open Worktree in New Window**.

![Open Worktree in New Window in a branch's right-click menu](../../../assets/manual/worktree-open/menu.png)

A worktree without a branch has a badge of its own, with **detached** and the name of its folder. Right-click it for the same commands.

You can also choose a worktree in the [repository list](/manual/filter-repositories/) to see it in this graph, if it is part
of your workspace.
