// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkCallouts from './src/plugins/remark-callouts.mjs';

export default defineConfig({
  site: 'https://sqltechhead.github.io',
  // Keep the old Jekyll URLs working: /posts/ProjectionsInClickhouse/
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: {
    // unified (remark/rehype) so the maths and callout plugins can run
    processor: unified({
      remarkPlugins: [remarkMath, remarkCallouts],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: { theme: 'tokyo-night', wrap: false },
  },
});
