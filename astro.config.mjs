import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  site: 'https://santamarialodge220.com',
  base: '/',
  output: 'static',
  build: {
    assets: 'assets'
  }
});
