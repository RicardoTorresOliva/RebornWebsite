---
type: Methodology Map
title: Mapa metodológico — Reborn Community Website
description: Modo metodológico por módulo del ADS, con justificación, revisión y disparadores.
tags: [metodologia, plan]
status: draft
generated: { by: process:abm-methodology, at: 2026-12-13T15:19:58Z }
---

# Mapa metodológico — Reborn Community Website

Ceremonia: **mvp** · modo del proyecto: **SDD** (lo fija el módulo `inscripcion`, que maneja datos personales) · clasificación: rules.

| Módulo | Modo | Justificación | Revisión | Disparadores |
|---|---|---|---|---|
| sitio | IDD | Contenido público sin pagos ni datos personales; el disparador `payments` fue un falso positivo de la regla por palabra clave ("páginas"). | por milestone | — |
| marca | IDD | Incertidumbre media o alta y riesgo bajo o medio: Minimum Viable Spec, el agente decide el cómo. | por milestone | — |
| inscripcion | SDD | escalamiento: personal-data | human | personal-data |
| acceso-miembros | SDD | Auth + datos personales (Ley 29733): spec en planning/specs/acceso-miembros/ | human | auth, personal-data |
| contacto-aliados | IDD | Incertidumbre media o alta y riesgo bajo o medio: Minimum Viable Spec, el agente decide el cómo. | por milestone | — |

## Dimensiones
| Dimensión | Nivel (0–2) | Confianza | Fuente |
|---|---|---|---|
| uncertainty | 1 | 0.0 | rules |
| criticality | 2 | 0.0 | rules |
| horizon | 1 | 0.0 | rules |
| team | 0 | 0.0 | rules |
| brownfield | 0 | 0.0 | rules |
| autonomy | 1 | 0.0 | rules |

## Reclasificaciones

| Módulo | De | A | Motivo | Fecha |
|---|---|---|---|---|
| sitio | SDD | IDD | Falso positivo `payments`: el sitio no cobra ni procesa pagos | 2026-12-13T15:25:00Z |
