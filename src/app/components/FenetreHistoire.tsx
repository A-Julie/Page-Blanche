
'use client';

import { useEffect } from 'react';
import type { Histoire } from '../data/histoires';
import type { Chapitre } from '../data/chapitres';


type FenetreHistoireProps = {
  histoire: Histoire;
  typeAffichage: 'histoire' | 'chapitre';
  chapitre?: Chapitre;
  estFavori: boolean;
  chapitreDejaCommence?: boolean;
  onFermer: () => void;
  onBasculerFavori: () => void;
  onAction: () => void;
};

export default function FenetreHistoire({
  histoire,
  typeAffichage,
  chapitre,
  estFavori,
  chapitreDejaCommence = false,
  onFermer,
  onBasculerFavori,
  onAction,
}: FenetreHistoireProps) {
  useEffect(() => {
    const gererTouche = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onFermer();
      }
    };

    window.addEventListener('keydown', gererTouche);

    return () => {
      window.removeEventListener('keydown', gererTouche);
    };
  }, [onFermer]);

  const estPresentationHistoire = typeAffichage === 'histoire';

  if (!estPresentationHistoire && !chapitre) {
    return null;
  }

  return (
    <div
      className="fenetre-histoire-overlay"
      onClick={onFermer}
    >
      <div
        className="fenetre-histoire"
        role="dialog"
        aria-modal="true"
        aria-label={
          estPresentationHistoire
            ? `Présentation de ${histoire.titre}`
            : `Présentation du chapitre ${chapitre?.numero}`
        }
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="fenetre-histoire-fermer"
          onClick={onFermer}
          aria-label="Fermer la fenêtre"
        >
          ×
        </button>

        {estPresentationHistoire ? (
          <>
            <div
              className={`fenetre-histoire-couverture plateforme-art plateforme-art-${histoire.couverture}`}
              role="img"
              aria-label={`Illustration de ${histoire.titre}`}
            />

            <div className="fenetre-histoire-contenu">
              <span className="fenetre-histoire-categorie">
                {histoire.categorie}
              </span>

              <h2>{histoire.titre}</h2>

              <p className="fenetre-histoire-genre">
                {histoire.genre}
              </p>

              <div className="fenetre-histoire-section">
                <h3>À propos de cette histoire</h3>
                <p>{histoire.plot || histoire.description}</p>
              </div>

              <div className="fenetre-histoire-informations">
                <div>
                  <span className="fenetre-histoire-label">
                    Personnages requis
                  </span>
                  <strong>
                    {histoire.personnagesMin === histoire.personnagesMax
                      ? histoire.personnagesMin
                      : `${histoire.personnagesMin} à ${histoire.personnagesMax}`}
                  </strong>
                </div>

                <div>
                  <span className="fenetre-histoire-label">
                    Niveaux de langage
                  </span>
                  <strong>
                    {histoire.niveauxLangage.join(', ')}
                  </strong>
                </div>
              </div>

              {(histoire.sousCategories.length > 0 ||
                histoire.motsCles.length > 0) && (
                <div className="fenetre-histoire-section">
                  <h3>Univers et mots-clés</h3>

                  <div className="fenetre-histoire-tags">
                    {Array.from(
                      new Set([
                        ...histoire.sousCategories,
                        ...histoire.motsCles,
                      ])
                    ).map((motCle) => (
                      <span key={motCle}>{motCle}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="fenetre-histoire-actions">
                <button
                  type="button"
                  className={`fenetre-histoire-favori ${
                    estFavori ? 'actif' : ''
                  }`}
                  onClick={onBasculerFavori}
                >
                  {estFavori ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris'}
                </button>

                <button
                  type="button"
                  className="fenetre-histoire-action-principale"
                  onClick={onAction}
                >
                  Commencer / reprendre l&apos;histoire
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="fenetre-chapitre-contenu">
            <span className="fenetre-chapitre-numero">
              Chapitre {chapitre!.numero}
            </span>

            <h2>{chapitre!.titre}</h2>

            <p className="fenetre-chapitre-histoire">
              {histoire.titre}
            </p>

            <div className="fenetre-histoire-section">
              <h3>Dans ce chapitre</h3>
              <p>{chapitre!.synopsis}</p>
            </div>

            <button
              type="button"
              className="fenetre-histoire-action-principale"
              onClick={onAction}
            >
              {chapitreDejaCommence
                ? 'Jouer le chapitre'
                : 'Déverrouiller le chapitre'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
