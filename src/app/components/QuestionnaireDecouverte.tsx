'use client';

import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { useCatalogue } from '../../lib/catalogue/useCatalogue';

type Reponses = Record<string, string | string[]>;

type GroupeOptions = {
  titre?: string;
  options: string[];
};

type Question = {
  id: string;
  numero: string;
  categorie: string;
  accroche: string;
  titre: string;
  description: string;
  type: 'single' | 'multiple';
  groupes: GroupeOptions[];
};

const questions: Question[] = [
  {
    id: 'couleurs',
    numero: '01',
    categorie: 'Ton univers',
    accroche: 'Installe-toi, on va faire connaissance. Commençons doucement.',
    titre: 'C’est quoi tes couleurs préférées ? Qu’on voie si t’as bon goût.',
    description: 'Pas de pression, tu peux en choisir plusieurs.',
    type: 'multiple',
    groupes: [
      {
        options: [
          'Violet', 'Bleu', 'Rose', 'Rouge',
          'Vert', 'Jaune', 'Orange', 'Noir',
          'Blanc', 'Beige', 'Marron'
        ]
      }
    ]
  },
  {
    id: 'personnalite',
    numero: '02',
    categorie: 'Ta personnalité',
    accroche: 'Pas mal du tout, ces couleurs. Ça commence bien.',
    titre: 'Et toi, t’es plutôt comment dans la vie ?',
    description:
      'Choisis ce qui te ressemble le plus, même si c’est un peu plus compliqué que ça.',
    type: 'single',
    groupes: [
      {
        options: [
          'Créative et imaginative',
          'Curieuse et aventurière',
          'Calme et réfléchie',
          'Sociable et spontanée',
          'Rêveuse et sensible',
          'Ambitieuse et déterminée',
          'Mystérieuse et indépendante'
        ]
      }
    ]
  },
  {
    id: 'jeux',
    numero: '03',
    categorie: 'Tes préférences',
    accroche: 'Ah, d’accord. Ça nous en dit déjà pas mal sur toi.',
    titre: 'Quand t’as du temps libre, tu joues à quoi ?',
    description:
      'Les jeux en disent long sur la manière dont on aime vivre une histoire. Coche tout ce qui te parle.',
    type: 'multiple',
    groupes: [
      {
        options: [
          'Jeux de réflexion',
          'Jeux d’aventure',
          'Jeux de stratégie',
          'Jeux narratifs',
          'Jeux de simulation',
          'Jeux de rôle',
          'Jeux de compétition',
          'Jeux d’énigmes'
        ]
      }
    ]
  },
  {
    id: 'genres',
    numero: '04',
    categorie: 'Tes lectures',
    accroche: 'On commence à te cerner. Parlons livres, maintenant.',
    titre: 'Côté lectures, qu’est-ce qui te fait tourner les pages ?',
    description:
      'Prends tous les univers qui te donnent envie, même ceux que tu n’avoues pas trop.',
    type: 'multiple',
    groupes: [
      {
        options: [
          'Romance',
          'Fantasy',
          'Science-fiction',
          'Policier et enquête',
          'Thriller et suspense',
          'Aventure',
          'Fantastique',
          'Drame',
          'Comédie',
          'Historique',
          'Dystopie'
        ]
      }
    ]
  },
  {
    id: 'langage',
    numero: '05',
    categorie: 'Ta façon de lire',
    accroche: 'Petit détail important : la manière dont on te raconte les histoires.',
    titre: 'Et côté langage, tu préfères qu’on te raconte comment ?',
    description:
      'Dans les histoires, ça va du verlan au style très soigné. Aucun niveau n’est meilleur qu’un autre : dis-nous juste ce qui te met à l’aise.',
    type: 'multiple',
    groupes: [
      {
        options: [
          'Familier : ça parle comme dans la vraie vie, expressions et verlan compris',
          'Courant : naturel, simple, sans en faire trop',
          'Soutenu : élégant, avec de belles tournures',
          'Un peu de tout, ça dépend de l’histoire'
        ]
      }
    ]
  },
  {
    id: 'souscategories',
    numero: '06',
    categorie: 'Tes histoires',
    accroche: 'Parfait, ça nous évite de te proposer du pas-pour-toi. On creuse un peu.',
    titre: 'Et dans ces univers, c’est quoi qui te fait craquer ?',
    description:
      'Choisis tes petits plaisirs, tous genres confondus. C’est ça qui nous aidera à te dénicher les histoires parfaites.',
    type: 'multiple',
    groupes: [
      {
        titre: 'Romance',
        options: [
          'Slow burn',
          'Enemies to lovers',
          'Friends to lovers',
          'Amour interdit',
          'Seconde chance',
          'Triangle amoureux',
          'Dark romance'
        ]
      },
      {
        titre: 'Fantasy',
        options: [
          'Magie et prophéties',
          'Quête épique',
          'Créatures et mondes cachés',
          'Académie magique',
          'Intrigues de cour',
          'Dark fantasy'
        ]
      },
      {
        titre: 'Mystère',
        options: [
          'Enquête à la Sherlock Holmes',
          'Thriller psychologique',
          'Horreur',
          'Secrets de famille',
          'Huis clos',
          'Disparitions'
        ]
      },
      {
        titre: 'Science-fiction',
        options: [
          'Dystopie',
          'Voyage dans le temps',
          'Exploration spatiale',
          'Intelligence artificielle',
          'Post-apocalyptique',
          'Mondes parallèles'
        ]
      },
      {
        titre: 'Action',
        options: [
          'Survie et dépassement de soi',
          'Espionnage',
          'Course-poursuite',
          'Aventure et exploration',
          'Combats et arts martiaux',
          'Héros ou héroïne ordinaire'
        ]
      }
    ]
  },
  {
    id: 'envies',
    numero: '07',
    categorie: 'Dernière page',
    accroche: 'Dernière page, promis. Après ça, on te laisse entrer.',
    titre: 'Si on te lâchait dans une histoire, tu voudrais y vivre quoi ?',
    description: 'Prends ce qui te fait envie, tout simplement.',
    type: 'multiple',
    groupes: [
      {
        options: [
          'Tomber amoureux·se à en perdre la tête',
          'Résoudre une énigme que personne n’a su percer',
          'Explorer un monde qui n’existe pas',
          'Survivre à un danger impossible',
          'Découvrir un secret bien gardé',
          'Devenir quelqu’un d’autre',
          'Rire sans pouvoir t’arrêter',
          'Être surpris·e jusqu’à la dernière page'
        ]
      }
    ]
  }
];

