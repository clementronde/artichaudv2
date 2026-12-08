import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import MetierLanding from "@/components/landing/MetierLanding";
import LandingSeo from "@/components/landing/LandingSeo";
import { parisSeo } from "@/components/landing/landingSeoContent";
import { paris } from "@/components/landing/metiers";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Création site internet Paris en 7 jours",
  description: "Site sur mesure pour les entreprises de Paris et d'Île-de-France : prix fixe dès 1 500 €, en ligne en 7 jours. Studio web à distance, devis gratuit.",
  keywords: [
    "création site internet Paris",
    "agence création site web Paris",
    "création site vitrine Paris",
    "agence web Paris",
    "création site internet Île-de-France",
    "site vitrine WordPress Paris",
    "site vitrine Webflow Paris"
  ],
  alternates: {
    canonical: `${SITE_URL}/creation-site-internet-paris`,
  },
  openGraph: {
    title: "Création de site internet à Paris | Artichaud Studio",
    description: "Site sur mesure pour les entreprises de Paris et d'Île-de-France : prix fixe dès 1 500 €, en ligne en 7 jours ouvrés.",
    url: `${SITE_URL}/creation-site-internet-paris`,
    siteName: "Artichaud Studio",
    locale: "fr_FR",
    type: "website",
    // Image OG générée dynamiquement par opengraph-image.tsx dans ce dossier.
  },
};

// Le studio n'a pas d'adresse à Paris (siège à La Baule-Escoublac) : un Service avec la ville en zone desservie,
// rattaché à l'organisation de JsonLD.tsx, plutôt qu'un LocalBusiness.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/creation-site-internet-paris#service`,
  "name": "Création de site internet à Paris",
  "serviceType": "Création de site internet",
  "description": "Site internet sur mesure pour les TPE, PME et indépendants de Paris et d'Île-de-France, à prix fixe et en ligne en 7 jours ouvrés. Studio web à distance.",
  "url": `${SITE_URL}/creation-site-internet-paris`,
  "provider": { "@id": `${SITE_URL}/#organization`, "name": SITE_NAME },
  "areaServed": [
    { "@type": "City", "name": "Paris" },
    { "@type": "AdministrativeArea", "name": "Île-de-France" }
  ],
  "availableLanguage": "fr",
  "offers": [
    { "@type": "Offer", "name": "Site web", "price": "1500", "priceCurrency": "EUR" },
    { "@type": "Offer", "name": "Pack complet (identité et site)", "price": "2000", "priceCurrency": "EUR" },
    { "@type": "Offer", "name": "Identité graphique", "price": "1000", "priceCurrency": "EUR" }
  ]
};

// Note SEO : pas de schema FAQPage (rich snippet réservé par Google aux sites gouvernementaux et de santé depuis 2023)

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": SITE_URL },
    { "@type": "ListItem", "position": 2, "name": "Création site Paris", "item": `${SITE_URL}/creation-site-internet-paris` }
  ]
};

// Landing de conversion (même gabarit que les landings métier et villes) : formulaire, formules et rappel
export default function Page() {
  return (
    <div className={dmSans.variable}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <MetierLanding content={paris}>
        <LandingSeo blocks={parisSeo} />
      </MetierLanding>
    </div>
  );
}
