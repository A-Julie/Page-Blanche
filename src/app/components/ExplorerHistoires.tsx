
"use client";
import { useEffect, useMemo, useState } from "react";
import { histoires, type Categorie } from "../data/histoires";
import ParcoursHistoire from "./ParcoursHistoire";

const categories: {
  nom: Categorie;
  description: string;
  symbole: string;
  ambiance: string;
}[] = [
  {
    nom: "Romance",
    description: "Amour, rencontres et émotions",
    symbole: "♡",
    ambiance: "romance",
  },
  {
    nom: "Fantasy",
    description: "Magie, légendes et mondes cachés",
    symbole: "✧",
    ambiance: "fantasy",
  },
  {
    nom: "Mystère",
    description: "Secrets, enquêtes et suspense",
    symbole: "⌕",
    ambiance: "mystere",
  },
  {
    nom: "Science-fiction",
    description: "Futur, espace et nouvelles technologies",
    symbole: "☄",
    ambiance: "science-fiction",
  },
  {
    nom: "Action",
    description: "Aventure, défis et adrénaline",
    symbole: "⚡",
    ambiance: "action",
  },
];

function CarteHistoire({
  histoire,
  estFavori,
  onBasculerFavori,
  onOuvrir,
}: {
  histoire: (typeof histoires)[number];
  estFavori: boolean;
  onBasculerFavori: (titre: string) => void;
  onOuvrir: () => void;
}) {
  return (
    <article className="plateforme-carte">
      <a
        href="#"
        onClick={(event) => {
          event.preventDefault();
          onOuvrir();
        }}
        className="plateforme-couverture"
      >
        <div
          className={`plateforme-art plateforme-art-${histoire.couverture}`}
        >
          <span className="plateforme-statut">{histoire.statut}</span>

          <span className="plateforme-symbole">{histoire.symbole}</span>

          <div className="plateforme-titre-couverture">
            <span>{histoire.genre}</span>
            <h3>{histoire.titre}</h3>
          </div>

          <span className="plateforme-signature">PAGE BLANCHE</span>
        </div>
      </a>

      <div className="plateforme-infos-carte">
        <span className="plateforme-genre">{histoire.categorie}</span>

        <h3>{histoire.titre}</h3>

        <p>{histoire.description}</p>

        <div className="explorer-mots-cles">
          {histoire.sousCategories.map((sousCategorie) => (
            <span key={sousCategorie}>{sousCategorie}</span>
          ))}
        </div>

        <div className="plateforme-actions-carte">
          <button
            type="button"
            className={`plateforme-bouton-favori ${estFavori ? "actif" : ""}`}
            onClick={() => onBasculerFavori(histoire.titre)}
            aria-label={
              estFavori
                ? `Retirer ${histoire.titre} des favoris`
                : `Ajouter ${histoire.titre} aux favoris`
            }
            aria-pressed={estFavori}
            title={estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            {estFavori ? "♥" : "♡"}
          </button>

          <a
            href="#"
            className="plateforme-lire"
            onClick={(event) => {
              event.preventDefault();
              onOuvrir();
            }}
          >
            Découvrir <span>→</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ExplorerHistoires() {
  const [categorieActive, setCategorieActive] =
    useState<Categorie | null>(null);

  const [sousCategorieActive, setSousCategorieActive] =
    useState<string>("Toutes");

  const [recherche, setRecherche] = useState("");

  const [favoris, setFavoris] = useState<string[]>([]);

  const [histoireSelectionnee, setHistoireSelectionnee] =
  useState<(typeof histoires)[number] | null>(null);

useEffect(() => {
  const favorisEnregistres = localStorage.getItem("page-blanche-favoris");

  if (favorisEnregistres) {
    try {
      const favorisParses: unknown = JSON.parse(favorisEnregistres);

      if (
        Array.isArray(favorisParses) &&
        favorisParses.every((favori) => typeof favori === "string")
      ) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- Récupération initiale des favoris depuis le stockage du navigateur.
        setFavoris(favorisParses);
      }
    } catch {
      // Le tableau initial reste vide si les données enregistrées sont invalides.
    }
  }
}, []);

function basculerFavori(titre: string) {
  const nouveauxFavoris = favoris.includes(titre)
    ? favoris.filter((favori) => favori !== titre)
    : [...favoris, titre];

  setFavoris(nouveauxFavoris);
  localStorage.setItem(
    "page-blanche-favoris",
    JSON.stringify(nouveauxFavoris)
  );
}

  const sousCategories = useMemo(() => {
    if (!categorieActive) return [];

    return Array.from(
      new Set(
        histoires
          .filter((histoire) => histoire.categorie === categorieActive)
          .flatMap((histoire) => histoire.sousCategories)
      )
    );
  }, [categorieActive]);

  const histoiresAffichees = useMemo(() => {
    return histoires.filter((histoire) => {
      const correspondCategorie =
        categorieActive === null ||
        histoire.categorie === categorieActive;

      const correspondSousCategorie =
        sousCategorieActive === "Toutes" ||
        histoire.sousCategories.includes(sousCategorieActive);

      const terme = recherche.trim().toLowerCase();

      const correspondRecherche =
        terme === "" ||
        histoire.titre.toLowerCase().includes(terme) ||
        histoire.genre.toLowerCase().includes(terme) ||
        histoire.description.toLowerCase().includes(terme) ||
        histoire.motsCles.some((mot) => mot.toLowerCase().includes(terme)) ||
        histoire.sousCategories.some((mot) =>
          mot.toLowerCase().includes(terme)
        );

      return (
        correspondCategorie &&
        correspondSousCategorie &&
        correspondRecherche
      );
    });
  }, [categorieActive, sousCategorieActive, recherche]);

  function ouvrirCategorie(categorie: Categorie) {
    setCategorieActive(categorie);
    setSousCategorieActive("Toutes");
  }

  function revenirAuxCategories() {
    setCategorieActive(null);
    setSousCategorieActive("Toutes");
  }

return (
  <>
    <section className="explorer-histoires">
      <section className="demo-filtres explorer-recherche">
        <input
          type="search"
          placeholder="Rechercher une histoire, un univers, un thème..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          aria-label="Rechercher une histoire"
        />
      </section>

      {!categorieActive ? (
        <>
          <div className="explorer-entete-categories">
            <span className="plateforme-label-section">
              À VOUS DE CHOISIR
            </span>

            <h2>Quel univers vous attire ?</h2>

            <p>
              Chaque univers renferme des histoires à découvrir et des
              aventures à vivre.
            </p>
          </div>

          <div className="explorer-grille-categories">
            {categories.map((categorie) => {
              const nombreHistoires = histoires.filter(
                (histoire) => histoire.categorie === categorie.nom
              ).length;

              return (
                <button
                  type="button"
                  key={categorie.nom}
                  className={`explorer-categorie explorer-categorie-${categorie.ambiance}`}
                  onClick={() => ouvrirCategorie(categorie.nom)}
                >
                  <span className="explorer-categorie-symbole">
                    {categorie.symbole}
                  </span>

                  <span className="explorer-categorie-contenu">
                    <strong>{categorie.nom}</strong>
                    <span>{categorie.description}</span>
                    <small>
                      {nombreHistoires} histoires <span>→</span>
                    </small>
                  </span>

                  <span className="explorer-categorie-decoration">
                    {categorie.symbole}
                  </span>
                </button>
              );
            })}
          </div>

          {recherche.trim() !== "" && (
            <section className="explorer-resultats-recherche">
              <div className="explorer-entete-resultats">
                <h2>Résultats de votre recherche</h2>
                <span>
                  {histoiresAffichees.length} résultat
                  {histoiresAffichees.length > 1 ? "s" : ""}
                </span>
              </div>

              {histoiresAffichees.length > 0 ? (
                <div className="demo-grille-histoires">
                  {histoiresAffichees.map((histoire) => (
                   <CarteHistoire
                      key={histoire.titre}
                      histoire={histoire}
                      estFavori={favoris.includes(histoire.titre)}
                      onBasculerFavori={basculerFavori}
                      onOuvrir={() => setHistoireSelectionnee(histoire)}
                    />
                  ))}
                </div>
              ) : (
                <p>Aucune histoire ne correspond à votre recherche.</p>
              )}
            </section>
          )}
        </>
      ) : (
        <>
          <button
            type="button"
            className="explorer-retour"
            onClick={revenirAuxCategories}
          >
            ← Toutes les catégories
          </button>

          <div
            className={`explorer-categorie-intro explorer-categorie-${categories.find((categorie) => categorie.nom === categorieActive)?.ambiance}`}
          >
            <span className="plateforme-label-section">
              EXPLORER UN UNIVERS
            </span>

            <h2>{categorieActive}</h2>

            <p>
              Découvrez les histoires et les thèmes qui composent cet univers.
            </p>
          </div>

          <section className="explorer-sous-categories">
            <h3>Affiner votre exploration</h3>

            <div className="explorer-sous-categories-liste">
              <button
                type="button"
                className={
                  sousCategorieActive === "Toutes" ? "actif" : ""
                }
                onClick={() => setSousCategorieActive("Toutes")}
              >
                Toutes
              </button>

              {sousCategories.map((sousCategorie) => (
                <button
                  type="button"
                  key={sousCategorie}
                  className={
                    sousCategorieActive === sousCategorie ? "actif" : ""
                  }
                  onClick={() => setSousCategorieActive(sousCategorie)}
                >
                  {sousCategorie}
                </button>
              ))}
            </div>
          </section>

          <section className="explorer-resultats">
            <div className="explorer-entete-resultats">
              <h3>
                {sousCategorieActive === "Toutes"
                  ? `Toutes les histoires ${categorieActive.toLowerCase()}`
                  : sousCategorieActive}
              </h3>

              <span>
                {histoiresAffichees.length} histoire
                {histoiresAffichees.length > 1 ? "s" : ""}
              </span>
            </div>

            {histoiresAffichees.length > 0 ? (
              <div className="demo-grille-histoires">
                {histoiresAffichees.map((histoire) => (
                <CarteHistoire
                  key={histoire.titre}
                  histoire={histoire}
                  estFavori={favoris.includes(histoire.titre)}
                  onBasculerFavori={basculerFavori}
                  onOuvrir={() => setHistoireSelectionnee(histoire)}
                />
                ))}
              </div>
            ) : (
              <p>Aucune histoire ne correspond à ces critères.</p>
            )}
          </section>
        </>
      )}
       </section>

    {histoireSelectionnee && (
      <ParcoursHistoire
        histoire={histoireSelectionnee}
        estFavori={favoris.includes(histoireSelectionnee.titre)}
        onBasculerFavori={() =>
          basculerFavori(histoireSelectionnee.titre)
        }
        auFermeture={() => setHistoireSelectionnee(null)}
      />
    )}
  </>
  );
}
