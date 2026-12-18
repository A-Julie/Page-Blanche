/* =====================================================
   RECOMMANDATION PERSONNALISÉE

   Transforme les réponses du questionnaire de découverte
   en un profil de lecture, puis en une sélection d'histoires.

   Fonction pure (aucun accès au navigateur) : elle peut donc être
   utilisée dans le livre d'introduction comme sur la page d'accueil.
   À terme, le back-end pourra la remplacer ou la réutiliser.
===================================================== */

import type { Categorie, Histoire, NiveauLangage } from './histoires';

export type ReponsesDecouverte = Record<string, string | string[]>;

export type ProfilLecture = {
  /** Catégories qui ressortent nettement (0, 1 ou 2). Vide si le profil est large. */
  categories: Categorie[];
  /** Sous-catégories choisies à la question 06. */
  sousCategories: string[];
  /** Niveaux de langage choisis. Vide = tout lui convient. */
  niveauxLangage: NiveauLangage[];
  /** Aucune catégorie ne se détache : on propose une sélection variée. */
  large: boolean;
  /** L'utilisateur a-t-il répondu à au moins une question ? */
  aDesReponses: boolean;
};

export type Recommandation = {
  profil: ProfilLecture;
  histoires: Histoire[];
};

const CATEGORIES: Categorie[] = [
  'Romance',
  'Fantasy',
  'Mystère',
  'Science-fiction',
  'Action'
];

/* ----- Correspondances entre réponses et catégories ----- */

// Question 04 : « Côté lectures, qu'est-ce qui te fait tourner les pages ? »
const GENRES_VERS_CATEGORIES: Record<string, Categorie[]> = {
  'Romance': ['Romance'],
  'Fantasy': ['Fantasy'],
  'Science-fiction': ['Science-fiction'],
  'Policier et enquête': ['Mystère'],
  'Thriller et suspense': ['Mystère'],
  'Aventure': ['Action'],
  'Fantastique': ['Fantasy'],
  'Drame': ['Romance'],
  'Dystopie': ['Science-fiction']
};

// Genres qui n'ont pas de catégorie propre : ils orientent via les mots-clés.
const GENRES_VERS_MOTS_CLES: Record<string, string[]> = {
  'Thriller et suspense': ['thriller', 'suspense'],
  'Drame': ['drame'],
  'Comédie': ['comédie', 'humour'],
  'Historique': ['historique'],
  'Dystopie': ['dystopie'],
  'Aventure': ['aventure']
};

// Question 03 : les jeux (on repère un mot-clé, pour ne pas dépendre
// de la ponctuation exacte des réponses).
const JEUX: { mot: string; categories: Categorie[] }[] = [
  { mot: 'réflexion', categories: ['Mystère'] },
  { mot: 'énigmes', categories: ['Mystère'] },
  { mot: 'aventure', categories: ['Action', 'Fantasy'] },
  { mot: 'stratégie', categories: ['Fantasy'] },
  { mot: 'rôle', categories: ['Fantasy'] },
  { mot: 'compétition', categories: ['Action'] }
];

// Question 07 : les envies (repérées par le début de la phrase).
const ENVIES: {
  debut: string;
  categories?: Categorie[];
  motsCles?: string[];
}[] = [
  { debut: 'Tomber amoureux', categories: ['Romance'] },
  { debut: 'Résoudre une énigme', categories: ['Mystère'] },
  { debut: 'Explorer un monde', categories: ['Fantasy', 'Science-fiction'] },
  { debut: 'Survivre à', categories: ['Action'] },
  { debut: 'Découvrir un secret', categories: ['Mystère'], motsCles: ['secrets'] },
  { debut: 'Rire sans', motsCles: ['comédie', 'humour'] },
  { debut: 'Être surpris', motsCles: ['suspense'] }
];

/* ----- Fonctions utilitaires ----- */

function enTableau(valeur: string | string[] | undefined): string[] {
  if (!valeur) return [];
  return Array.isArray(valeur) ? valeur : [valeur];
}

function niveauxDepuisReponses(
  reponses: ReponsesDecouverte
): NiveauLangage[] {
  const choix = enTableau(reponses.langage);

  // « Un peu de tout » ou aucune réponse : tous les niveaux conviennent.
  if (choix.length === 0 || choix.some((c) => c.startsWith('Un peu de tout'))) {
    return [];
  }

  const niveaux: NiveauLangage[] = [];

  if (choix.some((c) => c.startsWith('Familier'))) niveaux.push('familier');
  if (choix.some((c) => c.startsWith('Courant'))) niveaux.push('courant');
  if (choix.some((c) => c.startsWith('Soutenu'))) niveaux.push('soutenu');

  return niveaux;
}

