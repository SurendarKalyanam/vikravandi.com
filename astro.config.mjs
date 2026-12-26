// @ts-nocheck
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://surendarkalyanam.github.io',
  base: '/vikravandi.com',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },
});