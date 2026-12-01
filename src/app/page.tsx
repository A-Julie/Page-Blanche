
import IntroductionLivre from './components/IntroductionLivre';

/* =====================================================
   DONNÉES DES HISTOIRES
===================================================== */

const histoires = [
  {
    titre: "Les étoiles de minuit",
    genre: "Romance · Contemporain",
    description: "Certaines rencontres changent le cours d'une vie.",
    couverture: "nuit",
    symbole: "✦",
    statut: "À découvrir",
    categorie: "Romance",
  },
  {
    titre: "Le royaume oublié",
    genre: "Fantasy · Aventure",
    description: "Un royaume disparu. Un secret à retrouver.",
    couverture: "royaume",
    symbole: "♜",
    statut: "Nouveau",
    categorie: "Fantasy",
  },
  {
    titre: "Dernier chapitre",
    genre: "Mystère · Thriller",
    description: "Chaque indice vous rapproche de la vérité.",
    couverture: "mystere",
    symbole: "⌕",
    statut: "À découvrir",
    categorie: "Mystère",
  },
  {
    titre: "Au-delà des étoiles",
    genre: "Science-fiction",
    description: "Une mission qui pourrait changer l'humanité.",
    couverture: "espace",
    symbole: "☄",
    statut: "À découvrir",
    categorie: "Science-fiction",
  },
  {
    titre: "Le prix du trône",
    genre: "Fantasy · Politique",
    description: "Dans ce royaume, chaque alliance a un prix.",
    couverture: "trone",
    symbole: "♛",
    statut: "Populaire",
    categorie: "Fantasy",
  },
  {
    titre: "Nos chemins",
    genre: "Romance · Drame",
    description: "Deux vies. Une rencontre. Des choix.",
    couverture: "romance",
    symbole: "♡",
    statut: "À découvrir",
    categorie: "Romance",
  },
  {
    titre: "L'ombre du passé",
    genre: "Mystère · Psychologique",
    description: "Le passé n'a jamais vraiment disparu.",
    couverture: "ombre",
    symbole: "◈",
    statut: "Populaire",
    categorie: "Mystère",
  },
  {
    titre: "Nouvelle génération",
    genre: "Action · Aventure",
    description: "Le monde attend ses prochains héros.",
    couverture: "action",
    symbole: "⚡",
    statut: "Nouveau",
    categorie: "Action",
  },
];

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
  histoire: (typeof histoires)[number];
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
  histoiresAffichees: typeof histoires;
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
  const romance = histoires.filter(
    (histoire) => histoire.categorie === "Romance"
  );

  const fantasy = histoires.filter(
    (histoire) => histoire.categorie === "Fantasy"
  );

  const mystere = histoires.filter(
    (histoire) => histoire.categorie === "Mystère"
  );

  const aventure = histoires.filter(
    (histoire) =>
      histoire.categorie === "Action" ||
      histoire.categorie === "Science-fiction"
  );

  return (
    <main className="page-accueil plateforme-accueil">

      {/* INTRODUCTION DU LIVRE */}
      <IntroductionLivre />


    {/* NAVIGATION LATÉRALE */}
    <aside className="barre-laterale">
    <a
        href="/"
        className="symbole-lateral"
        title="Page Blanche"
    >
        <svg
        viewBox="0 0 64 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Livre ouvert"
        >
        <path
            d="M32 13C23 5 12 6 4 9V42C14 39 24 40 32 47C40 40 50 39 60 42V9C52 6 41 5 32 13Z"
            stroke="currentColor"
            strokeWidth="2.5"
        />
        <path
            d="M32 13V47M10 18L26 21M10 26L26 29M38 21L54 18M38 29L54 26"
            stroke="currentColor"
            strokeWidth="2"
        />
        </svg>
    </a>

    <nav className="liens-lateraux" aria-label="Navigation principale">

        <a
        href="/"
        className="lien-lateral actif"
        title="Accueil"
        >
        <span>⌂</span>
        </a>

        <a
        href="/explorer"
        className="lien-lateral"
        title="Explorer"
        >
        <span>⌕</span>
        </a>

        <a
        href="/mes-histoires"
        className="lien-lateral"
        title="Mes histoires"
        >
        <span>▤</span>
        </a>

        <a
        href="/creation"
        className="lien-lateral"
        title="Créer une histoire"
        >
        <span>＋</span>
        </a>

        <a
        href="/communaute"
        className="lien-lateral"
        title="Communauté"
        >
        <span>♧</span>
        </a>

        <a
        href="/bibliotheque"
        className="lien-lateral"
        title="Bibliothèque"
        >
        <span>♡</span>
        </a>

    </nav>

    <a
        href="/parametres"
        className="lien-lateral"
        title="Paramètres"
    >
        <span>⚙</span>
    </a>
    </aside>


  
    {/* HEADER */}
    <header className="entete plateforme-entete">
    <LogoPageBlanche />

    <nav className="navigation">
        <a href="/" className="navigation-actuelle">
        Accueil
        </a>

        <a href="/explorer">
        Explorer
        </a>

        <a href="/mes-histoires">
        Mes histoires
        </a>

        <a href="/communaute">
        Communauté
        </a>
    </nav>

    <a href="/" className="bouton-connexion">
        Mon espace <span>↗</span>
    </a>
    </header>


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

        <div className="plateforme-hero-actions">
        <a href="/explorer" className="bouton-principal">
            Explorer les histoires <span>→</span>
        </a>

        <a href="/creation" className="plateforme-lien-creation">
            Créer une histoire
        </a>
        </div>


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
                <a href="/mes-histoires" className="plateforme-lire">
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

        
        {/* NOUVEAUTÉS */}
        <BanderoleHistoires
        titre="À découvrir"
        description="De nouvelles histoires pour vous inspirer."
        histoiresAffichees={histoires}
        ambiance="decouverte"
        />

        {/* ROMANCE */}
        <BanderoleHistoires
        titre="Des histoires de cœur"
        description="Rencontres, émotions et choix."
        histoiresAffichees={romance}
        ambiance="romance"
        />

        {/* FANTASY */}
        <BanderoleHistoires
        titre="Ailleurs, autrement"
        description="Des univers à explorer et des aventures à vivre."
        histoiresAffichees={fantasy}
        ambiance="fantasy"
        />

        {/* MYSTÈRE */}
        <BanderoleHistoires
        titre="Le mystère vous attend"
        description="Secrets, enquêtes et vérités cachées."
        histoiresAffichees={mystere}
        ambiance="mystere"
        />

        {/* AVENTURE ET SCIENCE-FICTION */}
        <BanderoleHistoires
        titre="Au-delà du possible"
        description="Action, science-fiction et mondes inconnus."
        histoiresAffichees={aventure}
        ambiance="espace"
        />


        {/* COMMUNAUTÉ */}
        <section className="plateforme-communaute" id="communaute">
          <div>
            <span className="plateforme-label-section">
              PAGE BLANCHE, C'EST AUSSI VOUS
            </span>

            <h2>
              Des histoires à vivre.
              <br />
              <em>Des histoires à partager.</em>
            </h2>

            <p>
              Découvrez les univers imaginés par la communauté
              et donnez vie à vos propres récits.
            </p>

           <a href="/communaute" className="bouton-principal">
            Rejoindre la communauté <span>→</span>
            </a>
          </div>

          <div className="plateforme-communaute-symbole">
            <span>✧</span>
            <span>♡</span>
            <span>✦</span>
          </div>
        </section>

        {/* CRÉATION */}
        <section className="plateforme-creation" id="creation">
          <span className="plateforme-label-section">
            ET SI VOUS ÉTIEZ À L'ORIGINE ?
          </span>

          <h2>
            La prochaine histoire
            <br />
            pourrait être <em>la vôtre.</em>
          </h2>

          <p>
            Imaginez un univers. Créez vos personnages.
            Écrivez un récit que d'autres pourront vivre.
          </p>

      <a href="/creation" className="bouton-principal">
    Créer mon histoire <span>→</span>
    </a>
        </section>

      </div>

      {/* FOOTER */}
      <footer className="pied-page plateforme-pied">
        <LogoPageBlanche />

        <p>Chaque histoire commence quelque part.</p>

        <div className="plateforme-liens-footer">
        <a href="/">Accueil</a>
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
