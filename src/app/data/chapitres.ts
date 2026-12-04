
export type Chapitre = {
  id: string;
  numero: number;
  titre: string;
  synopsis: string;
  contenuDemo: string;
};

export type HistoireAvecChapitres = {
  titreHistoire: string;
  nombreChapitres: number;
  chapitres: Chapitre[];
};

export const chapitresHistoires: HistoireAvecChapitres[] = [
  {
    titreHistoire: "Les étoiles de minuit",
    nombreChapitres: 3,
    chapitres: [
      {
        id: "etoiles-minuit-chapitre-1",
        numero: 1,
        titre: "Une rencontre inattendue",
        synopsis: "Une soirée ordinaire prend une tournure inattendue lorsqu'une rencontre imprévue vient bouleverser les plans du personnage principal.",
        contenuDemo: "La ville s'était peu à peu vidée de son agitation. Les lumières des rues se reflétaient sur les vitrines tandis que la nuit prenait doucement sa place. Tu ne t'attendais pas à faire une rencontre particulière ce soir-là."
      },
      {
        id: "etoiles-minuit-chapitre-2",
        numero: 2,
        titre: "Entre les lignes",
        synopsis: "Les échanges se multiplient et une complicité naissante s'installe. Mais derrière les sourires se cachent quelques silences et des révélations.",
        contenuDemo: "Depuis cette fameuse soirée, vos chemins semblent se croiser de plus en plus souvent. Les conversations deviennent plus longues, les messages plus spontanés."
      },
      {
        id: "etoiles-minuit-chapitre-3",
        numero: 3,
        titre: "À l'heure des choix",
        synopsis: "Une nouvelle occasion de se retrouver se présente. Il est temps de décider si cette rencontre mérite de devenir quelque chose de plus.",
        contenuDemo: "La nuit est particulièrement claire. Les étoiles illuminent le ciel tandis que tu repenses aux derniers événements."
      }
    ]
  }
];
