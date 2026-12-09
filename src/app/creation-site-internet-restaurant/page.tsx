import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import MetierLanding from "@/components/landing/MetierLanding";
import LandingSeo from "@/components/landing/LandingSeo";
import { restaurantSeo } from "@/components/landing/landingSeoContent";
import { restaurant } from "@/components/landing/metiers";
import BreadcrumbsJsonLd from "@/components/seo/BreadcrumbsJsonLd";
import { OG_IMAGE_URL, SITE_NAME, SITE_URL, pageTitle } from "@/lib/seo";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-dm-sans", display: "swap" });

const url = `${SITE_URL}/creation-site-internet-restaurant`;
const title = "Création de site internet pour restaurant, prêt en 7 jours";
const description = "Le site de votre restaurant prêt en 7 jours : design sur mesure, menu en ligne et visibilité sur Google et les IA. Artichaud Studio, partout en France.";

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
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

export default function RestaurantPage() {
  return (
    <div className={dmSans.variable}>
      <BreadcrumbsJsonLd
        items={[
          { name: "Accueil", url: SITE_URL },
          { name: "Création de site internet pour restaurant", url },
        ]}
      />
      <MetierLanding content={restaurant}>
        <LandingSeo blocks={restaurantSeo} />
      </MetierLanding>
    </div>
  );
}
