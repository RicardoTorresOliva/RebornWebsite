---
type: Work Units
title: Unidades de trabajo (FU/DU)
description: FU y DU del sitio con criterios de aceptación y modo metodológico.
tags: [proyecto]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T15:45:00Z }
---

# Unidades de trabajo — Reborn Community Website

| ID | Tipo | Unidad | Criterio de aceptación | Modo |
|---|---|---|---|---|
| FU-01 | FU | Esqueleto ADS con ABM (`site/`) | `abm new-ads` ejecutado, plan y metodología publicados | — |
| FU-02 | FU | Base técnica Next.js 16 + Tailwind en `site/web/` | Build sin errores; layout, SEO base, sitemap, robots, tokens de diseño en un solo archivo | IDD |
| FU-03 | FU | Sistema de diseño (marca definitiva) | Tokens de color/tipo/logo de marca sustituyen los provisionales en `src/styles/global.css` | IDD |
| DU-01 | DU | Inicio | El visitante entiende qué es Reborn, ve datos con fuente y llega a Únete en 1 clic | IDD |
| DU-02 | DU | Programa | Etapas, contenidos y formatos visibles; CTA a Únete | IDD |
| DU-03 | DU | Comunidad | Actividades, valores y estado vacío de eventos con CTA | IDD |
| DU-04 | DU | Únete (registro) | Formulario valida en línea, pide consentimiento, crea la cuenta en Supabase y envía enlace mágico; error visible | SDD |
| DU-08 | DU | Acceso de miembros | Entrar con enlace mágico o Google; rutas /miembros protegidas (spec acceso-miembros) | SDD |
| DU-09 | DU | Área de miembros | Perfil editable, eventos con inscripción, recursos y enlace a la comunidad; estados vacíos y de error | SDD |
| DU-05 | DU | Para empresas (contacto) | Formulario de aliados con los mismos estados que DU-04 | IDD |
| DU-06 | DU | Privacidad | Política revisada por humano y enlazada desde formularios | SDD |
| DU-07 | DU | Publicación | Preview en Vercel; producción solo con OK humano | — |
