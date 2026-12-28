---
title: Reset
description: 将当前的 branch 移回较早的 commit。
---

reset（重置）会将 branch（分支）移到另一个 commit（提交），之后的 commit 不再属于这个 branch。你可以用它撤销最近的 commit，或从某个确定的位置重新开始。

![三种 reset](../../../../assets/manual/reset/menu.png)

1. 在 branch 要移到的 commit 上右键单击。
2. 指向 **Reset Current Branch to Here**（将当前分支重置到这里），选择如何处理你的变更。

| 选项 | 之后的 commit | 你的文件 |
| --- | --- | --- |
| **Soft (keep staged)**（保留为已暂存） | 离开 branch | 不变。撤销的内容处于 stage（暂存）状态，可以重新 commit |
| **Mixed (keep unstaged)**（保留为未暂存） | 离开 branch | 不变。没有任何内容处于 stage 状态 |
| **Hard (discard all)**（全部放弃） | 离开 branch | 恢复为这个 commit 的内容，未 commit 的变更会丢失 |

**Soft** 和 **Mixed** 会立即执行；但如果 branch 也在 remote（远程）上，Speedy Git 会先提醒你之后需要 force push（强制推送）。**Hard** 总是会先询问。

![hard reset 前的确认](../../../../assets/manual/reset/hard.png)

:::danger
**Hard** 会放弃 Git 跟踪的文件中，所有已 stage 和未 stage 的变更，而且无法恢复。如果不确定，请先 [stash](/zh-cn/manual/stashes/)（储藏）。
:::

如果确认期间 branch 移动了，Speedy Git 不会 reset，并会告诉你。

## 找回 commit

离开 branch 的 commit 不会立即删除。Git 会保留数周，你可以在终端中用 `git reflog` 找到它们。复制 hash（哈希值），再执行 `git branch rescue <hash>`，即可让 commit 重新拥有 branch。

如果其他人已经获取这些 commit，请改用 [Revert](/zh-cn/manual/revert/)（还原）。
