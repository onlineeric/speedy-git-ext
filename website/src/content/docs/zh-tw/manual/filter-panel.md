---
title: 篩選面板
description: 只顯示特定作者、日期或訊息的 commit。
---

篩選面板能回答「我上星期做了什麼？」這類問題。它會隱藏不符合的 commit（提交），並保留其餘 commit 之間的線條。

![工具列下方的篩選面板](../../../../assets/manual/filter-panel/panel.png)

按工具列的 **Filter**（篩選）開啟或關閉面板。關閉面板不會取消篩選：使用 branch（分支）、作者或日期篩選時，按鈕是黃色。只有訊息篩選時，按鈕顏色不變。

| 列 | 篩選依據 |
| --- | --- |
| **Branches**（分支） | 你選擇的 branch。按 **×** 可移除。加入方法請參閱[篩選 branch](/zh-tw/manual/filter-branches/) |
| **Authors**（作者） | 撰寫 commit 的人 |
| **Commit date**（提交日期） | commit 建立的時間 |
| **Message**（訊息） | 訊息第一行的文字，或 hash（雜湊值）的開頭 |

commit 必須符合每一列的條件才會顯示。按 **Reset All**（全部重設）可清除所有篩選，包括 branch。

## 依作者篩選

1. 開啟 **Authors** 清單。
2. 輸入部分名字或電子郵件地址來縮短清單。
3. 按一下一位或多位作者。只要是其中一位的 commit 都會顯示。

![作者清單](../../../../assets/manual/filter-panel/authors.png)

按 **Me**（我）加入你自己。它使用 Git 設定中的電子郵件地址 `user.email`；沒有設定時無法使用。

![一位作者的 commit，虛線跨過隱藏的 commit](../../../../assets/manual/filter-panel/one-author.png)

虛線表示兩列之間有隱藏的 commit。

你也可以在 **Author** 欄的名字上按右鍵，選擇 **Add Author to filter**（將作者加入篩選）。

![作者名字的右鍵選單](../../../../assets/manual/filter-panel/author-menu.png)

## 依日期篩選

填寫 **From**（從）、**To**（到）或兩者。你可以在日曆中選擇日期和時間，也可以直接輸入，例如 `2026-12-24` 或 `2026-12-24 09:30`。沒有輸入時間時，**From** 從當天開始計算，**To** 計算到當天結束。

![選擇日期和時間](../../../../assets/manual/filter-panel/date.png)

這裡使用的是 commit date（提交日期），不是 author date（作者日期）。commit 之後經過 rebase（重定基底）、amend（修改）或 cherry-pick（揀選）時，兩者會不同。

若要從圖形中篩選，先在工具列的 **View**（檢視）中顯示 **Commit Date** 欄，再在日期上按右鍵，選擇 **Filter from this date**（從此日期開始篩選）或 **Filter to this date**（篩選到此日期為止）。

## 依訊息篩選

輸入訊息第一行的部分文字，不分大小寫。若要用 hash 尋找 commit，請輸入開頭至少四個字元。

如果想尋找 commit，但不想隱藏其他 commit，請改用工具列的 **Search**（搜尋）。

## 保留 branch 和 tag

依作者或訊息篩選時，branch 末端的 commit 也可能被隱藏。勾選 **Always show badged commits**（一律顯示有標記的提交），即可保留所有帶有 branch、tag（標籤）或 HEAD（目前位置）標記的 commit。

![因為有標記而保留的 commit，以較淡的顏色顯示](../../../../assets/manual/filter-panel/badged.png)

這些 commit 的顏色較淡，讓你仍能分辨哪些真正符合條件。**Opacity**（不透明度）可選擇 60% 或 40%。Speedy Git 會記住這兩項選擇。它們不影響 branch 和日期篩選。

## 不符合篩選但仍顯示的 commit

當你跳到被篩選隱藏的 commit，例如使用工具列的 **HEAD**，它會以較淡的顏色顯示。面板會列出這些 **revealed commits**（已顯示的提交）的數量。按 **Hide**（隱藏）或更改篩選，即可再次隱藏它們。
