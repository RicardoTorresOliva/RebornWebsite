import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { CtaBand } from '@/components/CtaBand';
import { community } from '@/content/site';

export const metadata: Metadata = { title: 'Comunidad', description: community.lead, alternates: { canonical: '/comunidad' } };

export default function Comunidad() {
  return (
    <>
      <PageHero eyebrow={community.eyebrow} title={community.title} lead={community.lead} />
      <Section title="Qué hacemos">
        <ul className="grid gap-4 sm:grid-cols-2">
          {community.activities.map((a) => (
            <li key={a.title} className="card p-7">
              <h3 className="t-heading">{a.title}</h3>
              <p className="mt-2 text-muted">{a.body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Nuestros valores">
        <ul className="flex flex-wrap gap-3">
          {community.values.map((v) => (
            <li key={v} className="rounded-full border border-line bg-white/[0.03] px-5 py-2.5 text-[0.975rem]">{v}</li>
          ))}
        </ul>
      </Section>
      <Section title="Próximos eventos">
        <div className="card p-8 text-center">
          <p className="t-heading">Estamos preparando el primer taller y demo night.</p>
          <p className="mt-2 text-muted">Únete a la lista y te avisamos antes que a nadie.</p>
          <Link href="/unete" className="btn btn-primary mt-6">Avísame</Link>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
