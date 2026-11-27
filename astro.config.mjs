// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves this repo at https://dreacr2.github.io/portfolio/
// If you later use a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://dreacr2.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
