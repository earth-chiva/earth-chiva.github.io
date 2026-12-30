// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Set by the Pages workflow; unset locally, where the site is served from the root.
  site: process.env.SITE_URL,
  base: process.env.BASE_PATH || '/',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'th'],
  },
  integrations: [mdx({ smartypants: false })],
  vite: {
    plugins: [tailwindcss()],
  },
});
