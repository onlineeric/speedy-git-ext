---
title: Copy
description: Copy hashes, messages, names, file paths and Git commands.
---

You can copy most of what you see in Speedy Git, to paste into a terminal, a chat or a pull request.

![The Copy submenu of a branch](../../../assets/manual/copy/menu.png)

## From the right-click menu

Right-click a commit, branch or tag and open **Copy** at the bottom of the menu.

| Command | What it copies |
| --- | --- |
| **Copy Commit Hash** | The full hash, 40 characters |
| **Copy Short Hash** | The short hash, as shown in the graph |
| **Copy Commit Message** | The first line of the message |
| **Copy Branch Name** or **Copy Tag Name** | The name. A remote branch includes its remote, such as `origin/main` |

A stash has one command, **Copy Commit Hash**.

## From the details panel

Click a commit to open its [details](/manual/commit-details/).

- Click the hash of the commit, a parent or a child to copy it in full.
- Hold the mouse over a file and click **Copy relative path** to copy where the file is inside the repository.
- To copy the rest of the message, select the text and press `Ctrl+C` (`Cmd+C` on a Mac).

## The Git command of a dialog

Most dialogs that change something show a **Command preview**. It is the Git command that will run with the options you chose.
Click **Copy** next to it to run the command yourself or to share it.

![The command preview in the Merge Branch dialog](../../../assets/manual/copy/command.png)
