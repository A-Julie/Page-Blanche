-- =====================================================
-- FONCTION RÉUTILISABLE : mettre à jour "updated_at" automatiquement
-- (on s'en resservira pour d'autres tables)
-- =====================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =====================================================
-- PRÉFÉRENCES DE LECTURE : questionnaire + compagnon
-- =====================================================
create table public.reading_preferences (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  companion text check (companion in ('chouette', 'pigeon', 'coq', 'griffon')),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- On ne fait pas confiance au client : on verrouille le contenu du jsonb.
  constraint answers_is_object
    check (jsonb_typeof(answers) = 'object'),
  constraint answers_known_keys
    check (
      answers - array[
        'couleurs', 'personnalite', 'jeux', 'genres',
        'langage', 'souscategories', 'envies'
      ] = '{}'::jsonb
    ),
  constraint answers_max_size
    check (octet_length(answers::text) < 8000)
);

create trigger reading_preferences_set_updated_at
  before update on public.reading_preferences
  for each row execute function public.set_updated_at();

-- =====================================================
-- SÉCURITÉ : RLS + GRANT
-- =====================================================
alter table public.reading_preferences enable row level security;

create policy "Un utilisateur voit ses préférences"
  on public.reading_preferences for select
  using (auth.uid() = profile_id);

create policy "Un utilisateur crée ses préférences"
  on public.reading_preferences for insert
  with check (auth.uid() = profile_id);

create policy "Un utilisateur modifie ses préférences"
  on public.reading_preferences for update
  using (auth.uid() = profile_id)
  with check (auth.uid() = profile_id);

grant select on public.reading_preferences to authenticated;
grant insert (profile_id, answers, companion, completed_at)
  on public.reading_preferences to authenticated;
grant update (answers, companion, completed_at)
  on public.reading_preferences to authenticated;