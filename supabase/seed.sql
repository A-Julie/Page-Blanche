-- =====================================================
-- SEED : catalogue d'histoires (généré à partir de histoires.ts / chapitres.ts)
-- Rejouable sans danger : "on conflict ... do update" met à jour au lieu de dupliquer.
-- =====================================================

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'les-etoiles-de-minuit', 'Les étoiles de minuit', 'Certaines rencontres changent le cours d''une vie.', 'Romance · Contemporain', 'Une nuit d''été, deux inconnus se retrouvent sur le même toit pour regarder les étoiles. Aucun des deux ne sait que cette conversation va tout bouleverser.', 'Romance',
  array['Slow burn', 'Friends to lovers']::text[], array['contemporain', 'nuit', 'rencontre', 'émotions']::text[], array['courant', 'soutenu']::text[],
  2, 3, 0, 'nuit', '✦', 'À découvrir', true, 1
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'nos-chemins', 'Nos chemins', 'Deux vies. Une rencontre. Des choix.', 'Romance · Drame', 'Deux personnes que tout sépare se croisent au moment où leur vie bascule. À chaque carrefour, il faudra choisir entre ce qu''on veut et ce qu''on doit.', 'Romance',
  array['Slow burn', 'Seconde chance']::text[], array['drame', 'choix', 'destins croisés']::text[], array['courant']::text[],
  2, 4, 0, 'romance', '♡', 'À découvrir', true, 2
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'sous-le-meme-toit', 'Sous le même toit', 'Colocataires par erreur. Ennemis par principe.', 'Romance · Comédie', 'Une erreur de réservation et deux personnes que tout oppose se retrouvent à partager le même appartement. Les piques fusent, les regards s''attardent.', 'Romance',
  array['Enemies to lovers']::text[], array['comédie', 'colocation', 'tension', 'humour']::text[], array['familier', 'courant']::text[],
  2, 4, 0, 'romance', '♡', 'Nouveau', true, 3
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'les-lettres-de-novembre', 'Les lettres de novembre', 'Dix ans de silence. Une seule lettre.', 'Romance · Seconde chance', 'Une lettre jamais envoyée ressurgit d''un vieux carton. Elle réveille un amour qu''on croyait oublié et la question que personne n''avait osé poser.', 'Romance',
  array['Seconde chance', 'Slow burn']::text[], array['lettres', 'nostalgie', 'retrouvailles', 'émotions']::text[], array['courant', 'soutenu']::text[],
  2, 3, 0, 'nuit', '❦', 'À découvrir', true, 4
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'ce-qu-on-ne-dit-pas', 'Ce qu''on ne dit pas', 'Et si le meilleur ami était le bon ?', 'Romance · Amitié', 'Depuis le lycée, vous êtes inséparables. Mais quand l''un des deux commence à voir quelqu''un d''autre, certains silences deviennent très bruyants.', 'Romance',
  array['Friends to lovers', 'Triangle amoureux']::text[], array['amitié', 'jeunesse', 'comédie', 'sentiments']::text[], array['familier', 'courant']::text[],
  2, 4, 0, 'romance', '♡', 'Populaire', true, 5
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'ombres-et-velours', 'Ombres et velours', 'Une attirance dangereuse. Un jeu de pouvoir.', 'Romance · Dark romance', 'Dans un monde de privilèges et de secrets, un lien d''abord professionnel devient une obsession. Jusqu''où irez-vous pour ne pas perdre le contrôle ?', 'Romance',
  array['Dark romance']::text[], array['obsession', 'pouvoir', 'tension', 'dark romance']::text[], array['courant', 'soutenu']::text[],
  2, 3, 16, 'nuit', '✦', 'Nouveau', true, 6
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'le-bal-des-masques', 'Le bal des masques', 'Un nom caché. Un amour interdit.', 'Romance · Historique', 'Au détour d''un bal masqué, deux familles ennemies se rencontrent sans le savoir. Quand les masques tomberont, il faudra choisir son camp.', 'Romance',
  array['Amour interdit']::text[], array['historique', 'intrigue', 'bal', 'secrets']::text[], array['soutenu']::text[],
  2, 4, 0, 'romance', '❦', 'À découvrir', true, 7
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'le-royaume-oublie', 'Le royaume oublié', 'Un royaume disparu. Un secret à retrouver.', 'Fantasy · Aventure', 'Une carte à moitié effacée mène à un royaume que tout le monde croit imaginaire. Pour percer son secret, il faudra traverser des terres qui ne veulent pas être retrouvées.', 'Fantasy',
  array['Quête épique', 'Magie et prophéties']::text[], array['aventure', 'carte', 'mystère', 'voyage']::text[], array['courant', 'soutenu']::text[],
  2, 5, 0, 'royaume', '♜', 'Nouveau', true, 8
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'le-prix-du-trone', 'Le prix du trône', 'Dans ce royaume, chaque alliance a un prix.', 'Fantasy · Politique', 'Le roi est mort sans héritier désigné. Entre alliances fragiles et trahisons, chaque camp avance ses pions. Vous aussi.', 'Fantasy',
  array['Intrigues de cour']::text[], array['politique', 'trahison', 'alliances', 'pouvoir']::text[], array['soutenu']::text[],
  2, 5, 0, 'trone', '♛', 'Populaire', true, 9
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'l-academie-des-cendres', 'L''académie des Cendres', 'Bienvenue à l''académie. Ne fais confiance à personne.', 'Fantasy · Académie magique', 'Tu viens d''être admis dans la plus ancienne académie de magie du continent. Mais certains élèves disparaissent, et les professeurs se taisent.', 'Fantasy',
  array['Académie magique', 'Magie et prophéties']::text[], array['magie', 'académie', 'amitié', 'mystère']::text[], array['familier', 'courant']::text[],
  1, 5, 0, 'royaume', '✧', 'Populaire', true, 10
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'le-murmure-des-dragons', 'Le murmure des dragons', 'Les dragons ne sont pas morts. Ils attendent.', 'Fantasy · Créatures', 'On raconte que les dragons ont disparu depuis mille ans. Pourtant, une voix retentit dans la montagne et quelqu''un doit aller lui répondre.', 'Fantasy',
  array['Créatures et mondes cachés', 'Quête épique']::text[], array['dragons', 'aventure', 'légendes', 'montagne']::text[], array['courant', 'soutenu']::text[],
  2, 5, 0, 'royaume', '♜', 'À découvrir', true, 11
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'la-couronne-de-ronces', 'La couronne de ronces', 'Le pouvoir se paie toujours.', 'Fantasy · Dark fantasy', 'Un trône maudit, une reine à l''agonie et un royaume qui se meurt avec elle. Pour le sauver, il faudra faire des choix que personne n''oubliera.', 'Fantasy',
  array['Dark fantasy', 'Intrigues de cour']::text[], array['malédiction', 'pouvoir', 'sacrifice', 'sombre']::text[], array['soutenu']::text[],
  2, 4, 16, 'trone', '♛', 'Nouveau', true, 12
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'les-gardiens-de-la-lisiere', 'Les gardiens de la lisière', 'À la frontière des mondes, tout peut basculer.', 'Fantasy · Mondes cachés', 'Au bout du village, une forêt que personne ne traverse. Quand un enfant en revient sans souvenir, vous êtes les seuls à savoir où chercher.', 'Fantasy',
  array['Créatures et mondes cachés']::text[], array['forêt', 'créatures', 'amitié', 'secrets']::text[], array['familier', 'courant']::text[],
  2, 5, 0, 'royaume', '✧', 'À découvrir', true, 13
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'dernier-chapitre', 'Dernier chapitre', 'Chaque indice vous rapproche de la vérité.', 'Mystère · Thriller', 'Un écrivain disparaît en laissant un roman inachevé. Les indices sont cachés dans les pages, et quelqu''un cherche à les faire taire.', 'Mystère',
  array['Enquête à la Sherlock Holmes', 'Disparitions']::text[], array['thriller', 'enquête', 'indices', 'suspense']::text[], array['courant', 'soutenu']::text[],
  1, 4, 0, 'mystere', '⌕', 'À découvrir', true, 14
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'l-ombre-du-passe', 'L''ombre du passé', 'Le passé n''a jamais vraiment disparu.', 'Mystère · Psychologique', 'De retour dans la maison de son enfance, quelqu''un commence à se souvenir de choses qui ne se sont peut-être jamais produites.', 'Mystère',
  array['Thriller psychologique', 'Secrets de famille']::text[], array['psychologique', 'souvenirs', 'famille', 'suspense']::text[], array['courant', 'soutenu']::text[],
  1, 3, 0, 'ombre', '◈', 'Populaire', true, 15
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'huis-clos-au-manoir-vance', 'Huis clos au manoir Vance', 'Huit invités. Un coupable. Une nuit.', 'Mystère · Enquête', 'Une tempête coupe le manoir du monde. Au matin, le maître des lieux est retrouvé mort et tous les invités ont un secret à cacher.', 'Mystère',
  array['Huis clos', 'Enquête à la Sherlock Holmes']::text[], array['enquête', 'manoir', 'suspects', 'déduction']::text[], array['courant', 'soutenu']::text[],
  3, 5, 0, 'mystere', '⌕', 'Nouveau', true, 16
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'disparue-a-minuit', 'Disparue à minuit', 'Elle était là. Puis plus rien.', 'Mystère · Thriller', 'Ta meilleure amie ne répond plus depuis hier soir. Son téléphone est éteint, mais quelqu''un a posté une photo d''elle ce matin.', 'Mystère',
  array['Disparitions', 'Thriller psychologique']::text[], array['disparition', 'thriller', 'course contre la montre']::text[], array['familier', 'courant']::text[],
  1, 3, 0, 'ombre', '◈', 'Populaire', true, 17
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'la-maison-des-murmures', 'La maison des murmures', 'Certaines maisons ne vous laissent pas partir.', 'Mystère · Horreur', 'Vous héritez d''une vieille demeure dont personne ne parle dans la famille. La nuit, les murs se mettent à chuchoter vos noms.', 'Mystère',
  array['Horreur', 'Secrets de famille']::text[], array['horreur', 'maison hantée', 'famille', 'frissons']::text[], array['courant']::text[],
  2, 4, 16, 'ombre', '☾', 'À découvrir', true, 18
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'au-dela-des-etoiles', 'Au-delà des étoiles', 'Une mission qui pourrait changer l''humanité.', 'Science-fiction', 'Un signal venu de l''espace profond a été capté. L''équipage choisi pour aller à sa rencontre ignore que certains préféreraient qu''il ne revienne jamais.', 'Science-fiction',
  array['Exploration spatiale']::text[], array['espace', 'mission', 'premier contact', 'équipage']::text[], array['courant', 'soutenu']::text[],
  2, 5, 0, 'espace', '☄', 'À découvrir', true, 19
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'protocole-eden', 'Protocole Éden', 'L''ordre parfait a un prix.', 'Science-fiction · Dystopie', 'Une intelligence artificielle gère la ville depuis cinquante ans, sans erreur. Jusqu''au jour où elle commence à poser des questions.', 'Science-fiction',
  array['Intelligence artificielle', 'Dystopie']::text[], array['IA', 'dystopie', 'liberté', 'futur']::text[], array['courant']::text[],
  1, 4, 0, 'espace', '◎', 'Nouveau', true, 20
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'boucle-77', 'Boucle 77', 'Même journée. Même erreur. Cette fois, tout change ?', 'Science-fiction · Temps', 'Chaque matin, tu te réveilles le même jour. Il y a eu 77 boucles. Aujourd''hui, quelqu''un d''autre semble s''en souvenir aussi.', 'Science-fiction',
  array['Voyage dans le temps', 'Mondes parallèles']::text[], array['boucle temporelle', 'mystère', 'comédie', 'suspense']::text[], array['familier', 'courant']::text[],
  2, 4, 0, 'espace', '◎', 'Populaire', true, 21
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'les-cendres-du-monde-d-avant', 'Les cendres du monde d''avant', 'Tout s''est arrêté. Il faut continuer.', 'Science-fiction · Post-apocalyptique', 'Vingt ans après l''effondrement, un groupe de survivants entend parler d''un refuge intact. Le chemin est long et la confiance, rare.', 'Science-fiction',
  array['Post-apocalyptique', 'Dystopie']::text[], array['survie', 'post-apo', 'groupe', 'espoir']::text[], array['courant']::text[],
  2, 5, 0, 'espace', '☄', 'À découvrir', true, 22
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'nouvelle-generation', 'Nouvelle génération', 'Le monde attend ses prochains héros.', 'Action · Aventure', 'Les anciens héros ont tiré leur révérence. Une nouvelle équipe, encore inexpérimentée, doit apprendre à se battre ensemble avant que l''ennemi ne frappe.', 'Action',
  array['Héros ou héroïne ordinaire', 'Aventure et exploration']::text[], array['équipe', 'aventure', 'héros', 'amitié']::text[], array['familier', 'courant']::text[],
  2, 5, 0, 'action', '⚡', 'Nouveau', true, 23
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'code-fantome', 'Code Fantôme', 'Personne ne sait que vous existez.', 'Action · Espionnage', 'Une agence qui n''existe pas, une mission qui ne laisse aucune trace et un traître quelque part dans le groupe.', 'Action',
  array['Espionnage']::text[], array['espionnage', 'trahison', 'mission', 'suspense']::text[], array['courant', 'soutenu']::text[],
  2, 4, 0, 'action', '⚡', 'Populaire', true, 24
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'dernier-virage', 'Dernier virage', 'On ne gagne qu''une fois. Ou on ne gagne pas.', 'Action · Course-poursuite', 'Une course illégale, une dette à rembourser et un adversaire qui connaît tous vos raccourcis. La nuit sera courte.', 'Action',
  array['Course-poursuite', 'Survie et dépassement de soi']::text[], array['course', 'adrénaline', 'rivalité', 'vitesse']::text[], array['familier']::text[],
  1, 3, 0, 'action', '✶', 'Nouveau', true, 25
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.story_templates
  (slug, title, tagline, genre_label, plot, category, subcategories, keywords,
   language_levels, min_characters, max_characters, age_minimum, cover_key, symbol, badge, published, position)
