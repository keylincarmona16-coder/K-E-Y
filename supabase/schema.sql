-- Ejecutar en Supabase SQL Editor.
-- La contraseña permanece exclusivamente en auth.users.
create table if not exists public."Correos" (
  "id" uuid primary key,
  "Fecha_registro" timestamptz not null default now(),
  "correo_electronico" text not null,
  "nombre_usuario" text not null
);

alter table public."Correos" enable row level security;

create policy "Correos: cada usuario ve su perfil"
on public."Correos" for select
to authenticated
using ((select auth.uid()) = "id");

create policy "Correos: cada usuario crea su perfil"
on public."Correos" for insert
to authenticated
with check ((select auth.uid()) = "id");

create or replace function public.crear_perfil_correo()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public."Correos" ("id", "correo_electronico", "nombre_usuario")
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'nombre_usuario', split_part(new.email, '@', 1))
  )
  on conflict ("id") do nothing;
  return new;
end;
$$;

drop trigger if exists crear_perfil_despues_de_registro on auth.users;
create trigger crear_perfil_despues_de_registro
after insert on auth.users
for each row execute procedure public.crear_perfil_correo();
