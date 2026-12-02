// Pages du site. Dans l'export statique (aperçu en ligne), les liens sont relatifs (« ./la-carte.html ») car l'aperçu est
// servi dans un sous-dossier ; sur Vercel, ce sont des routes classiques (« /la-carte »).
const STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

export const PAGES = {
  accueil: "",
  carte: "la-carte",
  esprit: "l-esprit-fuego",
  privatisation: "privatisation",
  reservation: "reservation",
  contact: "contact",
} as const;

export type Page = keyof typeof PAGES;

/** Lien vers une page (avec ancre éventuelle, ex. « #formulaire »). */
export const pageHref = (page: Page, hash = "") => {
  const slug = PAGES[page];
  return STATIC ? `./${slug || "index"}.html${hash}` : `/${slug}${hash}`;
};

/** Chemin canonique (sitemap, metadata). */
export const pagePath = (page: Page) => `/${PAGES[page]}`;
