-- =====================================================
-- FAVORIS (= la bibliothèque de l'utilisateur)
-- =====================================================
create table public.favorites (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  template_id uuid not null references public.story_templates(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (profile_id, template_id)
);

-- La clé primaire accélère "les favoris d'un utilisateur".
-- Cet index accélère "qui a mis cette histoire en favori ?" (popularité, suppression en cascade).
create index favorites_template_id_idx on public.favorites (template_id);

-- =====================================================
-- PROGRESSION DE LECTURE
-- =====================================================
create table public.reading_progress (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  template_id uuid not null references public.story_templates(id) on delete cascade,
  current_chapter smallint not null default 1,
  completed_chapters smallint[] not null default '{}',
  status text not null default 'en_cours'
    check (status in ('en_cours', 'terminee')),
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  primary key (profile_id, template_id),

  -- Le chapitre actuel doit exister pour cette histoire.
  foreign key (template_id, current_chapter)
    references public.template_chapters (template_id, number),

  -- Chapitres terminés : numéros positifs, liste de taille raisonnable.
  constraint completed_chapters_valid
    check (cardinality(completed_chapters) <= 100 and 0 < all (completed_chapters))
);

create index reading_progress_template_id_idx on public.reading_progress (template_id);

create trigger reading_progress_set_updated_at
  before update on public.reading_progress
  for each row execute function public.set_updated_at();

-- =====================================================
-- SÉCURITÉ : RLS
-- =====================================================
alter table public.favorites enable row level security;
alter table public.reading_progress enable row level security;

-- Favoris
create policy "Un utilisateur voit ses favoris"
  on public.favorites for select
  using (auth.uid() = profile_id);

create policy "Un utilisateur ajoute un favori sur une histoire visible"
  on public.favorites for insert
  with check (
    auth.uid() = profile_id
    and exists (
      select 1 from public.story_templates t
      where t.id = favorites.template_id      -- passe par la RLS (âge, publication)
    )
  );

create policy "Un utilisateur retire ses favoris"
  on public.favorites for delete
  using (auth.uid() = profile_id);

-- Progression
create policy "Un utilisateur voit sa progression"
  on public.reading_progress for select
  using (auth.uid() = profile_id);

create policy "Un utilisateur démarre une histoire visible"
  on public.reading_progress for insert
  with check (
    auth.uid() = profile_id
    and exists (
      select 1 from public.story_templates t
      where t.id = reading_progress.template_id
    )
  );

create policy "Un utilisateur met à jour sa progression"
  on public.reading_progress for update
  using (auth.uid() = profile_id)
  with check (auth.uid() = profile_id);

create policy "Un utilisateur peut recommencer une histoire"
  on public.reading_progress for delete
  using (auth.uid() = profile_id);

-- =====================================================
-- SÉCURITÉ : GRANT
-- =====================================================
grant select, insert, delete on public.favorites to authenticated;

grant select, delete on public.reading_progress to authenticated;
grant insert (profile_id, template_id, current_chapter, completed_chapters, status)
  on public.reading_progress to authenticated;
grant update (current_chapter, completed_chapters, status)
  on public.reading_progress to authenticated;