
import type { Metadata } from 'next';
import './globals.css';
import './styles.scss';
import NavigationLaterale from './components/NavigationLaterale';

export const metadata: Metadata = {
  title: 'Page Blanche | Le début de votre histoire',
  description:
    'Imaginez des mondes, incarnez vos personnages et écrivez vos histoires.'
};

export default function DispositionPrincipale({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <div className="site-shell">
          <NavigationLaterale />
          <div className="site-contenu">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
