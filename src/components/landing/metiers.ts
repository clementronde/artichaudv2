import type { OfferId } from "@/data/offers";
import type { Ville } from "@/data/villes";

// Contenu des landings métier (restaurant, artisan) : même mise en page et mêmes animations, textes et photos propres à chaque métier.
// Fichier placé dans components pour que Tailwind voie les classes qu'il contient (pastilles, grille des spécialités)

// Pages servies par MetierLanding : le menu du site y est masqué (Navbarv2) au profit du menu réduit de la landing
export const LANDING_PATHS = [
  "/creation-site-internet-restaurant",
  "/creation-site-internet-artisan",
  "/creation-site-internet-7-jours",
  "/creation-site-internet-boulogne-billancourt",
  "/creation-site-internet-paris",
  "/refonte-site-internet",
  "/analyse-site-internet-gratuite",
];
// Landings locales (/creation-site-internet/saint-nazaire…) : même menu réduit ; le hub /creation-site-internet garde le menu du site
const VILLE_LANDING_PREFIX = "/creation-site-internet/";

export const isLandingPath = (pathname: string) => LANDING_PATHS.includes(pathname) || pathname.startsWith(VILLE_LANDING_PREFIX);

// Icône de chaque pastille du hero (dessins dans MetierLanding)
export type BadgeIcon = "price" | "ai" | "time" | "booking" | "quote";

export type Specialite = { title: string; text: string; icon?: { src: string; size: number }; area: string };
export type Formule = { offerId: OfferId; name: string; price: string; text: string; items: string[]; featured?: boolean };
export type Realisation = { layout: "pair" | "full"; images: { src: string; alt: string; position?: string }[] };

export type MetierContent = {
  // Dossier des photos du métier dans /public
  assets: string;
  whatsappLabel: string;
  // Formulaire de devis partagé avec les pages /offre ; l'offre par défaut est remplacée par la formule choisie
  form: {
    slug: string;
    offerId: OfferId;
    secondField: { label: string; placeholder: string; key: "company" | "website" };
  };
  hero: { title: string; image: string; alt: string };
  // Vignettes du hero, sur deux lignes : la pastille colorée porte l'icône (la vignette WhatsApp ouvre la seconde ligne)
  badges: { label: string; dot: string; icon: BadgeIcon }[][];
  constat: string;
  // Chiffres clés empilés au scroll (useStatsStack), affichés d'emblée à leur valeur.
  // `prefix` : signe devant le chiffre, « + » par défaut ; "" pour un pourcentage qui n'est pas un « plus de »
  stats: { value: number; text: string; source: string; prefix?: string }[];
  realisations: { title: string; rows: Realisation[] };
  // Grille des spécialités : deux cartes à gauche, une haute au centre (sans icône), deux à droite
  specialites: Specialite[];
  formules: { title: string; items: Formule[] };
  avisTitle: [string, string];
  etapes: { title: string; items: { title: string; text: string }[] };
  commander: { title: string; text: string };
};

const SPECIALITE_AREAS = {
  topLeft: "md:col-start-1 md:row-start-1",
  bottomLeft: "md:col-start-1 md:row-start-2",
  center: "md:col-start-2 md:row-span-2",
  topRight: "md:col-start-3 md:row-start-1",
  bottomRight: "md:col-start-3 md:row-start-2",
};

