
"use client";

import { useEffect, useState } from "react";
import { histoires as catalogueHistoires } from "../data/histoires";
import Entete from './Entete';
import ExplorerHistoires from "./ExplorerHistoires";

type Rubrique =
  | "explorer"
  | "mes-histoires"
  | "creation"
  | "communaute"
  | "bibliotheque"
  | "parametres";

const histoires = [
  {
    titre: "Les étoiles de minuit",
    genre: "Romance",
    description: "Certaines rencontres changent le cours d'une vie.",
    couverture: "nuit",
    symbole: "✦",
  },
  {
    titre: "Le royaume oublié",
    genre: "Fantasy",
    description: "Un royaume disparu. Un secret à retrouver.",
    couverture: "royaume",
    symbole: "♜",
  },
  {
    titre: "Dernier chapitre",
    genre: "Mystère",
    description: "Chaque indice vous rapproche de la vérité.",
    couverture: "mystere",
    symbole: "⌕",
  },
  {
    titre: "Au-delà des étoiles",
    genre: "Science-fiction",
    description: "Une mission qui pourrait changer l'humanité.",
    couverture: "espace",
    symbole: "☄",
  },
  {
    titre: "Le prix du trône",
    genre: "Fantasy",
    description: "Dans ce royaume, chaque alliance a un prix.",
    couverture: "trone",
    symbole: "♛",
  },
  {
    titre: "Nos chemins",
    genre: "Romance",
    description: "Deux vies. Une rencontre. Des choix.",
    couverture: "romance",
    symbole: "♡",
  },
  {
    titre: "L'ombre du passé",
    genre: "Mystère",
    description: "Le passé n'a jamais vraiment disparu.",
    couverture: "ombre",
    symbole: "◈",
  },
  {
    titre: "Nouvelle génération",
    genre: "Action",
    description: "Le monde attend ses prochains héros.",
    couverture: "action",
    symbole: "⚡",
  },
];

const navigation = [
  { label: "Accueil", href: "/", symbole: "⌂" },
  { label: "Explorer", href: "/explorer", symbole: "⌕" },
  { label: "Mes histoires", href: "/mes-histoires", symbole: "▤" },
  { label: "Créer", href: "/creation", symbole: "＋" },
  { label: "Communauté", href: "/communaute", symbole: "♧" },
  { label: "Bibliothèque", href: "/bibliotheque", symbole: "♡" },
];

