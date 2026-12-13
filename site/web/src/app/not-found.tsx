import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-32 text-center">
      <p className="t-eyebrow">Error 404</p>
      <h1 className="t-title mt-3">Esta página no existe.</h1>
      <p className="t-lead mt-4">Quizá cambió de lugar. Vuelve al inicio o únete a la comunidad.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-ghost">Ir al inicio</Link>
        <Link href="/unete" className="btn btn-primary">Únete</Link>
      </div>
    </section>
  );
}
