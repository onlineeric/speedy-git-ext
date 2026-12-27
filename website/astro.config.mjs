import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

// The style prototypes: `STYLE=lane|bolt|log pnpm dev`. Remove this once Eric has chosen one.
const style = process.env.STYLE ?? 'lane';

// Chapter names from specs/create-user-menu.md, to judge a full sidebar. Not written yet.
const planned = (...labels) => labels.map((label) => ({ label, link: '/manual/getting-started/#install' }));

export default defineConfig({
  site: 'https://speedygit.com',
  vite: {
    resolve: { alias: { '@style': fileURLToPath(new URL(`./src/prototypes/${style}`, import.meta.url)) } },
  },
  integrations: [
    starlight({
      title: 'Speedy Git',
      logo: { src: './src/assets/logo.png', alt: '' },
      favicon: '/favicon.png',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/onlineeric/speedy-git-ext' }],
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        'zh-tw': { label: '繁體中文', lang: 'zh-TW' },
        ja: { label: '日本語', lang: 'ja' },
      },
      // The manual's table of contents: add each new chapter here.
      sidebar: [
        {
          label: 'Manual',
          translations: { 'zh-TW': '使用手冊', ja: 'マニュアル' },
          items: [
            'manual/getting-started',
            ...planned('Toolbar', 'Commit details', 'Search and filter', 'Compare', 'Branches', 'Tags', 'Edit history', 'Worktrees'),
          ],
        },
      ],
      customCss: [`./src/prototypes/${style}/theme.css`],
      components: {
        Header: './src/components/Header.astro',
        Hero: './src/components/Hero.astro',
        MobileMenuFooter: './src/components/SiteMenu.astro',
      },
    }),
  ],
});