export const restaurant: MetierContent = {
  assets: "/LP/restaurant",
  whatsappLabel: "offre site internet pour restaurant",
  form: {
    slug: "restaurant",
    offerId: "resto",
    secondField: { label: "Nom de votre restaurant", placeholder: "Le Petit Bistrot", key: "company" },
  },
  hero: { title: "Le site de votre restaurant prêt en 7 jours", image: "hero.png", alt: "Table dressée dans un restaurant" },
  badges: [
    [
      { label: "1 500 €", dot: "bg-[#f70046]", icon: "price" },
      { label: "Visible sur les IA", dot: "bg-[#30041b]", icon: "ai" },
      { label: "7 jours", dot: "bg-[#b50f66]", icon: "time" },
    ],
    [{ label: "Réservation en ligne", dot: "bg-[#f70046]", icon: "booking" }],
  ],
  constat: "Aujourd'hui, on choisit son restaurant sur son téléphone avant de pousser la porte. Votre site est votre première impression : il doit donner faim, rassurer et faire réserver.",
  stats: [
    { value: 77, text: "des clients consultent le site d'un restaurant avant d'y aller ou de commander.", source: "Enquête MGH, 2019" },
    { value: 69, text: "des clients disent que le site d'un restaurant les aide à décider d'y manger.", source: "Enquête MGH, 2019" },
    { value: 59, text: "des clients regardent le menu en ligne avant de choisir où manger.", source: "Étude TouchBistro" },
  ],
  realisations: {
    title: "Des sites internets à toutes les sauces",
    rows: [
      {
        layout: "pair",
        images: [
          { src: "realisation-1.png", alt: "Site de restaurant affiché sur smartphone" },
          { src: "realisation-2.png", alt: "Site de restaurant affiché sur ordinateur portable" },
        ],
      },
      {
        layout: "full",
        images: [{ src: "realisation-3.png", alt: "Identité visuelle Yumdeal déclinée sur affiches et sacs", position: "object-bottom" }],
      },
    ],
  },
  specialites: [
    {
      title: "Pensé pour le mobile",
      text: "Vos clients vous cherchent sur leur téléphone, souvent à deux rues de chez vous. Carte, horaires et adresse s'affichent en un coup d'œil.",
      icon: { src: "icon-desktop.svg", size: 24 },
      area: SPECIALITE_AREAS.topLeft,
    },
    {
      title: "Menu & réservation",
      text: "Une carte toujours à jour et un bouton « Réserver » sur chaque page. Moins d'appels pendant le coup de feu, plus de couverts.",
      icon: { src: "icon-map.svg", size: 35 },
      area: SPECIALITE_AREAS.bottomLeft,
    },
    {
      title: "Un design qui donne faim",
      text: "Photos qui mettent l'eau à la bouche, ambiance fidèle à votre salle, identité qui vous ressemble : on donne envie de pousser la porte avant la première bouchée.",
      area: SPECIALITE_AREAS.center,
    },
    {
      title: "Modifiable sans coder",
      text: "Plat du jour, nouvelle carte, fermeture exceptionnelle : vous mettez votre site à jour vous-même, en quelques clics, entre deux services.",
      icon: { src: "icon-puzzle.svg", size: 30 },
      area: SPECIALITE_AREAS.topRight,
    },
    {
      title: "Visible sur Google & les IA",
      text: "Référencement local, fiche Google soignée, site rapide : vous sortez quand on tape « restaurant près de moi », sur Google comme sur ChatGPT.",
      icon: { src: "icon-rocket.svg", size: 28 },
      area: SPECIALITE_AREAS.bottomRight,
    },
  ],
  formules: {
    title: "Choisissez votre formule, on s'occupe du service",
    items: [
      {
        offerId: "resto-identite",
        name: "Identité graphique",
        price: "1 000 €",
        text: "Une charte graphique qui a du goût, déclinée sur tout ce qui fait vivre votre restaurant.",
        items: ["Logo et charte graphique", "Menu et carte des vins", "Devanture et ardoises", "Cartes de visite et de fidélité", "Visuels réseaux sociaux", "Livrée en 7 jours ouvrés"],
      },
      {
        offerId: "resto-pack",
        name: "Pack complet",
        price: "2 000 €",
        text: "L'identité et le site servis ensemble : votre restaurant en ligne en 7 jours ouvrés.",
        items: ["Logo et mini-charte", "Site vitrine sur mesure", "Menu et réservation", "Optimisé mobile et Google", "En ligne en 7 jours ouvrés"],
        featured: true,
      },
      {
        offerId: "resto-site",
        name: "Site web",
        price: "1 500 €",
        text: "Un site sur mesure pour une adresse qui a déjà son identité et veut aller plus loin.",
        items: ["Maquettes sur mesure", "Site rapide et responsive", "Contenus modifiables", "Référencement de base", "Prise en main incluse", "En ligne en 7 jours ouvrés"],
      },
    ],
  },
  avisTitle: ["Les avis", "de la maison"],
  etapes: {
    title: "De la commande au service en 7 jours",
    items: [
      {
        title: "L'appel découverte",
        text: "30 minutes pour comprendre votre cuisine, votre clientèle et vos envies. On repart avec tout ce qu'il faut pour passer en cuisine.",
      },
      {
        title: "La dégustation",
        text: "On conçoit votre identité et votre site, puis on vous fait goûter la maquette. Vos retours sont intégrés avant le service.",
      },
      {
        title: "L'envoi",
        text: "Votre site est en ligne, référencé et prêt à recevoir ses premières réservations. On vous montre comment le faire vivre vous-même.",
      },
    ],
  },
  commander: {
    title: "Le site de votre restaurant prêt en 7 jours",
    text: "Parlez-nous de votre restaurant : on vous rappelle pour un appel découverte de 30 minutes, gratuit et sans engagement.",
  },
};

