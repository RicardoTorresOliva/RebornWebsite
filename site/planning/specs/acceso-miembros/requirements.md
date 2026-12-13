---
type: Requirements
title: Acceso de miembros — requisitos (SDD)
description: Requisitos EARS del registro, login y área de miembros de Reborn; módulo SDD con revisión humana.
tags: [spec, sdd, auth, datos-personales]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T16:05:00Z }
---

# Acceso de miembros — requisitos

Pedido de Ricardo (2026-12-13): "debe tener una capa de acceso de usuarios". Proveedor elegido: Supabase (Auth + Postgres).
Módulo **SDD** (auth + datos personales, Ley N.º 29733): revisión humana antes de producción.

| ID | Requisito (EARS) | Verificación |
|---|---|---|
| AM-01 | Cuando un visitante envía el formulario Únete con datos válidos y consentimiento, el sistema creará su cuenta y le enviará un enlace mágico. | e2e con Supabase |
| AM-02 | Cuando un miembro pide entrar con su correo, el sistema enviará un enlace mágico sin revelar si el correo existe. | e2e + revisión de mensajes |
| AM-03 | Donde Google esté habilitado, el sistema permitirá entrar con Google. | e2e manual |
| AM-04 | Si un visitante sin sesión pide una ruta bajo `/miembros`, el sistema lo redirigirá a `/entrar` conservando la ruta de vuelta. | ✓ verificado (307 → /entrar) |
| AM-05 | El sistema solo redirigirá tras el login a rutas internas (sin open redirect). | ✓ verificado (`//evil.com` rechazado) |
| AM-06 | Mientras un miembro tenga sesión, el sistema mostrará su perfil, próximos eventos con inscripción, recursos y el enlace a la comunidad. | e2e con Supabase |
| AM-07 | Si el perfil no tiene consentimiento o universidad (p. ej. alta con Google), el sistema pedirá completarlo antes de mostrar el enlace a la comunidad e inscribir en eventos. | e2e |
| AM-08 | El sistema permitirá a cada miembro leer y editar solo su perfil e inscripciones (RLS). | prueba de RLS con dos usuarios |
| AM-09 | El formulario de aliados guardará el contacto sin que nadie pueda leerlo desde el cliente. | prueba de RLS (insert sí, select no) |
| AM-10 | Si Supabase no está configurado, el sitio público funcionará y los formularios dirán que abren pronto. | ✓ verificado |
| AM-11 | El sistema autorizará en servidor con claims verificados (`getClaims`), nunca con `getSession`. | revisión de código |
| AM-12 | Ninguna clave `service_role` estará en el repo ni en el cliente. | `abm secrets` |
