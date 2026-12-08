import BreadcrumbsJsonLd from "@/components/seo/BreadcrumbsJsonLd"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

interface ServiceJsonLdProps {
  path: string
  name: string
  serviceType: string
  description: string
}

// Service rattaché à l'organisation (@id de JsonLD.tsx) + fil d'Ariane Accueil > Services > page
export default function ServiceJsonLd({ path, name, serviceType, description }: ServiceJsonLdProps) {
  const url = `${SITE_URL}${path}`
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
    areaServed: { "@type": "Country", name: "France" },
    availableLanguage: "fr",
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbsJsonLd
        items={[
          { name: "Accueil", url: SITE_URL },
          { name: "Services", url: `${SITE_URL}/services` },
          { name, url },
        ]}
      />
    </>
  )
}
