'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import IntroductionLivre from './components/IntroductionLivre';
import Entete from './components/Entete';
import type { Histoire } from './data/histoires';
import { calculerRecommandation } from './data/recommandation';
import { supabase } from '../lib/supabase/client';
import { chargerPreferences } from '../lib/preferences/actions';
import { chargerCatalogue } from '../lib/catalogue/actions';

/* =====================================================
   LOGO PAGE BLANCHE
===================================================== */

function LogoPageBlanche() {
  return (
    <a href="#accueil" className="logo">
      <svg
        className="logo-livre"
        viewBox="0 0 64 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Livre ouvert"
      >
        <path
          d="M32 13C23 5 12 6 4 9V42C14 39 24 40 32 47C40 40 50 39 60 42V9C52 6 41 5 32 13Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M32 13V47M10 18L26 21M10 26L26 29M38 21L54 18M38 29L54 26"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <span>PAGE BLANCHE</span>
    </a>
  );
}

/* =====================================================
   CARTE D'HISTOIRE
===================================================== */

function CarteHistoire({
  histoire,
}: {
  histoire: Histoire;
}) {
  return (
    <article className="plateforme-carte">
      <a href="#histoire" className="plateforme-couverture">
        <div className={`plateforme-art plateforme-art-${histoire.couverture}`}>
          <span className="plateforme-statut">
            {histoire.statut}
          </span>

          <span className="plateforme-symbole">
            {histoire.symbole}
          </span>

          <div className="plateforme-titre-couverture">
            <span>{histoire.genre}</span>
            <h3>{histoire.titre}</h3>
          </div>

          <span className="plateforme-signature">
            PAGE BLANCHE
          </span>
        </div>
      </a>

      <div className="plateforme-infos-carte">
        <span className="plateforme-genre">
          {histoire.genre}
        </span>

        <h3>{histoire.titre}</h3>

        <p>{histoire.description}</p>

        <a href="#histoire" className="plateforme-lire">
          Découvrir <span>→</span>
        </a>
      </div>
    </article>
  );
}

/* =====================================================
   BANDELERIE D'HISTOIRES AVEC AMBIANCE PAR UNIVERS
===================================================== */

function BanderoleHistoires({
  titre,
  description,
  histoiresAffichees,
  id,
  ambiance,
}: {
  titre: string;
  description?: string;
  histoiresAffichees: Histoire[];
  id?: string;
  ambiance: string;
}) {
  return (
    <section
      className={`plateforme-banderole ambiance-${ambiance}`}
      id={id}
    >
      <div className="plateforme-entete-banderole">
        <div>
          <h2>{titre}</h2>

          {description && (
            <p>{description}</p>
          )}
        </div>

        <a href="/explorer" className="plateforme-voir-tout">
        Voir tout <span>→</span>
        </a>
      </div>

      <div className="plateforme-defilement">
        {histoiresAffichees.map((histoire) => (
          <CarteHistoire
            key={histoire.titre}
            histoire={histoire}
          />
        ))}
      </div>
    </section>
  );
}


/* =====================================================
   PAGE D'ACCUEIL
===================================================== */

