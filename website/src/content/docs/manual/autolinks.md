---
title: Autolinks
description: Turn issue numbers and ticket keys in commit messages into links.
---

When a commit message mentions an issue or a ticket, such as `#42` or `TASK-130`, Speedy Git can turn it into a link. Click it to open the
page in your browser.

![Ticket numbers shown as links in the commit list](../../../assets/manual/autolinks/links.png)

Links work in the commit list and in the [details panel](/manual/commit-details/). The tooltip of a commit lists them too.

## GitHub and GitLab

These links work by themselves when the repository's remote is on github.com or gitlab.com.

| In the message | On GitHub | On GitLab |
| --- | --- | --- |
| `#123` | Issue or pull request | Issue |
| `GH-123` | Issue or pull request | Not linked |
| `!123` | Not linked | Merge request |
| `owner/repo#123` | The same in another repository | An issue in another project. `group/project!123` is a merge request there |

If there are several remotes, Speedy Git uses `upstream`, and otherwise `origin`. It adds no links for other servers, because it cannot
know where they should go. For those, add your own.

To turn these links off, click **View** in the toolbar, open the **AutoLinks** tab and clear **GitHub and GitLab references**.

## Add your own

![Adding a rule for BUG- on the AutoLinks tab](../../../assets/manual/autolinks/add.png)

1. Click **View** in the toolbar and open the **AutoLinks** tab.
2. Click **Add autolink**.
3. Type the text before the number, such as `BUG-`.
4. Type the address of a ticket, with `<num>` in place of the number, such as `https://bugs.example.com/view?id=<num>`.
5. Click **Save**. To remove a rule, click **×** beside it and save again.

| Detail | How it works |
| --- | --- |
| **Ignore case** | `BUG-` also links `bug-7` and `Bug-7`. Clear it to match only the same capitals |
| A space before the number | Put the text in double quotes: `"Bug "` links `Bug 7` |
| Two rules for the same text | You cannot save the same prefix twice. Your own rules come before GitHub and GitLab |
| Text in backticks | Never linked, because it is code |

The rules are stored in the setting `speedyGit.autolinks.custom`. It has the same format as GitLens's `gitlens.autolinks`, so you can copy a
list from there. In that setting you can also add `"alphanumeric": true` to a rule, for tickets that use letters as well as digits.
