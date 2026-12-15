import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath } from 'node:url';

// ARTEFATO=1: build para publicar como página no Claude (sem service worker e com
// fontes do Google Fonts, que é o que a página do Claude permite carregar).
const artefato = process.env.ARTEFATO === '1';
const GOOGLE_FONTS =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Inter:wght@400;500;600&display=swap">';

// BASE: caminho onde o app será publicado (ex.: "/flashcards-OAB/" no GitHub Pages).
export default defineConfig({
  base: process.env.BASE ?? './',
  resolve: artefato
    ? { alias: { './fontes': fileURLToPath(new URL('./src/fontes-vazio.ts', import.meta.url)) } }
    : undefined,
  build: {
    ...(artefato ? { outDir: 'dist-claude' } : {}),
    // Os bancos de cards e questões ficam num arquivo separado do código do app.
    chunkSizeWarningLimit: 4000,
    rollupOptions: {
      output: { manualChunks: (id: string) => (id.includes('/src/data/') ? 'dados' : undefined) },
    },
  },
  plugins: [
    react(),
    artefato && {
      name: 'fontes-google',
      transformIndexHtml: (html: string) => html.replace('</head>', `${GOOGLE_FONTS}</head>`),
    },
    !artefato && VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Vade Cards — Revisão OAB 1ª fase',
        short_name: 'Vade Cards',
        description: 'Flash cards com repetição espaçada para a 1ª fase da OAB.',
        lang: 'pt-BR',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#0D2F5C',
        background_color: '#F2F2EF',
        start_url: '.',
        scope: '.',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
    }),
  ],
});
