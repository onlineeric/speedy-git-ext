---
title: 作者圖片
description: 作者圖片的來源，以及如何取得更多圖片。
---

Speedy Git 會在每位作者旁顯示一張小圖片。如果找不到，則以彩色背景顯示作者的英文縮寫。

## 圖片的來源

1. **GitHub**：儲存庫（repository）必須有名為 `origin` 的 remote（遠端），而且位於 github.com。Speedy Git 會詢問 GitHub 該作者的某個 commit（提交）屬於哪個帳號，因此該 commit 必須已經 push（推送）。
2. **Gravatar**：用於沒有 GitHub 圖片的作者，也包括仍在等待 GitHub 回覆時。Speedy Git 傳送的是電子郵件地址的雜湊值，而不是地址本身。

圖片會逐漸出現，大約每秒一張，因此載入圖形時不需要等待圖片。Speedy Git 會保留結果，並在你的所有儲存庫中使用。

[隱私權頁面](/zh-tw/privacy/)列出了會傳送哪些資料給誰。

## 登入 GitHub

不一定要登入。但如果不登入，GitHub 每小時只回答 60 次查詢，而且由你所在網路的所有人共用。如果看到許多縮寫，或出現 **GitHub lookup limit reached**（已達 GitHub 查詢上限）訊息，登入後上限會提高到每小時 5,000 次，只供你使用。

1. 按工具列的 **View**（檢視），或 **Author**（作者）欄標題中的齒輪。
2. 在 **Avatars**（作者圖片）下方，按 **Allow avatar lookup**（允許查詢作者圖片）。
3. 瀏覽器會開啟 GitHub。允許存取，然後回到編輯器。

GitHub 會要求私人儲存庫的存取權，因為同樣的查詢也必須能在那裡使用。Speedy Git 只會用這個登入來尋找作者圖片。

如要停止，請在同一處按 **Remove token**（移除權杖）。如要完全收回權限，請使用編輯器的 **Accounts**（帳戶）選單。

## 讓圖片保持最新

| 設定 | 功能 |
| --- | --- |
| **Refresh avatars every** … **days**（每隔幾天更新作者圖片） | 結果保留多久後再重新查詢。預設為 30 天 |
| **Clear all cached avatars**（清除所有快取的作者圖片） | 清除所有圖片並重新查詢 |

## 關閉作者圖片

在[設定](/zh-tw/manual/all-settings/)中關閉 `speedyGit.avatars.enabled`。圖形就只會顯示姓名，Speedy Git 也不會向 GitHub 或 Gravatar 查詢。
