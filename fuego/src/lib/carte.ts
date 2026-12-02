// Carte d'hiver D'EXEMPLE, rédigée pour la démonstration du site : intitulés et prix à remplacer par la carte réelle du
// restaurant. Les quatre plats de l'accueil (maquette) en font partie avec leurs prix.
export type Plat = { nom: string; detail: string; prix: string; vege?: boolean; partage?: boolean };
export type Rubrique = { id: string; titre: string; accroche: string; plats: Plat[]; image?: { src: string; alt: string } };

export const CARTE: Rubrique[] = [
  {
    id: "a-partager",
    titre: "À partager",
    accroche: "Pour commencer autour de la table, en attendant que la braise soit prête.",
    plats: [
      { nom: "Pain de campagne grillé à la braise", detail: "Beurre fumé au sel de Guérande", prix: "6€", vege: true, partage: true },
      { nom: "Houmous de pois chiches rôtis", detail: "Huile pimentée, pain plat cuit sur la pierre", prix: "9€", vege: true, partage: true },
      { nom: "Croquettes de jambon fumé maison", detail: "Aïoli safrané, cinq pièces", prix: "11€", partage: true },
      { nom: "Burrata crémeuse", detail: "Courge rôtie au feu de bois, noisettes torréfiées", prix: "15€", vege: true, partage: true },
    ],
  },
  {
    id: "entrees",
    titre: "Entrées",
    accroche: "Légumes de saison passés par la flamme ou la cendre, poissons à peine saisis.",
    plats: [
      { nom: "Poireaux brûlés", detail: "Vinaigrette noisette, œuf mollet, herbes fraîches", prix: "13€", vege: true },
      { nom: "Velouté de potimarron fumé", detail: "Châtaignes, crème crue", prix: "12€", vege: true },
      { nom: "Betteraves cuites dans la cendre", detail: "Chèvre frais, noix, miel de bruyère", prix: "12€", vege: true },
      { nom: "Carpaccio de Saint-Jacques", detail: "Agrumes rôtis, huile infusée au feu de bois", prix: "19€" },
    ],
  },
  {
    id: "au-feu-de-bois",
    titre: "Au feu de bois",
    accroche: "Le cœur de Fuego : des cuissons lentes sur la braise de chêne et de sarments de vigne.",
    image: { src: "/images/plat-poulpe.jpg", alt: "Poulpe entier grillé à la flamme, roquette et citron" },
    plats: [
      { nom: "Le Roulé Beyti à la braise et éclats de pistache", detail: "Sauce tomate fumée, yaourt, salade d'herbes", prix: "22€" },
      { nom: "Tataki de bœuf saisi à la flamme", detail: "Ponzu, oignons nouveaux, ciboulette", prix: "26€" },
      { nom: "Poulpe entier grillé à la flamme et herbes du sud", detail: "Pommes de terre écrasées, citron brûlé", prix: "28€" },
      { nom: "Maquereau grillé au sarment", detail: "Fenouil rôti, agrumes, huile d'olive", prix: "24€" },
      { nom: "Côte de cochon fermier", detail: "Jus corsé, purée fumée, chou pointu", prix: "27€" },
      { nom: "Chou rôti entier", detail: "Beurre noisette, miso, sarrasin croustillant", prix: "21€", vege: true },
      { nom: "Côte de bœuf maturée, pour deux", detail: "Environ 1 kg, pommes grenaille à la braise, sauce au poivre", prix: "92€", partage: true },
    ],
  },
  {
    id: "desserts",
    titre: "Desserts",
    accroche: "La braise s'éteint doucement : fruits rôtis, caramel, chocolat fumé.",
    image: { src: "/images/plat-dentelle.jpg", alt: "Dessert en dentelle dorée, meringue et fleurs comestibles" },
    plats: [
      { nom: "Dentelle dorée, meringue craquante & caramel ambré", detail: "Crème légère à la vanille", prix: "16€", vege: true },
      { nom: "Poire rôtie au feu de bois", detail: "Sabayon au miel, sablé breton", prix: "12€", vege: true },
      { nom: "Chocolat noir fumé", detail: "Crème glacée au foin, grué de cacao", prix: "13€", vege: true },
      { nom: "Fromages affinés", detail: "Sélection du moment, confiture de coing", prix: "14€", vege: true },
    ],
  },
  {
    id: "boissons",
    titre: "Au bar",
    accroche: "Cocktails de la maison, vins de vignerons et sans-alcool travaillés comme le reste.",
    plats: [
      { nom: "Fuego", detail: "Mezcal, ananas rôti, citron vert, piment", prix: "14€" },
      { nom: "Feu de cheminée", detail: "Whisky tourbé, sirop d'érable, bitter aromatique", prix: "15€" },
      { nom: "Cocktail sans alcool du moment", detail: "Fruits de saison, infusion fumée", prix: "9€" },
      { nom: "Vins au verre", detail: "Sélection de vignerons, à partir de", prix: "8€" },
      { nom: "Bières artisanales", detail: "Brasseries franciliennes", prix: "7€" },
    ],
  },
];

export const FORMULES = [
  {
    titre: "Déjeuner",
    quand: "Du lundi au vendredi, à midi",
    lignes: [
      ["Entrée + plat ou plat + dessert", "24€"],
      ["Entrée + plat + dessert", "29€"],
    ],
    note: "Selon l'ardoise du jour, servi en moins d'une heure si vous êtes pressés.",
  },
  {
    titre: "Feu & saison",
    quand: "Le soir, pour toute la table",
    lignes: [
      ["Menu en cinq temps, selon le marché", "62€"],
      ["Accord mets et vins", "+35€"],
    ],
    note: "Le chef compose le menu avec les arrivages du jour, cuisson après cuisson.",
  },
] as const;
