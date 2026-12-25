// @ts-nocheck
import { defineConfig } from 'astro/config';

import node from '@astrojs/node';
import { AstroPWAIntegration } from '@vite-pwa/astro';
import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

// https://astro.build/config
export default defineConfig({
  site: 'https://surendarkalyanam.github.io',
  base: '/vikravandi.com',
  integrations: [
    AstroPWAIntegration({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Vikravandi',
        short_name: 'Vikravandi',
        description: 'Vikravandi.com',
        theme_color: '#0f172a',
        background_color: '#ffffff',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      generateSW: {
        navigateFallback: '/',
        navigateFallbackAllowlist: [/^(?!\/api\/).*/],
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webp,woff,woff2}'],
        swDest: 'dist/client/sw.js'
      },
      devOptions: {
        enabled: true
      }
    }),
    {
      name: 'pwa-client-output',
      hooks: {
        'astro:build:done': () => {
          const clientDir = join(process.cwd(), 'dist', 'client');
          for (const file of readdirSync(join(process.cwd(), 'dist'))) {
            if (/^(sw|workbox-[a-f0-9]+)\.js$/.test(file)) {
              copyFileSync(join(process.cwd(), 'dist', file), join(clientDir, basename(file)));
            }
          }

          const serviceWorkerPath = join(clientDir, 'sw.js');
          const serviceWorker = readFileSync(serviceWorkerPath, 'utf8')
            .replaceAll('`client/favicon.', '`favicon.')
            .replaceAll('`client/pwa-', '`pwa-')
            .replaceAll('`client`', '`/`')
            .replaceAll('`client/', '`/');
          writeFileSync(serviceWorkerPath, serviceWorker);
        }
      }
    }
  ]
});