import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LeadForm, type Field } from '@/components/LeadForm';
import { GoogleButton } from '@/components/GoogleButton';
import { loginAction } from '@/app/actions/forms';
import { getMember } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { safeNext } from '@/lib/validate';

export const metadata: Metadata = { title: 'Entrar', robots: { index: false }, alternates: { canonical: '/entrar' } };

const fields: Field[] = [{ name: 'email', label: 'Correo', type: 'email', required: true, autoComplete: 'email' }];

export default async function Entrar({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next: rawNext, error } = await searchParams;
  const next = safeNext(rawNext);
  if (isSupabaseConfigured && (await getMember())) redirect(next);

  return (
    <section className="mx-auto max-w-md px-5 py-20 md:py-28">
      <p className="t-eyebrow">Área de miembros</p>
      <h1 className="t-title mt-3">Entra a Reborn</h1>
      <p className="t-lead mt-4">Te enviamos un enlace a tu correo. Sin contraseñas.</p>
      {error === 'enlace' && (
        <p role="alert" className="form-status mt-6" data-tone="error">El enlace venció o ya se usó. Pide uno nuevo.</p>
      )}
      <div className="mt-8 space-y-4">
        {isSupabaseConfigured && <GoogleButton next={next} />}
        <LeadForm kind="entrar" fields={fields} submitLabel="Enviarme el enlace" action={loginAction} consent={false}
                  hidden={{ next }} successText="Si tu correo está registrado, te llegará un enlace para entrar en un minuto." />
      </div>
      <p className="mt-6 text-sm text-muted">¿Aún no eres miembro? <Link href="/unete" className="text-text underline underline-offset-2">Únete gratis</Link>.</p>
    </section>
  );
}
