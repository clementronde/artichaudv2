import type { LandingSeoBlock } from "./LandingSeo";
import { landingGuides } from "@/lib/blogLinks";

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
    title: "Votre agence web pour Boulogne-Billancourt",
    paragraphs: [
      "Artichaud Studio a été installé à Boulogne-Billancourt. Il travaille aujourd'hui à distance : appel découverte, maquette et mise en ligne se font en visio, avec les mêmes interlocuteurs du début à la fin.",
      "Pour votre référencement, ça ne change rien : être trouvé à Boulogne dépend de votre site et de votre fiche Google, pas de l'adresse de votre prestataire.",
    ],
  },
  {
    type: "cards",
    label: "Référencement local",
    title: "Référencement de votre site à Boulogne",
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
  landingGuides("/creation-site-internet-boulogne-billancourt"),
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
  landingGuides("/creation-site-internet-paris"),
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
  landingGuides("/refonte-site-internet"),
];

// Landing de l'outil d'analyse (/analyse-site-internet-gratuite) : ce qui est mesuré, comment lire la note, les limites.
// Pondérations et paliers repris de src/lib/analyse/report.ts : les garder alignés.
export const analyseSeo: LandingSeoBlock[] = [
  {
    type: "cards",
    label: "Ce que l'analyse mesure",
    title: "Cinq questions sur votre site",
    cta: { label: "Analyser mon site", href: "#analyser", variant: "pink", text: "Gratuit et sans inscription." },
    items: [
      {
        title: "Donne-t-il envie ?",
        text: "Une IA (Claude, d'Anthropic) regarde le premier écran de votre page, sur téléphone et sur ordinateur, et le note selon une grille fixe : modernité, clarté du message, lisibilité, mise en page, finition, appel à l'action. L'outil repère aussi les signes d'un site laissé à l'abandon : année du bas de page, technique dépassée, liens cassés, mentions légales absentes.",
      },
      {
        title: "Est-il rapide sur téléphone ?",
        text: "Google PageSpeed Insights charge votre page sur un téléphone simulé et lui donne son score Lighthouse. Quand votre site a assez de visites, on ajoute les Core Web Vitals mesurés chez vos vrais visiteurs.",
      },
      {
        title: "Google le comprend-il ?",
        text: "Titre et description qui s'affichent dans Google, titre principal (H1), volume de texte, images décrites, données structurées, HTTPS, et aucune consigne qui demande à Google d'ignorer la page.",
      },
      {
        title: "Se lit-il bien sur mobile ?",
        text: "Affichage réglé pour les petits écrans, zoom autorisé, contraste des textes et taille des boutons, testés par Lighthouse.",
      },
      {
        title: "Peut-on vous contacter facilement ?",
        text: "Un bouton qui invite à vous contacter, réserver ou demander un devis, un numéro cliquable sur mobile, un formulaire ou un module de réservation.",
      },
    ],
  },
  {
    type: "text",
    label: "La note",
    title: "Comment lire votre bilan",
    paragraphs: [
      "Votre site reçoit deux notes sur 100. La note de design dit ce que voit un visiteur en arrivant : l'avis de l'IA, complété par la finition (site tenu à jour, liens, mentions légales, images). La note technique dit ce que mesure Google : la rapidité compte pour 30 %, la visibilité sur Google et la prise de contact pour 25 % chacune, le confort sur mobile pour 20 %.",
      "Les deux notes ne se compensent pas : le verdict suit la plus faible. Un site rapide mais daté fait fuir autant qu'un beau site trop lent. Un point bloquant (page exclue de Google, site sans HTTPS, page non adaptée aux téléphones, aucun moyen de vous contacter, design jugé très daté) empêche aussi le meilleur verdict.",
      "Chacune des cinq questions reçoit un statut : bon, à améliorer ou faible. Les paliers sont ceux de Lighthouse, l'outil de Google : de 90 à 100 c'est bon, de 50 à 89 c'est à améliorer, sous 50 c'est faible.",
      "Les recommandations sont classées par priorité, et chacune indique la formule qui la règle.",
    ],
  },
  {
    type: "text",
    label: "Les limites",
    title: "Ce que l'outil ne fait pas",
    cta: { label: "Appel découverte gratuit", href: "#commander", text: "Un regard sur l'ensemble de votre site : 30 minutes avec nous, gratuitement." },
    paragraphs: [
      "L'avis sur le design est celui d'une IA, à partir du premier écran : un regard extérieur et argumenté, pas un verdict définitif. On le reprend volontiers avec vous, de vive voix.",
      "Il vérifie un échantillon des liens de la page (25 vers votre site, 10 vers d'autres sites), pas l'ensemble de votre site.",
      "Il analyse une seule page, celle dont vous donnez l'adresse, au moment de l'analyse. Pour un regard sur l'ensemble de votre site et de votre activité, l'appel découverte de 30 minutes est gratuit.",
    ],
  },
  {
    type: "faq",
    label: "Questions fréquentes",
    title: "L'analyse en questions",
    cta: { label: "Poser ma question", href: "#commander", text: "Une autre question ? Posez-la-nous, on vous rappelle." },
    items: [
      {
        q: "L'analyse est-elle vraiment gratuite ?",
        a: "Oui, sans inscription et sans engagement. Si le bilan vous parle, vous pouvez demander à être rappelé ; rien ne vous y oblige.",
      },
      {
        q: "Gardez-vous l'adresse de mon site ou le bilan ?",
        a: "Non. Le bilan s'affiche dans votre navigateur et disparaît quand vous quittez la page. L'adresse est transmise à Google PageSpeed Insights, qui mesure la vitesse, et les captures de votre page à Anthropic, dont l'IA Claude donne l'avis sur le design. Elle ne nous parvient que si vous remplissez le formulaire de rappel.",
      },
      {
        q: "Comment l'IA juge-t-elle le design ?",
        a: "Elle regarde les captures du premier écran, sur téléphone et sur ordinateur, avec une grille fixe et la même échelle pour tous les sites : modernité, clarté du message, lisibilité, mise en page, finition, appel à l'action. Sa consigne est d'être juste : un site simple mais soigné obtient une bonne note.",
      },
      {
        q: "Pourquoi ma note change-t-elle d'une analyse à l'autre ?",
        a: "La vitesse est mesurée en chargeant vraiment votre page : le réseau et les contenus du moment font varier le résultat de quelques points. Les mesures de vos vrais visiteurs, quand Google en a, varient moins.",
      },
      {
        q: "Que sont les mesures de vos vrais visiteurs ?",
        a: "Ce sont les Core Web Vitals que Google relève chez les utilisateurs de Chrome qui partagent leurs statistiques. Elles n'existent que pour les sites assez visités ; sinon, le bilan s'appuie sur le test de Google.",
      },
      {
        q: "Mon site est fait avec Wix, WordPress ou Webflow : l'analyse fonctionne-t-elle ?",
        a: "Oui. L'outil lit n'importe quelle page publique, quel que soit l'outil qui l'a construite.",
      },
      {
        q: "Que faire après le bilan ?",
        a: "Chaque point renvoie à la formule qui le règle : le suivi mensuel à 350 € par mois, sans engagement, quand votre site tient la route ; la refonte à 1 500 €, en ligne en 7 jours ouvrés, quand il freine votre activité. On en parle pendant l'appel découverte, gratuit.",
      },
    ],
  },
];

// Landings sans autre bloc : seulement les guides
export const artisanSeo: LandingSeoBlock[] = [landingGuides("/creation-site-internet-artisan")];
export const restaurantSeo: LandingSeoBlock[] = [landingGuides("/creation-site-internet-restaurant")];
export const expressSeo: LandingSeoBlock[] = [landingGuides("/creation-site-internet-7-jours")];