export const artisan: MetierContent = {
  assets: "/LP/artisan",
  whatsappLabel: "offre site internet pour artisan",
  form: {
    slug: "artisan",
    offerId: "artisan",
    secondField: { label: "Nom de votre entreprise", placeholder: "Atelier Martin", key: "company" },
  },
  hero: { title: "Le site de votre savoir-faire prêt en 7 jours", image: "hero.jpg", alt: "Artisan maroquinier au travail dans son atelier" },
  badges: [
    [
      { label: "1 500 €", dot: "bg-[#f70046]", icon: "price" },
      { label: "Visible sur les IA", dot: "bg-[#30041b]", icon: "ai" },
      { label: "7 jours", dot: "bg-[#b50f66]", icon: "time" },
    ],
    [{ label: "Devis en ligne", dot: "bg-[#f70046]", icon: "quote" }],
  ],
  constat: "Aujourd'hui, on cherche son artisan sur son téléphone avant de décrocher. Votre site est votre vitrine : il doit montrer votre travail, inspirer confiance et faire appeler.",
  stats: [
    { value: 90, text: "des consommateurs ont utilisé internet pour trouver un professionnel près de chez eux dans l'année.", source: "BrightLocal, Local Consumer Review Survey 2019" },
    { value: 76, text: "des personnes qui cherchent un professionnel à proximité sur leur smartphone s'y rendent dans la journée.", source: "Think with Google" },
    { value: 50, text: "des consommateurs vont sur le site d'un professionnel après avoir lu un avis positif.", source: "BrightLocal, Local Consumer Review Survey 2018" },
  ],
  realisations: {
    title: "Des sites à la hauteur de votre savoir-faire",
    rows: [
      {
        layout: "pair",
        images: [
          { src: "realisation-1.png", alt: "Site d'une boulangerie artisanale affiché sur smartphone" },
          { src: "realisation-2.png", alt: "Site d'un créateur de carnets affiché sur ordinateur portable" },
        ],
      },
      {
        layout: "full",
        images: [{ src: "realisation-3.png", alt: "Site de la créatrice textile Remembraance affiché sur ordinateur portable", position: "object-[center_62%]" }],
      },
    ],
  },
  specialites: [
    {
      title: "Pensé pour le mobile",
      text: "Vos clients vous cherchent depuis leur téléphone, souvent dans l'urgence. Numéro, zone d'intervention et horaires s'affichent en un coup d'œil.",
      icon: { src: "icon-desktop.svg", size: 24 },
      area: SPECIALITE_AREAS.topLeft,
    },
    {
      title: "Devis & prise de contact",
      text: "Un formulaire de demande de devis et un bouton d'appel sur chaque page : les demandes arrivent, même quand vous êtes sur un chantier.",
      icon: { src: "icon-map.svg", size: 35 },
      area: SPECIALITE_AREAS.bottomLeft,
    },
    {
      title: "Votre travail mis en valeur",
      text: "Galerie de réalisations, avant-après, photos d'atelier : on montre la qualité de votre travail avant même le premier rendez-vous.",
      area: SPECIALITE_AREAS.center,
    },
    {
      title: "Modifiable sans coder",
      text: "Nouvelle réalisation, congés, nouveau service : vous mettez votre site à jour vous-même, en quelques clics, entre deux chantiers.",
      icon: { src: "icon-puzzle.svg", size: 30 },
      area: SPECIALITE_AREAS.topRight,
    },
    {
      title: "Visible sur Google & les IA",
      text: "Référencement local, fiche Google soignée, site rapide : vous sortez quand on tape « menuisier près de moi », sur Google comme sur ChatGPT.",
      icon: { src: "icon-rocket.svg", size: 28 },
      area: SPECIALITE_AREAS.bottomRight,
    },
  ],
  formules: {
    title: "Choisissez votre formule, on s'occupe du chantier",
    items: [
      {
        offerId: "artisan-identite",
        name: "Identité graphique",
        price: "1 000 €",
        text: "Une identité aussi solide que votre savoir-faire, déclinée sur tout ce qui fait tourner votre activité.",
        items: ["Logo et charte graphique", "Devis et factures à vos couleurs", "Cartes de visite et flyers", "Marquage du véhicule et tenues", "Visuels réseaux sociaux", "Livrée en 7 jours ouvrés"],
      },
      {
        offerId: "artisan-pack",
        name: "Pack complet",
        price: "2 000 €",
        text: "L'identité et le site livrés ensemble : votre activité en ligne en 7 jours ouvrés.",
        items: ["Logo et mini-charte", "Site vitrine sur mesure", "Galerie de réalisations", "Demande de devis en ligne", "En ligne en 7 jours ouvrés"],
        featured: true,
      },
      {
        offerId: "artisan-site",
        name: "Site web",
        price: "1 500 €",
        text: "Un site sur mesure pour un artisan qui a déjà son identité et veut plus de demandes.",
        items: ["Maquettes sur mesure", "Site rapide et responsive", "Contenus modifiables", "Référencement local", "Prise en main incluse", "En ligne en 7 jours ouvrés"],
      },
    ],
  },
  avisTitle: ["Les avis", "de nos clients"],
  etapes: {
    title: "De la commande à la livraison en 7 jours",
    items: [
      {
        title: "L'appel découverte",
        text: "30 minutes pour comprendre votre métier, vos clients et votre zone d'intervention. On repart avec tout ce qu'il faut pour se mettre à l'ouvrage.",
      },
      {
        title: "La maquette",
        text: "On conçoit votre identité et votre site, puis on vous présente la maquette. Vos retours sont intégrés avant les finitions.",
      },
      {
        title: "La livraison",
        text: "Votre site est en ligne, référencé et prêt à recevoir ses premières demandes de devis. On vous montre comment le faire vivre vous-même.",
      },
    ],
  },
  commander: {
    title: "Le site de votre savoir-faire prêt en 7 jours",
    text: "Parlez-nous de votre activité : on vous rappelle pour un appel découverte de 30 minutes, gratuit et sans engagement.",
  },
};

