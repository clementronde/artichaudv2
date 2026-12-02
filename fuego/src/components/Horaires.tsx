import Image from "next/image";
import { HOURS, SITE } from "@/lib/site";

const PHOTO_ACCUEIL = {
  src: "/images/cuisine-comptoir.jpg",
  alt: "Le comptoir de la cuisine ouverte de Fuego, suspensions en cuivre et bocaux d'épices",
  position: "50% 100%",
};

/**
 * Photo en fond sur toute la section et ticket bordeaux des horaires posé par-dessus, à toutes les largeurs (en mobile, la photo
 * déborde autour du ticket) ; l'identifiant et la photo changent selon la page.
 */
export default function Horaires({ id = "reserver", image = PHOTO_ACCUEIL }: { id?: string; image?: { src: string; alt: string; position?: string } }) {
  return (
    <section id={id} className="relative w-full scroll-mt-10 py-16 sm:py-20 md:py-24 lg:h-[789px] lg:py-0" aria-labelledby={`${id}-titre`}>
      <div data-scale-in className="absolute inset-0 overflow-hidden">
        <Image loading="eager" src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" style={image.position ? { objectPosition: image.position } : undefined} />
      </div>

      <div className="container-site relative lg:h-full">
        <div
          data-panel
          className="relative mx-auto max-w-[459px] border-[0.5px] border-cream bg-burgundy px-6 py-12 text-cream sm:px-[53.5px] md:mr-0 lg:absolute lg:right-[60px] lg:top-[59.3px] lg:h-[669px] lg:w-[459px] lg:max-w-none lg:py-0"
        >
          <h2 id={`${id}-titre`} className="sr-only">
            Horaires, adresse et réservation
          </h2>
          <div className="mx-auto flex max-w-[351px] flex-col items-center gap-10 lg:absolute lg:left-[53.5px] lg:top-[76.5px] lg:h-[516px] lg:w-[351px] lg:justify-between lg:gap-0">
            <dl className="flex w-full flex-col gap-[18px] text-[16px] uppercase leading-[28px] sm:text-[18px]">
              {HOURS.map((h) => (
                <div key={h.label} data-row className="flex items-center justify-between gap-4 whitespace-nowrap">
                  <dt className="font-bold">{h.label}</dt>
                  <dd className="font-normal">
                    {h.opens} - {h.closes}
                  </dd>
                </div>
              ))}
            </dl>
            <Image loading="eager" data-line src="/images/filet.svg" alt="" width={351} height={0.5} className="block h-[0.5px] w-full" />
            <div data-item className="flex w-[230px] flex-col items-center gap-[18px] text-center text-[16px] uppercase leading-[28px] sm:text-[18px]">
              <h3 className="w-full font-bold">Adresse</h3>
              <p className="w-full font-normal">
                {SITE.address.street} {SITE.address.postalCode} {SITE.address.city}
              </p>
            </div>
            <Image loading="eager" data-line src="/images/filet.svg" alt="" width={351} height={0.5} className="block h-[0.5px] w-full" />
            <div data-item className="flex w-[230px] flex-col items-center gap-[18px] text-center text-[16px] uppercase leading-[28px] sm:text-[18px]">
              <h3 className="w-full font-bold">Contact</h3>
              <div className="flex w-full flex-col gap-[10px] font-normal">
                <a href={`mailto:${SITE.email}`} className="link-underline mx-auto">
                  {SITE.email}
                </a>
                <a href={SITE.phoneHref} className="link-underline mx-auto">
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
