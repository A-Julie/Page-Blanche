import { supabase } from '../supabase/client';
import type {
  Categorie,
  Histoire,
  NiveauLangage,
  StatutHistoire,
} from '../../app/data/histoires';

/* =====================================================
   CATALOGUE D'HISTOIRES (table story_templates)

   Les règles d'accès (histoire publiée, âge minimum) sont appliquées
   PAR LA BASE (RLS) : un visiteur ou un mineur ne reçoit simplement
   pas les histoires qu'il n'a pas le droit de voir.
   Le front n'a donc aucun filtre d'âge à écrire, et n'en a pas besoin.
===================================================== */

const CATEGORIES: Categorie[] = [
  'Romance',
  'Fantasy',
  'Mystère',
  'Science-fiction',
  'Action',
];
const NIVEAUX: NiveauLangage[] = ['familier', 'courant', 'soutenu'];
const BADGES: StatutHistoire[] = ['À découvrir', 'Nouveau', 'Populaire'];

type LigneHistoire = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  genre_label: string;
  plot: string;
  category: string;
  subcategories: string[];
  keywords: string[];
  language_levels: string[];
  min_characters: number;
  max_characters: number;
  cover_key: string | null;
  symbol: string | null;
  badge: string;
};

// On ne demande que ce que l'interface affiche (minimisation des données).
const COLONNES =
  'id, slug, title, tagline, genre_label, plot, category, subcategories, ' +
  'keywords, language_levels, min_characters, max_characters, cover_key, ' +
  'symbol, badge';

function versHistoire(ligne: LigneHistoire): Histoire | null {
  // Si la base contenait une valeur inattendue, on ignore la ligne
  // plutôt que de faire planter l'affichage.
  if (!CATEGORIES.includes(ligne.category as Categorie)) return null;
  if (!BADGES.includes(ligne.badge as StatutHistoire)) return null;

  return {
    id: ligne.id,
    slug: ligne.slug,
    titre: ligne.title,
    description: ligne.tagline,
    genre: ligne.genre_label,
    plot: ligne.plot,
    categorie: ligne.category as Categorie,
    sousCategories: ligne.subcategories,
    motsCles: ligne.keywords,
    niveauxLangage: ligne.language_levels.filter((niveau): niveau is NiveauLangage =>
      NIVEAUX.includes(niveau as NiveauLangage)
    ),
    personnagesMin: ligne.min_characters,
    personnagesMax: ligne.max_characters,
    couverture: ligne.cover_key ?? '',
    symbole: ligne.symbol ?? '',
    statut: ligne.badge as StatutHistoire,
  };
}

export type ResultatCatalogue = {
  ok: boolean;
  histoires: Histoire[];
};

export async function chargerCatalogue(): Promise<ResultatCatalogue> {
  const { data, error } = await supabase
    .from('story_templates')
    .select(COLONNES)
    .order('position', { ascending: true })
    .order('slug', { ascending: true })
    .returns<LigneHistoire[]>();

  if (error) {
    console.error('Chargement du catalogue impossible :', error.message);
    return { ok: false, histoires: [] };
  }

  const histoires = data
    .map(versHistoire)
    .filter((histoire): histoire is Histoire => histoire !== null);

  return { ok: true, histoires };
}
