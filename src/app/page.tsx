
import IntroductionLivre from './components/IntroductionLivre';

/* =====================================================
   HISTOIRES PRÉSENTÉES SUR LA PAGE D'ACCUEIL
===================================================== */

const histoires = [
  {
    titre: "Les étoiles de minuit",
    genre: "ROMANCE · CONTEMPORAIN",
    description: "Certaines rencontres changent le cours d'une vie.",
    couverture: "couverture-nuit",
    symbole: "✦",
    statut: "À découvrir"
  },
  {
    titre: "Le royaume oublié",
    genre: "FANTASY · AVENTURE",
    description: "Un royaume disparu. Un secret à retrouver.",
    couverture: "couverture-royaume",
    symbole: "♜",
    statut: "Nouvelle histoire"
  },
  {
    titre: "Dernier chapitre",
    genre: "MYSTÈRE · THRILLER",
    description: "Chaque indice vous rapproche de la vérité.",
    couverture: "couverture-mystere",
    symbole: "⌕",
    statut: "À découvrir"
  }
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
   PAGE D'ACCUEIL
===================================================== */

export default function PageAccueil() {
  return (
    <main className="page-accueil">

      {/* INTRODUCTION ANIMÉE DU LIVRE */}
      <IntroductionLivre />

      {/* NAVIGATION LATÉRALE */}
      <aside className="barre-laterale">
        <a
          href="#accueil"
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
          <a href="#accueil" className="lien-lateral actif" title="Accueil">
            <span>⌂</span>
          </a>

          <a href="#histoires" className="lien-lateral" title="Explorer">
            <span>⌕</span>
          </a>

          <a href="#histoires" className="lien-lateral" title="Mes histoires">
            <span>▤</span>
          </a>

          <a href="#concept" className="lien-lateral" title="Communauté">
            <span>♧</span>
          </a>

          <a href="#histoires" className="lien-lateral" title="Favoris">
            <span>♡</span>
          </a>
        </nav>

        <a href="#connexion" className="lien-lateral" title="Paramètres">
          <span>⚙</span>
        </a>
      </aside>

      {/* EN-TÊTE */}
      <header className="entete">
        <LogoPageBlanche />

        <nav className="navigation">
          <a href="#accueil">Accueil</a>
          <a href="#histoires">Explorer</a>
          <a href="#concept">Le concept</a>
        </nav>

        <a href="#connexion" className="bouton-connexion">
          Se connecter <span>↗</span>
        </a>
      </header>

      {/* SECTION D'ACCUEIL */}
      <section className="hero" id="accueil">
        <div className="hero-contenu">
          <span className="surtitre">
            <span className="petite-ligne" />
            UN ESPACE, MILLE POSSIBILITÉS
          </span>

          <h1>
            Et si vous écriviez
            <br />
            <em>la suite de l'histoire ?</em>
          </h1>

          <p className="hero-description">
            Entrez dans des univers singuliers, incarnez vos personnages
            et faites des choix qui donnent vie à votre propre récit.
          </p>

          <div className="hero-actions">
            <a href="#histoires" className="bouton-principal">
              Explorer les histoires <span>→</span>
            </a>

            <a href="#concept" className="lien-secondaire">
              Découvrir le concept
            </a>
          </div>

          <div className="hero-note">
            <span>✧</span> Votre imagination est le point de départ.
          </div>
        </div>

        <div
          className="hero-visuel"
          aria-label="Illustration d'un livre ouvert"
        >
          <div className="halo-livre" />

          <div className="livre">
            <div className="page-livre page-gauche">
              <span className="ornement">✧</span>
              <span className="trait-livre" />
              <span className="trait-livre court" />
              <span className="trait-livre" />
            </div>

            <div className="page-livre page-droite">
              <span className="titre-livre">
                Votre<br />histoire
              </span>
              <span className="ornement">✦</span>
            </div>
          </div>

          <span className="annotation-livre">Une page à remplir</span>
          <span className="etoile etoile-une">✧</span>
          <span className="etoile etoile-deux">✦</span>
          <span className="etoile etoile-trois">✧</span>
        </div>

        <div className="hero-bas">
          <span>01 — IMAGINER</span>
          <span>02 — INCARNER</span>
          <span>03 — ÉCRIRE</span>
        </div>
      </section>

      {/* CATALOGUE DES HISTOIRES */}
      <section className="section-histoires" id="histoires">
        <div className="titre-section">
          <div>
            <span className="surtitre">VOTRE PROCHAINE AVENTURE</span>
            <h2>
              Des histoires à <em>vivre.</em>
            </h2>
          </div>

          <a href="#catalogue" className="lien-explorer">
            Explorer le catalogue <span>→</span>
          </a>
        </div>

        <div className="grille-histoires">
          {histoires.map((histoire) => (
            <article className="carte-histoire" key={histoire.titre}>
              <div className={`couverture ${histoire.couverture}`}>
                <span className="couverture-statut">
                  {histoire.statut}
                </span>

                <span className="couverture-symbole">
                  {histoire.symbole}
                </span>

                <span className="couverture-titre">
                  {histoire.titre}
                </span>

                <span className="couverture-bas">
                  PAGE BLANCHE · RÉCIT INTERACTIF
                </span>
              </div>

              <div className="informations-histoire">
                <span className="genre-histoire">
                  {histoire.genre}
                </span>

                <h3>{histoire.titre}</h3>
                <p>{histoire.description}</p>

                <a href="#connexion">
                  Découvrir l'histoire <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="note-catalogue">
          Quelques premières pages… et une infinité d'histoires à imaginer.
        </p>
      </section>

      {/* PRÉSENTATION DU CONCEPT */}
      <section className="section-concept" id="concept">
        <div className="concept-introduction">
          <span className="surtitre">BIENVENUE DANS PAGE BLANCHE</span>

          <h2>
            Une histoire ne se lit pas seulement. <em>Elle se vit.</em>
          </h2>

          <p>
            Page Blanche est un espace de récits interactifs où vos décisions,
            vos personnages et votre imagination façonnent chaque aventure.
          </p>
        </div>

        <div className="concept-etapes">
          <article>
            <span className="numero-etape">01</span>
            <span className="icone-etape">⌘</span>
            <h3>Choisissez votre univers</h3>
            <p>
              Explorez des histoires aux genres et aux ambiances variés.
            </p>
          </article>

          <article>
            <span className="numero-etape">02</span>
            <span className="icone-etape">✎</span>
            <h3>Donnez vie à votre personnage</h3>
            <p>
              Incarnez un personnage et construisez votre propre identité.
            </p>
          </article>

          <article>
            <span className="numero-etape">03</span>
            <span className="icone-etape">✧</span>
            <h3>Écrivez votre histoire</h3>
            <p>
              Faites des choix, créez des liens et découvrez leurs conséquences.
            </p>
          </article>
        </div>
      </section>

      {/* INVITATION À LA CRÉATION */}
      <section className="appel-creation">
        <span className="surtitre">TOUT COMMENCE QUELQUE PART</span>

        <h2>
          La prochaine histoire pourrait être <em>la vôtre.</em>
        </h2>

        <p>Il ne manque plus que votre imagination.</p>

        <a href="#connexion" className="bouton-principal">
          Bientôt, à vous d'écrire <span>→</span>
        </a>
      </section>

      {/* PIED DE PAGE */}
      <footer className="pied-page">
        <LogoPageBlanche />

        <p>Chaque histoire commence quelque part.</p>

        <span className="copyright">
          © 2026 PAGE BLANCHE
        </span>
      </footer>

    </main>
  );
}
