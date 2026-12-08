import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import AnalyseLanding from "@/components/analyse/AnalyseLanding";
import LandingSeo from "@/components/landing/LandingSeo";
import { analyseSeo } from "@/components/landing/landingSeoContent";
import BreadcrumbsJsonLd from "@/components/seo/BreadcrumbsJsonLd";
import { OG_IMAGE_URL, SITE_NAME, SITE_URL, pageTitle } from "@/lib/seo";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-dm-sans", display: "swap" });

const url = `${SITE_URL}/analyse-site-internet-gratuite`;
const title = "Analyse gratuite de site internet : design, vitesse, SEO";
const description = "Analysez gratuitement votre site : design, vitesse sur mobile, visibilité sur Google, liens cassés et prise de contact. Un bilan en français clair et des conseils concrets.";

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  keywords: [
    "analyse site internet gratuite",
    "audit site internet gratuit",
    "test site web",
    "test vitesse site internet",
    "audit seo gratuit",
    "analyser son site",
  ],
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: SITE_NAME,
    locale: "fr_FR",
    type: "website",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: title }],
  },
};

// Outil gratuit rattaché à l'organisation de JsonLD.tsx
const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${url}#outil`,
  name: "Analyse gratuite de site internet",
  url,
  description: "Bilan gratuit d'un site internet : avis sur le design, vitesse sur mobile (Google PageSpeed Insights), visibilité sur Google, confort de lecture sur mobile, liens et prise de contact, avec des recommandations classées par priorité.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Navigateur web",
  inLanguage: "fr",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  provider: { "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
};

export default function AnalyseSitePage() {
  return (
    <div className={dmSans.variable}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <BreadcrumbsJsonLd
        items={[
          { name: "Accueil", url: SITE_URL },
          { name: "Analyse gratuite de site internet", url },
        ]}
      />
      <AnalyseLanding>
        <LandingSeo blocks={analyseSeo} />
      </AnalyseLanding>
    </div>
  );
}
