
'use client';

import { useState } from 'react';

export default function IntroductionLivre() {
  const [introductionVisible, setIntroductionVisible] = useState(true);
  const [fermetureEnCours, setFermetureEnCours] = useState(false);

  function fermerIntroduction() {
    if (fermetureEnCours) return;

    setFermetureEnCours(true);

    window.setTimeout(() => {
      setIntroductionVisible(false);
    }, 900);
  }

  if (!introductionVisible) {
    return null;
  }

  return (
    <div
      className={`introduction-livre ${
        fermetureEnCours ? 'introduction-fermeture' : ''
      }`}
    >
      <div className="ambiance-introduction">

        <div className="particules-magiques" aria-hidden="true">
        <span>✧</span>
        <span>✦</span>
        <span>·</span>
        <span>✧</span>
        <span>·</span>
        <span>✦</span>
        <span>✧</span>
        <span>·</span>
        <span>✦</span>
        <span>✧</span>
        <span>·</span>
        <span>✦</span>
        </div>

        <span className="etoile-introduction etoile-haut">✧</span>

        {/* LIVRE VERTICAL */}
        <div className="livre-introduction">

          {/* Pages intérieures */}
          <div className="pages-introduction">
            <div className="contenu-livre">
              <span className="ornement-livre">✧</span>

              <h1>
                PAGE<br />
                BLANCHE
              </h1>

              <span className="separateur-livre">✦</span>

              <p>
                Là où votre imagination
                <br />
                devient une histoire.
              </p>

              <span className="signature-livre">
                Chaque histoire commence par une page.
              </span>
            </div>
          </div>

          {/* Couverture qui s'ouvre */}
          <div className="couverture-livre">
            <span className="symbole-couverture">✦</span>

            <strong>
              PAGE<br />
              BLANCHE
            </strong>

            <span className="ligne-couverture" />

            <small>UN MONDE À IMAGINER</small>
          </div>

          {/* Tranche du livre */}
          <div className="tranche-livre" />
        </div>

        <div className="texte-introduction">
          <p className="surtitre">BIENVENUE DANS</p>

          <h2>Page Blanche</h2>

          <p>
            Des mondes à découvrir,
            <br />
            des histoires à faire vivre.
          </p>

          <button
            onClick={fermerIntroduction}
            className="bouton-ouverture"
            disabled={fermetureEnCours}
          >
            Entrer dans l'univers <span>→</span>
          </button>
        </div>

        <span className="etoile-introduction etoile-bas">✧</span>

      </div>
    </div>
  );
}
