---
title: Filter repositories
description: Switch the graph to another repository in the open folder.
---

When the folder you opened contains several Git repositories, the first dropdown in the toolbar chooses which one the
graph shows.

![The list of repositories](../../../assets/manual/filter-repositories/list.png)

## Switch to another repository

1. Click the first dropdown. It shows the name of the current repository.
2. Type part of a name to shorten the list, if it is long.
3. Click a repository.

The graph now shows that repository, and the editor tab takes its name.

![The graph after switching to another repository](../../../assets/manual/filter-repositories/switched.png)

To use the keyboard, press `Tab` in the text box, move with `↑` and `↓`, and press `Enter`.

:::note
Switching clears the branch, author, date and message filters, the search and the comparison, because they belong to the
previous repository.
:::

## If the dropdown is missing

The dropdown appears only when there are at least two repositories. Speedy Git shows the ones your editor has found, which
are also listed in the **Source Control** view. If one is missing there:

- Open its folder in the editor, or add it with **File > Add Folder to Workspace...**.
- If it is deeper inside the open folder, raise the editor setting `git.repositoryScanMaxDepth`.

Your editor can also list submodules as repositories. Choosing one here shows it by itself. To move between a repository
and its submodules, use the [second dropdown](/manual/filter-submodules/).

## See two repositories at once

Each graph tab has its own repository. Click **New Tab** in the toolbar and choose another repository there. See
[Multiple graph tabs](/manual/graph-tabs/).
