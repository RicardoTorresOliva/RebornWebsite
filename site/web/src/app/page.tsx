import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/Section';
import { CtaBand } from '@/components/CtaBand';
import { home, stats, pillars, differentiators, program } from '@/content/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 md:pb-28 md:pt-32">
          <p className="t-eyebrow enter enter-deco">{home.eyebrow}</p>
          <h1 className="t-display enter enter-lead mt-5 max-w-4xl">{home.title}</h1>
          <p className="t-lead enter enter-support mt-6 max-w-2xl">{home.lead}</p>
          <div className="enter enter-cta mt-10 flex flex-wrap gap-3">
            <Link href={home.primaryCta.href} className="btn btn-primary">{home.primaryCta.label}</Link>
            <Link href={home.secondaryCta.href} className="btn btn-ghost">{home.secondaryCta.label}</Link>
          </div>
        </div>
      </section>

      <Section eyebrow={home.problem.eyebrow} title={home.problem.title} lead={home.problem.body} id="por-que">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.value} className="card flex flex-col p-6">
              <p className="t-num text-4xl font-bold tracking-[-0.03em] text-accent">{s.value}</p>
              <p className="mt-3 flex-1 text-[0.975rem] leading-snug">{s.label}</p>
              <p className="mt-4 text-xs text-muted">Fuente: {s.source}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Cómo funciona" title="Aprender, construir, emprender, conectar." lead="Cuatro etapas que se refuerzan entre sí. La teoría justa, el resto se aprende haciendo.">
        <ol className="grid gap-4 md:grid-cols-2">
          {pillars.map((p) => (
            <li key={p.id} className="card p-7">
              <p className="font-mono text-sm text-muted">{p.step}</p>
              <h3 className="t-heading mt-3">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Lo que nos hace distintos" title="Ni academia ni otro curso online.">
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d) => (
            <li key={d.title} className="border-t border-line pt-5">
              <h3 className="t-heading">{d.title}</h3>
              <p className="mt-2 text-muted">{d.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Formatos" title="Entra por donde quieras." lead="Desde contenido gratuito hasta una cohorte completa.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {program.formats.map((f) => (
            <li key={f.title} className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">{f.commitment}</p>
              <h3 className="t-heading mt-3">{f.title}</h3>
              <p className="mt-2 text-[0.95rem] text-muted">{f.body}</p>
            </li>
          ))}
        </ul>
        <Link href="/programa" className="btn btn-ghost mt-10">Ver el programa completo</Link>
      </Section>

      <CtaBand />
    </>
  );
}
