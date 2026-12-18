-- =====================================================
-- PROFILS
-- Un profil = les infos publiques/privées d'un compte auth.users
-- =====================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  pseudonyme text not null check (char_length(pseudonyme) between 3 and 30),
  prenom text not null,
  nom text not null,
  date_naissance date not null,
  langue text not null default 'fr',
  newsletter boolean not null default false,
  conditions_acceptees_le timestamptz not null,
  created_at timestamptz not null default now()
);

-- Pseudonyme unique sans tenir compte des majuscules ("Alice" = "alice")
create unique index profiles_pseudonyme_unique
  on public.profiles (lower(pseudonyme));

-- =====================================================
-- SÉCURITÉ : RLS + GRANT
-- =====================================================
alter table public.profiles enable row level security;

create policy "Un utilisateur voit son propre profil"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Un utilisateur modifie son propre profil"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Pas de policy INSERT ni DELETE : le profil est créé par le trigger,
-- et supprimé en cascade quand le compte auth est supprimé.

-- GRANT par colonne : l'utilisateur ne peut modifier QUE ces champs.
-- (date_naissance et conditions_acceptees_le restent intouchables.)
grant select on public.profiles to authenticated;
grant update (pseudonyme, prenom, nom, langue, newsletter)
  on public.profiles to authenticated;

-- =====================================================
-- CRÉATION AUTOMATIQUE DU PROFIL À L'INSCRIPTION
-- =====================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if coalesce((new.raw_user_meta_data->>'conditions_acceptees')::boolean, false) is not true then
    raise exception 'Les conditions doivent être acceptées.';
  end if;

  insert into public.profiles (
    id, pseudonyme, prenom, nom, date_naissance, newsletter, conditions_acceptees_le
  )
  values (
    new.id,
    new.raw_user_meta_data->>'pseudonyme',
    new.raw_user_meta_data->>'prenom',
    new.raw_user_meta_data->>'nom',
    (new.raw_user_meta_data->>'date_naissance')::date,
    coalesce((new.raw_user_meta_data->>'newsletter')::boolean, false),
    now()
  );

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();