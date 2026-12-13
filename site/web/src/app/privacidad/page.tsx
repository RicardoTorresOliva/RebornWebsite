import type { Metadata } from 'next';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Privacidad', description: 'Cómo Reborn Community trata tus datos personales.', alternates: { canonical: '/privacidad' },
};

export default function Privacidad() {
  const mail = <a className="underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>;
  return (
    <article className="mx-auto max-w-2xl px-5 py-20 md:py-28">
      <p className="t-eyebrow">Borrador pendiente de revisión legal</p>
      <h1 className="t-title mt-3">Política de privacidad</h1>
      <div className="mt-8 space-y-5 text-muted [&_h2]:t-heading [&_h2]:mt-10 [&_h2]:text-text">
        <p>Reborn Community recoge solo los datos que nos das en los formularios del sitio (nombre, correo, institución, carrera, interés y mensaje) para invitarte a la comunidad, a sus programas y eventos, o para responder a tu propuesta de colaboración.</p>
        <h2>Base y finalidad</h2>
        <p>Tratamos tus datos con tu consentimiento, que das al marcar la casilla del formulario, conforme a la Ley N.º 29733 de Protección de Datos Personales del Perú y su reglamento.</p>
        <h2>Con quién los compartimos</h2>
        <p>No vendemos tus datos. Solo los guardan los proveedores técnicos que usamos para operar el sitio y la comunidad.</p>
        <h2>Tus derechos</h2>
        <p>Puedes pedir acceso, rectificación, cancelación u oposición en cualquier momento escribiendo a {mail}.</p>
        <h2>Conservación</h2>
        <p>Guardamos tus datos mientras seas parte de la comunidad o hasta que nos pidas borrarlos.</p>
      </div>
    </article>
  );
}
