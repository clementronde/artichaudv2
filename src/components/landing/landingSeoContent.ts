import type { LandingSeoBlock } from "./LandingSeo";

// Textes des blocs propres aux landings, rendus par LandingSeo sous les avis.
// Le studio est à La Baule-Escoublac et travaille à distance : aucune adresse sur place à Boulogne ou à Paris.
// Prix et délais : ceux des formules (src/data/offers.ts), rien de plus.

const avis = {
  title: "Les avis",
  text: "Les avis comptent dans le classement de la carte. Demandez-en un à chaque client satisfait, et répondez à tous.",
};

const faqPrix = (cible: string) => ({
  q: `Combien coûte un site internet pour ${cible} ?`,
  a: "Le site web est à 1 500 € et le pack complet (logo, mini-charte et site vitrine) à 2 000 €, à prix fixe et en ligne en 7 jours ouvrés. L'identité graphique seule est à 1 000 €.",
});

const faqDelai = {
  q: "Combien de temps faut-il pour créer mon site ?",
  a: "7 jours ouvrés pour le site web et le pack complet, de l'appel découverte à la mise en ligne.",
};

const faqDistance = {
  q: "Comment se passe un projet à distance ?",
  a: "Un appel découverte de 30 minutes, gratuit et sans engagement, puis la maquette présentée en visio, vos retours, et la mise en ligne. Une prise en main est incluse pour que vous puissiez modifier le site vous-même.",
};

const faqAbonnement = {
  q: "Dois-je payer un abonnement ?",
  a: "Non, vous payez le site une fois, au prix annoncé. La maintenance et le suivi du référencement sont proposés en option, au mois, si vous le souhaitez.",
};

export const boulogneSeo: LandingSeoBlock[] = [
  {
    type: "text",
    label: "Boulogne-Billancourt · 92",
    title: "Votre site internet à Boulogne-Billancourt",
    paragraphs: [
      "Artichaud Studio a été installé à Boulogne-Billancourt. Il travaille aujourd'hui à distance : appel découverte, maquette et mise en ligne se font en visio, avec les mêmes interlocuteurs du début à la fin.",
      "Pour votre référencement, ça ne change rien : être trouvé à Boulogne dépend de votre site et de votre fiche Google, pas de l'adresse de votre prestataire.",
    ],
  },
  {
    type: "cards",
    label: "Référencement local",
    title: "Être trouvé sur Google à Boulogne",
    items: [
      {
        title: "Votre fiche Google",
        text: "Sur « restaurant Boulogne » ou « plombier 92100 », Google affiche d'abord une carte : c'est votre fiche Google qui y apparaît. On aligne le site sur elle : même adresse, même téléphone, mêmes horaires.",
      },
      {
        title: "Boulogne, Boulogne-Billancourt, 92100",
        text: "Vos clients tapent les trois. On les place dans les titres, les textes et le pied de page, pour que Google ne vous confonde pas avec Boulogne-sur-Mer.",
      },
      {
        title: "Les communes voisines",
        text: "Vous travaillez aussi à Issy-les-Moulineaux, Sèvres, Saint-Cloud ou dans le 16e ? Présentez votre zone d'intervention sur une vraie page, plutôt qu'en liste de villes dans le pied de page.",
      },
      avis,
    ],
  },
  {
    type: "faq",
    label: "Questions fréquentes",
    title: "Votre site à Boulogne en questions",
    items: [
      faqPrix("une entreprise de Boulogne-Billancourt"),
      faqDelai,
      {
        q: "Mon site sera-t-il visible sur Google à Boulogne ?",
        a: "C'est la priorité. Chaque site est structuré pour le référencement (titres, vitesse, données structurées), avec le nom de la ville et le code postal là où Google les attend. On vous aide aussi à soigner votre fiche Google Business Profile, qui fait ressortir les recherches « votre métier + Boulogne ».",
      },
      {
        q: "Où est situé le studio ?",
        a: "Artichaud Studio a été installé rue d'Aguesseau, à Boulogne-Billancourt. Il est aujourd'hui à La Baule-Escoublac, en Loire-Atlantique, et travaille à distance avec des entreprises de toute la France, en visio et par téléphone.",
      },
      faqDistance,
      faqAbonnement,
    ],
  },
];

