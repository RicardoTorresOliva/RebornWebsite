'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { nav, site } from '@/content/site';

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  // Cierra el menú móvil al navegar o con Escape (devolviendo el foco al disparador)
  useEffect(() => { if (menu.current) menu.current.open = false; }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="material-bar sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center" aria-label={`${site.name}, inicio`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG de marca con tamaño fijo, sin optimización */}
          <img src="/brand/reborn-lockup.svg" alt="" width={100} height={27} />
        </Link>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={path === item.href ? 'page' : undefined}
                  className="rounded-full px-3.5 py-2 text-[0.9375rem] text-muted transition-colors duration-150 hover:text-text aria-[current=page]:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/entrar" className="hidden rounded-full px-3.5 py-2 text-[0.9375rem] text-muted transition-colors duration-150 hover:text-text sm:inline-flex">Entrar</Link>
          <Link href="/unete" className="btn btn-primary !min-h-10 !px-4 text-[0.9375rem]">Únete</Link>
          <details ref={menu} className="relative md:hidden">
            <summary className="btn btn-ghost !min-h-10 !px-3 list-none [&::-webkit-details-marker]:hidden" aria-label="Abrir menú">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </summary>
            <nav aria-label="Móvil" className="menu-panel card material-bar absolute right-0 mt-2 w-56 p-2 shadow-2xl">
              <ul>
                {[...nav, { href: '/entrar', label: 'Entrar' }].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block rounded-xl px-3 py-2.5 text-text hover:bg-white/5">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
