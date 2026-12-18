
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';


import {
  pseudonymeSchema,
  nomSchema,
  prenomSchema,
  dateNaissanceSchema,
  emailSchema,
  motDePasseSchema,
  correspondanceEmailSchema,
  correspondanceMotDePasseSchema,
  inscriptionSchema,
  connexionSchema,
  recuperationMotDePasseSchema,
} from '../../lib/validations/authentification';


import QuestionnaireDecouverte from './QuestionnaireDecouverte';
import RecommandationPersonnalisee from './RecommandationPersonnalisee';
import type { ReponsesDecouverte } from '../data/recommandation';
import ChoixCompagnon, {
  type CompagnonId,
} from './ChoixCompagnon';
import {
  inscrire,
  connecter,
  demanderReinitialisation,
} from '../../lib/auth/actions';
import {
  chargerPreferences,
  enregistrerReponses,
  enregistrerCompagnon,
} from '../../lib/preferences/actions';

type Etape = 1 | 2 | 3 | 4 | 5 | 6 | 7;
type ModeFormulaire = 'inscription' | 'connexion';
type EtapeRecuperation =
  | 'formulaire'
  | 'confirmation'
  | null;

function marquerIntroductionVue() {
  try {
    window.sessionStorage.setItem(
      'page-blanche-introduction-vue',
      'true'
    );
  } catch {
    // Sans sessionStorage, l'introduction pourra réapparaître.
  }
}



/* =====================================================
   TEXTE QUI S'ÉCRIT PROGRESSIVEMENT
===================================================== */

type TexteQuiScritProps = {
  texte: string;
  vitesse?: number;
  delai?: number;
  onTermine?: () => void;
};

function TexteQuiScrit({
  texte,
  vitesse = 38,
  delai = 0,
  onTermine,
}: TexteQuiScritProps) {
  const [texteVisible, setTexteVisible] = useState('');
  const callbackRef = useRef(onTermine);

  useEffect(() => {
    callbackRef.current = onTermine;
  }, [onTermine]);

  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- Réinitialise l'animation lorsque le texte change.
    setTexteVisible('');

    const commencer = () => {
      const ecrire = () => {
        index++;

        setTexteVisible(texte.slice(0, index));

        if (index < texte.length) {
          timer = setTimeout(ecrire, vitesse);
        } else {
          callbackRef.current?.();
        }
      };

      ecrire();
    };

    timer = setTimeout(commencer, delai);

    return () => clearTimeout(timer);
  }, [texte, vitesse, delai]);

  return (
    <span className="texte-machine">
      {texteVisible}
      <span className="curseur-machine" aria-hidden="true">
        |
      </span>
    </span>
  );
}

/* =====================================================
   INTRODUCTION DU LIVRE
===================================================== */

type IntroductionLivreProps = {
  modeAutonome?: boolean;
};

