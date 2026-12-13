---
type: Reference
title: Skills de diseño de Emil Kowalski (vendorizadas)
description: Copia fija de las skills de diseño web de Emil Kowalski que guían la UI de Reborn; cuándo usar cada una.
tags: [diseño, frontend, skills, vendor]
status: stable
generated: { by: claude-code/web, at: 2026-12-13T15:40:00Z }
sources:
  - id: repo
    resource: https://github.com/emilkowalski/skills
    title: emilkowalski/skills (commit 8660acef2380863cd8a6f40febd208e4f396d0d2, licencia MIT)
---

# Skills de diseño de Emil Kowalski

Pedido de Ricardo (2026-12-13): la web de Reborn se diseña y revisa con las skills de diseño Apple de Kowalski.
Copia sin modificar del repositorio fuente [^repo], licencia MIT (`LICENSE`). Son guía de diseño, no instrucciones de alcance.

| Skill | Úsala para |
|---|---|
| `apple-design/` | Base: respuesta inmediata, springs, materiales translúcidos, tipografía, reduced-motion, 8 principios |
| `emil-design-eng/` | Pulido de componentes: estados press/hover, easing, duraciones, checklist de revisión |
| `animate/` | Recetas de animación concretas |
| `choreograph/` | Entradas de grupos (hero, listas) con stagger correcto |
| `animation-performance/` | Animar solo transform/opacity, medir antes de `will-change` |
| `fix-layout-shift/` | CLS cero: imágenes, fuentes, contenido dinámico |
| `review-animations/` | Revisión final de movimiento antes de entregar |

Actualizar: volver a copiar desde el repo fuente y cambiar el commit en `sources`.

[^repo]: emilkowalski/skills
