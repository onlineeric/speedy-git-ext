---
title: View settings
description: Choose the columns of the graph, and how long Git commands may run.
---

The **View** button in the toolbar opens the settings that you may want to change while you look at the graph. You can also click the
gear in the header of the **Author** column. The gear disappears once you [sign in to GitHub](/manual/avatars/#sign-in-to-github).

![The View tab of the Settings dialog](../../../assets/manual/view-settings/view.png)

## Columns

| To | Do this |
| --- | --- |
| Show or hide a column | Use the checkbox beside it |
| Move a column | Drag the handle at its left |
| Change the width | In the graph, drag the edge of the column's header. Double-click the edge to fit the contents |
| Undo all width changes | Click **Reset column widths to defaults** |

**Graph** is always shown, and always first. **Author Date** is when a change was first written. **Commit Date** is when the commit was
created, for example by a later rebase.

The **Signature** column checks every commit that it shows. This can keep the computer busy in a large repository, so show it only when
you need it. See [Signatures](/manual/signatures/).

Speedy Git remembers the columns for each repository.

The right side of this tab is about author pictures. See [Avatars](/manual/avatars/). The **AutoLinks** tab is described in
[Autolinks](/manual/autolinks/).

## Git command timeout

![The Git tab with a change that is not saved yet](../../../assets/manual/view-settings/git.png)

Speedy Git stops any Git command that runs longer than 60 seconds. If you have a very large repository, or hooks that take long, raise the
number on the **Git** tab. The smallest value is 15. With `0`, commands are never stopped, but one that hangs then runs until you reload
the window.

## Save your changes

Checkboxes work at once. Text and numbers on the **AutoLinks** and **Git** tabs need to be saved:

- A dot on a tab, and a line at the bottom, show what is not saved yet.
- **Save** and **Save and Close** keep the changes. **Discard and Close** forgets them.
- Until then, `Esc` and a click outside do not close the dialog.

For everything else that you can change, see [All settings](/manual/all-settings/).
