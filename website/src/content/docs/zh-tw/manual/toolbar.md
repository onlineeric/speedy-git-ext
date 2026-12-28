---
title: 工具列
description: Speedy Git 工具列上每個按鈕的功能。
---

工具列是每個圖形最上方的一排按鈕。你可以在這裡選擇圖形顯示的內容、更新圖形，以及開啟設定與說明。

![上方有工具列的圖形](../../../../assets/manual/toolbar/overview.png)

## 選擇顯示內容

![三個下拉選單，接著是 Filter、Search、Compare 和 Worktrees](../../../../assets/manual/toolbar/views.png)

| 控制項 | 功能 |
| --- | --- |
| 第一個下拉選單 | 開啟的資料夾含有多個儲存庫（repository）時，[選擇儲存庫](/zh-tw/manual/filter-repositories/) |
| 第二個下拉選單 | 有 submodule（子模組）時，[選擇父儲存庫或 submodule](/zh-tw/manual/filter-submodules/) |
| **All Branches**（所有分支） | [只顯示你選擇的 branch（分支）](/zh-tw/manual/filter-branches/) |
| **Filter**（篩選） | 開啟[面板](/zh-tw/manual/filter-panel/)，依作者、commit（提交）日期和訊息篩選 |
| **Search**（搜尋） | 開啟[面板](/zh-tw/manual/search/)，尋找 commit、作者、branch 和 tag（標籤） |
| **Compare**（比較） | 開啟[面板](/zh-tw/manual/compare/)，比較兩個 commit、branch 或 tag，或你目前的檔案 |
| **Worktrees**（工作目錄樹） | 列出儲存庫的 [worktree](/zh-tw/manual/worktree-open/) |

這四個面板一次只會開啟一個。再按一次按鈕，或按 `Esc`，即可關閉。如果也開著 commit 詳細資料，第一次按 `Esc` 會先關閉它。

按鈕的顏色表示面板的狀態：

- **藍色：** 面板已開啟。
- **黃色：** 面板已關閉，但仍有作用。使用 branch、作者或日期篩選時，**Filter** 是黃色；選了要比較的項目時，**Compare** 是黃色；圖形顯示的是連結的 worktree 時，**Worktrees** 是黃色。

實際顏色取決於編輯器的佈景主題。

## 更新與移動

![Refresh、Fetch、HEAD 和 New Tab](../../../../assets/manual/toolbar/actions.png)

| 按鈕 | 功能 |
| --- | --- |
| **Refresh**（重新整理） | 重新讀取儲存庫。圖形會自動更新，所以很少需要使用。也可以按 `R` 鍵 |
| **Fetch**（擷取） | 從所有 remote（遠端）[取得新的 commit](/zh-tw/manual/fetch/)，並移除遠端已不存在的 remote branch。你自己的 branch 不會改變 |
| **HEAD**（目前位置） | 跳到你目前 checkout（簽出）的 commit，即使它尚未載入 |
| **New Tab**（新分頁） | 在新的編輯器分頁開啟[另一個圖形](/zh-tw/manual/graph-tabs/)，有自己的篩選條件和捲動位置 |

開啟或回到圖形時，Speedy Git 也會在背景 fetch，最多每分鐘一次。執行時 **Fetch** 按鈕的箭頭會移動，按鈕也會暫時停用，直到完成。儲存庫沒有 remote 時，這個按鈕同樣無法使用。

## 設定與說明

![已載入的 commit 數量，接著是 View、Remote、Settings、News、Manuals 和 Help](../../../../assets/manual/toolbar/options.png)

| 項目 | 功能 |
| --- | --- |
| **1000 loaded**（已載入 1000 個） | 已載入的 commit 數量。向下捲動時會載入更多 |
| **View**（檢視） | 開啟[檢視設定](/zh-tw/manual/view-settings/)：欄位及其順序、作者圖片、自動連結，以及 Git 指令的時間限制 |
| **Remote**（遠端） | [新增、編輯和移除 remote](/zh-tw/manual/manage-remotes/) |
| **Settings**（設定） | 開啟編輯器設定中的 [Speedy Git 部分](/zh-tw/manual/all-settings/) |
| **News**（最新消息） | 顯示每個版本的[版本說明](/zh-tw/manual/help-and-news/#閱讀版本說明) |
| **Manuals**（使用手冊） | 在瀏覽器中開啟這份手冊的英文版 |
| **Help**（說明） | [解釋圖形中的標記](/zh-tw/manual/help-and-news/)，並提供本網站與支援的連結 |

## 隱藏按鈕文字

若要節省空間，在任何工具列按鈕上按右鍵，選擇 **Hide Labels**（隱藏文字）。所有按鈕下方的文字都會隱藏。選擇 **Show Labels**（顯示文字）可恢復。

![工具列按鈕的右鍵選單](../../../../assets/manual/toolbar/labels-menu.png)

若要隱藏 **Remote** 按鈕，在右側的按鈕（例如 **View** 或 **Help**）上按右鍵，選擇 **Hide Remote Button**（隱藏 Remote 按鈕）。

## 視窗較窄時

空間不足時，按鈕會移到 **More**（更多）選單，圖示是三個點。右側的按鈕最先移動，**Refresh**、**Fetch** 和 **HEAD** 保留最久。

![較窄的圖形，已開啟 More 選單](../../../../assets/manual/toolbar/narrow.png)
