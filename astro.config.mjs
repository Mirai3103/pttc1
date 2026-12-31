import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://pttc.com.vn',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
