'use client';

/**
 * Formulario de captación (inscripción o contacto de aliados).
 * Envío: server action recibida por props (Supabase). Sin Supabase configurado, lo dice con
 * honestidad y ofrece el correo: nunca finge éxito.
 */
import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { join, site } from '@/content/site';
import type { FormResult } from '@/app/actions/forms';

export type Field = {
  name: string; label: string; type?: 'text' | 'email'; required?: boolean;
  autoComplete?: string; options?: string[]; textarea?: boolean;
};
type Status = { tone: 'ok' | 'info' | 'error'; key: 'success' | 'closed' | 'error' | 'invalid' } | null;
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

export function LeadForm({ kind, fields, submitLabel, action, successText = join.success, consent = true, hidden }: {
  kind: string; fields: Field[]; submitLabel: string;
  action: (data: Record<string, string>) => Promise<FormResult>;
  successText?: string; consent?: boolean; hidden?: Record<string, string>;
}) {
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);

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

    const data = Object.fromEntries(Array.from(new FormData(el).entries()).map(([k, v]) => [k, String(v)]));
    if (data.empresa_web) { setStatus({ tone: 'ok', key: 'success' }); el.reset(); return; } // bot
    delete data.empresa_web;

    setBusy(true);
    try {
      const res = await action({ ...hidden, ...data });
      if (res.ok) { setStatus({ tone: 'ok', key: 'success' }); el.reset(); setErrors({}); }
      else setStatus({ tone: res.code === 'closed' ? 'info' : 'error', key: res.code });
    } catch {
      setStatus({ tone: 'error', key: 'error' });
    } finally {
      setBusy(false);
    }
  }

  const id = (name: string) => `${uid}-${name}`;
  const errId = (name: string) => `${uid}-${name}-err`;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate data-kind={kind} className="card space-y-5 p-6 md:p-8">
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

      {consent && <div>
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
      </div>}

      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={busy} aria-busy={busy || undefined}>
        <span className="btn-label">{submitLabel}</span>
      </button>

      <div role="status" aria-live="polite">
        {status && (
          <p className="form-status text-[0.975rem]" data-tone={status.tone}>
            {status.key === 'success' && successText}
            {status.key === 'invalid' && 'Revisa los datos del formulario e inténtalo de nuevo.'}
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
