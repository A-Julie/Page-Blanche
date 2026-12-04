
'use client';

import { useEffect, useState } from 'react';
import type { Histoire } from '../data/histoires';
import { chapitresHistoires, type Chapitre } from '../data/chapitres';
import FenetreHistoire from './FenetreHistoire';

type StatutProgression = 'en_cours' | 'terminee';

type ProgressionHistoire = {
  titreHistoire: string;
  chapitreActuel: number;
  chapitresTermines: number[];
  statut: StatutProgression;
};

type ParcoursHistoireProps = {
  histoire: Histoire;
  estFavori: boolean;
  onBasculerFavori: () => void;
  auFermeture?: () => void;
};

const CLE_PROGRESSIONS = 'page-blanche-progressions';

export default function ParcoursHistoire({
  histoire,
  estFavori,
  onBasculerFavori,
  auFermeture,
}: ParcoursHistoireProps) {
  const [typeAffichage, setTypeAffichage] = useState<
    'histoire' | 'chapitre' | 'jeu' | null
  >('histoire');

  const [progressions, setProgressions] = useState<ProgressionHistoire[]>([]);
  const [progressionChargee, setProgressionChargee] = useState(false);

  const donneesHistoire = chapitresHistoires.find(
    (element) => element.titreHistoire === histoire.titre
  );

  const chapitres = donneesHistoire?.chapitres ?? [];

  const [chapitreActuel, setChapitreActuel] = useState<Chapitre | null>(null);

  useEffect(() => {
    try {
      const sauvegarde = localStorage.getItem(CLE_PROGRESSIONS);

      if (sauvegarde) {
        const donnees = JSON.parse(sauvegarde);

        if (Array.isArray(donnees)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- Restauration de la progression sauvegardée dans localStorage.
          setProgressions(donnees);
        }
      }
    } catch (erreur) {
      console.error('Impossible de charger la progression :', erreur);
    }

    setProgressionChargee(true);
  }, []);

  useEffect(() => {
    if (!progressionChargee) return;

    localStorage.setItem(
      CLE_PROGRESSIONS,
      JSON.stringify(progressions)
    );
  }, [progressions, progressionChargee]);

  const progression = progressions.find(
    (element) => element.titreHistoire === histoire.titre
  );

  const chapitreNumero = progression?.chapitreActuel ?? 1;

  const chapitreCourant = chapitres.find(
    (element) => element.numero === chapitreNumero
  );

  const sauvegarderProgression = (
    nouvelleProgression: ProgressionHistoire
  ) => {
    setProgressions((anciennes) => {
      const autres = anciennes.filter(
        (element) => element.titreHistoire !== histoire.titre
      );

      return [...autres, nouvelleProgression];
    });
  };

  const commencerHistoire = () => {
    if (!chapitres.length) {
      alert('Les chapitres de cette histoire ne sont pas encore disponibles.');
      return;
    }

    if (!progression) {
      sauvegarderProgression({
        titreHistoire: histoire.titre,
        chapitreActuel: 1,
        chapitresTermines: [],
        statut: 'en_cours',
      });
    }

    setChapitreActuel(chapitreCourant ?? chapitres[0]);
    setTypeAffichage('chapitre');
  };

  const lancerChapitre = () => {
    const chapitre = chapitreActuel ?? chapitreCourant;

    if (!chapitre) return;

    const nouvelleProgression: ProgressionHistoire = {
      titreHistoire: histoire.titre,
      chapitreActuel: chapitre.numero,
      chapitresTermines: progression?.chapitresTermines ?? [],
      statut: 'en_cours',
    };

    sauvegarderProgression(nouvelleProgression);
    setChapitreActuel(chapitre);
    setTypeAffichage('jeu');
  };

  const terminerChapitre = () => {
    const chapitre = chapitreActuel ?? chapitreCourant;

    if (!chapitre) return;

    const chapitresTermines = Array.from(
      new Set([
        ...(progression?.chapitresTermines ?? []),
        chapitre.numero,
      ])
    );

    const chapitreSuivant = chapitres.find(
      (element) => element.numero === chapitre.numero + 1
    );

    if (!chapitreSuivant) {
      sauvegarderProgression({
        titreHistoire: histoire.titre,
        chapitreActuel: chapitre.numero,
        chapitresTermines,
        statut: 'terminee',
      });

      setTypeAffichage(null);
      auFermeture?.();
      return;
    }

    sauvegarderProgression({
      titreHistoire: histoire.titre,
      chapitreActuel: chapitreSuivant.numero,
      chapitresTermines,
      statut: 'en_cours',
    });

    setChapitreActuel(chapitreSuivant);
    setTypeAffichage('chapitre');
  };

  const fermerParcours = () => {
    setTypeAffichage(null);
    auFermeture?.();
  };

  if (!progressionChargee) return null;

  if (typeAffichage === null) return null;

  if (!chapitres.length) {
    return (
      <FenetreHistoire
        histoire={histoire}
        typeAffichage="histoire"
        estFavori={estFavori}
        onFermer={fermerParcours}
        onBasculerFavori={onBasculerFavori}
        onAction={commencerHistoire}
      />
    );
  }

  if (typeAffichage === 'jeu') {
    const chapitre = chapitreActuel ?? chapitreCourant;

    if (!chapitre) return null;

    return (
      <div
        className="parcours-jeu-overlay"
        onClick={fermerParcours}
      >
        <div
          className="parcours-jeu"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="parcours-jeu-fermer"
            onClick={fermerParcours}
            aria-label="Fermer"
          >
            ×
          </button>

          <span className="parcours-jeu-numero">
            Chapitre {chapitre.numero} / {chapitres.length}
          </span>

          <h2>{chapitre.titre}</h2>

          <div className="parcours-jeu-texte">
            {chapitre.contenuDemo}
          </div>

          <button
            type="button"
            className="fenetre-histoire-action-principale"
            onClick={terminerChapitre}
          >
            Terminer le chapitre
          </button>
        </div>
      </div>
    );
  }

  const chapitreAffiche =
    chapitreActuel ?? chapitreCourant ?? chapitres[0];

  return (
    <FenetreHistoire
      histoire={histoire}
      typeAffichage={typeAffichage}
      chapitre={typeAffichage === 'chapitre' ? chapitreAffiche : undefined}
      estFavori={estFavori}
      chapitreDejaCommence={
        progression?.chapitresTermines.includes(chapitreAffiche.numero) === false &&
        progression?.chapitreActuel === chapitreAffiche.numero
      }
      onFermer={fermerParcours}
      onBasculerFavori={onBasculerFavori}
      onAction={
        typeAffichage === 'histoire'
          ? commencerHistoire
          : lancerChapitre
      }
    />
  );
}
