/**
 * The home page's words, pictures and links. To add a feature, add its pictures and place to `features`
 * and its words to every language in `texts`.
 */
import type { ImageMetadata } from 'astro';
import compareDark from './assets/manual/home/compare-dark.png';
import compareLight from './assets/manual/home/compare-light.png';
import graphDark from './assets/manual/home/graph-dark.png';
import graphLight from './assets/manual/home/graph-light.png';
import historyDark from './assets/manual/home/history-menu-dark.png';
import historyLight from './assets/manual/home/history-menu-light.png';
import searchDark from './assets/manual/home/search-dark.png';
import searchLight from './assets/manual/home/search-light.png';
import worktreesDark from './assets/manual/home/worktrees-dark.png';
import worktreesLight from './assets/manual/home/worktrees-light.png';

export const links = {
  marketplace: 'https://marketplace.visualstudio.com/items?itemName=onlineeric.speedy-git-ext',
  openVsx: 'https://open-vsx.org/extension/onlineeric/speedy-git-ext',
  repository: 'https://github.com/onlineeric/speedy-git-ext',
};

export const heroImage = { light: graphLight, dark: graphDark };

/** In page order. `chapter` is the feature's manual page. */
export const features: { id: FeatureId; image: { light: ImageMetadata; dark: ImageMetadata }; chapter: string }[] = [
  { id: 'search', image: { light: searchLight, dark: searchDark }, chapter: 'search' },
  { id: 'compare', image: { light: compareLight, dark: compareDark }, chapter: 'compare' },
  { id: 'history', image: { light: historyLight, dark: historyDark }, chapter: 'interactive-rebase' },
  { id: 'worktrees', image: { light: worktreesLight, dark: worktreesDark }, chapter: 'worktree-create' },
];

type FeatureId = 'search' | 'compare' | 'history' | 'worktrees';

interface HomeText {
  /** `\n` sets the line break where the browser would split a word. */
  title: string;
  summary: string;
  imageAlt: string;
  installVsCode: string;
  installOtherEditors: string;
  /** The small line under the install buttons. */
  otherEditors: string;
  readManual: string;
  viewOnGitHub: string;
  readChapter: string;
  /** Text before and after the keyboard shortcut. */
  open: [string, string];
  /** The same for the shortcut on a Mac. */
  openMac: [string, string];
  highlights: { title: string; text: string }[];
  features: Record<FeatureId, { title: string; text: string; imageAlt: string }>;
}

const en: HomeText = {
  title: 'See your whole Git history, fast',
  summary: 'A Git graph, history editor and worktree manager for VS Code, Grok Build (Cursor) and other compatible editors.',
  imageAlt: 'The Speedy Git graph of a sample repository',
  installVsCode: 'Install for VS Code',
  installOtherEditors: 'Install for other editors',
  otherEditors: 'Other editors: Grok Build (Cursor), Antigravity IDE, Kiro, code-server, Devin Desktop (Windsurf) and more, via the Open VSX Registry.',
  readManual: 'Read the manual',
  viewOnGitHub: 'View on GitHub',
  readChapter: 'Read about it in the manual',
  open: ['Install it and press ', ''],
  openMac: ['', ' on a Mac'],
  highlights: [
    { title: 'Fast on large repositories', text: 'Only the rows you see are drawn, and commits load in batches, so long histories stay responsive.' },
    { title: 'See the command first', text: 'The main dialogs show the exact Git command before you run it.' },
    { title: 'One branch, one folder', text: 'Create, open and remove worktrees without switching your main checkout.' },
  ],
  features: {
    search: {
      title: 'Search and filter',
      text: 'Search messages, hashes, authors, branches and tags. Then narrow the graph by branch, author or commit date.',
      imageAlt: 'Searching commits',
    },
    compare: {
      title: 'Compare',
      text: 'Pick any two commits, branches or tags, or your working tree, and see what changed between them.',
      imageAlt: 'Comparing a tag with a branch',
    },
    history: {
      title: 'Edit history',
      text: 'Rebase, amend, fixup, cherry-pick, revert, reset or drop a commit from its right-click menu.',
      imageAlt: 'The right-click menu of a commit',
    },
    worktrees: {
      title: 'Worktrees',
      text: 'Work on several branches at the same time, each in its own folder and editor window.',
      imageAlt: 'The list of worktrees',
    },
  },
};

