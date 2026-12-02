import type { Metadata } from "next";
import Image from "next/image";
import SitePage from "@/components/SitePage";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { RESERVE_HREF } from "@/lib/site";
import { pageHref, pagePath } from "@/lib/routes";
import { clsx } from "@/lib/clsx";

export const metadata: Metadata = {
  title: "L'esprit Fuego — restaurant au feu de bois, Paris 11e",
  description:
    "Le bois, la flamme et le temps : l'histoire de Fuego, sa cuisine au feu de bois, ses produits frais et locaux, sa salle chaleureuse de bois naturel et de lumière tamisée.",
  alternates: { canonical: pagePath("esprit") },
};

// Textes de présentation rédigés pour la démonstration, à valider avec le restaurant
const PILIERS = [
  {
    label: "Le feu",
    titre: "Tout passe par la braise",
    texte:
      "Au centre de la cuisine, un foyer alimenté au chêne et aux sarments de vigne. Il donne le rythme du service : saisir à la flamme, laisser fondre sur la braise, cuire doucement dans la cendre. Chaque produit y trouve sa place et sa température.",
    image: { src: "/images/cuisine-suspension.jpg", alt: "La cuisine ouverte de Fuego sous une suspension en cuivre" },
  },
  {
    label: "Le produit",
    titre: "Frais, local, de saison",
    texte:
      "Légumes de maraîchers d'Île-de-France, poissons de petits bateaux, viandes de races élevées en plein air : la carte suit ce qui arrive le matin. Peu d'ingrédients par assiette, pour que le goût du feu reste au premier plan.",
    image: { src: "/images/chef-dressage.jpg", alt: "Un cuisinier dresse les assiettes à la pince, gants noirs" },
  },
  {
    label: "La salle",
    titre: "Bois, laiton et lumière tamisée",
    texte:
      "Des banquettes profondes, des tables en bois massif, des touches dorées et une lumière douce. Une salle pensée pour qu'on y reste : un dîner à deux, une grande tablée entre amis ou un déjeuner qui s'étire.",
    image: { src: "/images/salle-nuit.jpg", alt: "La salle de Fuego le soir, lumières tamisées et bois sombre" },
  },
];

const ENGAGEMENTS = [
  ["Circuits courts", "Des producteurs choisis, le plus près possible de Paris."],
  ["Cuisine du jour", "Une carte courte, réécrite au fil des arrivages."],
  ["Bois de récupération", "Chêne et sarments issus de coupes et de tailles de vigne."],
  ["Rien ne se perd", "Jus, fumés et bouillons tirés des parures et des os."],
] as const;

export default function Esprit() {
  return (
    <SitePage>
      <PageHero
        label="L'esprit Fuego"
        title={
          <>
            Le bois, la flamme
            <br />
            et le temps
          </>
        }
        intro="Fuego est une adresse conviviale du 11e arrondissement, construite autour d'une évidence : rien ne donne plus de goût qu'une cuisson au feu de bois."
        image={{ src: "/images/pages/esprit.jpg", alt: "Le comptoir de la cuisine ouverte, suspensions en cuivre et bocaux d'épices", position: "35% 50%" }}
      >
        <Button href={pageHref("carte")}>Découvrir la carte</Button>
      </PageHero>

      {/* Manifeste, dans la grille de l'accueil (459 / 925) */}
      <section className="w-full" aria-labelledby="histoire-titre">
        <div className="container-site grid gap-y-6 lg:grid-cols-[minmax(0,459fr)_minmax(0,925fr)] lg:gap-x-2">
          <h2 id="histoire-titre" className="label">
            Notre histoire
          </h2>
          <p data-words className="font-serif text-[clamp(28px,20px+1.6vw,44px)] uppercase leading-[1.2]">
            Une cuisine de feu, généreuse et sans détour. On y vient pour des assiettes fumées et pleines de caractère, pour la
            chaleur d&apos;une salle de bois et de laiton, et pour prendre le temps, autour d&apos;une table, de savourer
            l&apos;instant.
          </p>
        </div>
      </section>

      {/* Trois piliers, en quinconce comme les cartes du menu */}
      <section className="w-full" aria-label="Ce qui fait Fuego">
        <div className="container-site flex flex-col gap-24 lg:gap-[140px]">
          {PILIERS.map((p, i) => (
            <article key={p.label} className={clsx("grid items-center gap-10 lg:grid-cols-[minmax(0,614fr)_minmax(0,770fr)] lg:gap-x-2", i % 2 === 1 && "lg:grid-cols-[minmax(0,770fr)_minmax(0,614fr)]")}>
              <div data-clip className={clsx("relative aspect-[458/559] overflow-hidden lg:w-[min(100%,458px)]", i % 2 ? "lg:order-2 lg:ml-auto" : "")}>
                <Image loading="eager" src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1024px) 458px, 100vw" className="object-cover" />
                <span className="hairline pointer-events-none absolute inset-0 z-10 [border-color:rgb(26_0_11/0.5)]" aria-hidden />
              </div>
              <div className={clsx("flex max-w-[614px] flex-col gap-6", i % 2 === 1 && "lg:order-1")}>
                <p data-fade className="label">
                  {p.label}
                </p>
                <h2 data-split className="title-xl">
                  {p.titre}
                </h2>
                <p data-fade data-delay="0.15" className="body-text">
                  {p.texte}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Citation sur la grande photo de la cuisine */}
      <section className="relative w-full overflow-hidden" aria-label="Citation">
        <div data-scale-in className="absolute inset-0">
          <Image loading="eager" src="/images/cuisine-comptoir.jpg" alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: "50% 100%" }} />
          <div className="absolute inset-0 bg-charbon/55" aria-hidden />
        </div>
        <figure className="container-site relative flex min-h-[560px] flex-col justify-center gap-8 py-24 text-cream lg:min-h-[720px]">
          <blockquote data-split className="max-w-[1100px] font-serif text-[clamp(36px,22px+3vw,72px)] uppercase leading-[1.08]">
            « Le feu ne ment pas : il révèle le produit tel qu&apos;il est. »
          </blockquote>
          <figcaption data-fade data-delay="0.3" className="label">
            La brigade de Fuego
          </figcaption>
        </figure>
      </section>

      {/* Engagements */}
      <section className="w-full" aria-labelledby="engagements-titre">
        <div className="container-site flex flex-col gap-12">
          <div className="flex max-w-[771px] flex-col gap-4">
            <p data-fade className="label">
              Nos engagements
            </p>
            <h2 id="engagements-titre" data-split className="title-xl">
              Ce que l&apos;on défend, service après service
            </h2>
          </div>
          <ul data-stagger className="grid gap-[9px] sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENTS.map(([t, d]) => (
              <li key={t} className="flex flex-col gap-4 border border-charbon p-8">
                <h3 className="font-serif text-[26px] uppercase leading-[1.1]">{t}</h3>
                <p className="font-mono text-[15px] font-light leading-[24px]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Venez goûter la cuisine du feu" href={RESERVE_HREF} />
    </SitePage>
  );
}
