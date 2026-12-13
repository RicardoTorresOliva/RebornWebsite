# Supabase — Reborn

- `migrations/`: esquema en SQL, en orden. Aplicar con el CLI de Supabase (`supabase db push`) o el conector.
- Variables (en `.env.local` y en Vercel): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `COMMUNITY_INVITE_URL` (solo servidor).
- En Auth → URL Configuration: Site URL = dominio del sitio; Redirect URLs = `<sitio>/auth/callback` y las previews de Vercel.
- Proveedor Google: activar en Auth → Providers con credenciales OAuth propias de Reborn.
- Nunca subir la clave `service_role` al repo ni al cliente.