const zhTw: HomeText = {
  title: '快速看清\n整個 Git 歷史',
  summary: '適用於 VS Code、Grok Build (Cursor) 及其他相容編輯器的 Git 圖形、歷史編輯與 worktree（工作目錄樹）管理工具。',
  imageAlt: '範例儲存庫的 Speedy Git 圖形',
  installVsCode: '安裝到 VS Code',
  installOtherEditors: '安裝到其他編輯器',
  otherEditors: '其他編輯器：Grok Build (Cursor)、Antigravity IDE、Kiro、code-server、Devin Desktop (Windsurf) 等，透過 Open VSX Registry 安裝。',
  readManual: '閱讀使用手冊',
  viewOnGitHub: '在 GitHub 上查看',
  readChapter: '在使用手冊中了解更多',
  open: ['安裝後按下 ', ''],
  openMac: ['Mac 請按 ', ''],
  highlights: [
    { title: '大型儲存庫（repository）也流暢', text: '只繪製畫面上看得到的列，commit（提交）分批載入，歷史再長也能順暢操作。' },
    { title: '先看指令再執行', text: '主要的對話框會先顯示即將執行的 Git 指令。' },
    { title: '一個 branch（分支），一個資料夾', text: '建立、開啟和移除 worktree，不必切換主要的工作目錄。' },
  ],
  features: {
    search: {
      title: '搜尋與篩選',
      text: '搜尋訊息、hash（雜湊值）、作者、branch 和 tag（標籤），再依 branch、作者或 commit 日期縮小範圍。',
      imageAlt: '搜尋 commit',
    },
    compare: {
      title: '比較',
      text: '任選兩個 commit、branch 或 tag，或是目前的工作目錄，查看兩者之間的變更。',
      imageAlt: '比較 tag 與 branch',
    },
    history: {
      title: '編輯歷史',
      text: '在 commit 的右鍵選單中 rebase（重定基底）、amend（修改）、fixup（修正）、cherry-pick（揀選）、revert（還原）、reset（重設）或 drop（移除）。',
      imageAlt: 'commit 的右鍵選單',
    },
    worktrees: {
      title: 'Worktree',
      text: '同時處理多個 branch，每個都有自己的資料夾和編輯器視窗。',
      imageAlt: 'worktree 清單',
    },
  },
};

const zhCn: HomeText = {
  title: '快速看清\n整个 Git 历史',
  summary: '适用于 VS Code、Grok Build (Cursor) 及其他兼容编辑器的 Git 图形、历史编辑与 worktree（工作树）管理工具。',
  imageAlt: '示例仓库的 Speedy Git 图形',
  installVsCode: '安装到 VS Code',
  installOtherEditors: '安装到其他编辑器',
  otherEditors: '其他编辑器：Grok Build (Cursor)、Antigravity IDE、Kiro、code-server、Devin Desktop (Windsurf) 等，通过 Open VSX Registry 安装。',
  readManual: '阅读使用手册',
  viewOnGitHub: '在 GitHub 上查看',
  readChapter: '在使用手册中了解更多',
  open: ['安装后按下 ', ''],
  openMac: ['Mac 请按 ', ''],
  highlights: [
    { title: '大型仓库（repository）也流畅', text: '只绘制屏幕上看得到的行，commit（提交）分批加载，历史再长也能顺畅操作。' },
    { title: '先看命令再运行', text: '主要的对话框会先显示即将运行的 Git 命令。' },
    { title: '一个 branch（分支），一个文件夹', text: '创建、打开和移除 worktree，不必切换主要的工作目录。' },
  ],
  features: {
    search: {
      title: '搜索与筛选',
      text: '搜索消息、hash（哈希值）、作者、branch 和 tag（标签），再按 branch、作者或 commit 日期缩小范围。',
      imageAlt: '搜索 commit',
    },
    compare: {
      title: '比较',
      text: '任选两个 commit、branch 或 tag，或是当前的工作目录，查看两者之间的变更。',
      imageAlt: '比较 tag 与 branch',
    },
    history: {
      title: '编辑历史',
      text: '在 commit 的右键菜单中 rebase（变基）、amend（修改）、fixup（修正）、cherry-pick（拣选）、revert（还原）、reset（重置）或 drop（移除）。',
      imageAlt: 'commit 的右键菜单',
    },
    worktrees: {
      title: 'Worktree',
      text: '同时处理多个 branch，每个都有自己的文件夹和编辑器窗口。',
      imageAlt: 'worktree 列表',
    },
  },
};

