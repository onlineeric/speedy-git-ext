---
title: Merge
description: 将另一个 branch 的工作带入当前的 branch。
---

merge（合并）会将另一个 branch（分支）有、而你没有的所有内容，加入当前的 branch。

![Merge Branch 对话框](../../../../assets/manual/merge/dialog.png)

1. [checkout](/zh-cn/manual/checkout/)（检出）要接收变更的 branch。
2. 在另一个 branch 的标记上右键单击，选择 **Merge into Current Branch**（合并到当前分支）。也可以合并 remote（远程）branch、tag（标签），或单个 commit（提交）的行。
3. 如有需要，选择选项，再点击 **Merge**（合并）。

![将 release/1.1 合并到 main 之后的图形](../../../../assets/manual/merge/result.png)

最上方的新 commit 有两个父 commit，两个 branch 的线在那里会合。如果分开之后，你的 branch 没有自己的 commit，Git 只会将它往前移动。这称为 *fast-forward*（快进），无需新的 commit。

## 选项

| 选项 | 功能 |
| --- | --- |
| **--squash** | 将所有带入的变更合成一份已 stage（暂存）的变更，不创建 merge commit。之后请自行 commit |
| **--no-commit** | 执行 merge，但在 commit 前停下，让你先查看结果 |
| **--no-ff** | 一定创建 merge commit，即使 Git 可以 fast-forward |

勾选 **--no-commit** 会同时启用 **--no-ff**。请勿将 **--squash** 与这两者之一并用，Git 会拒绝执行。

使用 **--no-commit** 之后，请在 VS Code 的 **Source Control**（源代码管理）视图中 commit。也可以在 commit 上右键单击，选择 **Continue Merge**（继续合并）或 **Abort Merge**（中止合并）。

如果两个 branch 修改了相同的行，Git 会停下来，要求你[解决冲突](/zh-cn/manual/resolve-conflicts/)。

## Merge 还是 rebase？

merge 会保留历史的原貌，在共享的 branch 上也很安全。[rebase](/zh-cn/manual/rebase/)（变基）会让历史成为一条直线，但会改写你的 commit。
