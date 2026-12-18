
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

const liens = [
  { href: '/', symbole: '⌂', titre: 'Accueil' },
  { href: '/explorer', symbole: '⌕', titre: 'Explorer' },
  { href: '/mes-histoires', symbole: '▤', titre: 'Mes histoires' },
  { href: '/creation', symbole: '＋', titre: 'Créer une histoire' },
  { href: '/communaute', symbole: '♧', titre: 'Communauté' },
  { href: '/bibliotheque', symbole: '♡', titre: 'Bibliothèque' },
];

export default function NavigationLaterale() {
  const chemin = usePathname();

  return (
    <aside className="barre-laterale">
      <Link
        href="/"
        className="symbole-lateral"
        title="Page Blanche"
        aria-label="Page Blanche - Accueil"
      >
        <svg viewBox="0 0 64 52" fill="none">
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
      </Link>

      <nav className="liens-lateraux" aria-label="Navigation principale">
        {liens.map((lien) => {
          const actif =
            lien.href === '/'
              ? chemin === '/'
              : chemin.startsWith(lien.href);

          return (
            <a
              key={lien.href}
              href={lien.href}
              className={`lien-lateral ${actif ? 'actif' : ''}`}
              title={lien.titre}
              aria-label={lien.titre}
              aria-current={actif ? 'page' : undefined}
            >
              <span>{lien.symbole}</span>
            </a>
          );
        })}
      </nav>

      <a
        href="/parametres"
        className={`lien-lateral ${
          chemin.startsWith('/parametres') ? 'actif' : ''
        }`}
        title="Paramètres"
        aria-label="Paramètres"
        aria-current={
          chemin.startsWith('/parametres') ? 'page' : undefined
        }
      >
        <span>⚙</span>
      </a>
    </aside>
  );
}
