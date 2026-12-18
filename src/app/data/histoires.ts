/* =====================================================
   DONNÉES DES HISTOIRES (FICTIVES, EN ATTENDANT LE BACK-END)

   Ce fichier peut être importé aussi bien par une page serveur
   (page.tsx) que par un composant client (recommandation, etc.).

   Les valeurs de `sousCategories` reprennent exactement celles de la
   question 06 du questionnaire de découverte : c'est ce qui permet
   de faire correspondre les réponses de l'utilisateur aux histoires.
===================================================== */

export type Categorie =
  | "Romance"
  | "Fantasy"
  | "Mystère"
  | "Science-fiction"
  | "Action";

export type NiveauLangage = "familier" | "courant" | "soutenu";

export type StatutHistoire = "À découvrir" | "Nouveau" | "Populaire";

/** Les champs d'une histoire, tels qu'écrits dans le catalogue. */
export type HistoireDonnees = {
  titre: string;
  /** Texte affiché sur la vignette, ex. « Romance · Contemporain » */
  genre: string;
  /** Phrase d'accroche courte affichée sous la vignette */
  description: string;
  /** Résumé affiché dans la fiche de l'histoire */
  plot: string;
  categorie: Categorie;
  sousCategories: string[];
  /** Hashtags façon Wattpad : transversaux aux catégories */
  motsCles: string[];
  niveauxLangage: NiveauLangage[];
  personnagesMin: number;
  personnagesMax: number;
  couverture: string;
  symbole: string;
  statut: StatutHistoire;
};

/**
 * Une histoire telle que l'application la manipule : les données du
 * catalogue + les identifiants venant de la base (id, slug).
 */
export type Histoire = HistoireDonnees & {
  id: string;
  slug: string;
};

/**
 * Source du fichier seed.sql (le catalogue vit maintenant dans la base).
 * L'application ne lit plus cette liste directement.
 */
