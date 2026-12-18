'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../supabase/client';
import { ajouterFavori, chargerFavoris, retirerFavori } from './actions';

/** Ce qui s'est passé quand on a cliqué sur le cœur. */
export type ResultatBascule = 'ok' | 'connexion-requise' | 'erreur';

/**
 * Favoris de l'utilisateur connecté, lus et écrits dans la base.
 * Rechargés à chaque connexion / déconnexion.
 */
export function useFavoris() {
  const [favoris, setFavoris] = useState<string[]>([]);

  useEffect(() => {
    let actif = true;

    async function charger() {
      const ids = await chargerFavoris();

      if (!actif) return;

      // Non connecté (ou erreur) : aucun favori à afficher.
      setFavoris(ids ?? []);
    }

    void charger();

    // setTimeout : on n'appelle pas Supabase directement dans ce rappel.
    const { data } = supabase.auth.onAuthStateChange(() => {
      window.setTimeout(() => {
        void charger();
      }, 0);
    });

    return () => {
      actif = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const estFavori = useCallback(
    (idHistoire: string) => favoris.includes(idHistoire),
    [favoris]
  );

  /**
   * Ajoute ou retire un favori. L'écran change tout de suite
   * (« mise à jour optimiste »), puis on revient en arrière
   * si la base a refusé.
   */
  const basculer = useCallback(
    async (idHistoire: string): Promise<ResultatBascule> => {
      const { data: session } = await supabase.auth.getUser();
      if (!session.user) return 'connexion-requise';

      const dejaFavori = favoris.includes(idHistoire);

      setFavoris((anciens) =>
        dejaFavori
          ? anciens.filter((id) => id !== idHistoire)
          : [...anciens, idHistoire]
      );

      const reussi = dejaFavori
        ? await retirerFavori(idHistoire)
        : await ajouterFavori(idHistoire);

      if (!reussi) {
        // Retour à l'état précédent.
        setFavoris((anciens) =>
          dejaFavori
            ? [...anciens, idHistoire]
            : anciens.filter((id) => id !== idHistoire)
        );
        return 'erreur';
      }

      return 'ok';
    },
    [favoris]
  );

  return { favoris, estFavori, basculer };
}
