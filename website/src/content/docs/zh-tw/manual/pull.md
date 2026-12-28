---
title: Pull
description: 將 remote 上最新的 commit 帶入目前已 checkout 的 branch。
---

pull（拉取）會 fetch（擷取）新的 commit（提交），並加入你已 checkout（簽出）的 branch（分支）。你的檔案也會隨之改變。

| 之前 | 之後 |
| --- | --- |
| ![origin/main 領先 main 兩個 commit](../../../../assets/manual/pull/before.png) | ![main 和 origin/main 位於同一個 commit](../../../../assets/manual/pull/after.png) |

## Pull 目前的 branch

1. 先 [commit](/zh-tw/manual/uncommitted-changes/) 或 [stash](/zh-tw/manual/stashes/)（貯藏）你的變更，以免造成阻礙。
2. 在已 checkout 的 branch 標記上按右鍵，選擇 **Pull Branch**（拉取分支）。它會立即開始，不會出現對話框。

![目前 branch 的選單中的 Pull Branch](../../../../assets/manual/pull/menu.png)

Speedy Git 會執行 `git pull`。Git 會從該 branch 的 *upstream*（上游）拉取，也就是與它相連的 remote（遠端）branch。如果沒有 upstream，Git 會指出沒有追蹤資訊（no tracking information）。請勾選 **--set-upstream / -u**（設定上游）並 [push](/zh-tw/manual/push/)（推送）一次，將兩者相連。

只能 pull 已 checkout 的 branch。其他 branch 請使用 [Fast-forward](/zh-tw/manual/fast-forward/)（快轉）。

## 如果兩邊都有新的 commit

Git 需要知道要 merge（合併）還是 rebase（重定基底）。如果尚未設定，它會停下並顯示「Need to specify how to reconcile divergent branches」（需要指定如何處理分歧的分支）。請在終端機中設定一次：

```bash
git config --global pull.rebase false   # merge
git config --global pull.rebase true    # rebase
```

你也可以不更改設定，而在 remote branch 的標記上使用 [Merge](/zh-tw/manual/merge/) 或 [Rebase](/zh-tw/manual/rebase/)。兩者都讓你先查看新的 commit。

如果兩邊修改了相同的行，則需要[解決衝突](/zh-tw/manual/resolve-conflicts/)。