export const parisSeo: LandingSeoBlock[] = [
  {
    type: "text",
    label: "Paris · Île-de-France",
    title: "Votre site internet à Paris",
    paragraphs: [
      "Artichaud Studio travaille à distance avec les entreprises de Paris et d'Île-de-France : appel découverte, maquette et mise en ligne se font en visio, avec les mêmes interlocuteurs du début à la fin.",
      "Les prix sont fixes et annoncés d'avance : 1 500 € pour le site, 2 000 € avec l'identité graphique, en ligne en 7 jours ouvrés.",
      "Pour votre référencement, la distance ne change rien : être trouvé à Paris dépend de votre site et de votre fiche Google, pas de l'adresse de votre prestataire.",
    ],
  },
  {
    type: "cards",
    label: "Référencement local",
    title: "Être trouvé sur Google à Paris",
    items: [
      {
        title: "Votre fiche Google",
        text: "Sur « restaurant Paris 11 » ou « plombier 75015 », Google affiche d'abord une carte : c'est votre fiche Google qui y apparaît. On aligne le site sur elle : même adresse, même téléphone, mêmes horaires.",
      },
      {
        title: "Votre arrondissement",
        text: "Vos clients tapent « Paris 11 », « 75011 » ou le nom du quartier. On les place dans les titres, les textes et le pied de page de votre site.",
      },
      {
        title: "Une concurrence dense",
        text: "À Paris, beaucoup d'entreprises font le même métier que vous, à quelques rues. Des pages claires par service et des réalisations bien visibles vous démarquent.",
      },
      avis,
    ],
  },
  {
    type: "faq",
    label: "Questions fréquentes",
    title: "Votre site à Paris en questions",
    items: [
      faqPrix("une entreprise parisienne"),
      faqDelai,
      {
        q: "Mon site sera-t-il visible sur Google à Paris ?",
        a: "C'est la priorité. Chaque site est structuré pour le référencement (titres, vitesse, données structurées), avec votre ville et votre arrondissement là où Google les attend. On vous aide aussi à soigner votre fiche Google Business Profile, qui fait ressortir les recherches « votre métier + Paris ».",
      },
      {
        q: "Où est situé le studio ?",
        a: "Artichaud Studio est à La Baule-Escoublac, en Loire-Atlantique. Il travaille à distance avec des entreprises de toute la France, en visio et par téléphone.",
      },
      faqDistance,
      faqAbonnement,
    ],
  },
];

export const refonteSeo: LandingSeoBlock[] = [
  {
    type: "cards",
    label: "Diagnostic",
    title: "Quand faut-il refondre son site ?",
    items: [
      {
        title: "Peu de demandes",
        text: "Vous avez des visites, mais peu de contacts : le message, le parcours ou les preuves ne donnent pas envie de passer à l'action.",
      },
      {
        title: "Mal affiché sur mobile",
        text: "Il faut zoomer, des textes sont coupés, les formulaires sont pénibles à remplir sur téléphone.",
      },
      {
        title: "Une image datée",
        text: "Le design ne reflète plus votre niveau de service, votre marché ou vos ambitions.",
      },
      {
        title: "Un site lent",
        text: "Pages lourdes, scripts et vieilles extensions ralentissent le chargement et pèsent sur votre référencement.",
      },
      {
        title: "Impossible à modifier",
        text: "Chaque changement passe par un prestataire. Après la refonte, vous mettez à jour vos contenus vous-même.",
      },
      {
        title: "Une activité qui a changé",
        text: "Nouveaux services, nouvelle clientèle : votre site présente encore l'activité d'il y a plusieurs années.",
      },
    ],
  },
  {
    type: "text",
    label: "Référencement",
    title: "Une refonte sans perdre votre référencement",
    paragraphs: [
      "Chaque ancienne adresse de votre site est redirigée vers sa nouvelle page (redirection 301). Google retrouve vos contenus et vous conservez votre référencement.",
      "Le nouveau site est préparé à part, puis mis en ligne une fois validé : vos visiteurs ne voient aucune coupure.",
    ],
  },
  {
    type: "text",
    label: "WordPress · Webflow",
    title: "Refonte WordPress ou migration vers Webflow",
    paragraphs: [
      "Votre site WordPress rame sous un thème lourd et trop d'extensions ? On le reconstruit sur une base légère, en gardant vos pages et vos articles.",
      "Vous voulez quitter WordPress ou Wix pour Webflow ? On reprend vos contenus dans Webflow et on redirige chaque ancienne adresse, pour que Google suive le changement.",
    ],
  },
  {
    type: "faq",
    label: "Questions fréquentes",
    title: "La refonte en questions",
    items: [
      {
        q: "Combien coûte une refonte de site internet ?",
        a: "La refonte d'un site vitrine est à 1 500 €, à prix fixe : audit de l'existant, logo modernisé, nouveau design, adaptation mobile et redirections, en ligne en 7 jours ouvrés. Pour un site plus important, comme une boutique en ligne, le prix se fixe sur devis.",
      },
      {
        q: "Vais-je perdre mon référencement ?",
        a: "Non. Chaque ancienne adresse est redirigée vers sa nouvelle page, pour que Google retrouve vos contenus et que vous conserviez votre référencement.",
      },
      {
        q: "Mon site reste-t-il en ligne pendant la refonte ?",
        a: "Oui. Le nouveau site est préparé à part, puis mis en ligne une fois validé.",
      },
      {
        q: "Puis-je garder mes textes actuels ?",
        a: "Oui, on reprend vos textes et vos contenus. La refonte est aussi l'occasion de les mettre à jour si votre activité a changé.",
      },
      {
        q: "Quand démarrent les 7 jours ouvrés ?",
        a: "À la signature du devis.",
      },
      {
        q: "Et après la mise en ligne ?",
        a: "Une prise en main est incluse : vous modifiez le site vous-même. Si vous préférez déléguer, le suivi mensuel couvre la maintenance et le référencement local pour 350 € par mois, sans engagement.",
      },
    ],
  },
];