// Landing tous métiers : reprend les photos des landings restaurant et artisan, chemins depuis la racine de /public
export const express: MetierContent = {
  assets: "",
  whatsappLabel: "offre site internet en 7 jours",
  form: {
    slug: "site-7-jours",
    offerId: "express",
    secondField: { label: "Nom de votre entreprise", placeholder: "Studio Martin", key: "company" },
  },
  hero: { title: "Votre site internet prêt en 7 jours", image: "LP/artisan/realisation-2.png", alt: "Site d'un créateur de carnets affiché sur ordinateur portable" },
  badges: [
    [
      { label: "1 500 €", dot: "bg-[#f70046]", icon: "price" },
      { label: "Visible sur les IA", dot: "bg-[#30041b]", icon: "ai" },
      { label: "7 jours", dot: "bg-[#b50f66]", icon: "time" },
    ],
    [{ label: "Devis gratuit", dot: "bg-[#f70046]", icon: "quote" }],
  ],
  constat: "Aujourd'hui, vos clients vous cherchent sur leur téléphone avant de vous contacter. Votre site est votre première impression : il doit présenter votre activité, inspirer confiance et donner envie de vous écrire.",
  stats: [
    { value: 90, text: "des consommateurs ont utilisé internet pour trouver un professionnel près de chez eux dans l'année.", source: "BrightLocal, Local Consumer Review Survey 2019" },
    { value: 76, text: "des personnes qui cherchent un professionnel à proximité sur leur smartphone s'y rendent dans la journée.", source: "Think with Google" },
    { value: 50, text: "des consommateurs vont sur le site d'un professionnel après avoir lu un avis positif.", source: "BrightLocal, Local Consumer Review Survey 2018" },
  ],
  realisations: {
    title: "Des sites aussi uniques que votre activité",
    rows: [
      {
        layout: "pair",
        images: [
          { src: "LP/artisan/realisation-1.png", alt: "Site d'une boulangerie artisanale affiché sur smartphone" },
          { src: "LP/restaurant/realisation-2.png", alt: "Site de restaurant affiché sur ordinateur portable" },
        ],
      },
      {
        layout: "full",
        images: [{ src: "LP/artisan/realisation-3.png", alt: "Site de la créatrice textile Remembraance affiché sur ordinateur portable", position: "object-[center_62%]" }],
      },
    ],
  },
  specialites: [
    {
      title: "Pensé pour le mobile",
      text: "Vos clients vous découvrent depuis leur téléphone. Services, coordonnées et horaires s'affichent en un coup d'œil, sur tous les écrans.",
      icon: { src: "icon-desktop.svg", size: 24 },
      area: SPECIALITE_AREAS.topLeft,
    },
    {
      title: "Contact & demandes",
      text: "Un formulaire clair et un bouton d'appel sur chaque page : les demandes arrivent directement dans votre boîte mail, même le week-end.",
      icon: { src: "icon-map.svg", size: 35 },
      area: SPECIALITE_AREAS.bottomLeft,
    },
    {
      title: "Un design qui vous ressemble",
      text: "Pas de thème générique : on part de votre activité, de vos clients et de votre identité pour concevoir un site qu'on ne confond avec aucun autre.",
      area: SPECIALITE_AREAS.center,
    },
    {
      title: "Modifiable sans coder",
      text: "Nouveau service, actualité, congés : vous mettez votre site à jour vous-même, en quelques clics, sans dépendre de personne.",
      icon: { src: "icon-puzzle.svg", size: 30 },
      area: SPECIALITE_AREAS.topRight,
    },
    {
      title: "Visible sur Google & les IA",
      text: "Référencement de base, fiche Google soignée, site rapide : vous ressortez quand on cherche votre métier, sur Google comme sur ChatGPT.",
      icon: { src: "icon-rocket.svg", size: 28 },
      area: SPECIALITE_AREAS.bottomRight,
    },
  ],
  formules: {
    title: "Choisissez votre formule, on s'occupe du reste",
    items: [
      {
        offerId: "express-identite",
        name: "Identité graphique",
        price: "1 000 €",
        text: "Une identité claire et cohérente, déclinée sur tous les supports de votre activité.",
        items: ["Logo et charte graphique", "Cartes de visite", "Papeterie et documents", "Visuels réseaux sociaux", "Livrée en 7 jours ouvrés"],
      },
      {
        offerId: "express-pack",
        name: "Pack complet",
        price: "2 000 €",
        text: "L'identité et le site livrés ensemble : votre activité en ligne en 7 jours ouvrés.",
        items: ["Logo et mini-charte", "Site vitrine sur mesure", "Formulaire de contact", "Optimisé mobile et Google", "En ligne en 7 jours ouvrés"],
        featured: true,
      },
      {
        offerId: "express-site",
        name: "Site web",
        price: "1 500 €",
        text: "Un site sur mesure pour une activité qui a déjà son identité et veut plus de clients.",
        items: ["Maquettes sur mesure", "Site rapide et responsive", "Contenus modifiables", "Référencement de base", "Prise en main incluse", "En ligne en 7 jours ouvrés"],
      },
    ],
  },
  avisTitle: ["Les avis", "de nos clients"],
  etapes: {
    title: "De la commande à la mise en ligne en 7 jours",
    items: [
      {
        title: "L'appel découverte",
        text: "30 minutes pour comprendre votre activité, vos clients et vos objectifs. On repart avec tout ce qu'il faut pour se mettre au travail.",
      },
      {
        title: "La maquette",
        text: "On conçoit votre identité et votre site, puis on vous présente la maquette. Vos retours sont intégrés avant les finitions.",
      },
      {
        title: "La mise en ligne",
        text: "Votre site est en ligne, référencé et prêt à recevoir ses premières demandes. On vous montre comment le faire vivre vous-même.",
      },
    ],
  },
  commander: {
    title: "Votre site internet prêt en 7 jours",
    text: "Parlez-nous de votre activité : on vous rappelle pour un appel découverte de 30 minutes, gratuit et sans engagement.",
  },
};

