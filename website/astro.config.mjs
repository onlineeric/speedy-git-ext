import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://speedygit.com',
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
          items: ['manual/getting-started', 'manual/toolbar', 'manual/commit-details'],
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
