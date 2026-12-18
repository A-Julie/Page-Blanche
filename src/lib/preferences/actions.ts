import { supabase } from '../supabase/client';
import type { ReponsesDecouverte } from '../../app/data/recommandation';
import type { CompagnonId } from '../../app/components/ChoixCompagnon';

/**
 * Préférences de lecture d'un utilisateur connecté
 * (table `reading_preferences`, une ligne par utilisateur).
 */
export type PreferencesLecture = {
  reponses: ReponsesDecouverte;
  compagnon: CompagnonId | null;
  termine: boolean; // vrai quand le questionnaire ET le compagnon sont finis
};

/* =====================================================
   OUTILS INTERNES
===================================================== */

async function idUtilisateurConnecte(): Promise<string | null> {
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

/**
 * La colonne `answers` est un jsonb : la base garantit les clés
 * autorisées, mais pas la forme des valeurs. On ne garde donc que
 * ce que le front sait lire (texte ou liste de textes).
 */
function nettoyerReponses(brut: unknown): ReponsesDecouverte {
  const resultat: ReponsesDecouverte = {};

  if (typeof brut !== 'object' || brut === null || Array.isArray(brut)) {
    return resultat;
  }

  for (const [cle, valeur] of Object.entries(brut)) {
    if (typeof valeur === 'string') {
      resultat[cle] = valeur;
    } else if (
      Array.isArray(valeur) &&
      valeur.every((element) => typeof element === 'string')
    ) {
      resultat[cle] = valeur;
    }
  }

  return resultat;
}

/**
 * Enregistre des champs dans la ligne de l'utilisateur :
 * on tente d'abord de la modifier, et on la crée si elle n'existe pas.
 *
 * (Un « upsert » en une seule requête demande aussi le droit de
 * modifier la clé `profile_id`, que nos GRANT ne donnent volontairement
 * pas. Deux requêtes simples évitent ce problème.)
 */
async function enregistrer(champs: {
  answers?: ReponsesDecouverte;
  companion?: CompagnonId;
  completed_at?: string;
}): Promise<boolean> {
  const id = await idUtilisateurConnecte();
  if (!id) return false;

  const { data, error } = await supabase
    .from('reading_preferences')
    .update(champs)
    .eq('profile_id', id)
    .select('profile_id');

  if (error) {
    console.error('Mise à jour des préférences impossible :', error.message);
    return false;
  }

  if (data.length > 0) return true;

  const { error: erreurCreation } = await supabase
    .from('reading_preferences')
    .insert({ profile_id: id, ...champs });

  if (erreurCreation) {
    console.error('Création des préférences impossible :', erreurCreation.message);
    return false;
  }

  return true;
}

/* =====================================================
   FONCTIONS UTILISÉES PAR L'INTERFACE
===================================================== */

/** Renvoie les préférences de l'utilisateur, ou null s'il n'en a pas encore. */
export async function chargerPreferences(): Promise<PreferencesLecture | null> {
  const id = await idUtilisateurConnecte();
  if (!id) return null;

  const { data, error } = await supabase
    .from('reading_preferences')
    .select('answers, companion, completed_at')
    .eq('profile_id', id)
    .maybeSingle();

  if (error || !data) return null;

  return {
    reponses: nettoyerReponses(data.answers),
    compagnon: (data.companion as CompagnonId | null) ?? null,
    termine: data.completed_at !== null,
  };
}

export function enregistrerReponses(
  reponses: ReponsesDecouverte
): Promise<boolean> {
  return enregistrer({ answers: reponses });
}

/** Choisir son compagnon est la dernière étape : le questionnaire est alors terminé. */
export function enregistrerCompagnon(compagnon: CompagnonId): Promise<boolean> {
  return enregistrer({
    companion: compagnon,
    completed_at: new Date().toISOString(),
  });
}
