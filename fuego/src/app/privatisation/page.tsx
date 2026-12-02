import type { Metadata } from "next";
import Image from "next/image";
import SitePage from "@/components/SitePage";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import DemoForm from "@/components/DemoForm";
import Faq from "@/components/Faq";
import { Checkbox, Field, SelectField, TextArea } from "@/components/forms";
import { SITE } from "@/lib/site";
import { pagePath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Privatisation — Fuego, restaurant privatisable à Paris 11e",
  description:
    "Privatisez Fuego pour un anniversaire, un dîner d'entreprise ou une grande tablée : salle de 45 places assises, menus sur mesure autour du feu de bois. Demandez un devis.",
  alternates: { canonical: pagePath("privatisation") },
};

// Capacités, tarifs indicatifs et conditions rédigés pour la démonstration : à valider avec le restaurant
const FORMULES = [
  {
    titre: "La grande tablée",
    capacite: "De 8 à 14 convives",
    texte: "Une longue table au cœur de la salle, un menu à partager servi au centre, comme à la maison.",
    prix: "Menu à partager dès 55€ par personne",
  },
  {
    titre: "Fuego en entier",
    capacite: "Jusqu'à 45 assis, 70 debout",
    texte: "La salle et le bar rien que pour vous : dîner assis, cocktail dînatoire ou soirée qui se prolonge.",
    prix: "Sur devis, selon le format",
  },
  {
    titre: "Déjeuner d'affaires",
    capacite: "À partir de 6 convives",
    texte: "Un menu en deux temps servi en 1 h 15, une table au calme, l'addition réglée en une fois.",
    prix: "Menu dès 34€ par personne",
  },
];

const INCLUS = [
  "Menu composé avec le chef",
  "Accords mets et vins ou cocktails sur mesure",
  "Mise en place et décoration florale",
  "Gâteau ou pièce de fête sur demande",
  "Musique d'ambiance ou DJ",
  "Un interlocuteur dédié du premier appel au jour J",
];

const FAQ = [
  ["Combien de temps à l'avance faut-il réserver ?", "Idéalement trois à quatre semaines pour une privatisation complète, une semaine pour une grande tablée. Contactez-nous même pour une demande de dernière minute."],
  ["Proposez-vous des menus végétariens ou adaptés aux allergies ?", "Oui. Le menu est composé pour votre groupe : végétarien, sans gluten ou adapté aux allergies, il suffit de nous le préciser dans votre demande."],
  ["Faut-il verser un acompte ?", "Un acompte de 30 % confirme la date d'une privatisation complète ; aucun acompte n'est demandé pour une grande tablée."],
  ["Peut-on apporter sa propre décoration ou son gâteau ?", "Bien sûr, prévenez-nous simplement à l'avance pour que l'équipe prévoie le temps de mise en place."],
] as const;

const GALERIE = [
  { src: "/images/salle-banquettes.jpg", alt: "Banquettes et tables en bois de la salle principale" },
  { src: "/images/salle-bougies.jpg", alt: "La salle entre deux rideaux, bougies allumées au premier plan" },
  { src: "/images/salle-nuit.jpg", alt: "La salle de Fuego le soir, vue depuis l'entrée" },
];

