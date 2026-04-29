export const siteConfig = {
  name: "La Table de Madame Molé",
  tagline: "Cuisine fraîche du midi · Plescop, Morbihan",
  description:
    "Restaurant de cuisine fraîche et conviviale à Plescop, zone Atlanparc. Menu du midi à 19,90 €, ardoise renouvelée chaque jour. Privatisation possible le soir et le week-end.",

  contact: {
    phone: "09 87 78 17 44",
    address: "4 rue Camille-Claudel",
    city: "Plescop (Morbihan)",
    zone: "Zone Atlanparc",
    fullAddress: "4, rue Camille-Claudel, Zone Atlanparc, Plescop, 56890",
  },

  owners: {
    names: "Klervi & Bruno Allain",
    story:
      "Après une quinzaine d'années passées aux Antilles, Klervi et Bruno Allain sont revenus s'installer en Bretagne. En mars 2026, ils ont repris La Table de Madame Molé avec une envie simple : continuer à faire plaisir.",
    quote: "On aime faire plaisir, proposer de belles assiettes, avec du goût.",
    reprise: "Reprise en mars 2026",
  },

  chef: {
    name: "Mickaël Vallée",
    background: "Ancien chef propriétaire du restaurant Le Tournesol, à Meucon",
    duo: "Bruno travaille le salé, Mickaël les desserts — de vrais desserts maison.",
  },

  formule: {
    name: "Menu du midi",
    price: "19,90 €",
    includes: ["1 Entrée", "1 Plat", "1 Dessert"],
    details: "2 entrées, viande ou poisson, desserts maison au choix",
    note: "Du lundi au vendredi · Sur place ou à emporter",
  },

  schedule: [
    { day: "Lundi",    time: "12h00 – 14h00", open: true  },
    { day: "Mardi",    time: "12h00 – 14h00", open: true  },
    { day: "Mercredi", time: "12h00 – 14h00", open: true  },
    { day: "Jeudi",    time: "12h00 – 14h00", open: true  },
    { day: "Vendredi", time: "12h00 – 14h00", open: true  },
    { day: "Samedi",   time: "Fermé",          open: false },
    { day: "Dimanche", time: "Fermé",          open: false },
  ],

  privatisation: {
    capacity: 80,
    details: "Jusqu'à 80 personnes assises, davantage en format buffet",
    services: "Menus sur mesure · De l'apéritif au café",
    atmosphere: "Les gens se sentent un peu comme chez eux",
    events: [
      "Repas de fin d'année",
      "Anniversaires",
      "Afterworks à thème",
      "Réceptions & buffets",
    ],
    note: "Le soir et le week-end sur demande",
  },

  reviews: [
    {
      author: "Jérôme L.",
      date: "Décembre 2024",
      context: "Repas de fin d'année – 33 collègues",
      rating: 5,
      text: "Un grand merci à toute l'équipe. De grands sourires pour nous accueillir, de très belles tables, un service mené à la baguette. Tous les plats arrivent chauds, sont très copieux et goûteux. L'équipe est aux petits oignons avec les clients. Nous avons passé un excellent moment.",
    },
    {
      author: "Annie P.",
      date: "Octobre 2024",
      context: "Soirée en famille",
      rating: 5,
      text: "Nous avons passé une excellente soirée. Accueil très chaleureux. Mets succulents. Service parfait. Tout le monde est ravi.",
    },
    {
      author: "Guénhaël P.",
      date: "Octobre 2024",
      context: "Anniversaire en famille",
      rating: 5,
      text: "Superbe soirée d'anniversaire. Chef au top. Mets excellents, accueil très chaleureux. Personnel très agréable, service parfait. À renouveler. Vous pouvez y aller les yeux fermés.",
    },
  ],

  values: [
    {
      title: "Produits frais",
      description:
        "Ardoise renouvelée chaque jour avec le maximum de produits frais du marché.",
      icon: "leaf",
    },
    {
      title: "Fait maison",
      description:
        "De vrais desserts maison, une cuisine sincère et généreuse à chaque service.",
      icon: "check",
    },
    {
      title: "Belles assiettes",
      description:
        "Des plats copieux et goûteux, pour que chaque repas soit un vrai plaisir.",
      icon: "star",
    },
    {
      title: "Convivialité",
      description:
        "Un accueil chaleureux, une ambiance « comme chez soi », un service aux petits oignons.",
      icon: "heart",
    },
  ],

  seo: {
    title: "La Table de Madame Molé | Restaurant Plescop – Menu midi 19,90 €",
    description:
      "Restaurant La Table de Madame Molé à Plescop (Morbihan). Cuisine fraîche, ardoise du jour, menu midi à 19,90 €. Sur place ou à emporter du lundi au vendredi. Privatisation possible.",
  },
};
