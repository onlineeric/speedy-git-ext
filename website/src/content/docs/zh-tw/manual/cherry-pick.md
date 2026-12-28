---
title: Cherry-pick
description: 將一個或多個 commit 複製到目前的 branch。
---

cherry-pick（揀選）會從另一個 branch（分支）複製 commit（提交），例如將錯誤修正帶到發布版本。原本的 commit 保持不變，複本會有自己的 hash（雜湊值）。

![Cherry-Pick 對話框](../../../../assets/manual/cherry-pick/dialog.png)

## 複製一個 commit

1. checkout（簽出）要接收 commit 的 branch。
2. 在 commit 上按右鍵，選擇 **Cherry-Pick Commit**（揀選提交）。
3. 選擇需要的選項，再按 **Cherry-Pick**（揀選）。

| 選項 | 功能 | Git 選項 |
| --- | --- | --- |
| **Append source commit reference**（附加來源提交的參照） | 在訊息中加上原本 commit 的 hash。只 stage 時沒有作用 | `-x` |
| **Stage changes only (do not commit)**（只暫存變更，不提交） | 將變更放到已 stage（暫存）的檔案，讓你修改後自行 commit | `--no-commit` |

在你關閉圖形之前，Speedy Git 會記住這兩個選項。

## 複製多個 commit

1. 按住 `Ctrl`（Mac 為 `Cmd`）並逐一按下 commit，或按住 `Shift` 選取一段範圍。
2. 在其中一個上按右鍵，選擇 **Cherry-Pick Selected Commits**（揀選所選的提交）。

![選取兩個 commit，以及複製它們的指令](../../../../assets/manual/cherry-pick/several.png)

會從最舊的 commit 開始複製。如果選取範圍包含 merge（合併），指令會呈灰色，請單獨複製該 merge。

## 複製一個 merge

merge 有兩個以上的父 commit，Git 需要知道要與哪一個比較。請選擇當初合併進去的那個 branch，通常是 **Parent 1**（父提交 1）。複本會包含該 merge 帶入的所有內容。

![選擇 merge 的主線父 commit](../../../../assets/manual/cherry-pick/merge.png)

如果變更與你的 branch 不合，Git 會停下來，要求你[解決衝突](/zh-tw/manual/resolve-conflicts/)。如果 branch 已經有這些變更，就不會建立 commit，並顯示訊息。如果之後出現黃色橫條，請按 **Abort**（中止）。這會取消整個 cherry-pick，包括已經複製的 commit。
