import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/Section';
import { LeadForm, type Field } from '@/components/LeadForm';
import { partners } from '@/content/site';
import { partnerAction } from '@/app/actions/forms';

export const metadata: Metadata = { title: 'Para empresas', description: partners.lead, alternates: { canonical: '/aliados' } };

const fields: Field[] = [
  { name: 'nombre', label: 'Nombre', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Correo de trabajo', type: 'email', required: true, autoComplete: 'email' },
  { name: 'organizacion', label: 'Organización', required: true, autoComplete: 'organization' },
  { name: 'tipo', label: 'Tipo de organización', required: true, options: ['MYPE', 'Empresa', 'Universidad o instituto', 'Empresa de IA o cloud', 'Otro'] },
  { name: 'mensaje', label: '¿Cómo te gustaría colaborar?', textarea: true },
];

export default function Aliados() {
  return (
    <>
      <PageHero eyebrow={partners.eyebrow} title={partners.title} lead={partners.lead} />
      <Section title="Cómo podemos trabajar juntos">
        <ul className="grid gap-4 sm:grid-cols-2">
          {partners.offers.map((o) => (
            <li key={o.title} className="card p-7">
              <h3 className="t-heading">{o.title}</h3>
              <p className="mt-2 text-muted">{o.body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Conversemos" lead="Cuéntanos qué tienes en mente y te respondemos en pocos días.">
        <div className="max-w-2xl"><LeadForm kind="aliados" fields={fields} submitLabel="Enviar" action={partnerAction} successText="¡Gracias! Te responderemos en pocos días." /></div>
      </Section>
    </>
  );
}
