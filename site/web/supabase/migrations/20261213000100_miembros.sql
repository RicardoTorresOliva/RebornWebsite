-- Acceso de miembros de Reborn Community (spec: site/planning/specs/acceso-miembros/).
-- Principio: cada miembro solo ve y edita lo suyo (RLS). Datos personales mínimos (Ley 29733).

-- Perfiles ---------------------------------------------------------------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  nombre      text not null check (char_length(nombre) between 1 and 200),
  universidad text check (char_length(universidad) <= 200),
  carrera     text check (char_length(carrera) <= 200),
  interes     text check (char_length(interes) <= 200),
  consent_at  timestamptz,           -- null = perfil incompleto (p. ej. alta con Google): se pide al entrar
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
alter table public.profiles enable row level security;

create policy "perfil propio: leer" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "perfil propio: editar" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- El perfil se crea al registrarse, desde los metadatos enviados por /unete.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, nombre, universidad, carrera, interes, consent_at)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'nombre', ''), nullif(new.raw_user_meta_data ->> 'full_name', ''), split_part(new.email, '@', 1)),
    nullif(new.raw_user_meta_data ->> 'universidad', ''),
    new.raw_user_meta_data ->> 'carrera',
    new.raw_user_meta_data ->> 'interes',
    (new.raw_user_meta_data ->> 'consent_at')::timestamptz
  );
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- Eventos e inscripciones -------------------------------------------------
create table public.events (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  descripcion text,
  inicio      timestamptz not null,
  lugar       text,
  url         text,
  created_at  timestamptz not null default now()
);
alter table public.events enable row level security;
create policy "eventos: leer miembros" on public.events for select to authenticated using (true);

create table public.registrations (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  event_id   uuid not null references public.events (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, event_id)
);
create index registrations_user_idx on public.registrations (user_id);
alter table public.registrations enable row level security;
create policy "inscripción propia: leer" on public.registrations
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "inscripción propia: crear" on public.registrations
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "inscripción propia: borrar" on public.registrations
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Recursos para miembros --------------------------------------------------
create table public.resources (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  descripcion text,
  url         text not null,
  orden       int not null default 0,
  created_at  timestamptz not null default now()
);
alter table public.resources enable row level security;
create policy "recursos: leer miembros" on public.resources for select to authenticated using (true);

-- Contactos de aliados (formulario público, solo inserción) ---------------
create table public.partner_leads (
  id           uuid primary key default gen_random_uuid(),
  nombre       text not null check (char_length(nombre) between 1 and 200),
  email        text not null check (char_length(email) between 3 and 200),
  organizacion text not null check (char_length(organizacion) between 1 and 200),
  tipo         text not null check (char_length(tipo) <= 100),
  mensaje      text check (char_length(mensaje) <= 2000),
  consent_at   timestamptz not null default now(),
  created_at   timestamptz not null default now()
);
alter table public.partner_leads enable row level security;
create policy "aliados: enviar" on public.partner_leads for insert to anon, authenticated with check (true);
-- Sin política de lectura: solo el equipo lo ve desde el panel de Supabase.
