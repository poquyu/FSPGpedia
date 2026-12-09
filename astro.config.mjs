import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fspgpedia.web.id',
  vite: {
    plugins: [tailwindcss()],
  },
});
