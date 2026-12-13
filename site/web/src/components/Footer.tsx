import Link from 'next/link';
import { nav, site } from '@/content/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/reborn-lockup.svg" alt={site.name} width={111} height={30} />
          <p className="mt-2 max-w-sm text-sm text-muted">{site.tagline}</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}><Link href={item.href} className="text-muted hover:text-text">{item.label}</Link></li>
            ))}
            <li><Link href="/unete" className="text-muted hover:text-text">Únete</Link></li>
          </ul>
        </nav>
        <div className="space-y-2 text-sm">
          <a href={`mailto:${site.contactEmail}`} className="block text-muted hover:text-text">{site.contactEmail}</a>
          <Link href="/privacidad" className="block text-muted hover:text-text">Privacidad</Link>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-xs text-muted">© {year} {site.name}</p>
    </footer>
  );
}
