---
title: Support
description: Where to ask for help with Speedy Git, and answers to common problems.
---

Questions, bug reports and feature requests all go to
[GitHub Issues](https://github.com/onlineeric/speedy-git-ext/issues). Search there first, because someone may
already have asked. To open a new issue you need a free GitHub account.

## Report a bug

Include these details, so that the problem can be found faster:

- The Speedy Git version. It is at the bottom of the **Help** dialog, which opens from the toolbar.
- Your editor and its version, such as VS Code or Cursor.
- Your operating system.
- The steps that lead to the problem.

:::caution
Issues are public. Before you post a screenshot or a log, remove private repository names, branch names,
addresses and code.
:::

## Common problems

### Some commits are missing

The graph is probably filtered. Look at the branch list at the left of the toolbar: it says **All Branches** when
every branch is shown. A yellow **Filter** button means that a branch, author or date
filter is on. See [Filter panel](/manual/filter-panel/).

### The Fetch button is disabled

Either the repository has no remote, or a fetch is already running. Hold the mouse over the button to see which.
To add a remote, click **Remote**.

### A Git command stops after a minute

Speedy Git stops any Git command that takes longer than 60 seconds. For a very large repository or a slow
commit hook, open **View** in the toolbar, choose the **Git** tab and raise **Git command timeout**. A value of 0
turns the limit off.

### Avatars show initials

Speedy Git shows initials when it finds no picture for the author's email address. Pictures from GitHub need an
`origin` remote on github.com, and new ones appear gradually in the background.
