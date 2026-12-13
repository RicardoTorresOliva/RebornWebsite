# Reborn Community — sitio web

Next.js 16 (App Router) + TypeScript + Tailwind 4. Parte del ADS `reborn-website` (ver `../AGENTS.md` y `../planning/brief.md`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- Texto del sitio: `src/content/site.ts` (un solo lugar).
- Tokens de marca: `src/styles/global.css` (`@theme`). Marca: `../docs/brand/brandbook.md`. Guía de diseño: `../vendor/kowalski-skills/`.
- Variables: `.env.example` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORMS_ENDPOINT`).
- Vercel: Root Directory `site/web`, framework Next.js.