export default function Privatisation() {
  return (
    <SitePage>
      <PageHero
        label="Privatisation"
        title={
          <>
            Recevoir
            <br />
            chez Fuego
          </>
        }
        intro="Anniversaire, dîner d'équipe, fiançailles ou grande tablée entre amis : nous composons avec vous un moment sur mesure autour du feu de bois."
        image={{ src: "/images/pages/privatisation.jpg", alt: "La terrasse de Fuego le soir sous sa pergola, guirlandes allumées" }}
      >
        <Button href="#demande">Demander un devis</Button>
        <a href={SITE.phoneHref} className="link-figma text-cream">
          {SITE.phoneDisplay}
        </a>
      </PageHero>

      {/* Formules */}
      <section className="w-full" aria-labelledby="formats-titre">
        <div className="container-site flex flex-col gap-12">
          <div className="flex max-w-[771px] flex-col gap-4">
            <p data-fade className="label">
              Formats
            </p>
            <h2 id="formats-titre" data-split className="title-xl">
              Trois façons de recevoir
            </h2>
          </div>
          {/* Bande défilante au doigt en mobile et tablette, trois colonnes à partir de 1024 px */}
          <div
            data-cards
            className="scroll-strip -mx-5 flex snap-x snap-mandatory scroll-px-5 items-stretch gap-[9px] overflow-x-auto px-5 md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
          >
            {FORMULES.map((f) => (
              <article
                key={f.titre}
                className="group relative isolate flex w-[82%] max-w-[420px] shrink-0 snap-start flex-col gap-6 overflow-hidden border border-charbon p-8 transition-colors duration-700 ease-expo hover:text-blue md:w-[46%] lg:w-auto lg:max-w-none lg:p-[44px]"
              >
                {/* Au survol, le fond charbon monte comme sur les cartes d'avis de l'accueil */}
                <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-charbon transition-transform duration-700 ease-expo group-hover:scale-y-100" />
                <p className="label">{f.capacite}</p>
                <h3 className="font-serif text-[36px] uppercase leading-[1.05]">{f.titre}</h3>
                <p className="font-mono text-[15px] font-light leading-[24px]">{f.texte}</p>
                <p className="mt-auto border-t border-charbon/25 pt-5 font-mono text-[14px] uppercase leading-[22px] transition-colors duration-700 group-hover:border-blue/40">{f.prix}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Inclus + galerie, sur le bleu de l'accueil */}
      <section className="w-full bg-blue" aria-labelledby="inclus-titre">
        <div className="container-site grid gap-16 py-20 lg:grid-cols-[minmax(0,459fr)_minmax(0,925fr)] lg:gap-x-[96px] lg:py-[110px] xl:gap-x-[130px]">
          <div className="flex flex-col gap-6">
            <p data-fade className="label">
              Sur mesure
            </p>
            <h2 id="inclus-titre" data-split className="title-xl">
              Tout est prévu
            </h2>
            <ul data-stagger className="mt-4 flex flex-col">
              {INCLUS.map((i) => (
                <li key={i} className="border-t border-charbon/30 py-4 font-mono text-[15px] uppercase leading-[24px] last:border-b">
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <ul className="scroll-strip -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2 self-end overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {GALERIE.map((g, i) => (
              <li key={g.src} className="w-[62vw] max-w-[303px] shrink-0 snap-start md:w-auto md:max-w-none">
                <div data-clip data-delay={i * 0.08} className="relative aspect-[303/413] overflow-hidden bg-cream p-[3%] pb-[16%] shadow-[0_4px_7.4px_rgba(0,0,0,0.16)]">
                  <div className="relative h-full w-full overflow-hidden">
                    <Image loading="eager" src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 303px, (min-width: 768px) 33vw, 62vw" className="object-cover" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Demande de devis */}
      <section id="demande" className="w-full scroll-mt-24" aria-labelledby="demande-titre">
        <div className="container-site grid gap-16 lg:grid-cols-[minmax(0,459fr)_minmax(0,925fr)] lg:gap-x-[96px] xl:gap-x-[130px]">
          <div className="flex flex-col gap-6 lg:sticky lg:top-[140px] lg:self-start">
            <p data-fade className="label">
              Demande de devis
            </p>
            <h2 id="demande-titre" data-split className="title-xl">
              Parlons de votre événement
            </h2>
            <p data-fade className="body-text max-w-[400px]">
              Nous répondons sous 48 heures avec une proposition de menu et un devis.
            </p>
          </div>
          <div data-fade>
            <DemoForm id="form-privatisation" subject="Demande de privatisation — Fuego" submitLabel="Envoyer ma demande" successTitle="votre demande est prête">
              <div className="grid gap-8 md:grid-cols-2">
                <Field label="Prénom" id="prenom" required autoComplete="given-name" />
                <Field label="Nom" id="nom" required autoComplete="family-name" />
                <Field label="E-mail" id="email" type="email" required autoComplete="email" />
                <Field label="Téléphone" id="telephone" type="tel" required autoComplete="tel" pattern="\+?[0-9 .]{8,}" />
                <SelectField label="Type d'événement" id="evenement" options={["Anniversaire", "Dîner d'entreprise", "Déjeuner d'affaires", "Fiançailles ou mariage", "Grande tablée entre amis", "Autre"]} />
                <Field label="Date souhaitée" id="date" type="date" required />
                <Field label="Nombre de convives" id="convives" type="number" min={6} max={70} required />
                <SelectField label="Format" id="format" options={["Dîner assis", "Cocktail dînatoire", "Déjeuner", "Je ne sais pas encore"]} />
              </div>
              <TextArea label="Votre projet" id="message" placeholder="Budget, régimes alimentaires, déroulé de la soirée…" />
              <Checkbox id="consentement" required>
                J&apos;accepte que mes coordonnées soient utilisées pour répondre à ma demande.
              </Checkbox>
            </DemoForm>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full" aria-labelledby="faq-titre">
        <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,459fr)_minmax(0,925fr)] lg:gap-x-[96px] xl:gap-x-[130px]">
          <div className="flex flex-col gap-4">
            <p data-fade className="label">
              Questions fréquentes
            </p>
            <h2 id="faq-titre" data-split className="title-xl">
              Bon à savoir
            </h2>
          </div>
          <div data-fade>
            <Faq items={FAQ} />
          </div>
        </div>
      </section>
    </SitePage>
  );
}
