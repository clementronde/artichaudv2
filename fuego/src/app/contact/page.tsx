import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import DemoForm from "@/components/DemoForm";
import { Checkbox, Field, SelectField, TextArea } from "@/components/forms";
import { HOURS, RESERVE_HREF, SITE } from "@/lib/site";
import { pagePath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact — Fuego, restaurant au feu de bois, Paris 11e",
  description: `Fuego, ${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}. Horaires, téléphone, e-mail et formulaire de contact du restaurant.`,
  alternates: { canonical: pagePath("contact") },
};

const ITINERAIRE = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Fuego ${SITE.address.street} ${SITE.address.postalCode} ${SITE.address.city}`)}`;

export default function Contact() {
  return (
    <SitePage>
      <PageHero
        label="Contact"
        title={
          <>
            Nous
            <br />
            trouver
          </>
        }
        intro="Une question, une réservation, une demande presse ou un partenariat : l'équipe vous répond au téléphone pendant les horaires d'ouverture, et par écrit sous 48 heures."
        image={{ src: "/images/pages/contact.jpg", alt: "La salle de Fuego dans la pénombre, vue depuis l'entrée" }}
      >
        <Button href={RESERVE_HREF}>Réserver une table</Button>
        <a href={ITINERAIRE} target="_blank" rel="noopener noreferrer" className="link-figma text-cream">
          Itinéraire
        </a>
      </PageHero>

      <section className="w-full" aria-label="Coordonnées et formulaire">
        <div className="container-site grid gap-16 lg:grid-cols-[minmax(0,459fr)_minmax(0,925fr)] lg:gap-x-2">
          {/* Coordonnées : NAP identique au footer et au JSON-LD */}
          <div className="flex flex-col gap-12 lg:sticky lg:top-[140px] lg:self-start">
            <div data-fade className="flex flex-col gap-4">
              <h2 className="label">Adresse</h2>
              <address className="font-serif text-[34px] uppercase not-italic leading-[1.1]">
                {SITE.address.street}
                <br />
                {SITE.address.postalCode} {SITE.address.city}
              </address>
              <a href={ITINERAIRE} target="_blank" rel="noopener noreferrer" className="link-figma self-start">
                Ouvrir dans Google Maps
              </a>
            </div>
            <div data-fade data-delay="0.1" className="flex flex-col gap-3 font-mono text-[16px] uppercase leading-[26px]">
              <h2 className="label">Téléphone et e-mail</h2>
              <a href={SITE.phoneHref} className="link-underline self-start">
                {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`} className="link-underline self-start">
                {SITE.email}
              </a>
            </div>
            <div data-fade data-delay="0.2" className="flex flex-col gap-3">
              <h2 className="label">Horaires</h2>
              <dl className="flex max-w-[400px] flex-col">
                {HOURS.map((h) => (
                  <div key={h.label} className="flex justify-between gap-6 border-t border-charbon/20 py-3 font-mono text-[15px] uppercase leading-[24px] last:border-b">
                    <dt className="font-bold">{h.label}</dt>
                    <dd>
                      {h.opens} - {h.closes}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-fade data-delay="0.3" className="flex gap-6 font-mono text-[16px] uppercase leading-[26px]">
              <a href={SITE.instagram} className="link-underline">
                Instagram
              </a>
              <a href={SITE.facebook} className="link-underline">
                Facebook
              </a>
            </div>
          </div>

          {/* Formulaire */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p data-fade className="label">
                Écrivez-nous
              </p>
              <h2 data-split className="title-xl">
                Un message pour l&apos;équipe
              </h2>
            </div>
            <div data-fade>
              <DemoForm id="form-contact" subject="Message depuis le site — Fuego" submitLabel="Envoyer le message" successTitle="votre message est prêt">
                <div className="grid gap-8 md:grid-cols-2">
                  <Field label="Prénom" id="prenom" required autoComplete="given-name" />
                  <Field label="Nom" id="nom" required autoComplete="family-name" />
                  <Field label="E-mail" id="email" type="email" required autoComplete="email" />
                  <Field label="Téléphone" id="telephone" type="tel" autoComplete="tel" pattern="\+?[0-9 .]{8,}" />
                </div>
                <SelectField label="Objet" id="objet" options={["Réservation", "Privatisation ou groupe", "Presse", "Recrutement", "Autre"]} />
                <TextArea label="Message" id="message" required rows={6} />
                <Checkbox id="consentement" required>
                  J&apos;accepte que mes coordonnées soient utilisées pour répondre à mon message.
                </Checkbox>
              </DemoForm>
            </div>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