const ja: HomeText = {
  title: 'Git の履歴全体を、すばやく見渡す',
  summary: 'VS Code、Grok Build (Cursor)、その他の互換エディターのための Git グラフ、履歴編集、ワークツリー（worktree）管理ツール。',
  imageAlt: 'サンプルリポジトリの Speedy Git グラフ',
  installVsCode: 'VS Code にインストール',
  installOtherEditors: 'その他のエディターにインストール',
  otherEditors: 'その他のエディター：Grok Build (Cursor)、Antigravity IDE、Kiro、code-server、Devin Desktop (Windsurf) など（Open VSX Registry からインストール）。',
  readManual: 'マニュアルを読む',
  viewOnGitHub: 'GitHub で見る',
  readChapter: 'マニュアルで詳しく見る',
  open: ['インストールしたら ', ' を押すだけ'],
  openMac: ['Mac では ', ''],
  highlights: [
    { title: '大きなリポジトリ（repository）でも高速', text: '表示中の行だけを描画し、コミット（commit）を分割して読み込むため、長い履歴でも快適に操作できます。' },
    { title: '実行前にコマンドを確認', text: '主なダイアログでは、実行される Git コマンドを事前に確認できます。' },
    { title: 'ブランチ（branch）ごとに一つのフォルダー', text: 'メインの作業ツリーを切り替えずに、ワークツリーを作成、表示、削除できます。' },
  ],
  features: {
    search: {
      title: '検索とフィルター',
      text: 'メッセージ、ハッシュ（hash）、作者、ブランチ、タグ（tag）を検索し、ブランチ、作者、コミット日で絞り込めます。',
      imageAlt: 'コミットの検索',
    },
    compare: {
      title: '比較',
      text: '二つのコミット、ブランチ、タグ、または作業ツリーを選んで、その間の変更を確認できます。',
      imageAlt: 'タグとブランチの比較',
    },
    history: {
      title: '履歴の編集',
      text: 'コミットの右クリックメニューから、リベース（rebase）、修正（amend、fixup）、チェリーピック（cherry-pick）、リバート（revert）、リセット（reset）、削除（drop）を実行できます。',
      imageAlt: 'コミットの右クリックメニュー',
    },
    worktrees: {
      title: 'ワークツリー',
      text: '複数のブランチを、それぞれ専用のフォルダーとエディターウィンドウで同時に作業できます。',
      imageAlt: 'ワークツリーの一覧',
    },
  },
};

const de: HomeText = {
  title: 'Die ganze\nGit-Historie\nauf einen Blick',
  summary: 'Git-Graph, Bearbeitung der Historie und Verwaltung von Worktrees (Arbeitsverzeichnissen) für VS Code, Grok Build (Cursor) und andere kompatible Editoren.',
  imageAlt: 'Der Graph von Speedy Git mit einem Beispiel-Repository',
  installVsCode: 'Für VS Code installieren',
  installOtherEditors: 'Für andere Editoren installieren',
  otherEditors: 'Andere Editoren: Grok Build (Cursor), Antigravity IDE, Kiro, code-server, Devin Desktop (Windsurf) und weitere, über die Open VSX Registry.',
  readManual: 'Handbuch lesen',
  viewOnGitHub: 'Auf GitHub ansehen',
  readChapter: 'Mehr dazu im Handbuch',
  open: ['Installieren und ', ' drücken'],
  openMac: ['', ' auf dem Mac'],
  highlights: [
    { title: 'Schnell, auch bei großen Repositorys', text: 'Nur die sichtbaren Zeilen werden gezeichnet, und Commits (gespeicherte Stände) werden in Paketen geladen. So bleibt auch eine lange Historie flüssig.' },
    { title: 'Erst den Befehl sehen', text: 'Die wichtigsten Dialoge zeigen den genauen Git-Befehl, bevor Sie ihn ausführen.' },
    { title: 'Ein Branch (Zweig), ein Ordner', text: 'Worktrees erstellen, öffnen und entfernen, ohne das Hauptverzeichnis umzuschalten.' },
  ],
  features: {
    search: {
      title: 'Suchen und filtern',
      text: 'Durchsuchen Sie Nachrichten, Hashes (Prüfsummen), Autoren, Branches und Tags (Markierungen). Grenzen Sie den Graphen dann nach Branch, Autor oder Commit-Datum ein.',
      imageAlt: 'Suche nach Commits',
    },
    compare: {
      title: 'Vergleichen',
      text: 'Wählen Sie zwei Commits, Branches oder Tags oder Ihre aktuellen Dateien, und sehen Sie, was sich dazwischen geändert hat.',
      imageAlt: 'Vergleich eines Tags mit einem Branch',
    },
    history: {
      title: 'Historie bearbeiten',
      text: 'Rebase (auf neue Basis setzen), Amend (ändern), Fixup (korrigieren), Cherry-Pick (übernehmen), Revert (rückgängig machen), Reset (zurücksetzen) oder Drop (entfernen): alles im Kontextmenü eines Commits.',
      imageAlt: 'Das Kontextmenü eines Commits',
    },
    worktrees: {
      title: 'Worktrees',
      text: 'Arbeiten Sie an mehreren Branches gleichzeitig, jeder in seinem eigenen Ordner und Editorfenster.',
      imageAlt: 'Die Liste der Worktrees',
    },
  },
};

/** By page language, as in `astro.config.mjs`. */
export const texts: Record<string, HomeText> = { en, 'zh-TW': zhTw, 'zh-CN': zhCn, ja, de };