function Logo() {
  return (
    <a href="/" className="logo">
      <svg
        className="logo-livre"
        viewBox="0 0 64 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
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

function Carte({ histoire }: { histoire: (typeof histoires)[number] }) {
  return (
    <article className="plateforme-carte">
      <a href={`/histoires/${encodeURIComponent(histoire.titre)}`} className="plateforme-couverture">
        <div className={`plateforme-art plateforme-art-${histoire.couverture}`}>
          <span className="plateforme-statut">À découvrir</span>
          <span className="plateforme-symbole">{histoire.symbole}</span>
          <div className="plateforme-titre-couverture">
            <span>{histoire.genre.toUpperCase()}</span>
            <h3>{histoire.titre}</h3>
          </div>
          <span className="plateforme-signature">PAGE BLANCHE</span>
        </div>
      </a>

      <div className="plateforme-infos-carte">
        <span className="plateforme-genre">{histoire.genre}</span>
        <h3>{histoire.titre}</h3>
        <p>{histoire.description}</p>
        <a href={`/histoires/${encodeURIComponent(histoire.titre)}`} className="plateforme-lire">
          Découvrir <span>→</span>
        </a>
      </div>
    </article>
  );
}

export default function PagesDemo({ rubrique }: { rubrique: Rubrique }) {
  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("Tous");
  const [message, setMessage] = useState("");

  const [favoris, setFavoris] = useState<string[]>([]);

useEffect(() => {
  const favorisEnregistres = localStorage.getItem("page-blanche-favoris");

  if (favorisEnregistres) {
    try {
      setFavoris(JSON.parse(favorisEnregistres));
    } catch {
      setFavoris([]);
    }
  }
}, []);

  const titres: Record<Rubrique, string> = {
    explorer: "Explorer les histoires",
    "mes-histoires": "Mes histoires",
    creation: "Créer une histoire",
    communaute: "La communauté",
    bibliotheque: "Votre bibliothèque",
    parametres: "Paramètres",
  };

  const sousTitres: Record<Rubrique, string> = {
    explorer: "Trouvez votre prochaine aventure.",
    "mes-histoires": "Retrouvez vos récits et reprenez là où vous vous êtes arrêtés.",
    creation: "Donnez vie à un univers qui vous ressemble.",
    communaute: "Des univers à découvrir. Des auteurs à rencontrer.",
    bibliotheque: "Vos histoires favorites, réunies au même endroit.",
    parametres: "Personnalisez votre expérience Page Blanche.",
  };

  const liste = histoires.filter((h) => {
    const correspondRecherche =
      h.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      h.genre.toLowerCase().includes(recherche.toLowerCase());

    const correspondGenre = genre === "Tous" || h.genre === genre;

    return correspondRecherche && correspondGenre;
  });

  return (
    <main className="page-accueil plateforme-accueil plateforme-page-demo">
      <aside className="barre-laterale">
        <a href="/" className="symbole-lateral" title="Page Blanche">
          <span>✧</span>
        </a>

        <nav className="liens-lateraux">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`lien-lateral ${item.href === `/${rubrique}` ? "actif" : ""}`}
              title={item.label}
            >
              <span>{item.symbole}</span>
            </a>
          ))}
        </nav>

        <a href="/parametres" className={`lien-lateral ${rubrique === "parametres" ? "actif" : ""}`} title="Paramètres">
          <span>⚙</span>
        </a>
      </aside>

      <Entete />

      <div className="demo-page-contenu">
        <section className="demo-page-hero">
          <span className="plateforme-surtitre">
            <span className="plateforme-petit-trait" />
            PAGE BLANCHE
          </span>
          <h1>{titres[rubrique]}</h1>
          <p>{sousTitres[rubrique]}</p>
        </section>

        {rubrique === "explorer" && <ExplorerHistoires />}

        {rubrique === "mes-histoires" && (
          <section className="demo-bloc">
            <h2>Mes créations</h2>
            <article className="demo-carte-vide">
              <span>✧</span>
              <p>Vos histoires créées apparaîtront ici.</p>
              <a href="/creation">Créer mon premier récit →</a>
            </article>
          </section>
        )}

      {rubrique === "bibliotheque" && (
        <section className="demo-bloc">

          {/* Favoris */}
          <h2>Mes favoris</h2>

          <p>Les histoires que tu souhaites garder près de toi.</p>

          {catalogueHistoires.filter((histoire) =>
            favoris.includes(histoire.titre)
          ).length > 0 ? (
            <div className="demo-grille-histoires">
              {catalogueHistoires
                .filter((histoire) => favoris.includes(histoire.titre))
                .map((histoire) => (
                  <Carte key={histoire.titre} histoire={histoire} />
                ))}
            </div>
          ) : (
            <article className="demo-carte-vide">
              <span>♡</span>
              <h3>Pas encore de favoris</h3>
              <p>
                Les histoires qui te plaisent apparaîtront ici.
                Tu peux en ajouter avec le petit cœur sur leurs vignettes.
              </p>
              <a href="/explorer">Explorer les histoires →</a>
            </article>
          )}

          {/* Lectures en cours */}
          <h2>En cours de lecture</h2>

          <article className="demo-carte-vide">
            <span>◷</span>
            <h3>Ton prochain chapitre t'attend</h3>
            <p>
              Les histoires que tu commenceras à lire seront réunies ici.
            </p>
            <a href="/explorer">Trouver une histoire →</a>
          </article>

          {/* Lectures terminées */}
          <h2>Terminées</h2>

          <article className="demo-carte-vide">
            <span>✧</span>
            <h3>Les histoires que tu as terminées</h3>
            <p>
              Tu retrouveras ici tes aventures achevées.
            </p>
          </article>

        </section>
      )}

        {rubrique === "communaute" && (
          <section className="demo-bloc">
            <div className="demo-communaute-banner">
              <span>✧ ♡ ✦</span>
              <h2>Imaginez. Écrivez. Partagez.</h2>
              <p>Page Blanche est un espace pour donner vie à vos imaginaires et les faire découvrir.</p>
            </div>
            <h2>Histoires partagées</h2>
            <div className="demo-grille-histoires">
              {histoires.slice(2, 6).map((h) => <Carte key={h.titre} histoire={h} />)}
            </div>
          </section>
        )}

        {rubrique === "creation" && (
          <section className="demo-formulaire">
            <form onSubmit={(e) => {
              e.preventDefault();
              setMessage("Votre projet a été créé pour cette démonstration !");
            }}>
              <label>Titre de votre histoire<input required placeholder="Le titre de votre récit" /></label>
              <label>Genre
                <select required>
                  <option value="">Choisir un genre</option>
                  <option>Romance</option>
                  <option>Fantasy</option>
                  <option>Science-fiction</option>
                  <option>Mystère</option>
                  <option>Aventure</option>
                  <option>Action</option>
                  <option>Autre</option>
                </select>
              </label>
              <label>Résumé<textarea required placeholder="De quoi parle votre histoire ?" rows={5} /></label>
              <label>Type de récit
                <select>
                  <option>Interactif — avec des choix</option>
                  <option>Lecture classique</option>
                  <option>Univers collaboratif</option>
                </select>
              </label>
              <button type="submit" className="bouton-principal">Créer mon histoire →</button>
              {message && <p className="demo-message">{message}</p>}
            </form>
          </section>
        )}

        {rubrique === "parametres" && (
          <section className="demo-formulaire">
            <form onSubmit={(e) => {
              e.preventDefault();
              setMessage("Vos préférences ont été mises à jour (simulation).");
            }}>
              <h2>Profil</h2>
              <label>Pseudonyme<input placeholder="Votre pseudonyme" /></label>
              <label>Adresse e-mail<input type="email" placeholder="exemple@email.com" /></label>
              <label>À propos<textarea rows={3} placeholder="Quelques mots sur vous..." /></label>
              <h2>Préférences</h2>
              <label>Thème de la plateforme
                <select><option>Clair</option><option>Sombre</option></select>
              </label>
              <label>Langue
                <select><option>Français</option><option>English</option></select>
              </label>
              <button type="submit" className="bouton-principal">Enregistrer</button>
              {message && <p className="demo-message">{message}</p>}
            </form>
          </section>
        )}
      </div>

      <footer className="pied-page plateforme-pied">
        <Logo />
        <p>Chaque histoire commence quelque part.</p>
        <span className="copyright">© 2026 PAGE BLANCHE</span>
      </footer>
    </main>
  );
}
