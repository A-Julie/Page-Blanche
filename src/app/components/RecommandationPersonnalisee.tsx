'use client';

import { useMemo } from 'react';
import { calculerRecommandation } from '../data/recommandation';
import { useCatalogue } from '../../lib/catalogue/useCatalogue';
import type { ReponsesDecouverte } from '../data/recommandation';
import type { Categorie, NiveauLangage } from '../data/histoires';

type RecommandationPersonnaliseeProps = {
  reponses: ReponsesDecouverte;
  onContinuer: () => void;
};

const PHRASES_CATEGORIE: Record<Categorie, string> = {
  'Romance': 'les histoires de cœur',
  'Fantasy': 'les mondes imaginaires',
  'Mystère': 'les mystères à résoudre',
  'Science-fiction': 'les récits du futur',
  'Action': 'l’action et l’aventure'
};

const NOMS_LANGAGE: Record<NiveauLangage, string> = {
  familier: 'familier',
  courant: 'courant',
  soutenu: 'soutenu'
};

function joindre(elements: string[], liaison: string): string {
  if (elements.length <= 1) return elements.join('');

  return (
    elements.slice(0, -1).join(', ') +
    ` ${liaison} ` +
    elements[elements.length - 1]
  );
}

export default function RecommandationPersonnalisee({
  reponses,
  onContinuer
}: RecommandationPersonnaliseeProps) {
  const { histoires: catalogue } = useCatalogue();

  const { profil, histoires } = useMemo(
    () => calculerRecommandation(reponses, catalogue),
    [reponses, catalogue]
  );

  let introduction: string;

  if (!profil.aDesReponses) {
    introduction =
      'Tu as préféré garder le mystère, et on respecte ça. On t’a quand même préparé une petite sélection pour commencer.';
  } else if (profil.large) {
    introduction =
      'Toi, t’as l’air d’aimer un peu de tout, et franchement, on adore ça. On t’a préparé une sélection variée.';
  } else {
    introduction = `Toi, c’est clair : ${joindre(
      profil.categories.map((categorie) => PHRASES_CATEGORIE[categorie]),
      'et'
    )} te font de l’œil.`;
  }

  const phraseLangage =
    profil.niveauxLangage.length > 0
      ? `Côté langage, tu te sens bien dans du ${joindre(
          profil.niveauxLangage.map((niveau) => NOMS_LANGAGE[niveau]),
          'ou'
        )}.`
      : '';

  const etiquettes = [
    ...profil.categories,
    ...profil.sousCategories.slice(0, 4),
    ...profil.niveauxLangage.map((niveau) => NOMS_LANGAGE[niveau])
  ];

  return (
    <div className="contenu-etape contenu-questionnaire">
      <div className="questionnaire-entete">
        <span className="surtitre-livre">TON PROFIL DE LECTEUR</span>

        <h2>Voilà ce qu’on a retenu de toi.</h2>

        <p className="questionnaire-description">
          {introduction} {phraseLangage}
        </p>
      </div>

      <div className="questionnaire-corps">
        {etiquettes.length > 0 && (
          <div className="questionnaire-options recommandation-etiquettes">
            {etiquettes.map((etiquette) => (
              <span key={etiquette} className="recommandation-etiquette">
                ✦ {etiquette}
              </span>
            ))}
          </div>
        )}

        <p className="recommandation-sous-titre">
          On a déjà repéré quelques histoires pour toi :
        </p>

        <ul className="recommandation-liste">
          {histoires.slice(0, 3).map((histoire) => (
            <li key={histoire.titre} className="recommandation-histoire">
              <span className="recommandation-symbole">
                {histoire.symbole}
              </span>

              <span className="recommandation-texte">
                <strong>{histoire.titre}</strong>
                <em>{histoire.genre}</em>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="recommandation-actions">
        <button
          type="button"
          className="bouton-livre"
          onClick={onContinuer}
        >
          Continuer
          <span>→</span>
        </button>
      </div>
    </div>
  );
}