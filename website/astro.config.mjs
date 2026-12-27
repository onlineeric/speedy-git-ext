import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { rename } from 'node:fs/promises';

const SITE = 'https://speedygit.com';
const TRANSLATIONS = ['zh-tw', 'ja'];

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
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/onlineeric/speedy-git-ext' }],
      // The picture that chat apps and social networks show with a link.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE}/social.png` } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
      ],
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        'zh-tw': { label: '繁體中文', lang: 'zh-TW' },
        ja: { label: '日本語', lang: 'ja' },
      },
      // The manual's table of contents: add each new chapter to its group. The groups still without
      // a chapter are listed in specs/create-user-menu.md.
      sidebar: [
        {
          label: 'Get started',
          translations: { 'zh-TW': '開始使用', ja: 'はじめに' },
          items: ['manual/getting-started', 'manual/toolbar', 'manual/right-click-menus', 'manual/help-and-news'],
        },
        {
          label: 'Choose what to show',
          translations: { 'zh-TW': '選擇顯示內容', ja: '表示内容を選ぶ' },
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
          translations: { 'zh-TW': '瀏覽歷史', ja: '履歴を調べる' },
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
          translations: { 'zh-TW': '處理變更', ja: '変更を扱う' },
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
          translations: { 'zh-TW': 'Worktree（工作目錄樹）', ja: 'ワークツリー（worktree）' },
          items: [
            'manual/worktree-create',
            'manual/worktree-open',
            'manual/worktree-remove',
            'manual/worktree-prune',
          ],
        },
        {
          label: 'Edit history',
          translations: { 'zh-TW': '編輯歷史', ja: '履歴を編集する' },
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
          translations: { 'zh-TW': '遠端', ja: 'リモート' },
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
          translations: { 'zh-TW': '自訂與參考', ja: 'カスタマイズとリファレンス' },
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
