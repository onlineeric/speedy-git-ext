---
title: Avatars
description: Where the pictures of authors come from, and how to get more of them.
---

Speedy Git shows a small picture beside each author. When it finds none, it shows the author's initials on a color.

## Where the pictures come from

1. **GitHub**, if the repository has a remote called `origin` on github.com. Speedy Git asks GitHub which account made one of the author's
   commits, so the commit must be pushed.
2. **Gravatar**, for authors without a GitHub picture, also while Speedy Git is still waiting for GitHub. Speedy Git sends a hash of the email address, not the address itself.

Pictures appear gradually, about one each second, so that loading the graph never waits for them. Speedy Git keeps the answers and uses
them in all your repositories.

The [privacy page](/privacy/) lists what is sent to whom.

## Sign in to GitHub

You do not need to sign in. But without it, GitHub answers only 60 questions an hour, shared by everyone on your network. If you see many
initials, or the message **GitHub lookup limit reached**, signing in raises the limit to 5,000 an hour, just for you.

1. Click **View** in the toolbar, or the gear in the header of the **Author** column.
2. Under **Avatars**, click **Allow avatar lookup**.
3. Your browser opens GitHub. Allow the access, and return to your editor.

GitHub asks for access to private repositories, because the same question must work there too. Speedy Git uses the sign-in only to find
author pictures.

To stop, click **Remove token** in the same place. To take back the permission completely, use the **Accounts** menu of your editor.

## Keep pictures up to date

| Setting | What it does |
| --- | --- |
| **Refresh avatars every** … **days** | How long an answer is kept before Speedy Git asks again. The default is 30 days |
| **Clear all cached avatars** | Forgets all pictures and looks them up again |

## Turn avatars off

Set `speedyGit.avatars.enabled` to off in [the settings](/manual/all-settings/). The graph then shows only names, and Speedy Git asks
neither GitHub nor Gravatar.
