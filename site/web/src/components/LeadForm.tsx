'use client';

/**
 * Formulario de captación (inscripción o contacto de aliados).
 * Envío: POST JSON a NEXT_PUBLIC_FORMS_ENDPOINT. Sin endpoint, lo dice con honestidad y ofrece
 * el correo: nunca finge éxito. Almacenamiento: pendiente P-008 (SDD, datos personales).
 */
import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { join, site } from '@/content/site';

export type Field = {
  name: string; label: string; type?: 'text' | 'email'; required?: boolean;
  autoComplete?: string; options?: string[]; textarea?: boolean;
};
type Status = { tone: 'ok' | 'info' | 'error'; key: 'success' | 'closed' | 'error' } | null;
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(el: Control): string {
  if (el instanceof HTMLInputElement && el.type === 'checkbox') {
    return el.required && !el.checked ? 'Necesitamos tu consentimiento para contactarte.' : '';
  }
  const v = el.value.trim();
  if (el.required && !v) return 'Este campo es obligatorio.';
  if (el.type === 'email' && v && !EMAIL.test(v)) return 'Revisa el correo, parece incompleto.';
  return '';
}

export function LeadForm({ kind, fields, submitLabel }: { kind: 'unete' | 'aliados'; fields: Field[]; submitLabel: string }) {
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const endpoint = process.env.NEXT_PUBLIC_FORMS_ENDPOINT ?? '';

  const check = (el: Control) => {
    const msg = validate(el);
    setErrors((prev) => ({ ...prev, [el.name]: msg }));
    return !msg;
  };
  // Validación en línea: al salir del campo; en vivo una vez marcado como inválido
  const onBlur = (e: React.FocusEvent<Control>) => check(e.currentTarget);
  const onInput = (e: React.FormEvent<Control>) => { if (errors[e.currentTarget.name]) check(e.currentTarget); };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = form.current!;
    const controls = Array.from(el.querySelectorAll<Control>('[data-validate]'));
    const ok = controls.map(check);
    const first = ok.indexOf(false);
    if (first !== -1) { controls[first].focus(); return; }

    const data = Object.fromEntries(new FormData(el).entries());
    if (data.empresa_web) { setStatus({ tone: 'ok', key: 'success' }); el.reset(); return; } // bot
    delete data.empresa_web;
    if (!endpoint) { setStatus({ tone: 'info', key: 'closed' }); return; }

    setBusy(true);
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, ...data }) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ tone: 'ok', key: 'success' }); el.reset(); setErrors({});
    } catch {
      setStatus({ tone: 'error', key: 'error' });
    } finally {
      setBusy(false);
    }
  }

  const id = (name: string) => `${uid}-${name}`;
  const errId = (name: string) => `${uid}-${name}-err`;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="card space-y-5 p-6 md:p-8">
      {fields.map((f) => {
        const common = {
          id: id(f.name), name: f.name, required: f.required, className: 'field', 'data-validate': '',
          'aria-invalid': errors[f.name] ? true : undefined, 'aria-describedby': errId(f.name), onBlur, onInput,
        } as const;
        return (
          <div key={f.name}>
            <label htmlFor={id(f.name)} className="mb-2 block text-sm font-medium">
              {f.label}{!f.required && <span className="text-muted"> (opcional)</span>}
            </label>
            {f.options ? (
              <select {...common} defaultValue="" onChange={onInput}>
                <option value="">Elige una opción</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.textarea ? (
              <textarea {...common} rows={4} maxLength={2000} />
            ) : (
              <input {...common} type={f.type ?? 'text'} autoComplete={f.autoComplete} maxLength={200} />
            )}
            <p id={errId(f.name)} className="mt-1.5 min-h-5 text-sm text-danger" aria-live="polite">{errors[f.name]}</p>
          </div>
        );
      })}

      <div className="hp" aria-hidden="true">
        <label>No completes este campo<input type="text" name="empresa_web" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" name="consent" required data-validate="" onChange={onInput}
                 aria-invalid={errors.consent ? true : undefined} aria-describedby={errId('consent')}
                 className="mt-0.5 size-5 shrink-0 accent-[var(--color-accent)]" />
          <span>
            Acepto que Reborn Community use mis datos para contactarme, según la{' '}
            <Link href="/privacidad" className="underline underline-offset-2 hover:text-text">política de privacidad</Link>.
          </span>
        </label>
        <p id={errId('consent')} className="mt-1.5 min-h-5 text-sm text-danger" aria-live="polite">{errors.consent}</p>
      </div>

      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={busy} aria-busy={busy || undefined}>
        <span className="btn-label">{submitLabel}</span>
      </button>

      <div role="status" aria-live="polite">
        {status && (
          <p className="form-status text-[0.975rem]" data-tone={status.tone}>
            {status.key === 'success' && join.success}
            {status.key === 'error' && 'No pudimos enviar tus datos. Revisa tu conexión e inténtalo de nuevo.'}
            {status.key === 'closed' && (
              <>{join.closed} <a href={`mailto:${site.contactEmail}`} className="underline">{site.contactEmail}</a></>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
