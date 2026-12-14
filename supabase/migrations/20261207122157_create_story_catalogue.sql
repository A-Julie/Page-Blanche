-- =====================================================
-- FONCTION : âge de l'utilisateur connecté (null si non connecté)
-- security definer car un visiteur anonyme n'a pas le droit de lire profiles.
-- auth.uid() fonctionne quand même : il lit le jeton de la requête en cours.
-- =====================================================
create or replace function public.user_age()
returns integer
language sql
security definer
stable
set search_path = public
as $$
  select extract(year from age(current_date, date_naissance))::integer
  from public.profiles
  where id = auth.uid();
$$;

revoke all on function public.user_age() from public;
grant execute on function public.user_age() to anon, authenticated;

-- =====================================================
-- HISTOIRES DU CATALOGUE
-- =====================================================
create table public.story_templates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  tagline text not null,                 -- phrase d'accroche (vignette)
  genre_label text not null,             -- ex. « Romance · Contemporain »
  plot text not null,                    -- résumé de la fiche
  category text not null
    check (category in ('Romance', 'Fantasy', 'Mystère', 'Science-fiction', 'Action')),
  subcategories text[] not null default '{}',
  keywords text[] not null default '{}',
  language_levels text[] not null default '{courant}',
  min_characters smallint not null default 2,
  max_characters smallint not null default 2,
  age_minimum smallint not null default 0 check (age_minimum between 0 and 18),
  cover_key text,
  symbol text,
  badge text not null default 'À découvrir'
    check (badge in ('À découvrir', 'Nouveau', 'Populaire')),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint characters_range
    check (min_characters >= 1 and max_characters >= min_characters),
  constraint language_levels_valid
    check (
      cardinality(language_levels) > 0
      and language_levels <@ array['familier', 'courant', 'soutenu']
    )
);

create trigger story_templates_set_updated_at
  before update on public.story_templates
  for each row execute function public.set_updated_at();

-- =====================================================
-- CHAPITRES DES HISTOIRES
-- =====================================================
create table public.template_chapters (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.story_templates(id) on delete cascade,
  number smallint not null check (number > 0),
  title text not null,
  synopsis text not null,
  demo_content text not null default '',
  unique (template_id, number)
);

-- =====================================================
-- SÉCURITÉ
-- =====================================================
alter table public.story_templates enable row level security;
alter table public.template_chapters enable row level security;

-- Histoires : publiées, et (tout public OU utilisateur connecté assez âgé).
-- (select ...) autour de la fonction : Postgres l'évalue une seule fois
-- au lieu de la rappeler pour chaque ligne.
create policy "Catalogue visible selon publication et âge"
  on public.story_templates for select
  to anon, authenticated
  using (
    published
    and (
      age_minimum = 0
      or coalesce((select public.user_age()), 0) >= age_minimum
    )
  );

-- Chapitres : réservés aux utilisateurs connectés, et seulement si
-- l'histoire parente est visible pour eux (la sous-requête passe par la
-- RLS de story_templates : l'âge est donc contrôlé automatiquement).
create policy "Chapitres visibles si l'histoire l'est"
  on public.template_chapters for select
  to authenticated
  using (
    exists (
      select 1 from public.story_templates t
      where t.id = template_chapters.template_id
    )
  );

grant select on public.story_templates to anon, authenticated;
grant select on public.template_chapters to authenticated;