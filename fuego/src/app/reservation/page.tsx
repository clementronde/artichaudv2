import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import PageHero from "@/components/PageHero";
import Booking from "@/components/Booking";
import { HOURS, SITE } from "@/lib/site";
import { pageHref, pagePath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Réserver une table — Fuego, Paris 11e",
  description:
    "Réservez votre table chez Fuego, restaurant au feu de bois à Paris 11e : brunch le week-end, déjeuner et dîner, de 1 à 8 convives. Pour un groupe, demandez une privatisation.",
  alternates: { canonical: pagePath("reservation") },
};

export default function Reservation() {
  return (
    <SitePage>
      <PageHero
        label="Réservation"
        title={
          <>
            Réserver
            <br />
            une table
          </>
        }
        intro={
          <>
            Brunch le week-end, déjeuner et dîner tous les jours, de 1 à 8 convives. Pour un groupe, pensez à la{" "}
            <a href={pageHref("privatisation")} className="underline">
              privatisation
            </a>
            .
          </>
        }
        image={{ src: "/images/pages/reservation.jpg", alt: "Une table dressée chez Fuego, roulé Beyti servi sur une planche" }}
      />

      <section id="reserver" className="w-full scroll-mt-28" aria-label="Réserver en ligne">
        <div className="container-site">
          <Booking />
        </div>
      </section>

      {/* Horaires et accès */}
      <section className="w-full bg-blue" aria-labelledby="infos-titre">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-[minmax(0,459fr)_minmax(0,925fr)] lg:gap-x-2 lg:py-[110px]">
          <div className="flex flex-col gap-4">
            <p data-fade className="label">
              Bon à savoir
            </p>
            <h2 id="infos-titre" data-split className="title-xl">
              Horaires et accès
            </h2>
          </div>
          <div className="grid gap-12 md:grid-cols-2">
            <dl data-stagger className="flex flex-col">
              {HOURS.map((h) => (
                <div key={h.label} className="flex justify-between gap-6 border-t border-charbon/30 py-4 font-mono text-[15px] uppercase leading-[24px] last:border-b">
                  <dt className="font-bold">{h.label}</dt>
                  <dd>
                    {h.opens} - {h.closes}
                  </dd>
                </div>
              ))}
            </dl>
            <div data-fade className="flex flex-col gap-5 font-mono text-[15px] leading-[24px]">
              <p className="uppercase">
                {SITE.address.street}
                <br />
                {SITE.address.postalCode} {SITE.address.city}
              </p>
              <p className="font-light">
                Une table vous est gardée 15 minutes après l&apos;heure prévue. En cas d&apos;empêchement, merci de nous prévenir
                au plus tôt au{" "}
                <a href={SITE.phoneHref} className="underline">
                  {SITE.phoneDisplay}
                </a>
                .
              </p>
              <a href={pageHref("contact")} className="link-figma self-start">
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
