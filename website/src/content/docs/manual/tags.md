---
title: Tags
description: Create, push and delete tags.
---

A tag gives a commit a name that stays there, such as `v1.2.0` for a release.

## Create a tag

1. Right-click a commit and choose **Create Tag Here...**.
2. Type a name.
3. Type a message if you want one.
4. Leave **Also push to remote** checked to send the tag to the remote as well.
5. Click **Create Tag**.

![The Create Tag dialog](../../../assets/manual/tags/create.png)

| With | You get |
| --- | --- |
| A message | An *annotated* tag, which also remembers who made it and when. This is the usual choice for a release |
| No message | A *lightweight* tag, which is only a name |

Hold the mouse over a tag's badge to read its message.

**Force** replaces a tag with the same name on the remote. See the warning under [Push a tag](#push-a-tag). If the push
fails, the new tag still exists on your computer.

## Push a tag

A tag you made earlier stays on your computer until you push it. Right-click its badge, choose **Push Tag** and click
**Push**.

![The Push Tag dialog](../../../assets/manual/tags/push.png)

If the remote already has a tag with this name on another commit, the push fails. Check **Force** to replace the tag on the
remote.

:::caution
Other people may already use the old tag, and Git does not update it for them.
:::

If your repository has several remotes, tags go to `origin`, or to the first remote in the alphabet if there is no
`origin`.

## Delete a tag

Right-click the tag's badge and choose **Delete Tag**. **Also delete from remote** is checked at first: clear it to delete
the tag only on your computer.

![The Delete Tag dialog](../../../assets/manual/tags/delete.png)

Deleting a tag does not delete the commit.

## Other things you can do with a tag

- [Merge](/manual/merge/) it into your branch
- [Open it in its own folder](/manual/worktree-create/)
- [Compare](/manual/compare/) it with another tag, for example to see what changed between two releases
