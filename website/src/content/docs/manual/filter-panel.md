---
title: Filter panel
description: Show only the commits of certain authors, dates or messages.
---

The Filter panel answers questions such as "what did I do last week?". It hides the commits that do not match, and keeps
the lines between the rest.

![The Filter panel under the toolbar](../../../assets/manual/filter-panel/panel.png)

Click **Filter** in the toolbar to open or close it. Closing the panel does not turn the filters off: the button is
yellow while a branch, author or date filter is on. A message filter alone does not change its color.

| Row | What it filters by |
| --- | --- |
| **Branches** | The branches you chose. Click **×** on one to remove it. You add them in [Filter branches](/manual/filter-branches/) |
| **Authors** | The people who wrote the commits |
| **Commit date** | When the commits were created |
| **Message** | Text in the first line of the message, or the start of a hash |

A commit must match every row. Click **Reset All** to clear all of them, including the branches.

## Filter by author

1. Open the **Authors** list.
2. Type part of a name or an email address to shorten the list.
3. Click one or more people. Commits by any of them are shown.

![The list of authors](../../../assets/manual/filter-panel/authors.png)

Click **Me** to add yourself. It uses the email address in your Git settings, `user.email`, and is not available when that
is not set.

![The commits of one author, with dashed lines across hidden commits](../../../assets/manual/filter-panel/one-author.png)

A dashed line means that commits between two rows are hidden.

You can also right-click a name in the **Author** column and choose **Add Author to filter**.

![The right-click menu of an author's name](../../../assets/manual/filter-panel/author-menu.png)

## Filter by date

Fill in **From**, **To** or both. Pick a day and a time in the calendar, or type them, for example `2026-12-24` or
`2026-12-24 09:30`. Without a time, **From** starts at the beginning of that day and **To** ends at the end of it.

![Choosing a date and time](../../../assets/manual/filter-panel/date.png)

This is the commit date, not the author date. The two differ when a commit was rebased, amended or cherry-picked later.

To filter from a row, first show the **Commit Date** column under **View** in the toolbar. Then right-click a date in it
and choose **Filter from this date** or **Filter to this date**.

## Filter by message

Type part of the first line of a message. Capital and small letters are treated the same. To find a commit by its hash,
type at least the first four characters.

To find commits without hiding the others, use **Search** in the toolbar instead.

## Keep branches and tags in sight

Filtering by author or message also hides the commits at the ends of your branches. Tick **Always show badged commits** to
keep every commit that has a branch, tag or HEAD badge.

![Commits kept for their badges, shown dimmed](../../../assets/manual/filter-panel/badged.png)

These commits are dimmed, so that you can still tell which ones match. **Opacity** sets how strongly they show: 60% or 40%. Speedy Git remembers
both choices. They have no effect on the branch and date filters.

## Commits shown in spite of the filter

When you jump to a commit that the filters hide, for example with **HEAD** in the toolbar, it appears dimmed. The panel
then counts these as **revealed commits**. Click **Hide** to hide them again, or change a filter.