export const histoires: HistoireDonnees[] = [
  /* ---------------------- ROMANCE ---------------------- */
  {
    titre: "Les étoiles de minuit",
    genre: "Romance · Contemporain",
    description: "Certaines rencontres changent le cours d'une vie.",
    plot: "Une nuit d'été, deux inconnus se retrouvent sur le même toit pour regarder les étoiles. Aucun des deux ne sait que cette conversation va tout bouleverser.",
    categorie: "Romance",
    sousCategories: ["Slow burn", "Friends to lovers"],
    motsCles: ["contemporain", "nuit", "rencontre", "émotions"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 2,
    personnagesMax: 3,
    couverture: "nuit",
    symbole: "✦",
    statut: "À découvrir",
  },
  {
    titre: "Nos chemins",
    genre: "Romance · Drame",
    description: "Deux vies. Une rencontre. Des choix.",
    plot: "Deux personnes que tout sépare se croisent au moment où leur vie bascule. À chaque carrefour, il faudra choisir entre ce qu'on veut et ce qu'on doit.",
    categorie: "Romance",
    sousCategories: ["Slow burn", "Seconde chance"],
    motsCles: ["drame", "choix", "destins croisés"],
    niveauxLangage: ["courant"],
    personnagesMin: 2,
    personnagesMax: 4,
    couverture: "romance",
    symbole: "♡",
    statut: "À découvrir",
  },
  {
    titre: "Sous le même toit",
    genre: "Romance · Comédie",
    description: "Colocataires par erreur. Ennemis par principe.",
    plot: "Une erreur de réservation et deux personnes que tout oppose se retrouvent à partager le même appartement. Les piques fusent, les regards s'attardent.",
    categorie: "Romance",
    sousCategories: ["Enemies to lovers"],
    motsCles: ["comédie", "colocation", "tension", "humour"],
    niveauxLangage: ["familier", "courant"],
    personnagesMin: 2,
    personnagesMax: 4,
    couverture: "romance",
    symbole: "♡",
    statut: "Nouveau",
  },
  {
    titre: "Les lettres de novembre",
    genre: "Romance · Seconde chance",
    description: "Dix ans de silence. Une seule lettre.",
    plot: "Une lettre jamais envoyée ressurgit d'un vieux carton. Elle réveille un amour qu'on croyait oublié et la question que personne n'avait osé poser.",
    categorie: "Romance",
    sousCategories: ["Seconde chance", "Slow burn"],
    motsCles: ["lettres", "nostalgie", "retrouvailles", "émotions"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 2,
    personnagesMax: 3,
    couverture: "nuit",
    symbole: "❦",
    statut: "À découvrir",
  },
  {
    titre: "Ce qu'on ne dit pas",
    genre: "Romance · Amitié",
    description: "Et si le meilleur ami était le bon ?",
    plot: "Depuis le lycée, vous êtes inséparables. Mais quand l'un des deux commence à voir quelqu'un d'autre, certains silences deviennent très bruyants.",
    categorie: "Romance",
    sousCategories: ["Friends to lovers", "Triangle amoureux"],
    motsCles: ["amitié", "jeunesse", "comédie", "sentiments"],
    niveauxLangage: ["familier", "courant"],
    personnagesMin: 2,
    personnagesMax: 4,
    couverture: "romance",
    symbole: "♡",
    statut: "Populaire",
  },
  {
    titre: "Ombres et velours",
    genre: "Romance · Dark romance",
    description: "Une attirance dangereuse. Un jeu de pouvoir.",
    plot: "Dans un monde de privilèges et de secrets, un lien d'abord professionnel devient une obsession. Jusqu'où irez-vous pour ne pas perdre le contrôle ?",
    categorie: "Romance",
    sousCategories: ["Dark romance"],
    motsCles: ["obsession", "pouvoir", "tension", "dark romance"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 2,
    personnagesMax: 3,
    couverture: "nuit",
    symbole: "✦",
    statut: "Nouveau",
  },
  {
    titre: "Le bal des masques",
    genre: "Romance · Historique",
    description: "Un nom caché. Un amour interdit.",
    plot: "Au détour d'un bal masqué, deux familles ennemies se rencontrent sans le savoir. Quand les masques tomberont, il faudra choisir son camp.",
    categorie: "Romance",
    sousCategories: ["Amour interdit"],
    motsCles: ["historique", "intrigue", "bal", "secrets"],
    niveauxLangage: ["soutenu"],
    personnagesMin: 2,
    personnagesMax: 4,
    couverture: "romance",
    symbole: "❦",
    statut: "À découvrir",
  },

  /* ---------------------- FANTASY ---------------------- */
  {
    titre: "Le royaume oublié",
    genre: "Fantasy · Aventure",
    description: "Un royaume disparu. Un secret à retrouver.",
    plot: "Une carte à moitié effacée mène à un royaume que tout le monde croit imaginaire. Pour percer son secret, il faudra traverser des terres qui ne veulent pas être retrouvées.",
    categorie: "Fantasy",
    sousCategories: ["Quête épique", "Magie et prophéties"],
    motsCles: ["aventure", "carte", "mystère", "voyage"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 2,
    personnagesMax: 5,
    couverture: "royaume",
    symbole: "♜",
    statut: "Nouveau",
  },
  {
    titre: "Le prix du trône",
    genre: "Fantasy · Politique",
    description: "Dans ce royaume, chaque alliance a un prix.",
    plot: "Le roi est mort sans héritier désigné. Entre alliances fragiles et trahisons, chaque camp avance ses pions. Vous aussi.",
    categorie: "Fantasy",
    sousCategories: ["Intrigues de cour"],
    motsCles: ["politique", "trahison", "alliances", "pouvoir"],
    niveauxLangage: ["soutenu"],
    personnagesMin: 2,
    personnagesMax: 5,
    couverture: "trone",
    symbole: "♛",
    statut: "Populaire",
  },
  {
    titre: "L'académie des Cendres",
    genre: "Fantasy · Académie magique",
    description: "Bienvenue à l'académie. Ne fais confiance à personne.",
    plot: "Tu viens d'être admis dans la plus ancienne académie de magie du continent. Mais certains élèves disparaissent, et les professeurs se taisent.",
    categorie: "Fantasy",
    sousCategories: ["Académie magique", "Magie et prophéties"],
    motsCles: ["magie", "académie", "amitié", "mystère"],
    niveauxLangage: ["familier", "courant"],
    personnagesMin: 1,
    personnagesMax: 5,
    couverture: "royaume",
    symbole: "✧",
    statut: "Populaire",
  },
  {
    titre: "Le murmure des dragons",
    genre: "Fantasy · Créatures",
    description: "Les dragons ne sont pas morts. Ils attendent.",
    plot: "On raconte que les dragons ont disparu depuis mille ans. Pourtant, une voix retentit dans la montagne et quelqu'un doit aller lui répondre.",
    categorie: "Fantasy",
    sousCategories: ["Créatures et mondes cachés", "Quête épique"],
    motsCles: ["dragons", "aventure", "légendes", "montagne"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 2,
    personnagesMax: 5,
    couverture: "royaume",
    symbole: "♜",
    statut: "À découvrir",
  },
  {
    titre: "La couronne de ronces",
    genre: "Fantasy · Dark fantasy",
    description: "Le pouvoir se paie toujours.",
    plot: "Un trône maudit, une reine à l'agonie et un royaume qui se meurt avec elle. Pour le sauver, il faudra faire des choix que personne n'oubliera.",
    categorie: "Fantasy",
    sousCategories: ["Dark fantasy", "Intrigues de cour"],
    motsCles: ["malédiction", "pouvoir", "sacrifice", "sombre"],
    niveauxLangage: ["soutenu"],
    personnagesMin: 2,
    personnagesMax: 4,
    couverture: "trone",
    symbole: "♛",
    statut: "Nouveau",
  },
  {
    titre: "Les gardiens de la lisière",
    genre: "Fantasy · Mondes cachés",
    description: "À la frontière des mondes, tout peut basculer.",
    plot: "Au bout du village, une forêt que personne ne traverse. Quand un enfant en revient sans souvenir, vous êtes les seuls à savoir où chercher.",
    categorie: "Fantasy",
    sousCategories: ["Créatures et mondes cachés"],
    motsCles: ["forêt", "créatures", "amitié", "secrets"],
    niveauxLangage: ["familier", "courant"],
    personnagesMin: 2,
    personnagesMax: 5,
    couverture: "royaume",
    symbole: "✧",
    statut: "À découvrir",
  },

  /* ---------------------- MYSTÈRE ---------------------- */
  {
    titre: "Dernier chapitre",
    genre: "Mystère · Thriller",
    description: "Chaque indice vous rapproche de la vérité.",
    plot: "Un écrivain disparaît en laissant un roman inachevé. Les indices sont cachés dans les pages, et quelqu'un cherche à les faire taire.",
    categorie: "Mystère",
    sousCategories: ["Enquête à la Sherlock Holmes", "Disparitions"],
    motsCles: ["thriller", "enquête", "indices", "suspense"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 1,
    personnagesMax: 4,
    couverture: "mystere",
    symbole: "⌕",
    statut: "À découvrir",
  },
  {
    titre: "L'ombre du passé",
    genre: "Mystère · Psychologique",
    description: "Le passé n'a jamais vraiment disparu.",
    plot: "De retour dans la maison de son enfance, quelqu'un commence à se souvenir de choses qui ne se sont peut-être jamais produites.",
    categorie: "Mystère",
    sousCategories: ["Thriller psychologique", "Secrets de famille"],
    motsCles: ["psychologique", "souvenirs", "famille", "suspense"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 1,
    personnagesMax: 3,
    couverture: "ombre",
    symbole: "◈",
    statut: "Populaire",
  },
  {
    titre: "Huis clos au manoir Vance",
    genre: "Mystère · Enquête",
    description: "Huit invités. Un coupable. Une nuit.",
    plot: "Une tempête coupe le manoir du monde. Au matin, le maître des lieux est retrouvé mort et tous les invités ont un secret à cacher.",
    categorie: "Mystère",
    sousCategories: ["Huis clos", "Enquête à la Sherlock Holmes"],
    motsCles: ["enquête", "manoir", "suspects", "déduction"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 3,
    personnagesMax: 5,
    couverture: "mystere",
    symbole: "⌕",
    statut: "Nouveau",
  },
  {
    titre: "Disparue à minuit",
    genre: "Mystère · Thriller",
    description: "Elle était là. Puis plus rien.",
    plot: "Ta meilleure amie ne répond plus depuis hier soir. Son téléphone est éteint, mais quelqu'un a posté une photo d'elle ce matin.",
    categorie: "Mystère",
    sousCategories: ["Disparitions", "Thriller psychologique"],
    motsCles: ["disparition", "thriller", "course contre la montre"],
    niveauxLangage: ["familier", "courant"],
    personnagesMin: 1,
    personnagesMax: 3,
    couverture: "ombre",
    symbole: "◈",
    statut: "Populaire",
  },
  {
    titre: "La maison des murmures",
    genre: "Mystère · Horreur",
    description: "Certaines maisons ne vous laissent pas partir.",
    plot: "Vous héritez d'une vieille demeure dont personne ne parle dans la famille. La nuit, les murs se mettent à chuchoter vos noms.",
    categorie: "Mystère",
    sousCategories: ["Horreur", "Secrets de famille"],
    motsCles: ["horreur", "maison hantée", "famille", "frissons"],
    niveauxLangage: ["courant"],
    personnagesMin: 2,
    personnagesMax: 4,
    couverture: "ombre",
    symbole: "☾",
    statut: "À découvrir",
  },

  /* ------------------ SCIENCE-FICTION ------------------ */
  {
    titre: "Au-delà des étoiles",
    genre: "Science-fiction",
    description: "Une mission qui pourrait changer l'humanité.",
    plot: "Un signal venu de l'espace profond a été capté. L'équipage choisi pour aller à sa rencontre ignore que certains préféreraient qu'il ne revienne jamais.",
    categorie: "Science-fiction",
    sousCategories: ["Exploration spatiale"],
    motsCles: ["espace", "mission", "premier contact", "équipage"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 2,
    personnagesMax: 5,
    couverture: "espace",
    symbole: "☄",
    statut: "À découvrir",
  },
  {
    titre: "Protocole Éden",
    genre: "Science-fiction · Dystopie",
    description: "L'ordre parfait a un prix.",
    plot: "Une intelligence artificielle gère la ville depuis cinquante ans, sans erreur. Jusqu'au jour où elle commence à poser des questions.",
    categorie: "Science-fiction",
    sousCategories: ["Intelligence artificielle", "Dystopie"],
    motsCles: ["IA", "dystopie", "liberté", "futur"],
    niveauxLangage: ["courant"],
    personnagesMin: 1,
    personnagesMax: 4,
    couverture: "espace",
    symbole: "◎",
    statut: "Nouveau",
  },
  {
    titre: "Boucle 77",
    genre: "Science-fiction · Temps",
    description: "Même journée. Même erreur. Cette fois, tout change ?",
    plot: "Chaque matin, tu te réveilles le même jour. Il y a eu 77 boucles. Aujourd'hui, quelqu'un d'autre semble s'en souvenir aussi.",
    categorie: "Science-fiction",
    sousCategories: ["Voyage dans le temps", "Mondes parallèles"],
    motsCles: ["boucle temporelle", "mystère", "comédie", "suspense"],
    niveauxLangage: ["familier", "courant"],
    personnagesMin: 2,
    personnagesMax: 4,
    couverture: "espace",
    symbole: "◎",
    statut: "Populaire",
  },
  {
    titre: "Les cendres du monde d'avant",
    genre: "Science-fiction · Post-apocalyptique",
    description: "Tout s'est arrêté. Il faut continuer.",
    plot: "Vingt ans après l'effondrement, un groupe de survivants entend parler d'un refuge intact. Le chemin est long et la confiance, rare.",
    categorie: "Science-fiction",
    sousCategories: ["Post-apocalyptique", "Dystopie"],
    motsCles: ["survie", "post-apo", "groupe", "espoir"],
    niveauxLangage: ["courant"],
    personnagesMin: 2,
    personnagesMax: 5,
    couverture: "espace",
    symbole: "☄",
    statut: "À découvrir",
  },

  /* ------------------------ ACTION ------------------------ */
  {
    titre: "Nouvelle génération",
    genre: "Action · Aventure",
    description: "Le monde attend ses prochains héros.",
    plot: "Les anciens héros ont tiré leur révérence. Une nouvelle équipe, encore inexpérimentée, doit apprendre à se battre ensemble avant que l'ennemi ne frappe.",
    categorie: "Action",
    sousCategories: ["Héros ou héroïne ordinaire", "Aventure et exploration"],
    motsCles: ["équipe", "aventure", "héros", "amitié"],
    niveauxLangage: ["familier", "courant"],
    personnagesMin: 2,
    personnagesMax: 5,
    couverture: "action",
    symbole: "⚡",
    statut: "Nouveau",
  },
  {
    titre: "Code Fantôme",
    genre: "Action · Espionnage",
    description: "Personne ne sait que vous existez.",
    plot: "Une agence qui n'existe pas, une mission qui ne laisse aucune trace et un traître quelque part dans le groupe.",
    categorie: "Action",
    sousCategories: ["Espionnage"],
    motsCles: ["espionnage", "trahison", "mission", "suspense"],
    niveauxLangage: ["courant", "soutenu"],
    personnagesMin: 2,
    personnagesMax: 4,
    couverture: "action",
    symbole: "⚡",
    statut: "Populaire",
  },
  {
    titre: "Dernier virage",
    genre: "Action · Course-poursuite",
    description: "On ne gagne qu'une fois. Ou on ne gagne pas.",
    plot: "Une course illégale, une dette à rembourser et un adversaire qui connaît tous vos raccourcis. La nuit sera courte.",
    categorie: "Action",
    sousCategories: ["Course-poursuite", "Survie et dépassement de soi"],
    motsCles: ["course", "adrénaline", "rivalité", "vitesse"],
    niveauxLangage: ["familier"],
    personnagesMin: 1,
    personnagesMax: 3,
    couverture: "action",
    symbole: "✶",
    statut: "Nouveau",
  },
  {
    titre: "L'arène des oubliés",
    genre: "Action · Combats",
    description: "Ici, seuls les plus têtus survivent.",
    plot: "Dans une arène clandestine, des combattants sans nom s'affrontent pour une seconde chance. Chacun a une raison de s'accrocher.",
    categorie: "Action",
    sousCategories: ["Combats et arts martiaux", "Survie et dépassement de soi"],
    motsCles: ["combat", "dépassement de soi", "rivalité", "amitié"],
    niveauxLangage: ["familier", "courant"],
    personnagesMin: 2,
    personnagesMax: 5,
    couverture: "action",
    symbole: "⚡",
    statut: "À découvrir",
  },
];