// Landings Boulogne-Billancourt et Paris : la landing « site en 7 jours », recentrée sur la ville. Le studio n'y a pas
// d'adresse (siège à La Baule-Escoublac) : la page vise les entreprises de la ville sans affirmer d'adresse sur place.
// `short` : le nom courant de la ville dans les phrases (« à Boulogne »)
const expressVille = ({ name, short, slug }: { name: string; short: string; slug: string }): MetierContent => ({
  ...express,
  whatsappLabel: `offre site internet à ${name}`,
  form: { ...express.form, slug: `site-7-jours-${slug}` },
  hero: { ...express.hero, title: `Création de site internet à ${name} en 7 jours` },
  constat: `À ${short} comme ailleurs, vos clients vous cherchent sur leur téléphone avant de vous contacter. Votre site est votre première impression : il doit présenter votre activité, inspirer confiance et donner envie de vous appeler.`,
  specialites: express.specialites.map((item) =>
    item.title === "Visible sur Google & les IA"
      ? { ...item, text: `Référencement local, fiche Google soignée, site rapide : vous sortez quand on cherche votre métier à ${short}, sur Google comme sur ChatGPT.` }
      : item,
  ),
  commander: {
    title: `Votre site à ${name} prêt en 7 jours`,
    text: `Parlez-nous de votre activité à ${short} : on vous rappelle pour un appel découverte de 30 minutes, gratuit et sans engagement.`,
  },
});

