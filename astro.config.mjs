// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site.js';

// https://astro.build/config
export default defineConfig({
  // Change site.url in src/data/site.js before deploying.
  site: site.url,
  integrations: [sitemap()],
});
