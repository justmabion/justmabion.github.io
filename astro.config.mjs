import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://justmabion.github.io',
  output: 'static',
  build: {
    assets: 'assets',
  },
});
