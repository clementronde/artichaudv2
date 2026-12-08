import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import MetierLanding from "@/components/landing/MetierLanding";
import LandingSeo from "@/components/landing/LandingSeo";
import { refonteSeo } from "@/components/landing/landingSeoContent";
import { refonte } from "@/components/landing/metiers";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Refonte de site internet sans perdre votre SEO",
  description: "Site daté, lent ou mal affiché sur mobile ? Refonte complète en 7 jours ouvrés pour 1 500 € : nouveau design, identité modernisée, référencement conservé.",
  keywords: [
    "refonte site internet",
    "refonte site vitrine",
    "refonte site WordPress",
    "agence refonte site web",
    "moderniser site internet",
    "migration Wix vers Webflow",
    "migration site web"
  ],
  alternates: {
    canonical: `${SITE_URL}/refonte-site-internet`,
  },
  openGraph: {
    title: "Refonte de site internet en 7 jours | Artichaud Studio",
    description: "Nouveau design, identité modernisée et référencement conservé : votre site refait en 7 jours ouvrés pour 1 500 €.",
    url: `${SITE_URL}/refonte-site-internet`,
    siteName: "Artichaud Studio",
    locale: "fr_FR",
    type: "website",
    // Image OG générée dynamiquement par opengraph-image.tsx dans ce dossier.
  },
};

// Service rattaché à l'organisation de JsonLD.tsx, avec les prix des formules de la page
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/refonte-site-internet#service`,
  "name": "Refonte de site internet",
  "serviceType": "Refonte de site internet",
  "description": "Refonte de site vitrine en 7 jours ouvrés : audit de l'existant, identité modernisée, nouveau design, adaptation mobile et redirections pour conserver le référencement. Studio web à distance.",
  "url": `${SITE_URL}/refonte-site-internet`,
  "provider": { "@id": `${SITE_URL}/#organization`, "name": SITE_NAME },
  "areaServed": { "@type": "Country", "name": "France" },
  "availableLanguage": "fr",
  "offers": [
    { "@type": "Offer", "name": "Refonte du site", "price": "1500", "priceCurrency": "EUR" },
    { "@type": "Offer", "name": "Nouvelle identité et nouveau site", "price": "2000", "priceCurrency": "EUR" },
    {
      "@type": "Offer",
      "name": "Suivi mensuel (maintenance et référencement local)",
      "priceSpecification": { "@type": "UnitPriceSpecification", "price": "350", "priceCurrency": "EUR", "unitCode": "MON" }
    }
  ]
};

// Note SEO : pas de schema FAQPage (rich snippet réservé par Google aux sites gouvernementaux et de santé depuis 2023)

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": SITE_URL },
    { "@type": "ListItem", "position": 2, "name": "Refonte de site internet", "item": `${SITE_URL}/refonte-site-internet` }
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
      <MetierLanding content={refonte}>
        <LandingSeo blocks={refonteSeo} />
      </MetierLanding>
    </div>
  );
}
