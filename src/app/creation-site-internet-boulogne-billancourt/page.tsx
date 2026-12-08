import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import MetierLanding from "@/components/landing/MetierLanding";
import LandingSeo from "@/components/landing/LandingSeo";
import { boulogneSeo } from "@/components/landing/landingSeoContent";
import { boulogne } from "@/components/landing/metiers";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Création site internet Boulogne-Billancourt (92)",
  description: "Site sur mesure pour les entreprises de Boulogne-Billancourt et du 92 : prix fixe dès 1 500 €, en ligne en 7 jours. Studio web à distance, devis gratuit.",
  keywords: [
    "création site internet Boulogne-Billancourt",
    "agence web Boulogne-Billancourt",
    "site vitrine Boulogne-Billancourt",
    "création site vitrine 92",
    "création site WordPress Boulogne-Billancourt",
    "webdesigner Boulogne-Billancourt",
    "création site Webflow Boulogne"
  ],
  alternates: {
    canonical: `${SITE_URL}/creation-site-internet-boulogne-billancourt`,
  },
  openGraph: {
    title: "Création de site internet Boulogne-Billancourt | Artichaud Studio",
    description: "Site sur mesure pour les entreprises de Boulogne-Billancourt et du 92 : prix fixe dès 1 500 €, en ligne en 7 jours ouvrés.",
    url: `${SITE_URL}/creation-site-internet-boulogne-billancourt`,
    siteName: "Artichaud Studio",
    locale: "fr_FR",
    type: "website",
    // Image OG générée dynamiquement par opengraph-image.tsx dans ce dossier.
  },
};

// Le studio n'est plus à Boulogne (siège à La Baule-Escoublac) : un Service avec la ville en zone desservie,
// rattaché à l'organisation de JsonLD.tsx, plutôt qu'un LocalBusiness avec une adresse sur place.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/creation-site-internet-boulogne-billancourt#service`,
  "name": "Création de site internet à Boulogne-Billancourt",
  "serviceType": "Création de site internet",
  "description": "Site internet sur mesure pour les TPE, PME et indépendants de Boulogne-Billancourt et du 92, à prix fixe et en ligne en 7 jours ouvrés. Studio web à distance.",
  "url": `${SITE_URL}/creation-site-internet-boulogne-billancourt`,
  "provider": { "@id": `${SITE_URL}/#organization`, "name": SITE_NAME },
  "areaServed": [
    { "@type": "City", "name": "Boulogne-Billancourt" },
    { "@type": "AdministrativeArea", "name": "Hauts-de-Seine" }
  ],
  "availableLanguage": "fr",
  "offers": [
    { "@type": "Offer", "name": "Site web", "price": "1500", "priceCurrency": "EUR" },
    { "@type": "Offer", "name": "Pack complet (identité et site)", "price": "2000", "priceCurrency": "EUR" },
    { "@type": "Offer", "name": "Identité graphique", "price": "1000", "priceCurrency": "EUR" }
  ]
};

// Note SEO : pas de schema FAQPage émis — restreint par Google aux sites
// gouvernementaux/santé depuis août 2023, aucun rich snippet possible ici.
// La FAQ visible est dans landingSeoContent.ts.

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": SITE_URL },
    { "@type": "ListItem", "position": 2, "name": "Création site Boulogne-Billancourt", "item": `${SITE_URL}/creation-site-internet-boulogne-billancourt` }
  ]
}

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
      <MetierLanding content={boulogne}>
        <LandingSeo blocks={boulogneSeo} />
      </MetierLanding>
    </div>
  );
}
