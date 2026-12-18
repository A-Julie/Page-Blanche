-- Ordre d'affichage voulu par la rédaction (1, 2, 3…)
alter table public.story_templates
  add column position smallint not null default 0;