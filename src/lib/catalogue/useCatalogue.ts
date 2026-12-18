'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../supabase/client';
import { chargerCatalogue } from './actions';
import type { Histoire } from '../../app/data/histoires';

/**
 * Charge le catalogue depuis la base.
 * Il est rechargé à chaque connexion / déconnexion, car ce que l'on
 * a le droit de voir dépend de l'utilisateur (règle d'âge).
 */
export function useCatalogue() {
  const [histoires, setHistoires] = useState<Histoire[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(false);

  useEffect(() => {
    let actif = true;

    async function charger() {
      const resultat = await chargerCatalogue();

      if (!actif) return;

      setHistoires(resultat.histoires);
      setErreur(!resultat.ok);
      setChargement(false);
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

  return { histoires, chargement, erreur };
}
