import type { Metadata } from "next";
import CreationSiteInternetClient from "./CreationSiteInternetClient";
import RelatedLinks from "@/components/seo/RelatedLinks";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { relatedLinkGroups } from "@/components/seo/relatedLinksData";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Création de site internet : vitrine, SEO & design",
  description: "Création de site internet professionnel : stratégie, UX/UI, développement, SEO technique et contenus pensés pour convertir vos visiteurs en demandes qualifiées.",
  keywords: [
    "création site internet",
    "développement site web",
    "webdesign",
    "site web sur mesure",
    "création site vitrine",
    "site e-commerce",
    "développement web React",
    "agence Next.js",
    "refonte site internet",
    "site web responsive",
    "UX design"
  ],
  openGraph: {
    title: "Création de site internet professionnel - Artichaud Studio",
    description: "Sites vitrines, e-commerce et applications web pensés pour votre image, votre visibilité Google et vos conversions.",
    url: `${SITE_URL}/services/creation-site-internet`,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Création de site internet sur mesure - Artichaud Studio"
      }
    ],
    locale: "fr_FR",
    type: "website"
  },
  alternates: {
    canonical: `${SITE_URL}/services/creation-site-internet`
  }
};

export default function CreationSiteInternetPage() {
  return (
    <>
      <ServiceJsonLd
        path="/services/creation-site-internet"
        name="Création de site internet"
        serviceType="Création de site internet"
        description="Sites vitrines, e-commerce et applications web sur mesure : stratégie, UX/UI, développement, SEO technique et contenus pensés pour convertir."
      />
      <CreationSiteInternetClient />
      <RelatedLinks
        title="Relier la création du site aux bonnes décisions"
        links={relatedLinkGroups.serviceWeb}
      />
    </>
  );
}
