import Link from 'next/link';
import { home } from '@/content/site';

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="card relative overflow-hidden px-6 py-14 text-center md:px-12 md:py-20">
        <div aria-hidden="true" className="cta-glow pointer-events-none absolute inset-x-0 -top-32 mx-auto h-64 max-w-xl rounded-full" />
        <h2 className="t-title relative">{home.closing.title}</h2>
        <p className="t-lead relative mx-auto mt-4 max-w-xl">{home.closing.body}</p>
        <div className="relative mt-8 flex justify-center">
          <Link href={home.primaryCta.href} className="btn btn-primary">{home.primaryCta.label}</Link>
        </div>
      </div>
    </section>
  );
}
