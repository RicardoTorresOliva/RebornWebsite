'use server';

import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { EMAIL, clean, safeNext } from '@/lib/validate';

export type FormResult = { ok: true } | { ok: false; code: 'closed' | 'invalid' | 'error' };

async function origin(): Promise<string> {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const proto = h.get('x-forwarded-proto') ?? 'https';
  return host ? `${proto}://${host}` : (process.env.NEXT_PUBLIC_SITE_URL ?? '');
}

/** Registro: crea la cuenta (si no existe) y envía el enlace mágico. El perfil lo crea un trigger. */
export async function joinAction(data: Record<string, unknown>): Promise<FormResult> {
  if (!isSupabaseConfigured) return { ok: false, code: 'closed' };
  const email = clean(data.email).toLowerCase();
  const nombre = clean(data.nombre);
  const universidad = clean(data.universidad);
  if (!EMAIL.test(email) || !nombre || !universidad || data.consent !== 'on') return { ok: false, code: 'invalid' };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: true,
      emailRedirectTo: `${await origin()}/auth/callback?next=/miembros`,
      data: { nombre, universidad, carrera: clean(data.carrera), interes: clean(data.interes), consent_at: new Date().toISOString() },
    },
  });
  // Un correo ya registrado recibe igualmente su enlace para entrar: misma respuesta, sin revelar cuentas.
  return error ? { ok: false, code: 'error' } : { ok: true };
}

/** Entrar con enlace mágico. No crea cuentas; responde igual exista o no el correo. */
export async function loginAction(data: Record<string, unknown>): Promise<FormResult> {
  if (!isSupabaseConfigured) return { ok: false, code: 'closed' };
  const email = clean(data.email).toLowerCase();
  if (!EMAIL.test(email)) return { ok: false, code: 'invalid' };
  const supabase = await createClient();
  const next = safeNext(data.next);
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false, emailRedirectTo: `${await origin()}/auth/callback?next=${encodeURIComponent(next)}` },
  });
  if (error && error.status !== 422 && error.code !== 'otp_disabled' && error.code !== 'signup_disabled') {
    return { ok: false, code: 'error' };
  }
  return { ok: true };
}

/** Contacto de aliados: inserción pública, sin lectura (RLS). */
export async function partnerAction(data: Record<string, unknown>): Promise<FormResult> {
  if (!isSupabaseConfigured) return { ok: false, code: 'closed' };
  const row = {
    nombre: clean(data.nombre),
    email: clean(data.email).toLowerCase(),
    organizacion: clean(data.organizacion),
    tipo: clean(data.tipo, 100),
    mensaje: clean(data.mensaje, 2000) || null,
  };
  if (!row.nombre || !EMAIL.test(row.email) || !row.organizacion || !row.tipo || data.consent !== 'on') {
    return { ok: false, code: 'invalid' };
  }
  const supabase = await createClient();
  const { error } = await supabase.from('partner_leads').insert(row);
  return error ? { ok: false, code: 'error' } : { ok: true };
}
