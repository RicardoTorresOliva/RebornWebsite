'use client';

import Link from 'next/link';
import { useState } from 'react';
import { updateProfileAction } from '@/app/actions/members';
import { join } from '@/content/site';

type Profile = { nombre: string; universidad: string | null; carrera: string | null; interes: string | null; consent_at: string | null };

export function ProfileForm({ initial }: { initial: Profile | null }) {
  const [status, setStatus] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const needsConsent = !initial?.consent_at;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(Array.from(new FormData(form).entries()).map(([k, v]) => [k, String(v)]));
    if (!data.nombre?.trim() || !data.universidad?.trim()) { setStatus({ tone: 'error', text: 'Nombre y universidad son obligatorios.' }); return; }
    if (needsConsent && data.consent !== 'on') { setStatus({ tone: 'error', text: 'Necesitamos tu consentimiento para continuar.' }); return; }
    setBusy(true);
    const res = await updateProfileAction(data).catch(() => ({ ok: false as const, code: 'error' as const }));
    setBusy(false);
    setStatus(res.ok ? { tone: 'ok', text: 'Guardado.' } : { tone: 'error', text: 'No pudimos guardar. Inténtalo de nuevo.' });
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6 md:p-8">
      <Text name="nombre" label="Nombre" value={initial?.nombre} required autoComplete="name" />
      <Text name="universidad" label="Universidad o instituto" value={initial?.universidad} required autoComplete="organization" />
      <Text name="carrera" label="Carrera" value={initial?.carrera} />
      <div>
        <label htmlFor="pf-interes" className="mb-2 block text-sm font-medium">¿Qué te gustaría lograr?</label>
        <select id="pf-interes" name="interes" defaultValue={initial?.interes ?? ''} className="field">
          <option value="">Elige una opción</option>
          {join.interests.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      {needsConsent && (
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 accent-[var(--color-accent)]" />
          <span>Acepto que Reborn Community use mis datos según la <Link href="/privacidad" className="underline underline-offset-2">política de privacidad</Link>.</span>
        </label>
      )}
      <button type="submit" className="btn btn-primary" disabled={busy} aria-busy={busy || undefined}><span className="btn-label">Guardar</span></button>
      <div role="status" aria-live="polite">
        {status && <p className="form-status" data-tone={status.tone}>{status.text}</p>}
      </div>
    </form>
  );
}

function Text({ name, label, value, required, autoComplete }: { name: string; label: string; value?: string | null; required?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={`pf-${name}`} className="mb-2 block text-sm font-medium">
        {label}{!required && <span className="text-muted"> (opcional)</span>}
      </label>
      <input id={`pf-${name}`} name={name} defaultValue={value ?? ''} required={required} maxLength={200} autoComplete={autoComplete} className="field" />
    </div>
  );
}
