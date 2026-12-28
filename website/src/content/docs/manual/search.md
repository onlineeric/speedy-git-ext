---
title: Search
description: Find commits by message, author, hash, branch or tag.
---

Search marks the commits that match your words and jumps between them. Unlike a
[filter](/manual/filter-panel/), it does not hide the other commits.

![Two commits that contain both words](../../../assets/manual/search/words.png)

## Find a commit

1. Click **Search** in the toolbar, or press `Ctrl+F` (`Cmd+F` on a Mac).
2. Type one or more words. Matching commits are highlighted, and a count such as **1 of 2** appears.
3. Click **Next (F3)** or **Prev (Shift+F3)** to jump between them and open their details.
   The keys work too.
4. Click **Close (Esc)** or press `Esc` in the search box when you are done.

## What search looks at

| Part | What matches |
| --- | --- |
| Message | The first line |
| Author | The name or email address |
| Hash | The start of the hash, at least 4 characters |
| Branches, tags and stashes | The names in the badges |

Every word must appear somewhere on the commit, in any order and in any part. For example, `alice newsletter` finds the
commits by Alice about the newsletter. Capital letters make no difference.

To find words next to each other, put them in quotes: `"address form"`.

![A search for an exact phrase](../../../assets/manual/search/phrase.png)

## If a commit is not found

- Search only looks at the commits that are loaded. The panel says how many, for example **No results in 1000 loaded
  commits**. Scroll down to load more.
- Commits that a filter hides are not searched.
- Tags or remote branches that are hidden in the settings do not match.
