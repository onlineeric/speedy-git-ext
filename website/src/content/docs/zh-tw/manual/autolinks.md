---
title: 自動連結
description: 將 commit 訊息中的 issue 編號和工單代碼變成連結。
---

當 commit（提交）訊息提到 issue 或工單，例如 `#42` 或 `TASK-130`，Speedy Git 可以將它變成連結。按一下即可在瀏覽器中開啟該頁面。

![commit 清單中以連結顯示的工單編號](../../../../assets/manual/autolinks/links.png)

連結可在 commit 清單和[詳細資料面板](/zh-tw/manual/commit-details/)中使用。commit 的工具提示也會列出它們。

## GitHub 和 GitLab

當儲存庫（repository）的 remote（遠端）位於 github.com 或 gitlab.com 時，這些連結會自動運作。

| 訊息中的文字 | 在 GitHub | 在 GitLab |
| --- | --- | --- |
| `#123` | issue 或 pull request（拉取請求） | issue |
| `GH-123` | issue 或 pull request | 不會連結 |
| `!123` | 不會連結 | merge request（合併請求） |
| `owner/repo#123` | 另一個儲存庫中的同類項目 | 另一個專案中的 issue。`group/project!123` 則是該專案的 merge request |

如果有多個 remote，Speedy Git 會使用 `upstream`，否則使用 `origin`。它不會為其他伺服器加上連結，因為無法確定連結應指向哪裡。這種情況請自行新增規則。

如要關閉這些連結，請按工具列的 **View**（檢視），開啟 **AutoLinks**（自動連結）分頁，取消勾選 **GitHub and GitLab references**（GitHub 和 GitLab 參照）。

## 新增自己的規則

![在 AutoLinks 分頁新增 BUG- 的規則](../../../../assets/manual/autolinks/add.png)

1. 按工具列的 **View**，開啟 **AutoLinks** 分頁。
2. 按 **Add autolink**（新增自動連結）。
3. 輸入編號前的文字，例如 `BUG-`。
4. 輸入工單的網址，並以 `<num>` 代替編號，例如 `https://bugs.example.com/view?id=<num>`。
5. 按 **Save**（儲存）。如要移除規則，請按旁邊的 **×**，再儲存一次。

| 細節 | 運作方式 |
| --- | --- |
| **Ignore case**（忽略大小寫） | `BUG-` 也會連結 `bug-7` 和 `Bug-7`。取消勾選則大小寫必須相同 |
| 編號前有空格 | 將文字放在雙引號中：`"Bug "` 會連結 `Bug 7` |
| 兩個規則符合相同的文字 | 相同的前置文字無法儲存兩次。你自己的規則優先於 GitHub 和 GitLab |
| 反引號中的文字 | 不會連結，因為那是程式碼 |

規則儲存在 `speedyGit.autolinks.custom` 設定中。它的格式與 GitLens 的 `gitlens.autolinks` 相同，因此可以從那裡複製清單。如果工單代碼同時使用字母和數字，也可以在該設定中為規則加上 `"alphanumeric": true`。
