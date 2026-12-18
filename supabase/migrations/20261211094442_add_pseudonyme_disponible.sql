-- Le pseudonyme est-il libre ? (appelable avant même d'avoir un compte)
-- security definer : un visiteur anonyme n'a pas le droit de lire "profiles",
-- mais cette fonction ne révèle qu'un oui/non.
create or replace function public.pseudonyme_disponible(p_pseudonyme text)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select not exists (
    select 1 from public.profiles
    where lower(pseudonyme) = lower(trim(p_pseudonyme))
  );
$$;

revoke all on function public.pseudonyme_disponible(text) from public;
grant execute on function public.pseudonyme_disponible(text) to anon, authenticated;