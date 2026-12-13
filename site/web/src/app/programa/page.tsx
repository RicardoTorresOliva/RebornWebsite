import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { CtaBand } from '@/components/CtaBand';
import { program, pillars } from '@/content/site';

export const metadata: Metadata = { title: 'Programa', description: program.lead, alternates: { canonical: '/programa' } };

export default function Programa() {
  return (
    <>
      <PageHero eyebrow={program.eyebrow} title={program.title} lead={program.lead} />
      <Section title="Las cuatro etapas">
        <ol className="grid gap-4 md:grid-cols-4">
          {pillars.map((p) => (
            <li key={p.id} className="card p-6">
              <p className="font-mono text-sm text-muted">{p.step}</p>
              <h3 className="t-heading mt-3">{p.title}</h3>
              <p className="mt-2 text-[0.95rem] text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Qué vas a aprender" lead="Contenido que se revisa cada mes. Este es el punto de partida.">
        <div className="grid gap-4 md:grid-cols-3">
          {program.curriculum.map((c) => (
            <div key={c.stage} className="card p-7">
              <h3 className="t-heading">{c.stage}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.items.map((i) => (
                  <li key={i} className="flex gap-3 text-muted">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />{i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Formatos" lead="Elige el nivel de compromiso que te sirva hoy.">
        <ul className="grid gap-4 sm:grid-cols-2">
          {program.formats.map((f) => (
            <li key={f.title} className="card flex items-start justify-between gap-6 p-7">
              <div>
                <h3 className="t-heading">{f.title}</h3>
                <p className="mt-2 text-muted">{f.body}</p>
              </div>
              <span className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-muted">{f.commitment}</span>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
