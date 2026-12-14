import type { AuthError } from '@supabase/supabase-js';
import { supabase } from '../supabase/client';

/**
 * Résultat d'une action d'authentification.
 * On renvoie toujours un objet (jamais d'exception) : l'interface
 * n'a plus qu'à afficher `message` si `ok` vaut false.
 */
export type ResultatAuth =
  | { ok: true; sessionOuverte: boolean }
  | { ok: false; message: string };

/* =====================================================
   TRADUCTION DES ERREURS SUPABASE
===================================================== */

function traduireErreur(erreur: AuthError): string {
  switch (erreur.code) {
    case 'invalid_credentials':
      return 'Adresse e-mail ou mot de passe incorrect.';
    case 'email_not_confirmed':
      return "Ton adresse e-mail n'est pas encore confirmée. Ouvre le lien reçu par e-mail.";
    case 'user_already_exists':
    case 'email_exists':
      return 'Un compte existe déjà avec cette adresse e-mail.';
    case 'weak_password':
      return "Ce mot de passe n'est pas assez solide.";
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit':
      return 'Trop de tentatives. Patiente un moment avant de réessayer.';
    default:
      return 'Une erreur est survenue. Réessaie dans un instant.';
  }
}

/* =====================================================
   INSCRIPTION
===================================================== */

export type DonneesInscription = {
  pseudonyme: string;
  nom: string;
  prenom: string;
  dateNaissance: string; // format AAAA-MM-JJ (champ <input type="date">)
  email: string;
  motDePasse: string;
  newsletter: boolean;
  conditionsAcceptees: boolean;
};

export async function inscrire(
  donnees: DonneesInscription
): Promise<ResultatAuth> {
  const pseudonyme = donnees.pseudonyme.trim();

  // 1. Le pseudonyme est-il libre ? (fonction SQL pseudonyme_disponible)
  const { data: disponible, error: erreurPseudo } = await supabase.rpc(
    'pseudonyme_disponible',
    { p_pseudonyme: pseudonyme }
  );

  if (erreurPseudo) {
    return {
      ok: false,
      message: 'Impossible de vérifier le pseudonyme. Réessaie dans un instant.',
    };
  }

  if (!disponible) {
    return { ok: false, message: 'Ce pseudonyme est déjà pris.' };
  }

  // 2. Création du compte. Les champs du profil voyagent dans `data` :
  //    c'est le trigger handle_new_user() qui crée la ligne `profiles`.
  const { data, error } = await supabase.auth.signUp({
    email: donnees.email.trim(),
    password: donnees.motDePasse,
    options: {
      emailRedirectTo: `${window.location.origin}/authentification?mode=connexion`,
      data: {
        pseudonyme,
        prenom: donnees.prenom.trim(),
        nom: donnees.nom.trim(),
        date_naissance: donnees.dateNaissance,
        newsletter: donnees.newsletter,
        conditions_acceptees: donnees.conditionsAcceptees,
      },
    },
  });

  if (error) {
    return { ok: false, message: traduireErreur(error) };
  }

  // Avec la confirmation par e-mail activée, `session` est null :
  // l'utilisateur doit d'abord cliquer sur le lien reçu.
  return { ok: true, sessionOuverte: data.session !== null };
}

/* =====================================================
   CONNEXION / DÉCONNEXION
===================================================== */

export async function connecter(
  email: string,
  motDePasse: string
): Promise<ResultatAuth> {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: motDePasse,
  });

  if (error) {
    return { ok: false, message: traduireErreur(error) };
  }

  return { ok: true, sessionOuverte: true };
}

export async function deconnecter(): Promise<void> {
  await supabase.auth.signOut();
}

/* =====================================================
   MOT DE PASSE OUBLIÉ
===================================================== */

export async function demanderReinitialisation(
  email: string
): Promise<ResultatAuth> {
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: `${window.location.origin}/authentification/nouveau-mot-de-passe`,
  });

  if (error) {
    return { ok: false, message: traduireErreur(error) };
  }

  // Supabase répond « ok » même si l'adresse n'existe pas :
  // on ne révèle pas qui possède un compte.
  return { ok: true, sessionOuverte: false };
}
