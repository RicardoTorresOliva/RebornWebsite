---
type: Pending Queue
title: Cola de pendientes
description: Decisiones no bloqueantes acumuladas para el humano, cada una con su default ya aplicado.
tags: [turbo, pendientes]
status: draft
generated: { by: process:abm-pending, at: 2026-12-13T15:19:58Z }
---

# Cola de pendientes

Cada ítem ya tiene su default aplicado. Responde solo si quieres cambiarlo (`abm pending resolve P-00N --answer "..."`).

| ID | Tipo | Contexto | Default aplicado | Alternativa | Impacto si no se responde | Estado |
|---|---|---|---|---|---|---|
| P-001 | decisión | Metodología: ¿Qué tan claro está el problema y la solución? | nivel 1 | otro nivel 0–2 | puede cambiar el modo de algún módulo | abierto |
| P-002 | decisión | Metodología: ¿Qué pasa si esto falla o se hace mal? | nivel 2 | otro nivel 0–2 | puede cambiar el modo de algún módulo | abierto |
| P-003 | decisión | Metodología: ¿Para qué vida útil se construye? | nivel 1 | otro nivel 0–2 | puede cambiar el modo de algún módulo | abierto |
| P-004 | decisión | Metodología: ¿Cuánta gente coordina sobre este módulo? | nivel 0 | otro nivel 0–2 | puede cambiar el modo de algún módulo | abierto |
| P-005 | decisión | Metodología: ¿Sobre qué se construye? | nivel 0 | otro nivel 0–2 | puede cambiar el modo de algún módulo | abierto |
| P-006 | decisión | Metodología: ¿Cuánta libertad tiene el agente para decidir el cómo? | nivel 1 | otro nivel 0–2 | puede cambiar el modo de algún módulo | abierto |
| P-007 | decisión | Stack del sitio (ceremonia mvp: se aplica el recomendado del caso landing-marketing) | Astro 7 + Tailwind 4, estático, deploy en Vercel; app en site/web | Next.js 16 si se prevé área de miembros con login a corto plazo | medio | resuelto: Ricardo eligió Next.js 16 (App Router) + Tailwind 4 en Vercel, 2026-12-13 |
| P-008 | decisión | Dónde se guardan las inscripciones del formulario Únete (datos personales) | Función serverless en Vercel que valida y guarda en una base de Airtable (connector ya conectado), sin datos en el repo | Supabase (connector expirado) o servicio de formularios gestionado | alto | resuelto: Supabase (Auth + Postgres), elegido por Ricardo 2026-12-13 |
| P-009 | decisión | Mercado e idioma objetivo | Español neutro, Latinoamérica + España; i18n a inglés en el futuro | Un país concreto (afecta tono, ejemplos y SEO local) | medio | resuelto: Perú (Lima + online), español; fuente: research y START_PROJECT |
| P-010 | aprobación | Aprobar plan publicado en planning/brief.md | Turbo: lo reversible avanza (rama de trabajo, previews); producción espera OK | — | alto | abierto |
| P-011 | credencial | Dominio de producción | Usar URL de preview de Vercel hasta tener dominio | — | bajo | abierto |
| P-012 | aprobación | Marca v1 (docs/brand/brandbook.md): concepto El reinicio, Brasa #FF5F2E, Bricolage Grotesque + fuente del sistema, tono de voz | Se aplica en la web de la rama; cambia solo tokens en global.css si se ajusta | Volver a lima/violeta provisional | alto | abierto |
| P-013 | revisión | Búsqueda de anterioridad de la marca Reborn en Indecopi (clase 41) antes de registrar o imprimir | No imprimir merch ni registrar hasta verificar | — | medio | abierto |
| P-014 | credencial | Credenciales OAuth de Google para 'Continuar con Google' | Solo enlace mágico hasta que se configuren en Supabase Auth → Providers | — | bajo | abierto |
| P-015 | decisión | Enlace de invitación al grupo de la comunidad (COMMUNITY_INVITE_URL) | El área de miembros dice que el grupo abre pronto | WhatsApp o Discord, según el START_PROJECT | bajo | abierto |
