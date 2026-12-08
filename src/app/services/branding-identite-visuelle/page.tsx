import type { Metadata } from "next";
import BrandingIdentiteVisuelleClient from "./BrandingIdentiteVisuelleClient";
import RelatedLinks from "@/components/seo/RelatedLinks";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { relatedLinkGroups } from "@/components/seo/relatedLinksData";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Agence branding & identité visuelle | Artichaud Studio"
  },
  description: "Création d'identité visuelle et branding. Logo, charte graphique, stratégie de marque. Artichaud Studio, votre agence de design pour une marque forte et mémorable.",
  keywords: [
    "agence branding",
    "identité visuelle Île-de-France",
    "création logo",
    "charte graphique",
    "design de marque",
    "agence branding remote",
    "identité de marque",
    "stratégie de marque",
    "refonte logo",
    "brand identity",
    "design system",
    "agence design"
  ],
  openGraph: {
    title: "Agence Branding & Identité Visuelle — Artichaud Studio",
    description: "Création d'identités visuelles fortes et mémorables. Logo, charte graphique, stratégie de marque. Démarquez-vous avec une identité unique.",
    url: `${SITE_URL}/services/branding-identite-visuelle`,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Agence Branding & Identité Visuelle - Artichaud Studio"
      }
    ],
    locale: "fr_FR",
    type: "website"
  },
  alternates: {
    canonical: `${SITE_URL}/services/branding-identite-visuelle`
  }
};

export default function BrandingIdentiteVisuellePage() {
  return (
    <>
      <ServiceJsonLd
        path="/services/branding-identite-visuelle"
        name="Branding et identité visuelle"
        serviceType="Branding"
        description="Création d'identité visuelle : logo, charte graphique, typographies et stratégie de marque."
      />
      <BrandingIdentiteVisuelleClient />
      <RelatedLinks
        title="Faire vivre l’identité sur tous les supports"
        links={relatedLinkGroups.serviceBranding}
      />
    </>
  );
}
