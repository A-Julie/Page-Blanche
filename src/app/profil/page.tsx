
'use client';

import Entete from "../components/Entete";
import Link from 'next/link';

export default function ProfilPage() {
  return (
    <main className="page-profil">
      <Entete actif="profil" />

      <div className="profil-contenu">
        {/* Introduction */}
        <section className="profil-introduction">
          <span className="profil-surtitre">
            <span />
            VOTRE UNIVERS PERSONNEL
          </span>

          <h1>Mon profil</h1>

          <p>
            Retrouvez vos informations personnelles et façonnez
            l&apos;image que vous souhaitez partager avec la communauté.
          </p>
        </section>

        {/* Présentation du profil */}
        <section className="profil-presentation">
            <div className="profil-avatar-zone">
            <div className="profil-avatar">
                <span>✧</span>
                <small>VOTRE AVATAR</small>
            </div>

            <button
                type="button"
                className="profil-bouton-avatar"
                onClick={() =>
                alert(
                    "La personnalisation de l'avatar sera disponible lors de l'intégration de cette fonctionnalité."
                )
                }
            >
                ✧ Personnaliser mon avatar
            </button>
            </div>


          <div className="profil-presentation-infos">
            <span className="profil-label">VOTRE PROFIL PUBLIC</span>
            <h2>Votre pseudonyme</h2>
            <p>
              Votre petite place dans l&apos;univers de Page Blanche.
            </p>
          </div>

          <span className="profil-statut">Lecteur</span>
        </section>

        <div className="profil-grille">
          {/* Informations privées */}
          <section className="profil-section">
            <div className="profil-section-titre">
              <span className="profil-section-icone">♙</span>
              <div>
                <h2>Informations personnelles</h2>
                <p>Ces informations restent privées.</p>
              </div>
            </div>

            <div className="profil-champs">
              <label>
                Pseudonyme
                <input
                  type="text"
                  placeholder="Votre pseudonyme"
                />
              </label>

              <div className="profil-champs-double">
                <label>
                  Prénom
                  <input type="text" placeholder="Votre prénom" />
                </label>

                <label>
                  Nom
                  <input type="text" placeholder="Votre nom" />
                </label>
              </div>

              <label>
                Adresse e-mail
                <input
                  type="email"
                  placeholder="exemple@email.com"
                />
              </label>

              <label>
                Date de naissance
                <input type="date" />
              </label>

              <div className="profil-separateur" />

              <h3>Sécurité du compte</h3>

              <label>
                Mot de passe actuel
                <input
                  type="password"
                  placeholder="Votre mot de passe actuel"
                />
              </label>

              <label>
                Nouveau mot de passe
                <input
                  type="password"
                  placeholder="Votre nouveau mot de passe"
                />
              </label>

              <button type="button" className="profil-bouton-secondaire">
                Modifier mon mot de passe
              </button>
            </div>
          </section>

          {/* Profil public */}
          <section className="profil-section">
            <div className="profil-section-titre">
              <span className="profil-section-icone">✧</span>
              <div>
                <h2>Mon profil public</h2>
                <p>Ce que les autres lecteurs pourront découvrir.</p>
              </div>
            </div>

            <div className="profil-champs">
              <label>
                Message de présentation
                <textarea
                  rows={5}
                  placeholder="Racontez quelques mots sur vous, vos passions ou votre univers..."
                />
              </label>

              <label>
                Ma citation préférée
                <textarea
                  rows={3}
                  placeholder="Une phrase qui vous représente..."
                />
              </label>

              <label>
                Mon histoire préférée
                <select defaultValue="">
                  <option value="" disabled>
                    Choisir une histoire
                  </option>
                  <option>Les étoiles de minuit</option>
                  <option>Le royaume oublié</option>
                  <option>Dernier chapitre</option>
                </select>
              </label>

              <label>
                Ma biographie
                <textarea
                  rows={5}
                  placeholder="Quelques lignes pour vous présenter à la communauté..."
                />
              </label>

              <div className="profil-apercu">
                <span className="profil-label">APERÇU PUBLIC</span>
                <div className="profil-apercu-avatar">
                <span>✧</span>
                </div>
                <h3>Votre pseudonyme</h3>
                <p>
                  Votre présentation apparaîtra ici et sera visible
                  par les autres lecteurs.
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="profil-actions">
          <p>
            Vos modifications seront enregistrées lorsque le système
            de compte sera connecté.
          </p>

          <button type="button" className="bouton-principal">
            Enregistrer mon profil →
          </button>
        </div>
      </div>

      <footer className="pied-page plateforme-pied">
        <Link href="/" className="logo-page-blanche">
          <span>PAGE BLANCHE</span>
        </Link>
        <p>Chaque histoire commence quelque part.</p>
        <span className="copyright">© 2026 PAGE BLANCHE</span>
      </footer>
    </main>
  );
}
