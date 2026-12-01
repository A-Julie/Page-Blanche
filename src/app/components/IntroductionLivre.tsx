
'use client';

import { useState } from 'react';

type Etape = 1 | 2 | 3;
type ModeFormulaire = 'inscription' | 'connexion';

export default function IntroductionLivre() {
  const [introductionVisible, setIntroductionVisible] = useState(true);
  const [fermetureEnCours, setFermetureEnCours] = useState(false);
  const [etape, setEtape] = useState<Etape>(1);
  const [pageEnCours, setPageEnCours] = useState(false);
  const [modeFormulaire, setModeFormulaire] =
    useState<ModeFormulaire>('inscription');

  const [formulaire, setFormulaire] = useState({
    pseudonyme: '',
    nom: '',
    prenom: '',
    dateNaissance: '',
    email: '',
    confirmationEmail: '',
    motDePasse: '',
    confirmationMotDePasse: '',
  });

  function modifierChamp(
    champ: keyof typeof formulaire,
    valeur: string
  ) {
    setFormulaire((ancien) => ({
      ...ancien,
      [champ]: valeur,
    }));
  }

  function tournerPage(nouvelleEtape: Etape) {
    if (pageEnCours || fermetureEnCours) return;

    setPageEnCours(true);

    window.setTimeout(() => {
      setEtape(nouvelleEtape);
      setPageEnCours(false);
    }, 750);
  }

  function terminerIntroduction() {
    if (fermetureEnCours) return;

    setFermetureEnCours(true);

    window.setTimeout(() => {
      setIntroductionVisible(false);
    }, 900);
  }

  function continuerApresInscription() {
    // Démonstration front-end uniquement :
    // aucune donnée n'est enregistrée.
    tournerPage(3);

    window.setTimeout(() => {
      terminerIntroduction();
    }, 850);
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

        {/* PARTICULES */}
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

        {/* LIVRE */}
        <div
          className={`livre-introduction ${
            pageEnCours ? 'page-tournee' : ''
          } etape-${etape}`}
        >

          {/* PAGES */}
          <div className="pages-introduction">

            <div className="livre-pages-contenu">

              {/* PAGE GAUCHE */}
              <section className="page-gauche">

                <span className="ornement-livre">✧</span>

                <h1>
                  PAGE
                  <br />
                  BLANCHE
                </h1>

                <span className="separateur-livre">✦</span>

                {etape === 1 && (
                  <>
                    <p className="description-page">
                      Un espace où les histoires prennent vie.
                      Explorez des univers, incarnez vos personnages
                      et faites évoluer vos récits au fil de vos choix.
                    </p>

                    <span className="signature-livre">
                      Chaque histoire commence par une page.
                    </span>
                  </>
                )}

                {etape === 2 && (
                  <>
                    <p className="description-page">
                      {modeFormulaire === 'inscription'
                        ? 'Votre aventure commence ici. Créez votre compte et laissez votre imagination vous guider.'
                        : 'Ravie de vous retrouver. Reprenez le fil de vos histoires.'}
                    </p>

                    <span className="signature-livre">
                      Votre imagination. Vos histoires.
                    </span>
                  </>
                )}

                {etape === 3 && (
                  <>
                    <p className="description-page">
                      Il est temps de découvrir les histoires
                      qui vous attendent.
                    </p>

                    <span className="signature-livre">
                      Le début de votre aventure.
                    </span>
                  </>
                )}

              </section>

              {/* PAGE DROITE */}
              <section className="page-droite">

                {etape === 1 && (
                  <div className="contenu-etape contenu-bienvenue">
                    <span className="surtitre-livre">
                      BIENVENUE DANS
                    </span>

                    <h2>
                      Votre imagination
                      <br />
                      n'a pas de limites.
                    </h2>

                    <p>
                      Des histoires interactives, des univers
                      uniques et des choix qui peuvent tout changer.
                    </p>

                    <button
                      className="bouton-livre"
                      onClick={() => tournerPage(2)}
                      disabled={pageEnCours}
                    >
                      Tourner la page
                      <span>→</span>
                    </button>
                  </div>
                )}

                {etape === 2 && (
                  <div className="contenu-etape contenu-authentification">

                    <div className="onglets-authentification">
                      <button
                        type="button"
                        className={
                          modeFormulaire === 'inscription'
                            ? 'onglet-actif'
                            : ''
                        }
                        onClick={() => setModeFormulaire('inscription')}
                      >
                        Créer un compte
                      </button>

                      <button
                        type="button"
                        className={
                          modeFormulaire === 'connexion'
                            ? 'onglet-actif'
                            : ''
                        }
                        onClick={() => setModeFormulaire('connexion')}
                      >
                        Se connecter
                      </button>
                    </div>

                    <h2>
                      {modeFormulaire === 'inscription'
                        ? 'Écrivons la suite.'
                        : 'Bon retour.'}
                    </h2>

                    <p className="description-formulaire">
                      {modeFormulaire === 'inscription'
                        ? 'Quelques informations pour ouvrir votre livre.'
                        : 'Retrouvez votre univers.'}
                    </p>

                    <form
                      className="formulaire-livre"
                      onSubmit={(e) => e.preventDefault()}
                    >

                      {modeFormulaire === 'inscription' && (
                        <>
                          <div className="groupe-champs">
                            <label>
                              Pseudonyme
                              <input
                                type="text"
                                placeholder="Votre pseudonyme"
                                value={formulaire.pseudonyme}
                                onChange={(e) =>
                                  modifierChamp('pseudonyme', e.target.value)
                                }
                              />
                            </label>

                            <label>
                              Date de naissance
                              <input
                                type="date"
                                value={formulaire.dateNaissance}
                                onChange={(e) =>
                                  modifierChamp('dateNaissance', e.target.value)
                                }
                              />
                            </label>
                          </div>

                          <div className="groupe-champs">
                            <label>
                              Nom
                              <input
                                type="text"
                                placeholder="Votre nom"
                                value={formulaire.nom}
                                onChange={(e) =>
                                  modifierChamp('nom', e.target.value)
                                }
                              />
                            </label>

                            <label>
                              Prénom
                              <input
                                type="text"
                                placeholder="Votre prénom"
                                value={formulaire.prenom}
                                onChange={(e) =>
                                  modifierChamp('prenom', e.target.value)
                                }
                              />
                            </label>
                          </div>
                        </>
                      )}

                      <div className="groupe-champs">
                        <label>
                          Adresse mail
                          <input
                            type="email"
                            placeholder="exemple@email.com"
                            value={formulaire.email}
                            onChange={(e) =>
                              modifierChamp('email', e.target.value)
                            }
                          />
                        </label>

                        {modeFormulaire === 'inscription' && (
                          <label>
                            Confirmation de l'adresse mail
                            <input
                              type="email"
                              placeholder="Confirmez votre adresse"
                              value={formulaire.confirmationEmail}
                              onChange={(e) =>
                                modifierChamp(
                                  'confirmationEmail',
                                  e.target.value
                                )
                              }
                            />
                          </label>
                        )}
                      </div>

                      <div className="groupe-champs">
                        <label>
                          Mot de passe
                          <input
                            type="password"
                            placeholder="Votre mot de passe"
                            value={formulaire.motDePasse}
                            onChange={(e) =>
                              modifierChamp('motDePasse', e.target.value)
                            }
                          />
                        </label>

                        {modeFormulaire === 'inscription' && (
                          <label>
                            Confirmation du mot de passe
                            <input
                              type="password"
                              placeholder="Confirmez le mot de passe"
                              value={formulaire.confirmationMotDePasse}
                              onChange={(e) =>
                                modifierChamp(
                                  'confirmationMotDePasse',
                                  e.target.value
                                )
                              }
                            />
                          </label>
                        )}
                      </div>

                      {modeFormulaire === 'inscription' && (
                        <label className="case-conditions">
                          <input type="checkbox" />
                          <span>
                            J'accepte les conditions générales d'utilisation.
                          </span>
                        </label>
                      )}

                      <button
                        type="button"
                        className="bouton-livre bouton-formulaire"
                        onClick={continuerApresInscription}
                        disabled={pageEnCours}
                      >
                        {modeFormulaire === 'inscription'
                          ? 'Créer mon compte'
                          : 'Me connecter'}
                        <span>→</span>
                      </button>

                    </form>

                    <button
                      className="bouton-passer"
                      onClick={() => tournerPage(3)}
                      disabled={pageEnCours}
                    >
                      Passer cette étape
                    </button>

                  </div>
                )}

                {etape === 3 && (
                  <div className="contenu-etape contenu-fin">
                    <span className="surtitre-livre">
                      TOUT EST PRÊT
                    </span>

                    <h2>
                      À vous de
                      <br />
                      commencer.
                    </h2>

                    <p>
                      Découvrez de nouveaux mondes,
                      de nouvelles histoires et de nouvelles possibilités.
                    </p>

                    <button
                      className="bouton-livre"
                      onClick={terminerIntroduction}
                      disabled={fermetureEnCours}
                    >
                      Entrer dans Page Blanche
                      <span>→</span>
                    </button>
                  </div>
                )}

              </section>
            </div>

          </div>

          {/* COUVERTURE */}
          <div className="couverture-livre">
            <span className="symbole-couverture">✦</span>

            <strong>
              PAGE
              <br />
              BLANCHE
            </strong>

            <span className="ligne-couverture" />

            <small>UN MONDE À IMAGINER</small>
          </div>

          {/* TRANCHE */}
          <div className="tranche-livre" />

          {/* EFFET DE PAGE TOURNÉE */}
          <div className="feuille-transition" />

        </div>

        <span className="etoile-introduction etoile-bas">✧</span>

      </div>
    </div>
  );
}
