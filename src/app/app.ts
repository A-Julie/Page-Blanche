////
// import { Component } from '@angular/core';
////import { Header } from './components/header/header';
////import { Footer } from './components/footer/footer';
////import { RouterModule } from '@angular/router';

////@Component({
 //// selector: 'app-root',
 //// imports: [Header, Footer, RouterModule], // si Header est standalone
 //// templateUrl: './app.html',
 //// styleUrl: './app.scss'
////})
////export class App {
 //// protected title = 'page-blanche';
////}
////


import { Component } from '@angular/core';

/**
 * Composant principal de Page Blanche.
 *
 * Il constitue le point d'entrée visuel de notre application.
 * Pour cette première version, il affiche directement la page d'accueil.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  // Nom de la plateforme.
  protected titre = 'Page Blanche';

}



