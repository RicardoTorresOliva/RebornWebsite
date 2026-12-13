# Reborn Community — sitio web

Astro 7 + Tailwind 4, estático. Parte del ADS `reborn-website` (ver `../AGENTS.md` y `../planning/brief.md`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build a dist/
```

- Texto del sitio: `src/content/site.ts` (un solo lugar).
- Tokens de diseño: `src/styles/global.css` (`@theme`). Guía de diseño: `../vendor/kowalski-skills/`.
- Variables: ver `.env.example` (`SITE_URL`, `PUBLIC_FORMS_ENDPOINT`).
