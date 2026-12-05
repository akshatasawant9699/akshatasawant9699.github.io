// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import linksNewTab from './src/lib/links-new-tab.mjs';

// When a custom domain is added, change `site` (and public/CNAME). See README.
export default defineConfig({
  site: 'https://akshatasawant.dev',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/contact/thanks') })],
  markdown: {
    processor: satteri({ hastPlugins: [linksNewTab] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
