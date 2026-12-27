---
title: Filter submodules
description: Switch the graph between a repository and its submodules.
---

A submodule is a repository inside another repository, with a history of its own. The second dropdown in the toolbar
switches the graph between the main repository, called the parent, and its submodules.

![The parent repository and its two submodules](../../../assets/manual/filter-submodules/list.png)

## Look at a submodule

1. Click the second dropdown. The parent is first, marked **(parent)**.
2. Type part of a name to shorten the list, if it is long.
3. Click a submodule.

The graph shows the submodule's own commits and branches. Everything you do now, such as a checkout or a fetch, happens in
the submodule and not in the parent.

![The graph of a submodule](../../../assets/manual/filter-submodules/submodule.png)

To go back, open the dropdown again and choose the name marked **(parent)**.

:::note
Switching clears the filters, the search and the comparison.
:::

## If the dropdown is missing

The dropdown appears only when the repository has at least one submodule that is ready to use. After cloning a repository,
its submodules can still be empty folders. Run this in a terminal to download them, then click **Refresh**:

```bash
git submodule update --init
```

## A changed submodule in the parent

The parent only remembers which commit of the submodule it uses. In [Commit details](/manual/commit-details/), a changed
submodule therefore has a **SUB** mark, and its diff shows one commit hash replaced by another.
