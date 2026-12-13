import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getMember } from '@/lib/supabase/server';
import { toggleRegistrationAction } from '@/app/actions/members';

export const dynamic = 'force-dynamic';

const fmt = new Intl.DateTimeFormat('es-PE', { dateStyle: 'full', timeStyle: 'short', timeZone: 'America/Lima' });

export default async function MembersHome() {
  const member = await getMember();
  if (!member) redirect('/entrar?next=/miembros');
  const { supabase, userId } = member;

  const [profileRes, eventsRes, regsRes, resourcesRes] = await Promise.all([
    supabase.from('profiles').select('nombre, universidad, consent_at').eq('id', userId).maybeSingle(),
    supabase.from('events').select('id, titulo, descripcion, inicio, lugar, url').gte('inicio', new Date().toISOString()).order('inicio').limit(10),
    supabase.from('registrations').select('event_id').eq('user_id', userId),
    supabase.from('resources').select('id, titulo, descripcion, url').order('orden').limit(20),
  ]);

  const failed = [profileRes, eventsRes, regsRes, resourcesRes].some((r) => r.error);
  const profile = profileRes.data;
  const complete = Boolean(profile?.consent_at && profile?.universidad);
  const registered = new Set((regsRes.data ?? []).map((r) => r.event_id));
  const events = eventsRes.data ?? [];
  const resources = resourcesRes.data ?? [];
  const invite = process.env.COMMUNITY_INVITE_URL;

  return (
    <div className="mt-10 space-y-14">
      <header>
        <p className="t-eyebrow">Área de miembros</p>
        <h1 className="t-title mt-3">Hola{profile?.nombre ? `, ${profile.nombre.split(' ')[0]}` : ''}.</h1>
        <p className="t-lead mt-3">Aquí ves tus eventos, recursos y el acceso a la comunidad.</p>
      </header>

      {failed && (
        <p role="alert" className="form-status" data-tone="error">No pudimos cargar parte de tu información. Recarga la página en un momento.</p>
      )}

      {!complete && (
        <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h2 className="t-heading">Completa tu perfil</h2>
            <p className="mt-1 text-muted">Cuéntanos tu universidad y acepta la política de privacidad para acceder a todo.</p>
          </div>
          <Link href="/miembros/perfil" className="btn btn-primary">Completar perfil</Link>
        </div>
      )}

      <section aria-labelledby="comunidad">
        <h2 id="comunidad" className="t-heading">Comunidad</h2>
        <div className="card mt-4 p-6">
          {complete && invite ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-muted">Entra al grupo donde compartimos proyectos, dudas y oportunidades.</p>
              <a href={invite} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Unirme al grupo</a>
            </div>
          ) : (
            <p className="text-muted">{complete ? 'Estamos abriendo el grupo de la comunidad. Te avisaremos por correo.' : 'Completa tu perfil para ver el enlace al grupo.'}</p>
          )}
        </div>
      </section>

      <section aria-labelledby="eventos">
        <h2 id="eventos" className="t-heading">Próximos eventos</h2>
        {events.length === 0 ? (
          <div className="card mt-4 p-6 text-muted">Aún no hay eventos publicados. Te avisaremos por correo cuando abramos el primero.</div>
        ) : (
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {events.map((e) => {
              const on = registered.has(e.id);
              return (
                <li key={e.id} className="card flex flex-col p-6">
                  <p className="text-sm text-muted">{fmt.format(new Date(e.inicio))}{e.lugar ? ` · ${e.lugar}` : ''}</p>
                  <h3 className="t-heading mt-2">{e.titulo}</h3>
                  {e.descripcion && <p className="mt-2 flex-1 text-muted">{e.descripcion}</p>}
                  <form action={toggleRegistrationAction} className="mt-5">
                    <input type="hidden" name="event_id" value={e.id} />
                    <input type="hidden" name="intent" value={on ? 'cancel' : 'join'} />
                    <button type="submit" className={on ? 'btn btn-ghost' : 'btn btn-primary'} disabled={!complete}>
                      {on ? 'Inscrito · cancelar' : 'Inscribirme'}
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="recursos">
        <h2 id="recursos" className="t-heading">Recursos</h2>
        {resources.length === 0 ? (
          <div className="card mt-4 p-6 text-muted">Pronto encontrarás aquí guías y herramientas seleccionadas por la comunidad.</div>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((r) => (
              <li key={r.id}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="card block h-full p-6 hover:bg-white/[0.04]">
                  <h3 className="t-heading">{r.titulo}</h3>
                  {r.descripcion && <p className="mt-2 text-muted">{r.descripcion}</p>}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
