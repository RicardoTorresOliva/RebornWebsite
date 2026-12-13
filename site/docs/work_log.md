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
