---
title: 修改最后一个 commit
description: 修正最后一个 commit 的消息，或加入漏掉的文件。
---

刚完成 commit（提交），就发现消息有错字或漏了文件时，可以使用 amend（修改）。

![Amend Last Commit 对话框](../../../../assets/manual/amend/dialog.png)

1. 如果要加入变更，请先 [stage](/zh-cn/manual/uncommitted-changes/)（暂存）文件。
2. 在当前 checkout（检出）的 commit 上右键单击，选择 **Amend Last Commit...**（修改最后一个提交）。
3. 编辑消息。
4. 如果要加入已 stage 的文件，勾选 **Include 1 staged file in this commit**（将 1 个已暂存的文件加入此提交）。如果不勾选，这些文件会保持已 stage 的状态。
5. 点击 **Amend Commit**（修改提交）。

只能 amend 最后一个 commit。如要修正较旧的 commit，请创建 [fixup commit](/zh-cn/manual/fixup/)（修正提交），或使用 [interactive rebase](/zh-cn/manual/interactive-rebase/)（交互式变基）。

## 当 commit 已在 remote 上

:::caution
amend 会以新的 commit 替换原来的 commit。如果你已经 push（推送），在 force push（强制推送）之前，你的 branch（分支）会与 remote（远程）不一致。请勿在其他人使用的 branch 上这样做。
:::

对话框会提醒你。勾选 **Force Push after amended**（修改后强制推送）即可立即 push。它使用 `--force-with-lease`，如果其他人在这段期间 push 过，就会拒绝。如果无法确定 branch 属于哪个 remote，对话框会请你之后使用 [Push](/zh-cn/manual/push/)。

## 补充说明

- 如果你会对 commit 签名，已签名的 commit 会得到新的签名；否则新的 commit 没有签名。
- 如果仓库（repository）在 commit 时会执行 hook（钩子），可能需要一些时间。**Cancel wait**（取消等待）只会停止等待，不会停止 hook。
- 如果 hook 拒绝 commit，对话框会保持打开，并保留你的消息。