export const boulogne = expressVille({ name: "Boulogne-Billancourt", short: "Boulogne", slug: "boulogne-billancourt" });
export const paris = expressVille({ name: "Paris", short: "Paris", slug: "paris" });

// Landing refonte : l'offre Refresh (src/data/offerPages.ts) au centre, encadrée du suivi mensuel et du pack complet.
// Prix, délais et prestations repris des offres, rien de plus.
export const refonte: MetierContent = {
  ...express,
  whatsappLabel: "offre de refonte de site internet",
  form: {
    slug: "refonte-site-internet",
    offerId: "refonte",
    secondField: { label: "Votre site actuel", placeholder: "https://votresite.fr", key: "website" },
  },
  hero: { ...express.hero, title: "La refonte de votre site internet en 7 jours" },
  constat: "Un site daté fait fuir avant même le premier appel. Lent, mal affiché sur mobile ou loin de ce que vous faites aujourd'hui, il doit refléter votre activité actuelle et donner envie de vous contacter.",
  stats: [
    { value: 53, text: "des visites sur mobile sont abandonnées quand une page met plus de 3 secondes à charger.", source: "Google, The Need for Mobile Speed, 2016" },
    { value: 61, text: "des internautes quittent un site mobile pour un autre s'ils n'y trouvent pas vite ce qu'ils cherchent.", source: "Google, What Users Want Most From Mobile Sites Today, 2012" },
    { value: 46, text: "des internautes jugent la crédibilité d'un site en partie sur son design.", source: "Stanford Web Credibility Project, 2002" },
  ],
  specialites: [
    {
      title: "Pensé pour le mobile",
      text: "Plus de zoom ni de texte coupé : votre site s'affiche correctement sur téléphone et tablette, là où vos clients vous découvrent.",
      icon: { src: "icon-desktop.svg", size: 24 },
      area: SPECIALITE_AREAS.topLeft,
    },
    {
      title: "Référencement conservé",
      text: "Chaque ancienne adresse est redirigée vers sa nouvelle page : Google retrouve vos contenus et vous conservez votre référencement.",
      icon: { src: "icon-map.svg", size: 35 },
      area: SPECIALITE_AREAS.bottomLeft,
    },
    {
      title: "Une image à jour",
      text: "Votre activité a évolué, votre site aussi : logo modernisé, charte révisée et nouveau design, sans perdre ce qui vous rend reconnaissable.",
      area: SPECIALITE_AREAS.center,
    },
    {
      title: "Modifiable sans coder",
      text: "Nouveau service, actualité, congés : vous mettez votre site à jour vous-même, en quelques clics, sans dépendre de personne.",
      icon: { src: "icon-puzzle.svg", size: 30 },
      area: SPECIALITE_AREAS.topRight,
    },
    {
      title: "Visible sur Google & les IA",
      text: "Site rapide, structure claire, fiche Google soignée : vous ressortez quand on cherche votre métier, sur Google comme sur ChatGPT.",
      icon: { src: "icon-rocket.svg", size: 28 },
      area: SPECIALITE_AREAS.bottomRight,
    },
  ],
  formules: {
    title: "Choisissez votre formule, on remet votre site à neuf",
    items: [
      {
        offerId: "presence",
        name: "Suivi mensuel",
        price: "350 € / mois",
        text: "Votre site tient encore la route mais personne ne s'en occupe : on le maintient et on travaille votre visibilité chaque mois.",
        items: ["Mises à jour et sauvegarde mensuelles", "Surveillance sécurité et disponibilité", "Fiche Google Business Profile optimisée", "Suivi du référencement local", "Jusqu'à 1 h de modifications par mois", "Sans engagement"],
      },
      {
        offerId: "refonte",
        name: "Refonte du site",
        price: "1 500 €",
        text: "Votre site a pris un coup de vieux : on modernise votre image et on refait votre site, sans perdre votre référencement.",
        items: ["Audit rapide de l'existant", "Logo modernisé et charte révisée", "Nouveau design sur mesure", "Adapté au mobile et à la tablette", "Anciens liens redirigés", "En ligne en 7 jours ouvrés"],
        featured: true,
      },
      {
        offerId: "express-pack",
        name: "Nouveau départ",
        price: "2 000 €",
        text: "Nouveau nom, nouvelle cible, nouvelle activité : on repart de zéro avec une identité et un site neufs.",
        items: ["Logo et mini-charte", "Site vitrine sur mesure", "Formulaire de contact", "Optimisé mobile et Google", "En ligne en 7 jours ouvrés"],
      },
    ],
  },
  etapes: {
    title: "De l'ancien site au nouveau en 7 jours",
    items: [
      {
        title: "L'appel découverte",
        text: "30 minutes pour faire le tour de votre site actuel et de vos objectifs : ce qui freine, ce qu'il faut garder, ce que vous attendez de la refonte.",
      },
      {
        title: "La maquette",
        text: "On modernise votre identité et on repense votre site, puis on vous présente la maquette. Vos retours sont intégrés avant les finitions.",
      },
      {
        title: "La mise en ligne",
        text: "Préparé à part, le nouveau site remplace l'ancien une fois validé. Vos anciens liens sont redirigés et on vous montre comment le faire vivre vous-même.",
      },
    ],
  },
  commander: {
    title: "Votre nouveau site en ligne en 7 jours",
    text: "Donnez-nous l'adresse de votre site actuel : on vous rappelle pour un appel découverte de 30 minutes, gratuit et sans engagement.",
  },
};

