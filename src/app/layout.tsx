
import type { Metadata } from 'next';
import './styles.scss';

/**
 * Informations générales du site Page Blanche.
 */
export const metadata: Metadata = {
  title: 'Page Blanche | Le début de votre histoire',
  description:
    'Imaginez des mondes, incarnez vos personnages et écrivez vos histoires.'
};



/**
 * Structure générale de toutes les pages du site.
 *
 * Le composant reçoit le contenu de la page demandée
 * et l'affiche à l'intérieur de la structure générale.
 */
export default function DispositionPrincipale({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
