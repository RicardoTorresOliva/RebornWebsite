---
type: Work Log
title: Registro de trabajo
description: Registro cronológico por unidad: qué se produjo, qué se verificó, hallazgos y riesgos.
tags: [proyecto]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T15:45:00Z }
---

# Work log

## 2026-12-13 — FU-01, FU-02, DU-01..03, DU-05 (UI)

- **Producido:** ADS creado con `abm new-ads` (perfil software-app, ceremonia mvp). Brief, requisitos, alcance, riesgos y mapa metodológico. Sitio Astro 7 + Tailwind 4 en `web/` con 6 páginas y 404. Contenido v1 tomado del informe de research (`/mnt/project-files/research/informe-formacion-ia-universitarios.md`), con fuente visible junto a cada dato.
- **Diseño:** skills de Emil Kowalski vendorizadas en `vendor/kowalski-skills/` (pedido de Ricardo). Aplicadas: fuente del sistema, tracking/leading por tamaño, barra translúcida con scroll-edge, press scale 0.97 en 100–160 ms, hover solo con puntero fino, entrada del hero coreografiada (lead/support/deco, delays no uniformes), reduced motion/transparency/contrast.
- **Verificado:** `astro check` 0 errores; build OK; capturas desktop y móvil; formulario muestra errores en línea y estado "inscripciones abren pronto" sin endpoint; consola sin errores.
- **Riesgos residuales:** formularios sin almacenamiento (P-008); política de privacidad sin revisión legal; correo de contacto placeholder; colores provisionales hasta FU-03.

## 2026-12-13 — DU-marca: identidad Reborn v1

- Producido: `docs/brand/brandbook.md`; logos en `web/public/brand/` (lockup, símbolo, mono, on-light, app icon), `favicon.svg`, `apple-touch-icon.png`, `og.jpg`; tokens en `web/src/styles/global.css` (paleta Noche/Hueso/Brasa/Alba/Ocaso, `--font-display` Bricolage Grotesque self-hosted con fallback ajustado); Header y Footer usan el lockup; glows del hero y CTA en "amanecer"; `og:image` en Base.
- Verificado: `npm run build` (astro check 0 errores); contrastes WCAG AA calculados para todos los pares de texto; render del logo a 16–128 px; capturas desktop y móvil.
- No verificado: anterioridad de marca en Indecopi (P pendiente); revisión visual de Ricardo.
- Riesgo residual: el símbolo recuerda al ícono de encendido (intencional: "reiniciar").

## 2026-12-13 — FU-02 migrada a Next.js 16

- **Producido:** Ricardo eligió Next.js. Se integró la marca v1 (PR 3) y se migró `web/` de Astro a Next.js 16 App Router con el mismo diseño, contenido y estados del formulario. Metadata, sitemap y robots nativos; cabeceras de seguridad básicas en `next.config.ts`.
- **Verificado:** `next build` OK (9 rutas estáticas), TypeScript sin errores, capturas desktop y móvil, validación en línea y estado "abren pronto" del formulario, consola sin errores.
- **Riesgos residuales:** los de la entrada anterior (P-008, legal, correo real).

## 2026-12-13 — DU-04, DU-05, DU-08, DU-09 (código)

- **Producido:** acceso de miembros con Supabase (elegido por Ricardo): registro por enlace mágico desde Únete, entrar con enlace o Google, callback PKCE, `proxy.ts` que protege `/miembros`, área de miembros (perfil, eventos con inscripción, recursos, enlace a la comunidad) y migración SQL con RLS. Formulario de aliados guarda en `partner_leads` (solo inserción). Spec SDD en `planning/specs/acceso-miembros/`.
- **Verificado:** build OK; sin Supabase el sitio funciona, `/miembros` redirige a `/entrar`, el callback rechaza `next=//evil.com`, formularios muestran "abren pronto".
- **No verificado:** flujo real de login, RLS y trigger (falta el proyecto Supabase: conector expirado).
