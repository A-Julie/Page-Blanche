'use client';

import type { ReactNode } from 'react';

export type CompagnonId = 'chouette' | 'pigeon' | 'coq' | 'griffon';

type Compagnon = {
  id: CompagnonId;
  nom: string;
  description: string;
  illustration: ReactNode;
};

type ChoixCompagnonProps = {
  compagnonSelectionne: CompagnonId | null;
  onSelectionChange: (compagnon: CompagnonId) => void;
  onContinuer: () => void;
};

/* =====================================================
   ILLUSTRATIONS (traits fins, couleur = couleur du texte)
===================================================== */

const attributsSvg = {
  className: 'compagnon-illustration',
  viewBox: '0 0 120 120',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true
};

const compagnons: Compagnon[] = [
  {
    id: 'chouette',
    nom: 'La chouette',
    description:
      'Sage et attentive, elle aime observer avant de parler.',
    illustration: (
      <svg {...attributsSvg}>
        <path d="M60 24C42 24 34 38 34 56V78C34 94 46 102 60 102C74 102 86 94 86 78V56C86 38 78 24 60 24Z" />
        <path d="M38 36L34 22L48 30" />
        <path d="M82 36L86 22L72 30" />
        <circle cx="49" cy="52" r="10" />
        <circle cx="71" cy="52" r="10" />
        <circle cx="49" cy="52" r="3.5" fill="currentColor" />
        <circle cx="71" cy="52" r="3.5" fill="currentColor" />
        <path d="M56 60L60 68L64 60Z" />
        <path d="M48 78Q52 82 56 78M58 78Q62 82 66 78M68 78Q72 82 76 78M52 88Q56 92 60 88M62 88Q66 92 70 88" />
        <path d="M34 62Q28 82 42 96M86 62Q92 82 78 96" />
        <path d="M50 102V108M60 103V109M70 102V108M28 109H92" />
      </svg>
    )
  },
  {
    id: 'pigeon',
    nom: 'Le pigeon',
    description:
      'Curieux et sociable, il ne manque jamais une occasion de discuter.',
    illustration: (
      <svg {...attributsSvg}>
        <circle cx="38" cy="44" r="12" />
        <path d="M27 43L16 47L27 51" />
        <circle cx="35" cy="42" r="2" fill="currentColor" />
        <path d="M46 52C60 52 86 58 90 76C92 90 76 96 60 94C44 92 34 82 34 66" />
        <path d="M30 58Q38 66 48 60" />
        <path d="M50 70Q68 62 84 74Q72 86 54 82Z" />
        <path d="M88 76L106 82L101 90L84 86" />
        <path d="M58 94V106M68 93V105M52 106H64M62 105H74" />
        <path d="M14 70Q20 60 30 64Q24 72 14 70Z" />
        <path d="M14 70L8 76" />
      </svg>
    )
  },
  {
    id: 'coq',
    nom: 'Le coq',
    description:
      'Plein d’assurance, il n’a pas peur de se faire entendre.',
    illustration: (
      <svg {...attributsSvg}>
        <circle cx="46" cy="40" r="11" />
        <path d="M39 31C37 21 44 19 47 25C49 17 56 19 55 27C60 26 61 31 56 33" />
        <path d="M36 40L26 43L36 46" />
        <path d="M42 50C40 58 46 60 48 54" />
        <circle cx="44" cy="38" r="2" fill="currentColor" />
        <path d="M50 50C46 62 44 78 52 90C62 100 80 98 88 84C94 72 88 62 78 58C68 54 58 52 50 50Z" />
        <path d="M56 70Q72 64 80 78Q68 88 56 80Z" />
        <path d="M86 66Q108 52 102 28M88 74Q114 66 112 44M86 82Q108 84 114 64" />
        <path d="M62 97V108M74 95V107M55 108H68M67 107H80" />
      </svg>
    )
  },
  {
    id: 'griffon',
    nom: 'Le griffon',
    description:
      'Fier et protecteur, il cache bien des mystères.',
    illustration: (
      <svg {...attributsSvg}>
        <path d="M62 60C58 36 74 20 98 16C96 24 102 28 108 28C102 32 104 38 108 42C100 42 98 48 100 54C90 52 82 52 76 62" />
        <path d="M76 56C78 44 86 34 94 28M70 58C70 46 76 36 84 30" />
        <circle cx="32" cy="32" r="11" />
        <path d="M22 27L9 34Q7 41 14 42L22 37" />
        <path d="M10 35L22 33" />
        <circle cx="31" cy="30" r="2" fill="currentColor" />
        <path d="M38 23L43 14M44 29L52 21" />
        <path d="M26 42C26 54 32 62 40 68" />
        <path d="M41 40C46 50 54 56 62 60" />
        <path d="M40 68C42 60 60 56 80 58C98 60 102 76 94 88L52 90C44 84 38 78 40 68Z" />
        <path d="M84 62C94 70 92 82 88 88" />
        <path d="M50 90V104H42M60 90V104H68M82 89V104H90M92 86V104H100" />
        <path d="M98 72C112 70 114 58 108 50" />
        <circle cx="108" cy="46" r="4" />
      </svg>
    )
  }
];

/* =====================================================
   PAGE DU LIVRE : CHOIX DU COMPAGNON
===================================================== */

export default function ChoixCompagnon({
  compagnonSelectionne,
  onSelectionChange,
  onContinuer
}: ChoixCompagnonProps) {
  function valider() {
    if (!compagnonSelectionne) return;

    try {
      window.sessionStorage.setItem(
        'page-blanche-compagnon',
        compagnonSelectionne
      );
    } catch {
      // Le choix ne sera pas conservé, mais le parcours continue.
    }

    onContinuer();
  }

  return (
    <div className="contenu-etape contenu-questionnaire">
      <div className="questionnaire-entete">
        <span className="surtitre-livre">
          UN COMPAGNON POUR TON AVENTURE
        </span>

        <h2>Tu ne seras pas seul.</h2>

        <p className="questionnaire-description">
          Chaque histoire mérite un compagnon. Lequel aimerais-tu avoir
          à tes côtés ?
        </p>
      </div>

      <div className="questionnaire-corps">
        <div
          className="compagnon-grille"
          role="radiogroup"
          aria-label="Compagnon"
        >
          {compagnons.map((compagnon) => {
            const actif = compagnon.id === compagnonSelectionne;

            return (
              <button
                key={compagnon.id}
                type="button"
                role="radio"
                aria-checked={actif}
                className={`compagnon-carte ${actif ? 'selectionne' : ''}`}
                onClick={() => onSelectionChange(compagnon.id)}
              >
                {compagnon.illustration}

                <strong>{compagnon.nom}</strong>

                <span>{compagnon.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="recommandation-actions">
        <button
          type="button"
          className="bouton-livre"
          onClick={valider}
          disabled={!compagnonSelectionne}
        >
          Continuer mon aventure
          <span>→</span>
        </button>
      </div>
    </div>
  );
}