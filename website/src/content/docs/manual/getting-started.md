---
title: Getting started
description: Install Speedy Git and open your first graph.
---

Speedy Git shows the history of a Git repository as a graph inside VS Code, Grok Build (Cursor) and other
compatible editors. This page takes you from installing it to seeing your first graph.

![A graph in the editor, with Speedy Git in the status bar at the bottom](../../../assets/manual/getting-started/graph.png)

## Install

| Editor | Install from |
| --- | --- |
| <span class="vscode-icon"></span>VS Code | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=onlineeric.speedy-git-ext) |
| <span class="cursor-icon"></span>Grok Build (Cursor), <span class="antigravity-icon"></span>Antigravity IDE, Kiro, code-server, Devin Desktop (Windsurf) and other compatible editors | [Open VSX Registry](https://open-vsx.org/extension/onlineeric/speedy-git-ext) |

The easiest way is to open the **Extensions** view in your editor and search for `Speedy Git`. Git itself must be installed on
your computer.

## Open a graph

First open a folder that contains a Git repository. Then do one of these:

- Press `Ctrl+Shift+G`, or `Cmd+Shift+G` on a Mac.
- Click **Speedy Git** in the status bar at the bottom of the window.
- Open the Command Palette and run **Speedy Git: Show Speedy Git**.
- Click the lightning icon, **Open in Speedy Git**, next to a repository in the **Source Control** view.

![The Source Control view, with the lightning icon next to the repository's name](../../../assets/manual/getting-started/source-control.png)

The graph opens in an editor tab. If one is already open, the first three ways return you to the graph you used last.
The lightning icon returns you to a graph of that repository, or opens a new one.

:::note
`Ctrl+Shift+G` is also the shortcut that many editors use for the **Source Control** view. To choose another one, open
**Keyboard Shortcuts** in your editor and search for `Speedy Git`.
:::

## Find your way around

| Part | What it is for |
| --- | --- |
| The row of buttons at the top | Choosing what to show, and reaching every panel and setting. See [Toolbar](/manual/toolbar/) |
| Each row | One commit. Click it to see [what it changed](/manual/commit-details/) |
| The colored lines | How branches split and merge |
| The badges before a message | Branches, tags and stashes. [Help and News](/manual/help-and-news/) explains their icons |
| **Uncommitted Changes**, the first row | Your work that is not committed yet |

Almost everything you can do with a commit, a branch or a tag is in its [right-click menu](/manual/right-click-menus/).

This manual describes Speedy Git 6.0.0. A newer version may look slightly different; the [changelog](/changelog/) lists what changed.
If something does not work, see [Troubleshooting](/manual/troubleshooting/).
