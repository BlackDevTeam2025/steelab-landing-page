import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://steelab.tech',
  build: { inlineStylesheets: 'always' }, // one HTML request, no render-blocking CSS file
  vite: { plugins: [tailwindcss()] },
});