export default function IntroductionLivre({
  modeAutonome = false,
}: IntroductionLivreProps) {
  const router = useRouter();

  const [introductionVisible, setIntroductionVisible] = useState(false);
  const [verificationIntroductionTerminee, setVerificationIntroductionTerminee] =
    useState(false);
  const [etapeRecuperation, setEtapeRecuperation] =
  useState<EtapeRecuperation>(null);

  // Vérifie si le visiteur a déjà passé l'introduction pendant cette session.
  useEffect(() => {
    let introductionDejaVue = false;

    try {
      introductionDejaVue =
        window.sessionStorage.getItem(
          'page-blanche-introduction-vue'
        ) === 'true';
    } catch {
      // Si sessionStorage est indisponible,
      // l'introduction s'affiche normalement.
    }

    // La page /authentification (mode autonome) affiche toujours
    // son formulaire, même si l'introduction a déjà été vue.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Hydratation nécessaire après lecture de sessionStorage côté navigateur.
    setIntroductionVisible(modeAutonome || !introductionDejaVue);
    setVerificationIntroductionTerminee(true);
  }, [modeAutonome]);

  const [fermetureEnCours, setFermetureEnCours] = useState(false);
  const [etape, setEtape] = useState<Etape>(1);
  const [pageEnCours, setPageEnCours] = useState(false);
  const [reponsesDecouverte, setReponsesDecouverte] =
    useState<ReponsesDecouverte>({});
  const [compagnonSelectionne, setCompagnonSelectionne] =
  useState<CompagnonId | null>(null);


  const [modeFormulaire, setModeFormulaire] =
    useState<ModeFormulaire>('inscription');

  /* =====================================================
     PROGRESSION DU FORMULAIRE
  ===================================================== */

  const [etapeInscription, setEtapeInscription] = useState(0);
  const [champEtapeRevele, setChampEtapeRevele] = useState(false);
  const [finInscriptionRevelee, setFinInscriptionRevelee] =
    useState(false);
  const [newsletterTexteRevele, setNewsletterTexteRevele] =
    useState(false);
  const [conditionsTexteRevele, setConditionsTexteRevele] =
    useState(false);

  // La connexion suit elle aussi une progression phrase par phrase.
  const [etapeConnexion, setEtapeConnexion] = useState(0);
  const [champConnexionRevele, setChampConnexionRevele] = useState(false);
  const verrouConnexion = useRef(false);

  useEffect(() => {
    verrouConnexion.current = false;
  }, [etapeConnexion]);

  // Empêche une double progression si Entrée et blur
  // déclenchent la progression presque simultanément.
  const verrouProgression = useRef(false);

  useEffect(() => {
    verrouProgression.current = false;
  }, [etapeInscription]);

  /* =====================================================
     ANIMATION D'ÉCRITURE
  ===================================================== */

  const [titreEcrit, setTitreEcrit] = useState(false);
  const [descriptionEcrite, setDescriptionEcrite] = useState(false);

  /* =====================================================
     DONNÉES DU FORMULAIRE
  ===================================================== */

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

  const [conditionsAcceptees, setConditionsAcceptees] =
    useState(false);

  const [newsletter, setNewsletter] = useState(false);

  const [erreurFormulaire, setErreurFormulaire] = useState('');

  // true pendant un appel à Supabase : évite le double clic.
  const [chargementAuth, setChargementAuth] = useState(false);

  /* =====================================================
     MODIFICATION DES CHAMPS
  ===================================================== */

  function modifierChamp(
    champ: keyof typeof formulaire,
    valeur: string
  ) {
    setFormulaire((ancien) => ({
      ...ancien,
      [champ]: valeur,
    }));

    setErreurFormulaire('');
  }

  /* =====================================================
     ANIMATION DE TOURNE-PAGE
  ===================================================== */

  function tournerPage(nouvelleEtape: Etape) {
    if (pageEnCours || fermetureEnCours) return;

    setPageEnCours(true);

    window.setTimeout(() => {
      setEtape(nouvelleEtape);
      setPageEnCours(false);
    }, 750);
  }



  /* =====================================================
     FERMETURE DU LIVRE
  ===================================================== */

function terminerIntroduction() {
  if (fermetureEnCours) return;

  setFermetureEnCours(true);

  window.setTimeout(() => {
    marquerIntroductionVue();

    try {
      window.localStorage.setItem(
        'page-blanche-introduction-terminee',
        'true'
      );
    } catch {
      // L'introduction sera masquée pour la navigation actuelle.
    }

    setIntroductionVisible(false);
  }, 900);
}

  /* =====================================================
     VALIDATION DU MOT DE PASSE
  ===================================================== */

  const motDePasseValide = {
    longueur: formulaire.motDePasse.length >= 8,
    majuscule: /[A-Z]/.test(formulaire.motDePasse),
    minuscule: /[a-z]/.test(formulaire.motDePasse),
    special: /[^a-zA-Z0-9]/.test(formulaire.motDePasse),
    confirmation:
      formulaire.motDePasse.length > 0 &&
      formulaire.motDePasse === formulaire.confirmationMotDePasse,
  };

  /* =====================================================
     VALIDATION DE L'INSCRIPTION
  ===================================================== */

  function validerInscription(): boolean {
  if (!pseudonymeSchema.safeParse(formulaire.pseudonyme).success) {
    setErreurFormulaire('Ton pseudonyme doit faire entre 3 et 30 caractères.');
    return false;
  }

  if (
    !nomSchema.safeParse(formulaire.nom).success ||
    !prenomSchema.safeParse(formulaire.prenom).success
  ) {
    setErreurFormulaire(
      'N’oublie pas de nous donner ton nom et ton prénom.'
    );
    return false;
  }

  if (!dateNaissanceSchema.safeParse(formulaire.dateNaissance).success) {
    setErreurFormulaire('Il nous manque ta date de naissance.');
    return false;
  }

  if (!formulaire.email.trim()) {
    setErreurFormulaire('Tu as oublié ton adresse e-mail.');
    return false;
  }

  if (!emailSchema.safeParse(formulaire.email).success) {
    setErreurFormulaire(
      'Cette adresse e-mail ne semble pas valide.'
    );
    return false;
  }

  if (
    !correspondanceEmailSchema.safeParse({
      email: formulaire.email,
      confirmationEmail: formulaire.confirmationEmail,
    }).success
  ) {
    setErreurFormulaire(
      'Les deux adresses e-mail ne correspondent pas.'
    );
    return false;
  }

  if (
    !motDePasseSchema.safeParse(formulaire.motDePasse).success ||
    !correspondanceMotDePasseSchema.safeParse({
      motDePasse: formulaire.motDePasse,
      confirmationMotDePasse: formulaire.confirmationMotDePasse,
    }).success
  ) {
    setErreurFormulaire(
      'Ton mot secret ne remplit pas encore toutes les conditions.'
    );
    return false;
  }

  if (!inscriptionSchema.safeParse(formulaire).success) {
    setErreurFormulaire(
      'Ton mot secret ne remplit pas encore toutes les conditions.'
    );
    return false;
  }

  if (!conditionsAcceptees) {
    setErreurFormulaire(
      'Tu dois accepter les conditions pour continuer.'
    );
    return false;
  }

  return true;
}

  /* =====================================================
     VALIDATION DE LA CONNEXION
  ===================================================== */

 function validerConnexion(): boolean {
  if (
    !formulaire.email.trim() ||
    !formulaire.motDePasse.trim()
  ) {
    setErreurFormulaire(
      'Il nous faut ton adresse e-mail et ton mot de passe.'
    );
    return false;
  }

  if (!connexionSchema.safeParse({
    email: formulaire.email,
    motDePasse: formulaire.motDePasse,
  }).success) {
    setErreurFormulaire(
      'Cette adresse e-mail ne semble pas valide.'
    );
    return false;
  }

  return true;
}

/* =====================================================
   RÉCUPÉRATION DU MOT DE PASSE
===================================================== */

async function envoyerLienReinitialisation() {
  if (chargementAuth) return;

  if (!formulaire.email.trim()) {
    setErreurFormulaire(
      'Indique-nous ton adresse e-mail pour continuer.'
    );
    return;
  }

  if (!recuperationMotDePasseSchema.safeParse({
    email: formulaire.email,
  }).success) {
    setErreurFormulaire(
      'Cette adresse e-mail ne semble pas valide.'
    );
    return;
  }

  setErreurFormulaire('');
  setChargementAuth(true);

  const resultat = await demanderReinitialisation(formulaire.email);

  setChargementAuth(false);

  if (!resultat.ok) {
    setErreurFormulaire(resultat.message);
    return;
  }

  setEtapeRecuperation('confirmation');
}

function revenirConnexion() {
  setEtapeRecuperation(null);
  setEtapeConnexion(0);
  setChampConnexionRevele(false);
  setErreurFormulaire('');
  verrouConnexion.current = false;
}


 function avancerConnexion() {
  if (verrouConnexion.current || !champConnexionRevele) return;

  if (etapeConnexion === 0) {
    if (!formulaire.email.trim()) return;

    if (!emailSchema.safeParse(formulaire.email).success) {
      setErreurFormulaire(
        'Cette adresse e-mail ne semble pas valide.'
      );
      return;
    }
  }

  if (etapeConnexion === 1 && !formulaire.motDePasse.trim()) {
    return;
  }

  verrouConnexion.current = true;
  setErreurFormulaire('');
  setChampConnexionRevele(false);
  setEtapeConnexion((ancienneEtape) => ancienneEtape + 1);
}

  /* =====================================================
     PASSAGE À LA QUESTION SUIVANTE
  ===================================================== */

 function avancerInscription() {
  if (verrouProgression.current) return;

  let valeurActuelle = '';

  switch (etapeInscription) {
    case 0:
      valeurActuelle = formulaire.pseudonyme;
      break;

    case 1:
      valeurActuelle = formulaire.nom;
      break;

    case 2:
      valeurActuelle = formulaire.prenom;
      break;

    case 3:
      valeurActuelle = formulaire.dateNaissance;
      break;

    case 4:
      valeurActuelle = formulaire.email;
      break;

    case 5:
      valeurActuelle = formulaire.confirmationEmail;
      break;

    case 6:
      valeurActuelle = formulaire.motDePasse;
      break;

    case 7:
      valeurActuelle = formulaire.confirmationMotDePasse;
      break;
  }

  // Le livre attend une réponse.
  if (!valeurActuelle.trim()) return;

  // Validation du pseudonyme.
  if (
    etapeInscription === 0 &&
    !pseudonymeSchema.safeParse(formulaire.pseudonyme).success
  ) {
    return;
  }

  // Validation du nom.
  if (
    etapeInscription === 1 &&
    !nomSchema.safeParse(formulaire.nom).success
  ) {
    return;
  }

  // Validation du prénom.
  if (
    etapeInscription === 2 &&
    !prenomSchema.safeParse(formulaire.prenom).success
  ) {
    return;
  }

  // Validation de la date de naissance.
  if (
    etapeInscription === 3 &&
    !dateNaissanceSchema.safeParse(formulaire.dateNaissance).success
  ) {
    return;
  }

  // Vérification de l'adresse e-mail.
  if (
    etapeInscription === 4 &&
    !emailSchema.safeParse(formulaire.email).success
  ) {
    setErreurFormulaire(
      'Cette adresse e-mail ne semble pas valide.'
    );
    return;
  }

  // Vérification de la confirmation de l'e-mail.
  if (
    etapeInscription === 5 &&
    !correspondanceEmailSchema.safeParse({
      email: formulaire.email,
      confirmationEmail: formulaire.confirmationEmail,
    }).success
  ) {
    setErreurFormulaire(
      'Les deux adresses e-mail ne correspondent pas.'
    );
    return;
  }

  // Vérification des critères du mot de passe.
  if (
    etapeInscription === 6 &&
    !motDePasseSchema.safeParse(formulaire.motDePasse).success
  ) {
    setErreurFormulaire(
      'Ton mot secret ne remplit pas encore toutes les conditions.'
    );
    return;
  }

  // Vérification de la confirmation du mot de passe.
  if (
    etapeInscription === 7 &&
    !correspondanceMotDePasseSchema.safeParse({
      motDePasse: formulaire.motDePasse,
      confirmationMotDePasse: formulaire.confirmationMotDePasse,
    }).success
  ) {
    setErreurFormulaire(
      'Les deux mots secrets ne correspondent pas.'
    );
    return;
  }

  verrouProgression.current = true;

  setErreurFormulaire('');
  setChampEtapeRevele(false);

  setEtapeInscription((ancienneEtape) => ancienneEtape + 1);
}

  /* =====================================================
     CONTINUER
  ===================================================== */


async function continuerApresInscription() {
  if (chargementAuth) return;

  if (modeFormulaire === 'inscription') {
    if (!validerInscription()) return;
  } else {
    if (!validerConnexion()) return;
  }

  setErreurFormulaire('');
  setChargementAuth(true);

  try {
    if (modeFormulaire === 'inscription') {
      const resultat = await inscrire({
        pseudonyme: formulaire.pseudonyme,
        nom: formulaire.nom,
        prenom: formulaire.prenom,
        dateNaissance: formulaire.dateNaissance,
        email: formulaire.email,
        motDePasse: formulaire.motDePasse,
        newsletter,
        conditionsAcceptees,
      });

      if (!resultat.ok) {
        setErreurFormulaire(resultat.message);
        return;
      }

      // Session déjà ouverte (confirmation d'e-mail désactivée) :
      // on saute l'écran « vérifie ta boîte mail ».
      tournerPage(resultat.sessionOuverte ? 5 : 3);
      return;
    }

    // Connexion
    const resultat = await connecter(
      formulaire.email,
      formulaire.motDePasse
    );

    if (!resultat.ok) {
      setErreurFormulaire(resultat.message);
      return;
    }

    // Où reprendre ? Le questionnaire n'est proposé qu'à ceux qui
    // ne l'ont pas terminé (information lue dans la base).
    const preferences = await chargerPreferences();

    if (preferences?.termine) {
      if (modeAutonome) {
        marquerIntroductionVue();
        router.push('/');
        return;
      }

      tournerPage(4);
      return;
    }

    if (preferences && Object.keys(preferences.reponses).length > 0) {
      // Réponses déjà enregistrées : on reprend à la recommandation.
      setReponsesDecouverte(preferences.reponses);
      tournerPage(6);
      return;
    }

    tournerPage(5);
  } finally {
    setChargementAuth(false);
  }
}

/**
 * Étape « J'ai confirmé mon adresse e-mail » :
 * on tente la connexion avec l'e-mail et le mot de passe saisis.
 * Si le lien n'a pas encore été cliqué, Supabase répond
 * « email_not_confirmed » et on le dit à l'utilisatrice.
 */
async function verifierConfirmationEmail() {
  if (chargementAuth) return;

  setErreurFormulaire('');
  setChargementAuth(true);

  const resultat = await connecter(
    formulaire.email,
    formulaire.motDePasse
  );

  setChargementAuth(false);

  if (!resultat.ok) {
    setErreurFormulaire(resultat.message);
    return;
  }

  tournerPage(5);
}

  /* =====================================================
     CHANGEMENT DE MODE
  ===================================================== */

  function changerMode(nouveauMode: ModeFormulaire) {
    setModeFormulaire(nouveauMode);
    setEtapeRecuperation(null);
    setErreurFormulaire('');

    // Réinitialisation de l'animation
    setTitreEcrit(false);
    setDescriptionEcrite(false);

    // Réinitialisation de la progression
    setEtapeInscription(0);
    setChampEtapeRevele(false);
    setFinInscriptionRevelee(false);
    setNewsletterTexteRevele(false);
    setConditionsTexteRevele(false);
    setEtapeConnexion(0);
    setChampConnexionRevele(false);
    verrouProgression.current = false;
    verrouConnexion.current = false;
  }

  /* =====================================================
     AFFICHAGE
  ===================================================== */

if (!verificationIntroductionTerminee || !introductionVisible) {
  return null;
}

  return (
    <div
  className={`introduction-livre ${
    modeAutonome ? 'authentification-directe' : ''
  } ${
    fermetureEnCours ? 'introduction-fermeture' : ''
  }`}
>
  <div
    className={
      modeAutonome
        ? 'ambiance-introduction ambiance-authentification-directe'
        : 'ambiance-introduction'
    }
  >
        {/* PARTICULES */}
        {!modeAutonome && (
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
        )}

        {!modeAutonome && (
        <span className="etoile-introduction etoile-haut">✧</span>
        )}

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
              {!modeAutonome && (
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
                        ? 'Un petit mot sur toi, et nous voilà prêts à écrire ensemble.'
                        : 'Te revoilà ! Tes histoires t’attendent là où tu les as laissées.'}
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

                {etape === 5 && (
                  <>
                    <p className="description-page">
                      Quelques questions pour mieux te connaître,
                      et te proposer des histoires qui te ressemblent.
                    </p>

                    <span className="signature-livre">
                      Chaque lecteur a sa façon de tourner les pages.
                    </span>
                  </>
                )}

                {etape === 6 && (
                  <>
                    <p className="description-page">
                      Voilà, on commence à bien te connaître.
                      Tes premières histoires n’attendent plus que toi.
                    </p>

                    <span className="signature-livre">
                      Chaque lecteur trouve toujours la sienne.
                    </span>
                  </>
                )}

                {etape === 7 && (
                  <>
                    <p className="description-page">
                      Une dernière chose avant de commencer :
                      choisis celui qui t&apos;accompagnera dans tes aventures.
                    </p>

                    <span className="signature-livre">
                      Les plus belles aventures ne se vivent pas toujours seul.
                    </span>
                  </>
                )}


                </section>
            )}

              {/* PAGE DROITE */}
              <section className="page-droite">

                {/* ÉTAPE 1 : BIENVENUE */}
                {etape === 1 && (
                  <div className="contenu-etape contenu-bienvenue">
                    <span className="surtitre-livre">
                      BIENVENUE DANS
                    </span>

                    <h2>
                      Votre imagination
                      <br />
                      n&apos;a pas de limites.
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

                  <button
                    type="button"
                    className="bouton-passer"
                    onClick={() => {
                      changerMode('connexion');
                      tournerPage(2);
                    }}
                    disabled={pageEnCours}
                  >
                    J&apos;ai déjà un compte
                  </button>
                  </div>
                )}

                {/* ÉTAPE 2 : INSCRIPTION / CONNEXION */}
                {etape === 2 && (
                  <div className="contenu-etape contenu-authentification">

                    {/* ONGLET */}
                    <div className="onglets-authentification">
                      <button
                        type="button"
                        className={
                          modeFormulaire === 'inscription'
                            ? 'onglet-actif'
                            : ''
                        }
                        onClick={() => changerMode('inscription')}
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
                        onClick={() => changerMode('connexion')}
                      >
                        Se connecter
                      </button>
                    </div>

                    {/* TITRE ANIMÉ */}
                    <h2 className="titre-machine">
                      <TexteQuiScrit
                        key={`titre-${modeFormulaire}`}
                        texte={
                          modeFormulaire === 'inscription'
                            ? 'Faisons connaissance.'
                            : 'Te revoilà !'
                        }
                        vitesse={65}
                        onTermine={() => setTitreEcrit(true)}
                      />
                    </h2>

                    {/* DESCRIPTION ANIMÉE */}
                    <p className="description-formulaire">
                      {titreEcrit && (
                        <TexteQuiScrit
                          key={`description-${modeFormulaire}`}
                          texte={
                            modeFormulaire === 'inscription'
                              ? 'Quelques lignes pour commencer à écrire ensemble.'
                              : 'Retrouvons la page où ton histoire s’est arrêtée.'
                          }
                          vitesse={35}
                          delai={350}
                          onTermine={() => setDescriptionEcrite(true)}
                        />
                      )}
                    </p>

                    {/* FORMULAIRE */}
                    <form
                      className="formulaire-livre formulaire-manuscrit"
                      onSubmit={(e) => {
                        e.preventDefault();

                        if (
                          modeFormulaire === 'connexion' &&
                          etapeRecuperation !== null
                        ) {
                          if (etapeRecuperation === 'formulaire') {
                            envoyerLienReinitialisation();
                          }
                          return;
                        }

                        if (modeFormulaire === 'inscription') {
                          // Le formulaire ne peut être envoyé
                          // qu'après toutes les questions.
                          if (etapeInscription < 8) {
                            avancerInscription();
                            return;
                          }
                        }

                        continuerApresInscription();
                      }}
                    >

                      {/* =================================================
                         INSCRIPTION — QUESTION PAR QUESTION
                      ================================================= */}

                      {modeFormulaire === 'inscription' && (
                        <div className="texte-inscription">

                          {/* QUESTIONS DÉJÀ DÉVOILÉES : ELLES RESTENT SUR LA PAGE */}
                          {descriptionEcrite &&
                            Array.from(
                              { length: Math.min(etapeInscription + 1, 8) },
                              (_, index) => (
                            <label
                              key={`ligne-inscription-${index}`}
                              className={`ligne-manuscrite ${
                                index === etapeInscription && champEtapeRevele
                                  ? 'champ-revele'
                                  : ''
                              }`}
                            >

                              {/* TEXTE DE LA QUESTION */}
                              <span className="phrase-machine">
                                <TexteQuiScrit
                                  key={`question-${index}`}
                                  texte={
                                    index === 0
                                      ? 'Ce livre appartient à'
                                      : index === 1
                                      ? 'Dans le monde réel, ton nom est'
                                      : index === 2
                                      ? 'Et ton prénom'
                                      : index === 3
                                      ? 'Tu as vu le jour le'
                                      : index === 4
                                      ? 'Pour t’écrire, nous utiliserons ton adresse e-mail'
                                      : index === 5
                                      ? 'Recopie-la une seconde fois pour éviter toute erreur'
                                      : index === 6
                                      ? 'Choisis un mot secret pour protéger ton compte'
                                      : 'Confie-le-nous une dernière fois'
                                  }
                                  vitesse={45}
                                  delai={350}
                                  onTermine={() => {
                                    window.setTimeout(() => {
                                      setChampEtapeRevele(true);
                                    }, 300);
                                  }}
                                />
                              </span>

                              {/* PSEUDONYME */}
                              {index === 0 &&
                                (index < etapeInscription || champEtapeRevele) && (
                                  <input
                                    type="text"
                                    className="champ-manuscrit champ-pseudonyme"
                                    placeholder="ton pseudonyme"
                                    aria-label="Pseudonyme"
                                    autoComplete="nickname"
                                    autoFocus={index === etapeInscription}
                                    value={formulaire.pseudonyme}
                                    onChange={(e) =>
                                      modifierChamp(
                                        'pseudonyme',
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => {
                                      if (index === etapeInscription) {
                                        avancerInscription();
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (index === etapeInscription) {
                                          avancerInscription();
                                        }
                                      }
                                    }}
                                  />
                                )}

                              {/* NOM */}
                              {index === 1 &&
                                (index < etapeInscription || champEtapeRevele) && (
                                  <input
                                    type="text"
                                    className="champ-manuscrit champ-nom"
                                    placeholder="ton nom"
                                    aria-label="Nom"
                                    autoComplete="family-name"
                                    autoFocus={index === etapeInscription}
                                    value={formulaire.nom}
                                    onChange={(e) =>
                                      modifierChamp(
                                        'nom',
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => {
                                      if (index === etapeInscription) {
                                        avancerInscription();
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (index === etapeInscription) {
                                          avancerInscription();
                                        }
                                      }
                                    }}
                                  />
                                )}

                              {/* PRÉNOM */}
                              {index === 2 &&
                                (index < etapeInscription || champEtapeRevele) && (
                                  <input
                                    type="text"
                                    className="champ-manuscrit champ-prenom"
                                    placeholder="ton prénom"
                                    aria-label="Prénom"
                                    autoComplete="given-name"
                                    autoFocus={index === etapeInscription}
                                    value={formulaire.prenom}
                                    onChange={(e) =>
                                      modifierChamp(
                                        'prenom',
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => {
                                      if (index === etapeInscription) {
                                        avancerInscription();
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (index === etapeInscription) {
                                          avancerInscription();
                                        }
                                      }
                                    }}
                                  />
                                )}

                              {/* DATE DE NAISSANCE */}
                              {index === 3 &&
                                (index < etapeInscription || champEtapeRevele) && (
                                  <input
                                    type="date"
                                    className="champ-manuscrit champ-date"
                                    aria-label="Date de naissance"
                                    autoFocus={index === etapeInscription}
                                    value={formulaire.dateNaissance}
                                    onChange={(e) =>
                                      modifierChamp(
                                        'dateNaissance',
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => {
                                      if (index === etapeInscription) {
                                        avancerInscription();
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (index === etapeInscription) {
                                          avancerInscription();
                                        }
                                      }
                                    }}
                                  />
                                )}

                              {/* E-MAIL */}
                              {index === 4 &&
                                (index < etapeInscription || champEtapeRevele) && (
                                  <input
                                    type="email"
                                    className="champ-manuscrit champ-email"
                                    placeholder="ton adresse e-mail"
                                    aria-label="Adresse e-mail"
                                    autoComplete="email"
                                    autoFocus={index === etapeInscription}
                                    value={formulaire.email}
                                    onChange={(e) =>
                                      modifierChamp(
                                        'email',
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => {
                                      if (index === etapeInscription) {
                                        avancerInscription();
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (index === etapeInscription) {
                                          avancerInscription();
                                        }
                                      }
                                    }}
                                  />
                                )}

                              {/* CONFIRMATION E-MAIL */}
                              {index === 5 &&
                                (index < etapeInscription || champEtapeRevele) && (
                                  <input
                                    type="email"
                                    className={`champ-manuscrit champ-email ${
                                      formulaire.confirmationEmail &&
                                      formulaire.email.toLowerCase() ===
                                        formulaire.confirmationEmail.toLowerCase()
                                        ? 'champ-valide'
                                        : ''
                                    }`}
                                    placeholder="la même adresse"
                                    aria-label="Confirmation de l'adresse e-mail"
                                    autoComplete="off"
                                    autoFocus={index === etapeInscription}
                                    value={formulaire.confirmationEmail}
                                    onChange={(e) =>
                                      modifierChamp(
                                        'confirmationEmail',
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => {
                                      if (index === etapeInscription) {
                                        avancerInscription();
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (index === etapeInscription) {
                                          avancerInscription();
                                        }
                                      }
                                    }}
                                  />
                                )}

                              {/* MOT DE PASSE */}
                              {index === 6 &&
                                (index < etapeInscription || champEtapeRevele) && (
                                  <input
                                    type="password"
                                    className="champ-manuscrit champ-mot-de-passe"
                                    placeholder="ton mot secret"
                                    aria-label="Mot de passe"
                                    autoComplete="new-password"
                                    autoFocus={index === etapeInscription}
                                    value={formulaire.motDePasse}
                                    onChange={(e) =>
                                      modifierChamp(
                                        'motDePasse',
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => {
                                      if (index === etapeInscription) {
                                        avancerInscription();
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (index === etapeInscription) {
                                          avancerInscription();
                                        }
                                      }
                                    }}
                                  />
                                )}

                              {/* CONFIRMATION MOT DE PASSE */}
                              {index === 7 &&
                                (index < etapeInscription || champEtapeRevele) && (
                                  <input
                                    type="password"
                                    className={`champ-manuscrit champ-mot-de-passe ${
                                      motDePasseValide.confirmation
                                        ? 'champ-valide'
                                        : ''
                                    }`}
                                    placeholder="le même mot secret"
                                    aria-label="Confirmation du mot de passe"
                                    autoComplete="new-password"
                                    autoFocus={index === etapeInscription}
                                    value={formulaire.confirmationMotDePasse}
                                    onChange={(e) =>
                                      modifierChamp(
                                        'confirmationMotDePasse',
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => {
                                      if (index === etapeInscription) {
                                        avancerInscription();
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (index === etapeInscription) {
                                          avancerInscription();
                                        }
                                      }
                                    }}
                                  />
                                )}

                              <span>.</span>

                            </label>
                              )
                            )}

                          {/* CRITÈRES DE SÉCURITÉ */}
                          {etapeInscription >= 6 && (
                              <div className="validation-mot-de-passe">

                                <span className="validation-titre">
                                  Ton mot secret doit contenir :
                                </span>

                                <div className="criteres-mot-de-passe">

                                  <span
                                    className={
                                      motDePasseValide.longueur
                                        ? 'critere-ok'
                                        : ''
                                    }
                                  >
                                    {motDePasseValide.longueur
                                      ? '✓'
                                      : '○'}
                                    {' '}8 caractères minimum
                                  </span>

                                  <span
                                    className={
                                      motDePasseValide.majuscule
                                        ? 'critere-ok'
                                        : ''
                                    }
                                  >
                                    {motDePasseValide.majuscule
                                      ? '✓'
                                      : '○'}
                                    {' '}Une majuscule
                                  </span>

                                  <span
                                    className={
                                      motDePasseValide.minuscule
                                        ? 'critere-ok'
                                        : ''
                                    }
                                  >
                                    {motDePasseValide.minuscule
                                      ? '✓'
                                      : '○'}
                                    {' '}Une minuscule
                                  </span>

                                  <span
                                    className={
                                      motDePasseValide.special
                                        ? 'critere-ok'
                                        : ''
                                    }
                                  >
                                    {motDePasseValide.special
                                      ? '✓'
                                      : '○'}
                                    {' '}Un caractère spécial
                                  </span>

                                  <span
                                    className={
                                      motDePasseValide.confirmation
                                        ? 'critere-ok'
                                        : ''
                                    }
                                  >
                                    {motDePasseValide.confirmation
                                      ? '✓'
                                      : '○'}
                                    {' '}Les deux mots secrets identiques
                                  </span>

                                </div>
                              </div>
                            )}

                          {/* FIN DU FORMULAIRE */}
                          {etapeInscription >= 8 && (
                            <div className="fin-inscription">

                              <p className="phrase-machine">
                                <TexteQuiScrit
                                  key="fin-inscription"
                                  texte="Voilà, les premières pages de ton histoire sont prêtes."
                                  vitesse={45}
                                  onTermine={() => {
                                    setFinInscriptionRevelee(true);
                                  }}
                                />
                              </p>

                              {/* NEWSLETTER : LE TEXTE S'ÉCRIT AVANT LA CASE */}
                              {finInscriptionRevelee && (
                                <label className="option-newsletter">
                                  <input
                                    type="checkbox"
                                    checked={newsletter}
                                    onChange={(e) =>
                                      setNewsletter(e.target.checked)
                                    }
                                    disabled={!newsletterTexteRevele}
                                  />

                                  <span>
                                    <TexteQuiScrit
                                      key="texte-newsletter"
                                      texte="Et si tu recevais de temps en temps des nouvelles de Page Blanche ? (C'est facultatif.)"
                                      vitesse={32}
                                      onTermine={() =>
                                        setNewsletterTexteRevele(true)
                                      }
                                    />
                                  </span>
                                </label>
                              )}

                              {/* CONDITIONS : APPARAISSENT APRÈS LA NEWSLETTER */}
                              {newsletterTexteRevele && (
                                <label className="option-conditions">
                                  <input
                                    type="checkbox"
                                    checked={conditionsAcceptees}
                                    onChange={(e) =>
                                      setConditionsAcceptees(e.target.checked)
                                    }
                                    disabled={!conditionsTexteRevele}
                                  />

                                  <span>
                                    <TexteQuiScrit
                                      key="texte-conditions"
                                      texte="J'accepte les conditions générales d'utilisation."
                                      vitesse={38}
                                      onTermine={() =>
                                        setConditionsTexteRevele(true)
                                      }
                                    />
                                  </span>
                                </label>
                              )}

                            </div>
                          )}

                        </div>
                      )}

                      {/* =================================================
                         CONNEXION
                      ================================================= */}

                      {modeFormulaire === 'connexion' && (
                        <div className="texte-email">

                          {/* PREMIÈRE PHRASE : ADRESSE E-MAIL */}
                          {etapeConnexion >= 0 && (
                            <label className="ligne-manuscrite">
                              <span className="phrase-machine">
                                <TexteQuiScrit
                                  key="connexion-email-phrase"
                                  texte="Ton histoire est enregistrée à cette adresse :"
                                  vitesse={42}
                                  onTermine={() =>
                                    setChampConnexionRevele(true)
                                  }
                                />
                              </span>

                              {etapeConnexion === 0 && champConnexionRevele && (
                                <input
                                  type="email"
                                  className="champ-manuscrit champ-email"
                                  placeholder="ton adresse e-mail"
                                  aria-label="Adresse e-mail"
                                  autoComplete="email"
                                  autoFocus
                                  value={formulaire.email}
                                  onChange={(e) =>
                                    modifierChamp('email', e.target.value)
                                  }
                                  onBlur={avancerConnexion}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      avancerConnexion();
                                    }
                                  }}
                                />
                              )}

                              {etapeConnexion >= 1 && (
                                <span className="reponse-manuscrite">
                                  {formulaire.email}
                                </span>
                              )}

                              <span>.</span>
                            </label>
                          )}

                          {/* DEUXIÈME PHRASE : MOT DE PASSE */}
                          {etapeConnexion >= 1 && (
                            <label className="ligne-manuscrite">
                              <span className="phrase-machine">
                                <TexteQuiScrit
                                  key="connexion-mot-de-passe-phrase"
                                  texte="Et le mot secret qui ouvre ses pages :"
                                  vitesse={42}
                                  onTermine={() =>
                                    setChampConnexionRevele(true)
                                  }
                                />
                              </span>

                              {etapeConnexion === 1 && champConnexionRevele && (
                                <input
                                  type="password"
                                  className="champ-manuscrit champ-mot-de-passe"
                                  placeholder="ton mot secret"
                                  aria-label="Mot de passe"
                                  autoComplete="current-password"
                                  autoFocus
                                  value={formulaire.motDePasse}
                                  onChange={(e) =>
                                    modifierChamp(
                                      'motDePasse',
                                      e.target.value
                                    )
                                  }
                                  onBlur={avancerConnexion}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      avancerConnexion();
                                    }
                                  }}
                                />
                              )}

                              {etapeConnexion >= 2 && (
                                <span className="reponse-manuscrite">
                                  ••••••••
                                </span>
                              )}

                              <span>.</span>
                            </label>

                          )}

                          <button
                          type="button"
                          className="bouton-passer lien-mot-de-passe-oublie"
                          onClick={() => {
                            setErreurFormulaire('');
                            setEtapeRecuperation('formulaire');
                          }}
                        >
                          Mot de passe oublié ?
                        </button>

                        </div>
                      )}

                      {/* =================================================
                            RÉCUPÉRATION DU MOT DE PASSE
                          ================================================= */}

                          {modeFormulaire === 'connexion' &&
                            etapeRecuperation !== null && (
                              <div className="contenu-recuperation-mot-de-passe">

                                {etapeRecuperation === 'formulaire' && (
                                  <>
                                    <span className="surtitre-livre">
                                      UNE NOUVELLE PAGE
                                    </span>

                                    <h2 className="titre-recuperation">
                                      Tu as oublié ton mot secret ?
                                    </h2>

                                    <p className="description-recuperation">
                                      Pas d&apos;inquiétude, cela arrive.
                                      Indique-nous l&apos;adresse e-mail associée
                                      à ton compte pour retrouver l&apos;accès à ton histoire.
                                    </p>

                                    <label className="ligne-manuscrite">
                                      <span className="phrase-machine">
                                        L&apos;adresse e-mail de ton compte :
                                      </span>

                                      <input
                                        type="email"
                                        className="champ-manuscrit champ-email"
                                        placeholder="ton adresse e-mail"
                                        aria-label="Adresse e-mail de récupération"
                                        autoComplete="email"
                                        autoFocus
                                        value={formulaire.email}
                                        onChange={(e) =>
                                          modifierChamp('email', e.target.value)
                                        }
                                      />
                                    </label>

                                    <button
                                      type="button"
                                      className="bouton-livre bouton-formulaire"
                                      onClick={envoyerLienReinitialisation}
                                    >
                                      Envoyer le lien de réinitialisation
                                      <span>→</span>
                                    </button>

                                    <button
                                      type="button"
                                      className="bouton-passer"
                                      onClick={revenirConnexion}
                                    >
                                      Retour à la connexion
                                    </button>
                                  </>
                                )}

                                {etapeRecuperation === 'confirmation' && (
                                  <>
                                    <span className="surtitre-livre">
                                      MESSAGE ENVOYÉ
                                    </span>

                                    <h2 className="titre-recuperation">
                                      Un nouveau départ t&apos;attend.
                                    </h2>

                                    <p className="description-recuperation">
                                      Si un compte est associé à cette adresse,
                                      tu recevras un e-mail contenant les instructions
                                      pour réinitialiser ton mot de passe.
                                    </p>

                                    <p className="email-confirmation-affichee">
                                      {formulaire.email}
                                    </p>

                                    <p className="description-recuperation">
                                      Pense également à vérifier tes courriers indésirables.
                                    </p>

                                    <button
                                      type="button"
                                      className="bouton-livre bouton-formulaire"
                                      onClick={revenirConnexion}
                                    >
                                      Retour à la connexion
                                      <span>→</span>
                                    </button>
                                  </>
                                )}

                              </div>
                          )}

                      {/* ERREURS */}
                      {erreurFormulaire && (
                        <p
                          className="erreur-manuscrite"
                          role="alert"
                        >
                          ✧ {erreurFormulaire}
                        </p>
                      )}

                      {/* BOUTON */}
                  {((modeFormulaire === 'connexion' &&
                      etapeConnexion >= 2 &&
                      etapeRecuperation === null) ||
                      (modeFormulaire === 'inscription' &&
                      etapeInscription >= 8 &&
                      finInscriptionRevelee &&
                      conditionsTexteRevele)) && (
                        <button
                          type="submit"
                          className="bouton-livre bouton-formulaire"
                          disabled={pageEnCours || chargementAuth}
                        >
                          {modeFormulaire === 'inscription'
                            ? 'Continuer mon histoire'
                            : 'Retrouver mon livre'}
                          <span>→</span>
                        </button>
                      )}

                    </form>

                    {/* PASSER L'ÉTAPE */}
                    <button
                      type="button"
                      className="bouton-passer"
                      onClick={() => {
                        if (modeAutonome) {
                          marquerIntroductionVue();
                          router.push('/');
                          return;
                        }

                        // Connexion : pas de confirmation d'e-mail,
                        // on va directement à l'écran final.
                        tournerPage(
                          modeFormulaire === 'connexion' ? 4 : 3
                        );
                      }}
                      disabled={pageEnCours}
                    >
                      {modeAutonome
                        ? 'Passer et revenir à Page Blanche'
                        : 'Passer cette étape'}
                    </button>

                  </div>
                )}

                {/* ÉTAPE 3 : CONFIRMATION DE L'E-MAIL */}
                {etape === 3 && (
                  <div className="contenu-etape contenu-confirmation-email">

                    <span className="surtitre-livre">
                      ENCORE UN PETIT EFFORT
                    </span>

                    <h2>
                      Vérifie ta boîte mail.
                    </h2>

                    <p>
                      Nous avons envoyé un e-mail de confirmation à l&apos;adresse suivante :
                    </p>

                    <p className="email-confirmation-affichee">
                      {formulaire.email}
                    </p>

                    <p>
                      Ouvre cet e-mail et clique sur le lien qu&apos;il contient
                      pour confirmer ton adresse.
                    </p>

                    {erreurFormulaire && (
                      <p className="erreur-manuscrite" role="alert">
                        ✧ {erreurFormulaire}
                      </p>
                    )}

                    <button
                      type="button"
                      className="bouton-livre"
                      onClick={verifierConfirmationEmail}
                      disabled={pageEnCours || chargementAuth}
                    >
                      J&apos;ai confirmé mon adresse e-mail
                      <span>→</span>
                    </button>

                  </div>
                )}

                {/* ÉTAPE 5 : QUESTIONNAIRE DE DÉCOUVERTE */}
                {etape === 5 && (
                  <QuestionnaireDecouverte
                    onTermine={(reponses) => {
                      setReponsesDecouverte(reponses);

                      // Sauvegarde dans la base, puis prévient l'accueil
                      // pour qu'il recalcule les recommandations.
                      void enregistrerReponses(reponses).then(() => {
                        window.dispatchEvent(
                          new Event('page-blanche-reponses-decouverte-modifiees')
                        );
                      });

                      tournerPage(6);
                    }}
                  />
                )}

                {/* ÉTAPE 6 : RECOMMANDATION PERSONNALISÉE */}
                {etape === 6 && (
                  <RecommandationPersonnalisee
                    reponses={reponsesDecouverte}
                    onContinuer={() => tournerPage(7)}
                  />
                )}

                {/* ÉTAPE 7 : CHOIX DU COMPAGNON */}
                {etape === 7 && (
                  <ChoixCompagnon
                    compagnonSelectionne={compagnonSelectionne}
                    onSelectionChange={setCompagnonSelectionne}
                    onContinuer={async () => {
                      if (!compagnonSelectionne) return;

                      const enregistre =
                        await enregistrerCompagnon(compagnonSelectionne);

                      if (!enregistre) {
                        console.error(
                          "Le compagnon n'a pas pu être enregistré."
                        );
                      }

                      tournerPage(4);
                    }}
                  />
                )}


                {/* ÉTAPE 4 : FIN */}
                {etape === 4 && (
                  <div className="contenu-etape contenu-fin">
                    <span className="surtitre-livre">
                      TOUT EST PRÊT
                    </span>

                    <h2>
                      À toi de
                      <br />
                      commencer.
                    </h2>

                    <p>
                      Découvre de nouveaux mondes,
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
         {!modeAutonome && (
            <>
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

                <div className="tranche-livre" />
                <div className="feuille-transition" />
            </>
            )}

          {/* TRANCHE */}
          <div className="tranche-livre" />

          {/* EFFET DE PAGE TOURNÉE */}
          <div className="feuille-transition" />

        </div>

        {!modeAutonome && (
            <span className="etoile-introduction etoile-bas">✧</span>
            )}

      </div>
    </div>
  );
}