// Landing de l'outil d'analyse gratuite (/analyse-site-internet-gratuite) : le champ d'analyse remplace les boutons du hero,
// le bilan s'affiche sous le hero (src/components/analyse). Formules de la refonte : chaque recommandation du bilan renvoie
// à l'une d'elles. Chiffres vérifiés à la source le 08/12/2026.
export const analyse: MetierContent = {
  ...refonte,
  whatsappLabel: "analyse gratuite de site internet",
  form: {
    slug: "analyse-site",
    offerId: "refonte",
    secondField: { label: "Votre site actuel", placeholder: "https://votresite.fr", key: "website" },
  },
  hero: { title: "Analyse gratuite de votre site internet", image: "LP/restaurant/realisation-1.png", alt: "Site internet affiché sur un smartphone" },
  badges: [
    [
      { label: "Gratuit", dot: "bg-[#f70046]", icon: "price" },
      { label: "Design, vitesse, Google", dot: "bg-[#30041b]", icon: "ai" },
      { label: "Moins de 2 minutes", dot: "bg-[#b50f66]", icon: "time" },
    ],
    [{ label: "Conseils concrets", dot: "bg-[#f70046]", icon: "quote" }],
  ],
  constat: "Un site peut être en ligne et ne rien rapporter : daté, trop lent sur téléphone, introuvable sur Google ou sans moyen simple de vous contacter. Le bilan vous dit lequel de ces freins touche le vôtre, en clair.",
  stats: [
    { value: 53, prefix: "", text: "des visites sur mobile risquent d'être abandonnées quand une page met plus de 3 secondes à charger.", source: "Google, The Need for Mobile Speed, 2016" },
    { value: 43, prefix: "", text: "des sites seulement ont de bons Core Web Vitals sur mobile, les signaux de vitesse de Google.", source: "HTTP Archive, Web Almanac 2024" },
    { value: 29, prefix: "", text: "des sites seulement ont un contraste suffisant entre leurs textes et leur fond, sur mobile.", source: "HTTP Archive, Web Almanac 2024 (test Lighthouse)" },
  ],
  formules: {
    ...refonte.formules,
    title: "Le bilan pointe un frein ? Voici la formule qui le règle",
  },
  etapes: {
    title: "Du bilan à un site qui vous fait appeler",
    items: [
      {
        title: "L'analyse",
        text: "Vous lancez l'analyse ici, gratuitement : design, vitesse sur mobile, visibilité sur Google, confort de lecture et prise de contact.",
      },
      {
        title: "L'appel découverte",
        text: "30 minutes, gratuites et sans engagement, pour reprendre le bilan ensemble : ce qui freine, ce qui compte pour vos clients, ce qu'il faut garder.",
      },
      {
        title: "Les corrections",
        text: "Refonte en 7 jours ouvrés, ou suivi mensuel si votre site tient la route : on règle les points du bilan et on vous montre le résultat.",
      },
    ],
  },
  commander: {
    title: "Parlons de votre bilan",
    text: "Laissez vos coordonnées : on vous rappelle pour un appel découverte de 30 minutes, gratuit et sans engagement, et on reprend le bilan avec vous.",
  },
};