values (
  'l-arene-des-oublies', 'L''arène des oubliés', 'Ici, seuls les plus têtus survivent.', 'Action · Combats', 'Dans une arène clandestine, des combattants sans nom s''affrontent pour une seconde chance. Chacun a une raison de s''accrocher.', 'Action',
  array['Combats et arts martiaux', 'Survie et dépassement de soi']::text[], array['combat', 'dépassement de soi', 'rivalité', 'amitié']::text[], array['familier', 'courant']::text[],
  2, 5, 0, 'action', '⚡', 'À découvrir', true, 26
)
on conflict (slug) do update set
  title = excluded.title, tagline = excluded.tagline, genre_label = excluded.genre_label,
  plot = excluded.plot, category = excluded.category, subcategories = excluded.subcategories,
  keywords = excluded.keywords, language_levels = excluded.language_levels,
  min_characters = excluded.min_characters, max_characters = excluded.max_characters,
  age_minimum = excluded.age_minimum, cover_key = excluded.cover_key, symbol = excluded.symbol,
  badge = excluded.badge, published = excluded.published, position = excluded.position;

insert into public.template_chapters (template_id, number, title, synopsis, demo_content)
values ((select id from public.story_templates where slug = 'les-etoiles-de-minuit'), 1, 'Une rencontre inattendue', 'Une soirée ordinaire prend une tournure inattendue lorsqu''une rencontre imprévue vient bouleverser les plans du personnage principal.', 'La ville s''était peu à peu vidée de son agitation. Les lumières des rues se reflétaient sur les vitrines tandis que la nuit prenait doucement sa place. Tu ne t''attendais pas à faire une rencontre particulière ce soir-là.')
on conflict (template_id, number) do update set
  title = excluded.title, synopsis = excluded.synopsis, demo_content = excluded.demo_content;

insert into public.template_chapters (template_id, number, title, synopsis, demo_content)
values ((select id from public.story_templates where slug = 'les-etoiles-de-minuit'), 2, 'Entre les lignes', 'Les échanges se multiplient et une complicité naissante s''installe. Mais derrière les sourires se cachent quelques silences et des révélations.', 'Depuis cette fameuse soirée, vos chemins semblent se croiser de plus en plus souvent. Les conversations deviennent plus longues, les messages plus spontanés.')
on conflict (template_id, number) do update set
  title = excluded.title, synopsis = excluded.synopsis, demo_content = excluded.demo_content;

insert into public.template_chapters (template_id, number, title, synopsis, demo_content)
values ((select id from public.story_templates where slug = 'les-etoiles-de-minuit'), 3, 'À l''heure des choix', 'Une nouvelle occasion de se retrouver se présente. Il est temps de décider si cette rencontre mérite de devenir quelque chose de plus.', 'La nuit est particulièrement claire. Les étoiles illuminent le ciel tandis que tu repenses aux derniers événements.')
on conflict (template_id, number) do update set
  title = excluded.title, synopsis = excluded.synopsis, demo_content = excluded.demo_content;