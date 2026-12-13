import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getMember } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { signOutAction } from '@/app/actions/members';

export const metadata: Metadata = { title: 'Área de miembros', robots: { index: false } };

export default async function MembersLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) redirect('/entrar');
  const member = await getMember();
  if (!member) redirect('/entrar?next=/miembros');

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <nav aria-label="Área de miembros" className="flex gap-1">
          <Link href="/miembros" className="rounded-full px-3.5 py-2 text-[0.9375rem] text-muted hover:text-text">Inicio</Link>
          <Link href="/miembros/perfil" className="rounded-full px-3.5 py-2 text-[0.9375rem] text-muted hover:text-text">Mi perfil</Link>
        </nav>
        <form action={signOutAction}>
          <button type="submit" className="btn btn-ghost !min-h-10 !px-4 text-[0.9375rem]">Salir</button>
        </form>
      </div>
      {children}
    </div>
  );
}
