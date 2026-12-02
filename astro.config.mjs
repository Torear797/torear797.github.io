// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://torear797.github.io',

  i18n: {
  defaultLocale: 'en',
  locales: ['en', 'ru'],
  routing: {
    prefixDefaultLocale: false,
  },
},

  build: {
    format: 'directory',
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          ru: 'ru',
        },
      },
    }),
  ],
});