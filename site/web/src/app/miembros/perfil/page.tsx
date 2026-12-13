import { redirect } from 'next/navigation';
import { getMember } from '@/lib/supabase/server';
import { ProfileForm } from '@/components/ProfileForm';

export const dynamic = 'force-dynamic';

export default async function Perfil() {
  const member = await getMember();
  if (!member) redirect('/entrar?next=/miembros/perfil');
  const { data: profile } = await member.supabase
    .from('profiles').select('nombre, universidad, carrera, interes, consent_at').eq('id', member.userId).maybeSingle();

  return (
    <div className="mt-10 max-w-2xl">
      <p className="t-eyebrow">Mi perfil</p>
      <h1 className="t-title mt-3">Tus datos</h1>
      <p className="t-lead mt-3">Solo tú y el equipo de Reborn pueden verlos. Correo: {member.email}</p>
      <div className="mt-8">
        <ProfileForm initial={profile ?? null} />
      </div>
    </div>
  );
}
