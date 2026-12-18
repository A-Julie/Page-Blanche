'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { deconnecter } from '../../lib/auth/actions';

type EnteteProps = {
  actif?: "communaute" | "profil" | "espace";
};

export default function Entete({ actif }: EnteteProps) {
  const router = useRouter();

  const deconnexion = async () => {
    // Ferme réellement la session Supabase avant de quitter la page.
    await deconnecter();

    try {
      window.sessionStorage.removeItem('page-blanche-introduction-vue');
    } catch {
      // La redirection reste possible sans sessionStorage.
    }

    router.push('/authentification?mode=connexion');
  };

  return (
    <header className="entete-page-blanche">
      {/* Logo */}
      <Link
        href="/"
        className="logo-page-blanche"
        aria-label="Page Blanche - Accueil"
      >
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
      </Link>

      {/* Ressources du joueur */}
      <div className="entete-ressources">
        <div className="ressource-joueur" title="Plumes disponibles">
          <span className="ressource-icone plume-icone">✒</span>
          <strong className="ressource-valeur">0</strong>
        </div>

        <div className="ressource-joueur" title="Monnaie disponible">
          <span className="ressource-icone monnaie-icone">◈</span>
          <strong className="ressource-valeur">0</strong>
        </div>
      </div>

      {/* Actions principales */}
      <div className="entete-actions">

        <a
          href="/communaute"
          className={`entete-bouton ${
            actif === "communaute" ? "actif" : ""
          }`}
        >
          Communauté
        </a>

        {/* Profil, messagerie et déconnexion */}
        <div className="entete-profil-groupe">

          <a
            href="/profil"
            className={`entete-bouton entete-bouton-principal ${
              actif === "profil" || actif === "espace" ? "actif" : ""
            }`}
          >
            Mon profil <span>↗</span>
          </a>

          <div className="entete-actions-secondaires">

            {/* Messagerie */}
            <a
              href="/messagerie"
              className="entete-bouton-messagerie-icone"
              title="Messagerie"
              aria-label="Accéder à la messagerie"
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M4 7L12 13L20 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* Déconnexion */}
            <button
              type="button"
              className="entete-bouton-deconnexion"
              onClick={deconnexion}
              title="Se déconnecter"
              aria-label="Se déconnecter"
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M10 4H5V20H10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 8L18 12L14 16M18 12H9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

          </div>
        </div>

        {/* Paramètres */}
        <a
          href="/parametres"
          className="entete-bouton-parametres"
          title="Paramètres"
          aria-label="Paramètres"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="3"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M19.4 15A1.7 1.7 0 0 0 19.7 17L19.8 17.1L17.1 19.8L17 19.7A1.7 1.7 0 0 0 15 19.4A1.7 1.7 0 0 0 14 21V21.2H10V21A1.7 1.7 0 0 0 9 19.4A1.7 1.7 0 0 0 7 19.7L6.9 19.8L4.2 17.1L4.3 17A1.7 1.7 0 0 0 4.6 15A1.7 1.7 0 0 0 3 14H2.8V10H3A1.7 1.7 0 0 0 4.6 9A1.7 1.7 0 0 0 4.3 7L4.2 6.9L6.9 4.2L7 4.3A1.7 1.7 0 0 0 9 4.6A1.7 1.7 0 0 0 10 3V2.8H14V3A1.7 1.7 0 0 0 15 4.6A1.7 1.7 0 0 0 17 4.3L17.1 4.2L19.8 6.9L19.7 7A1.7 1.7 0 0 0 19.4 9A1.7 1.7 0 0 0 21 10H21.2V14H21A1.7 1.7 0 0 0 19.4 15Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </header>
  );
}
