---
type: Plan
title: Brief y plan — Reborn Community Website
description: Qué es Reborn, a quién habla la web, mapa del sitio, stack y plan de trabajo por frentes.
tags: [plan, brief, proyecto]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T15:30:00Z }
---

# Brief — Reborn Community Website

## Qué es Reborn Community

Comunidad de jóvenes universitarios peruanos cuyas instituciones no los están formando para el mundo de la IA.
Reborn les da **conocimientos, herramientas y red** para entrar al nuevo espacio de negocios que abre la IA.

- **Idea fuerza (borrador):** "Renace para la era de la IA." La universidad te da el título; Reborn te da las herramientas para lo que viene.
- **Pilares (borrador, a validar con el deep research):**
  1. **Aprende** — rutas prácticas de IA aplicada (herramientas, prompting, automatización, agentes, datos).
  2. **Construye** — proyectos reales, retos y hackathons; portafolio demostrable.
  3. **Conecta** — red de pares, mentores y profesionales.
  4. **Emprende** — de la idea al negocio con IA: validación, modelos de negocio, primeros clientes.

## Públicos

| Público | Qué busca | Acción principal |
|---|---|---|
| Universitarios 18–26 (principal) | Saber qué aprender, con quién y cómo convertirlo en oportunidad | Unirse a la comunidad |
| Mentores y expertos | Aportar y encontrar talento | Postular como mentor |
| Aliados (empresas, universidades, patrocinadores) | Talento joven en IA, impacto | Contactar para alianza |

## Mapa del sitio (v1)

1. **Inicio** — propuesta de valor, pilares, prueba social, CTA "Únete".
2. **Programa** — qué aprendes, formato, rutas y niveles.
3. **Comunidad** — cómo funciona, eventos, actividades.
4. **Aliados** — para empresas y universidades; formulario de contacto.
5. **Únete** — formulario de inscripción (nombre, email, universidad, carrera, interés).
6. **Legal** — privacidad y uso de datos.

Fuera de v1 (futuro): blog/recursos, área de miembros, calendario dinámico, inglés.

## Stack (elegido por Ricardo, 2026-12-13)

- **Frontend:** Next.js 16 (App Router) + TypeScript + Tailwind 4, en `site/web/`. Páginas estáticas hoy; deja camino a login (v2) y pagos con Culqi o Mercado Pago (v3), según `../START_PROJECT.md` §8.
- **Formularios:** route handler o servicio externo; almacenamiento pendiente (P-008).
- **Hosting:** Vercel (preview por PR; producción solo con OK humano).
- **Marca:** v1 del hilo de marca (`docs/brand/brandbook.md`); diseño guiado por `vendor/kowalski-skills/`.

## Plan por frentes

| Paso | Frente | Dónde | Modelo | Estado |
|---|---|---|---|---|
| 1 | Brief, arquitectura, metodología | este hilo | Opus | hecho (borrador) |
| 2a | Investigación: brecha de formación en IA | hilo propio | Opus (deep research) | en curso |
| 2b | START_PROJECT.md completo | hilo propio | Opus | en curso |
| 2c | Marca e identidad (logo, paleta, tipografía, tono) | hilo propio | Opus | por abrir |
| 2d | Contenido y SEO (textos v1 en español) | hilo propio, usa 2a | Sonnet | por abrir |
| 2e | Base técnica (Astro, layout, componentes, CI) | este hilo | Sonnet | en curso |
| 3 | Construcción de páginas e inscripción | este hilo | Sonnet + revisión Opus | pendiente |
| 4 | QA (a11y, perf, SEO, seguridad) y publicación | este hilo | Opus revisor | pendiente |

## Supuestos (cola de pendientes)

P-007 stack (resuelto: Next.js) · P-008 almacenamiento de inscripciones · P-009 mercado (resuelto: Perú) · P-010 aprobación del plan · P-011 dominio.