type QuestionnaireDecouverteProps = {
  onTermine: (reponses: Reponses) => void;
};

export default function QuestionnaireDecouverte({
  onTermine
}: QuestionnaireDecouverteProps) {
  const [etape, setEtape] = useState(0);
  const [reponses, setReponses] = useState<Reponses>({});

  // On ne propose que des univers pour lesquels il existe au moins une
  // histoire VISIBLE par cette personne. Le catalogue venant de la base
  // (règle d'âge appliquée), un mineur ne voit pas « Horreur »,
  // « Dark romance » ou « Dark fantasy ». Aucune liste d'âge à maintenir
  // ici : si une histoire 16+ est ajoutée, la règle suit toute seule.
  const { histoires: catalogue, chargement } = useCatalogue();

  const sousCategoriesDisponibles = useMemo(
    () => new Set(catalogue.flatMap((histoire) => histoire.sousCategories)),
    [catalogue]
  );

  const questionsAffichees = useMemo(
    () =>
      questions.map((q) =>
        q.id !== 'souscategories'
          ? q
          : {
              ...q,
              groupes: q.groupes
                .map((groupe) => ({
                  ...groupe,
                  options: groupe.options.filter((option) =>
                    sousCategoriesDisponibles.has(option)
                  )
                }))
                .filter((groupe) => groupe.options.length > 0)
            }
      ),
    [sousCategoriesDisponibles]
  );

  const question = questionsAffichees[etape];
  const progression = ((etape + 1) / questionsAffichees.length) * 100;

  function aRepondu(id: string) {
    const reponse = reponses[id];
    return Array.isArray(reponse) ? reponse.length > 0 : Boolean(reponse);
  }

  function choisirReponse(option: string) {
    const id = question.id;

    setReponses((anciennes) => {
      if (question.type === 'multiple') {
        const selection = (anciennes[id] as string[]) || [];

        return {
          ...anciennes,
          [id]: selection.includes(option)
            ? selection.filter((element) => element !== option)
            : [...selection, option]
        };
      }

      return {
        ...anciennes,
        [id]: option
      };
    });
  }

  function continuer() {
    if (etape < questionsAffichees.length - 1) {
      setEtape((ancienne) => ancienne + 1);
      return;
    }

    // Par prudence, on retire des réponses tout univers non proposé.
    const reponsesFinales: Reponses = { ...reponses };
    const univers = reponsesFinales.souscategories;

    if (Array.isArray(univers)) {
      reponsesFinales.souscategories = univers.filter((option) =>
        sousCategoriesDisponibles.has(option)
      );
    }

    try {
      window.sessionStorage.setItem(
        'page-blanche-decouverte',
        JSON.stringify(reponsesFinales)
      );
    } catch {
      // Les réponses ne seront pas conservées, mais le parcours continue.
    }

    onTermine(reponsesFinales);
  }

  function revenir() {
    if (etape > 0) {
      setEtape((ancienne) => ancienne - 1);
    }
  }

  const reponseActuelle = reponses[question.id];

  const afficherAccroche =
    etape === 0 || aRepondu(questionsAffichees[etape - 1].id);

  let indiceOption = 0;

  return (
    <div className="contenu-etape contenu-questionnaire">
      <div className="questionnaire-entete" key={`entete-${question.id}`}>
        <div className="questionnaire-progression">
          <div
            className="questionnaire-progression-remplie"
            style={{ width: `${progression}%` }}
          />
        </div>

        {afficherAccroche && (
          <p className="questionnaire-accroche">{question.accroche}</p>
        )}

        <span className="surtitre-livre">
          CHAPITRE {question.numero} — {question.categorie.toUpperCase()}
        </span>

        <h2>{question.titre}</h2>

        <p className="questionnaire-description">
          {question.description}
        </p>
      </div>

      <div className="questionnaire-corps" key={`corps-${question.id}`}>
        {question.id === 'souscategories' && chargement && (
          <p className="questionnaire-description">
            Chargement des univers…
          </p>
        )}

        {question.groupes.map((groupe, indexGroupe) => (
          <div
            className="questionnaire-groupe"
            key={groupe.titre ?? indexGroupe}
          >
            {groupe.titre && (
              <h3 className="questionnaire-groupe-titre">
                {groupe.titre}
              </h3>
            )}

            <div className="questionnaire-options">
              {groupe.options.map((option) => {
                const selectionnee =
                  question.type === 'multiple'
                    ? ((reponseActuelle as string[]) || []).includes(option)
                    : reponseActuelle === option;

                const indice = indiceOption++;

                return (
                  <button
                    key={option}
                    type="button"
                    className={`questionnaire-option ${
                      selectionnee ? 'selectionnee' : ''
                    }`}
                    style={{ '--i': indice } as CSSProperties}
                    onClick={() => choisirReponse(option)}
                    aria-pressed={selectionnee}
                  >
                    <span className="questionnaire-option-symbole">
                      {selectionnee ? '✦' : '＋'}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="questionnaire-actions">
        <button
          type="button"
          className="questionnaire-lien"
          onClick={revenir}
          disabled={etape === 0}
        >
          ← Retour
        </button>

        <button
          type="button"
          className="bouton-livre"
          onClick={continuer}
          disabled={!aRepondu(question.id)}
        >
          {etape === questionsAffichees.length - 1 ? 'Terminer' : 'Continuer'}
          <span>→</span>
        </button>

        <button
          type="button"
          className="questionnaire-lien"
          onClick={continuer}
        >
          Passer
        </button>
      </div>
    </div>
  );
}