// Landing locale : la landing artisan, recentrée sur la ville (titre, constat, spécialités, formulaire suivi par ville)
export const villeLanding = (ville: Ville): MetierContent => {
  // Exemple de recherche métier de la ville (« plombier Saint-Nazaire »), à défaut une recherche générique
  const exemple = ville.requetes.find((r) => !/^(création|agence|site)/.test(r)) ?? `artisan ${ville.name}`;
  return {
    ...artisan,
    whatsappLabel: `offre site internet ${ville.in}`,
    form: { ...artisan.form, slug: `artisan-${ville.slug}` },
    hero: { ...artisan.hero, title: `Création de site internet ${ville.in} en 7 jours` },
    constat: `${ville.in.charAt(0).toUpperCase()}${ville.in.slice(1)} comme ailleurs, on cherche son artisan sur son téléphone avant de décrocher. Votre site est votre vitrine : il doit montrer votre travail, inspirer confiance et faire appeler.`,
    specialites: artisan.specialites.map((item) =>
      item.title === "Visible sur Google & les IA"
        ? { ...item, text: `Référencement local, fiche Google soignée, site rapide : vous sortez quand on tape « ${exemple} », sur Google comme sur ChatGPT.` }
        : item,
    ),
    commander: {
      title: `Votre site ${ville.in} prêt en 7 jours`,
      text: `Parlez-nous de votre activité ${ville.in} : on vous rappelle pour un appel découverte de 30 minutes, gratuit et sans engagement.`,
    },
  };
};
