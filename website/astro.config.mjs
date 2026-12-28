import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { rename } from 'node:fs/promises';

const SITE = 'https://speedygit.com';
const LOCALES = {
  root: { label: 'English', lang: 'en' },
  'zh-tw': { label: '繁體中文', lang: 'zh-TW' },
  'zh-cn': { label: '简体中文', lang: 'zh-CN' },
  ja: { label: '日本語', lang: 'ja' },
  de: { label: 'Deutsch', lang: 'de' },
};
const TRANSLATIONS = Object.keys(LOCALES).filter((locale) => locale !== 'root');

/** Cloudflare answers a missing address with the nearest `404.html`; Astro writes only the English one there. */
const translatedNotFoundPages = {
  name: 'translated-not-found-pages',
  hooks: {
    'astro:build:done': ({ dir }) => Promise.all(
      TRANSLATIONS.map((locale) => rename(new URL(`${locale}/404/index.html`, dir), new URL(`${locale}/404.html`, dir))),
    ),
  },
};

export default defineConfig({
  site: SITE,
  integrations: [
    translatedNotFoundPages,
    starlight({
      title: 'Speedy Git',
      logo: { src: './src/assets/logo.png', alt: '' },
      favicon: '/favicon.png',
      // The picture that chat apps and social networks show with a link.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE}/social.png` } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
      ],
      defaultLocale: 'root',
      locales: LOCALES,
      // The manual's table of contents: add each new chapter to its group. The groups still without
      // a chapter are listed in specs/create-user-menu.md.
      sidebar: [
        {
          label: 'Get started',
          translations: {
            'zh-TW': '開始使用',
            'zh-CN': '开始使用',
            ja: 'はじめに',
            de: 'Erste Schritte',
          },
          items: ['manual/getting-started', 'manual/toolbar', 'manual/right-click-menus', 'manual/help-and-news'],
        },
        {
          label: 'Choose what to show',
          translations: {
            'zh-TW': '選擇顯示內容',
            'zh-CN': '选择显示内容',
            ja: '表示内容を選ぶ',
            de: 'Anzeige auswählen',
          },
          items: [
            'manual/filter-repositories',
            'manual/filter-submodules',
            'manual/filter-branches',
            'manual/filter-panel',
            'manual/graph-tabs',
          ],
        },
        {
          label: 'Explore history',
          translations: {
            'zh-TW': '瀏覽歷史',
            'zh-CN': '浏览历史',
            ja: '履歴を調べる',
            de: 'Historie erkunden',
          },
          items: [
            'manual/graph',
            'manual/commit-details',
            'manual/search',
            'manual/compare',
            'manual/signatures',
            'manual/copy',
          ],
        },
        {
          label: 'Work with changes',
          translations: {
            'zh-TW': '處理變更',
            'zh-CN': '处理变更',
            ja: '変更を扱う',
            de: 'Mit Änderungen arbeiten',
          },
          items: [
            'manual/uncommitted-changes',
            'manual/select-files',
            'manual/stashes',
            'manual/checkout',
            'manual/branches',
            'manual/tags',
          ],
        },
        {
          label: 'Worktrees',
          translations: {
            'zh-TW': 'Worktree（工作目錄樹）',
            'zh-CN': 'Worktree（工作树）',
            ja: 'ワークツリー（worktree）',
            de: 'Worktrees (Arbeitsverzeichnisse)',
          },
          items: [
            'manual/worktree-create',
            'manual/worktree-open',
            'manual/worktree-remove',
            'manual/worktree-prune',
          ],
        },
        {
          label: 'Edit history',
          translations: {
            'zh-TW': '編輯歷史',
            'zh-CN': '编辑历史',
            ja: '履歴を編集する',
            de: 'Historie bearbeiten',
          },
          items: [
            'manual/cherry-pick',
            'manual/revert',
            'manual/amend',
            'manual/fixup',
            'manual/reset',
            'manual/drop',
            'manual/merge',
            'manual/rebase',
            'manual/interactive-rebase',
            'manual/resolve-conflicts',
          ],
        },
        {
          label: 'Remotes',
          translations: {
            'zh-TW': '遠端',
            'zh-CN': '远程',
            ja: 'リモート',
            de: 'Remotes (entfernte Repositorys)',
          },
          items: [
            'manual/fetch',
            'manual/pull',
            'manual/push',
            'manual/fast-forward',
            'manual/manage-remotes',
          ],
        },
        {
          label: 'Customize and reference',
          translations: {
            'zh-TW': '自訂與參考',
            'zh-CN': '自定义与参考',
            ja: 'カスタマイズとリファレンス',
            de: 'Anpassen und Nachschlagen',
          },
          items: [
            'manual/view-settings',
            'manual/avatars',
            'manual/autolinks',
            'manual/all-settings',
            'manual/keyboard-shortcuts',
            'manual/troubleshooting',
          ],
        },
      ],
      customCss: ['./src/styles/theme.css'],
      components: {
        Footer: './src/components/Footer.astro',
        Header: './src/components/Header.astro',
        Hero: './src/components/Hero.astro',
        MobileMenuFooter: './src/components/SiteMenu.astro',
      },
    }),
  ],
});
