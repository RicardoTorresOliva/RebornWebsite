'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getMember } from '@/lib/supabase/server';
import { clean } from '@/lib/validate';
import type { FormResult } from './forms';

export async function signOutAction() {
  const member = await getMember();
  if (member) await member.supabase.auth.signOut();
  redirect('/');
}

/** Edita solo el perfil propio (RLS lo garantiza además en la base). */
export async function updateProfileAction(data: Record<string, unknown>): Promise<FormResult> {
  const member = await getMember();
  if (!member) return { ok: false, code: 'error' };
  const nombre = clean(data.nombre);
  const universidad = clean(data.universidad);
  if (!nombre || !universidad) return { ok: false, code: 'invalid' };

  const patch: Record<string, string | null> = {
    nombre, universidad, carrera: clean(data.carrera) || null, interes: clean(data.interes) || null,
  };
  if (data.consent === 'on') patch.consent_at = new Date().toISOString();

  const { error } = await member.supabase.from('profiles').update(patch).eq('id', member.userId);
  if (error) return { ok: false, code: 'error' };
  revalidatePath('/miembros');
  return { ok: true };
}

export async function toggleRegistrationAction(formData: FormData) {
  const member = await getMember();
  if (!member) redirect('/entrar?next=/miembros');
  const eventId = clean(formData.get('event_id'), 64);
  if (!/^[0-9a-f-]{36}$/i.test(eventId)) return;
  if (formData.get('intent') === 'cancel') {
    await member.supabase.from('registrations').delete().eq('event_id', eventId).eq('user_id', member.userId);
  } else {
    await member.supabase.from('registrations').insert({ event_id: eventId });
  }
  revalidatePath('/miembros');
}
