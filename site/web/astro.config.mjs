// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// SITE_URL se define en el entorno de despliegue; mientras no haya dominio se usa un placeholder.
const site = process.env.SITE_URL ?? 'https://reborn-community.example';

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
