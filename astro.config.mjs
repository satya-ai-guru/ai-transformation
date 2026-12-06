import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://satya-ai-guru.github.io',
  base: '/ai-transformation',
  integrations: [react(), mdx()],
  output: 'static',
  build: {
    assets: '_assets',
  },
});
