// @ts-nocheck
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://surendarkalyanam.github.io',
  base: '/vikravandi.com',
  integrations: [react()],
});