function categorieDeSousCategorie(
  catalogue: Histoire[],
  sousCategorie: string
): Categorie | null {
  const histoire = catalogue.find((h) =>
    h.sousCategories.includes(sousCategorie)
  );

  return histoire ? histoire.categorie : null;
}

/* =====================================================
   CALCUL PRINCIPAL
===================================================== */

export function calculerRecommandation(
  reponses: ReponsesDecouverte,
  // Le catalogue visible par l'utilisateur (déjà filtré par la base :
  // publication + âge). On ne recommande donc jamais une histoire
  // qu'il n'a pas le droit de voir.
  catalogue: Histoire[],
  nombre = 6
): Recommandation {
  const scores: Record<Categorie, number> = {
    'Romance': 0,
    'Fantasy': 0,
    'Mystère': 0,
    'Science-fiction': 0,
    'Action': 0
  };

  const motsCles = new Set<string>();

  function ajouter(categories: Categorie[] | undefined, points: number) {
    (categories || []).forEach((categorie) => {
      scores[categorie] += points;
    });
  }

  // Question 04 : genres (signal le plus fort)
  enTableau(reponses.genres).forEach((genre) => {
    ajouter(GENRES_VERS_CATEGORIES[genre], 3);
    (GENRES_VERS_MOTS_CLES[genre] || []).forEach((m) => motsCles.add(m));
  });

  // Question 07 : envies d'histoire
  enTableau(reponses.envies).forEach((envie) => {
    const correspondance = ENVIES.find((e) => envie.startsWith(e.debut));
    if (!correspondance) return;

    ajouter(correspondance.categories, 2);
    (correspondance.motsCles || []).forEach((m) => motsCles.add(m));
  });

  // Question 03 : jeux (signal léger)
  enTableau(reponses.jeux).forEach((jeu) => {
    const texte = jeu.toLowerCase();

    JEUX.forEach((entree) => {
      if (texte.includes(entree.mot)) {
        ajouter(entree.categories, 1);
      }
    });
  });

  // Question 06 : sous-catégories choisies
  const sousCategories = enTableau(reponses.souscategories);

  sousCategories.forEach((sousCategorie) => {
    const categorie = categorieDeSousCategorie(catalogue, sousCategorie);
    if (categorie) scores[categorie] += 1;
  });

  const niveauxLangage = niveauxDepuisReponses(reponses);

  const aDesReponses = Object.values(reponses).some((valeur) =>
    Array.isArray(valeur) ? valeur.length > 0 : Boolean(valeur)
  );

  /* ----- Profil : quelles catégories se détachent ? ----- */

  const classement = [...CATEGORIES]
    .map((categorie) => ({ categorie, score: scores[categorie] }))
    .sort((a, b) => b.score - a.score);

  const meilleurScore = classement[0].score;

  const retenues = classement.filter(
    (entree) => entree.score > 0 && entree.score >= meilleurScore * 0.6
  );

  const large = !aDesReponses || meilleurScore === 0 || retenues.length >= 3;

  const profil: ProfilLecture = {
    categories: large ? [] : retenues.map((entree) => entree.categorie),
    sousCategories,
    niveauxLangage,
    large,
    aDesReponses
  };

  /* ----- Score de chaque histoire ----- */

  const classementHistoires = catalogue
    .map((histoire, index) => {
      let score = scores[histoire.categorie];

      score +=
        3 *
        histoire.sousCategories.filter((sc) => sousCategories.includes(sc))
          .length;

      score += histoire.motsCles.filter((m) => motsCles.has(m)).length;

      if (niveauxLangage.length > 0) {
        score += histoire.niveauxLangage.some((n) =>
          niveauxLangage.includes(n)
        )
          ? 2
          : -2;
      }

      if (histoire.statut === 'Populaire') score += 0.5;

      return { histoire, score, index };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index);

  /* ----- Sélection ----- */

  const selection: Histoire[] = [];
  const parCategorie: Partial<Record<Categorie, number>> = {};

  for (const { histoire } of classementHistoires) {
    if (selection.length >= nombre) break;

    // Profil large : au plus 2 histoires par catégorie, pour varier.
    if (large && (parCategorie[histoire.categorie] || 0) >= 2) continue;

    selection.push(histoire);
    parCategorie[histoire.categorie] =
      (parCategorie[histoire.categorie] || 0) + 1;
  }

  return { profil, histoires: selection };
}