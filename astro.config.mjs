import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://potatoradar.github.io',
  i18n: {
    defaultLocale: 'zh-cn',
    locales: ['zh-cn', 'zh-tw', 'en', 'ja'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