export default function PageAccueil() {

    const [histoiresRecommandees, setHistoiresRecommandees] =
    useState<Histoire[]>([]);
    useEffect(() => {
      async function chargerRecommandations() {
        try {
          // Source de vérité : la base (si l'utilisateur est connecté).
          const [preferences, catalogue] = await Promise.all([
            chargerPreferences(),
            chargerCatalogue(),
          ]);

          if (!preferences) {
            setHistoiresRecommandees([]);
            return;
          }

          // Vérifier qu'au moins une réponse existe réellement.
          const aDesReponses = Object.values(preferences.reponses).some(
            (valeur) =>
              Array.isArray(valeur)
                ? valeur.length > 0
                : valeur.trim().length > 0
          );

          if (!aDesReponses) {
            setHistoiresRecommandees([]);
            return;
          }

          const resultat = calculerRecommandation(
            preferences.reponses,
            catalogue.histoires
          );

          setHistoiresRecommandees(resultat.histoires);
        } catch (erreur) {
          console.error(
            'Impossible de charger les recommandations :',
            erreur
          );

          setHistoiresRecommandees([]);
        }
      }

      // Chargement initial
      void chargerRecommandations();

      // Mise à jour après le questionnaire
      window.addEventListener(
        'page-blanche-reponses-decouverte-modifiees',
        chargerRecommandations
      );

      // Mise à jour à chaque connexion / déconnexion
      // setTimeout : Supabase déconseille d'appeler ses propres fonctions
      // directement dans ce rappel (risque de blocage).
      const { data: abonnement } = supabase.auth.onAuthStateChange(
        () => {
          window.setTimeout(() => {
            void chargerRecommandations();
          }, 0);
        }
      );

      return () => {
        window.removeEventListener(
          'page-blanche-reponses-decouverte-modifiees',
          chargerRecommandations
        );

        abonnement.subscription.unsubscribe();
      };
    }, []);

  return (
    <main className="page-accueil plateforme-accueil">

      {/* INTRODUCTION DU LIVRE */}
      <IntroductionLivre />

  
    {/* HEADER */}

      <Entete />


      {/* HERO */}
      <section className="plateforme-hero" id="accueil">
        <div className="plateforme-hero-contenu">

          <span className="plateforme-surtitre">
            <span className="plateforme-petit-trait" />
            BIENVENUE DANS PAGE BLANCHE
          </span>

          <h1>
            Votre imagination.
            <br />
            <em>Votre histoire.</em>
          </h1>

          <p>
            Explorez des univers, incarnez vos personnages
            et laissez vos choix écrire la suite.
          </p>


        </div>

        <div className="plateforme-hero-decoration">
          <div className="plateforme-decoration-cercle">
            <span>✦</span>
          </div>

          <div className="plateforme-decoration-livre">
            <div className="plateforme-decoration-page gauche">
              <span />
              <span />
              <span />
            </div>

            <div className="plateforme-decoration-page droite">
              <span className="decoration-titre">
                Une nouvelle
                <br />
                aventure
              </span>
              <span>✧</span>
            </div>
          </div>

          <span className="plateforme-decoration-legende">
            Chaque histoire commence par un choix.
          </span>
        </div>
      </section>

      {/* CONTENU PRINCIPAL */}
      <div className="plateforme-catalogue" id="explorer">

      {/* L'HISTOIRE DE PAGE BLANCHE */}
<section className="plateforme-histoire-projet">
  <div className="plateforme-histoire-projet-decoration">
    <span>✧</span>
    <span>♡</span>
    <span>✦</span>
  </div>

  <div className="plateforme-histoire-projet-contenu">
    <span className="plateforme-label-section">
      AUX ORIGINES DE PAGE BLANCHE
    </span>

    <h2>
      Bon, et si on te racontait comment tout a commencé ?
    </h2>

    <p>
      À la base, on est deux amies qui adorent les histoires.
      Tu sais, celles qui te font rire, qui te tiennent éveillé·e
      jusqu&apos;à pas d&apos;heure et dont tu n&apos;as pas envie de quitter les personnages.
    </p>

    <p>
      Et puis, on s&apos;est posé une question : pourquoi se contenter
      de suivre une histoire quand on pourrait aussi y prendre part ?
      Faire ses propres choix, rencontrer d&apos;autres personnages,
      vivre des aventures et découvrir ce qui se passe quand chacun
      décide de prendre un chemin différent…
    </p>

    <p>
      C&apos;est comme ça qu&apos;est née Page Blanche. On avait envie de créer
      un endroit où les histoires ne se lisent pas seulement :
      elles se vivent, elles se partagent et elles s&apos;écrivent aussi avec toi.
    </p>

    <a href="/explorer" className="plateforme-lien-creation">
      Découvrir nos histoires <span>→</span>
    </a>
  </div>
</section>
      


        {/* REPRENDRE */}
        <section
          className="plateforme-banderole plateforme-reprendre"
          id="mes-histoires"
        >
          <div className="plateforme-entete-banderole">
            <div>
              <span className="plateforme-label-section">
                VOTRE ESPACE
              </span>

              <h2>Reprendre votre histoire</h2>

              <p>Retrouvez vos aventures là où vous les avez laissées.</p>
            </div>
            <a href="/bibliotheque" className="plateforme-voir-tout">
            Ma bibliothèque <span>→</span>
            </a>
          </div>

          <div className="plateforme-defilement">

            <article className="plateforme-carte">
              <div className="plateforme-couverture">
                <div className="plateforme-art plateforme-art-nuit">
                  <span className="plateforme-statut">
                    Reprendre
                  </span>

                  <span className="plateforme-symbole">✦</span>

                  <div className="plateforme-titre-couverture">
                    <span>ROMANCE · CONTEMPORAIN</span>
                    <h3>Les étoiles de minuit</h3>
                  </div>

                  <span className="plateforme-signature">
                    PAGE BLANCHE
                  </span>
                </div>
              </div>

              <div className="plateforme-infos-carte">
                <span className="plateforme-genre">
                  Chapitre 3
                </span>

                <h3>Les étoiles de minuit</h3>

                <p>Votre aventure attend la suite.</p>
                <a href="/bibliotheque" className="plateforme-lire">
                  Reprendre <span>→</span>
                </a>
              </div>
            </article>

        <article className="plateforme-carte plateforme-carte-vide">
        <a href="/explorer" className="plateforme-vide">
            <span>＋</span>
            <h3>Une nouvelle aventure ?</h3>
            <p>Découvrez votre prochain récit.</p>
        </a>
        </article>

          </div>
        </section>


          {/* RECOMMANDATIONS PERSONNALISÉES */}
        {histoiresRecommandees.length > 0 && (
          <BanderoleHistoires
            titre="Choisies pour toi"
            description="Des histoires sélectionnées selon tes envies et tes préférences."
            histoiresAffichees={histoiresRecommandees}
            ambiance="decouverte"
          />
        )}

        {/* CALENDRIER ET ACTUALITÉS PAGE BLANCHE */}
        <section className="plateforme-calendrier">

          <div className="plateforme-calendrier-entete">
            <div>
              <span className="plateforme-label-section">
                RESTONS CONNECTÉS
              </span>

              <h2>
                La vie de <em>Page Blanche.</em>
              </h2>

              <p>
                Retrouvez les prochains rendez-vous, les nouveautés
                et les petites annonces de notre univers.
              </p>
            </div>

            <span className="plateforme-calendrier-decoration">✧</span>
          </div>

          <div className="plateforme-calendrier-evenements">

            <article className="plateforme-evenement">
              <div className="plateforme-evenement-date">
                <span>DÉC</span>
                <strong>12</strong>
              </div>

              <div className="plateforme-evenement-infos">
                <span className="plateforme-evenement-type">
                  ÉVÉNEMENT
                </span>

                <h3>Une nouvelle page s&apos;ouvre...</h3>

                <p>
                  Découvrez notre prochain rendez-vous
                  et venez partager un moment avec la communauté.
                </p>
              </div>

              <span className="plateforme-evenement-symbole">✦</span>
            </article>

            <article className="plateforme-evenement">
              <div className="plateforme-evenement-date">
                <span>DÉC</span>
                <strong>18</strong>
              </div>

              <div className="plateforme-evenement-infos">
                <span className="plateforme-evenement-type">
                  NOUVEAUTÉ
                </span>

                <h3>De nouveaux univers à explorer</h3>

                <p>
                  De nouvelles histoires viendront bientôt
                  enrichir notre bibliothèque.
                </p>
              </div>

              <span className="plateforme-evenement-symbole">♡</span>
            </article>

            <article className="plateforme-evenement">
              <div className="plateforme-evenement-date">
                <span>DÉC</span>
                <strong>24</strong>
              </div>

              <div className="plateforme-evenement-infos">
                <span className="plateforme-evenement-type">
                  ANNONCE
                </span>

                <h3>Un petit mot des fondatrices</h3>

                <p>
                  Merci de faire partie de cette aventure
                  et de donner vie à Page Blanche.
                </p>
              </div>

              <span className="plateforme-evenement-symbole">✧</span>
            </article>

          </div>

        </section>

      </div>

      {/* FOOTER */}
      <footer className="pied-page plateforme-pied">
        <LogoPageBlanche />

        <p>Chaque histoire commence quelque part.</p>

        <div className="plateforme-liens-footer">
        <Link href="/">Accueil</Link>
        <a href="/communaute">Communauté</a>
        <a href="/parametres">Paramètres</a>
        </div>

        <span className="copyright">
          © 2026 PAGE BLANCHE
        </span>
      </footer>

    </main>
  );
}
