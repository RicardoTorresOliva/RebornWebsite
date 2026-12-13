---
type: Design
title: Acceso de miembros — diseño
description: Arquitectura del login y área de miembros con Supabase en Next.js 16, modelo de datos y RLS.
tags: [spec, sdd, auth, diseño]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T16:05:00Z }
sources:
  - id: supa-next
    resource: https://supabase.com/docs/guides/auth/server-side/nextjs
    title: Supabase — Server-side auth for Next.js (getClaims, proxy.ts)
---

# Acceso de miembros — diseño

## Flujo

1. **Registro** (`/unete`): server action `joinAction` → `signInWithOtp` con `shouldCreateUser` y metadatos (nombre, universidad, carrera, interés, `consent_at`). Un trigger crea `profiles`.
2. **Entrar** (`/entrar`): enlace mágico (`loginAction`, no crea cuentas) o Google (`signInWithOAuth`).
3. **Callback** (`/auth/callback`): `exchangeCodeForSession` (PKCE) y redirección a `next` validado.
4. **Sesión**: `src/proxy.ts` refresca cookies y protege `/miembros/*`; las páginas públicas siguen estáticas [^supa-next].
5. **Área** (`/miembros`, `/miembros/perfil`): Server Components con `getMember()` (`getClaims`), server actions para perfil, inscripciones y salir.

## Datos (`web/supabase/migrations/20261213000100_miembros.sql`)

```mermaid
erDiagram
  auth_users ||--|| profiles : "1:1"
  auth_users ||--o{ registrations : inscribe
  events ||--o{ registrations : tiene
  resources
  partner_leads
```

| Tabla | Lectura | Escritura |
|---|---|---|
| profiles | dueño | dueño (update); trigger (insert) |
| events, resources | miembros | solo panel |
| registrations | dueño | dueño (insert/delete) |
| partner_leads | nadie (solo panel) | anon y miembros (insert) |

## Configuración

Variables en `web/.env.example`. Redirect URLs y Google OAuth: `web/supabase/README.md`.

[^supa-next]: Supabase — Server-side auth for Next.js
