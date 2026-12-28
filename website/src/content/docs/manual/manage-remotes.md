---
title: Manage remotes
description: Add, change and remove the remotes of a repository.
---

A remote is another copy of your repository, usually on a server such as GitHub. Most repositories have one, called `origin`. You need a
second one if, for example, you work with a fork.

![The Manage Remotes dialog with two remotes](../../../assets/manual/manage-remotes/list.png)

Click **Remote** in the toolbar to open the list. If the button is missing, right-click **View** or **Help** in the toolbar and choose
**Show Remote Button**.

## Add a remote

1. Click **Add Remote...**.
2. Type a **Name** and the **URL**. The URL is the address you would use for `git clone`.
3. Click **Add**.

![Adding a remote with the name bob](../../../assets/manual/manage-remotes/add.png)

Speedy Git fetches from the new remote at once, and its branches appear in the graph as `bob/main` and so on. If they do not appear,
check the URL, then click [Fetch](/manual/fetch/) to see what Git says.

## Change the address

1. Click **Edit** beside the remote.
2. Change the **URL** and click **Save**.

![Editing the URL of a remote](../../../assets/manual/manage-remotes/edit.png)

The name cannot be changed here. To rename a remote, use `git remote rename <old> <new>` in a terminal.

## Remove a remote

Click **Remove** and confirm.

![The confirmation before a remote is removed](../../../assets/manual/manage-remotes/remove.png)

This removes the remote and its branches from the graph. Your local branches and their commits stay, but they are no longer connected to
that remote. The server itself is not touched.

## Which remote is used?

[Push Branch](/manual/push/) lets you choose, and starts with `origin`. The [tag](/manual/tags/) commands, and
[fast-forwarding](/manual/fast-forward/) from a local badge, always use `origin`. If there is no `origin`, the first name in the alphabet
takes its place. [Pull Branch](/manual/pull/) uses the branch's upstream.
