import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { LeadForm, type Field } from '@/components/LeadForm';
import { join } from '@/content/site';

export const metadata: Metadata = { title: 'Únete', description: join.lead, alternates: { canonical: '/unete' } };

const fields: Field[] = [
  { name: 'nombre', label: 'Nombre', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Correo', type: 'email', required: true, autoComplete: 'email' },
  { name: 'universidad', label: 'Universidad o instituto', required: true, autoComplete: 'organization' },
  { name: 'carrera', label: 'Carrera' },
  { name: 'interes', label: '¿Qué te gustaría lograr?', required: true, options: join.interests },
];

export default function Unete() {
  return (
    <>
      <PageHero eyebrow={join.eyebrow} title={join.title} lead={join.lead} />
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="max-w-2xl"><LeadForm kind="unete" fields={fields} submitLabel="Quiero unirme" /></div>
      </section>
    </>
  );
}
