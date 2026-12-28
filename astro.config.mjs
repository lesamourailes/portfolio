import { defineConfig } from 'astro/config';
import { russianEnabled } from './src/i18n/config.mjs';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.arturmarkarian.com',
  integrations: [
    sitemap(russianEnabled ? {
      i18n: {
        defaultLocale: 'ru',
        locales: { ru: 'ru', en: 'en' },
      },
    } : {
      filter: (url) => !/^\/en\/?$/.test(new URL(url).pathname),
    }),
  ],
  i18n: russianEnabled ? {
    locales: ['ru', 'en'],
    defaultLocale: 'ru',
    routing: {
      prefixDefaultLocale: false,
    },
  } : undefined,
});
