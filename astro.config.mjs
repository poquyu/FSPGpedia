import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://poquyu.github.io',
  base: '/FSPGpedia',
  vite: {
    plugins: [tailwindcss()],
  },
});
