import type { Metadata } from "next";
import Image from "next/image";
import SitePage from "@/components/SitePage";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import CarteIndex from "@/components/CarteIndex";
import { CARTE, FORMULES } from "@/lib/carte";
import { RESERVE_HREF } from "@/lib/site";
import { pagePath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "La carte — Fuego, cuisine au feu de bois à Paris 11e",
  description:
    "La carte de Fuego : plats à partager, entrées de saison, viandes et poissons cuits au feu de bois, desserts et cocktails maison. Formule déjeuner et menu du soir.",
  alternates: { canonical: pagePath("carte") },
};

export default function LaCarte() {
  return (
    <SitePage>
      <PageHero
        label="La carte"
        title={
          <>
            Flamme, braise
            <br />
            et saison
          </>
        }
        intro="Une carte courte qui change avec les saisons et les arrivages. Presque tout passe par le feu de bois : légumes, poissons, viandes, et jusqu'aux desserts."
        image={{ src: "/images/pages/carte.jpg", alt: "Poulpe entier grillé à la flamme servi sur une table en bois" }}
      >
        <Button href={RESERVE_HREF}>Réserver une table</Button>
        <a href="#formules" className="link-figma text-cream">
          Formules et menu
        </a>
      </PageHero>

      {/* Carte : sommaire fixe à gauche (≥ 1024 px), rubriques à droite */}
      <section className="w-full" aria-label="La carte">
        <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,459fr)_minmax(0,925fr)] lg:gap-x-2">
          <div className="lg:sticky lg:top-[140px] lg:self-start">
            <CarteIndex />
          </div>
          <div className="flex flex-col gap-24 lg:gap-[110px]">
            {CARTE.map((r) => (
              <section key={r.id} id={r.id} className="scroll-mt-32" aria-labelledby={`${r.id}-titre`}>
                <div className="flex flex-col gap-4">
                  <h2 id={`${r.id}-titre`} data-split className="title-xl">
                    {r.titre}
                  </h2>
                  <p data-fade className="max-w-[614px] font-mono text-[16px] font-light leading-[26px]">
                    {r.accroche}
                  </p>
                </div>
                {r.image && (
                  <div data-clip className="relative mt-10 aspect-[925/420] overflow-hidden">
                    <Image loading="eager" src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 1024px) 61vw, 100vw" className="object-cover" />
                    <span className="hairline pointer-events-none absolute inset-0 z-10" aria-hidden />
                  </div>
                )}
                <ul data-stagger className="mt-10 flex flex-col">
                  {r.plats.map((p) => (
                    <li key={p.nom} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-charbon/20 py-5 last:border-b">
                      <h3 className="font-mono text-[16px] font-normal uppercase leading-[26px]">{p.nom}</h3>
                      <p className="row-span-2 whitespace-nowrap font-mono text-[16px] uppercase leading-[26px]">
                        <span className="sr-only">Prix : </span>[{p.prix}]
                      </p>
                      <p className="flex flex-wrap items-center gap-x-3 font-mono text-[15px] font-light leading-[24px] text-charbon/75">
                        {p.detail}
                        {p.vege && <span className="border border-charbon/40 px-1.5 text-[11px] uppercase leading-[18px] tracking-[0.04em]">Végétarien</span>}
                        {p.partage && <span className="border border-charbon/40 px-1.5 text-[11px] uppercase leading-[18px] tracking-[0.04em]">À partager</span>}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p data-fade className="font-mono text-[14px] font-light leading-[22px] text-charbon/70">
              Prix nets, service compris. La carte évolue au fil des saisons et des arrivages ; la liste des allergènes est
              disponible sur demande auprès de l&apos;équipe.
            </p>
          </div>
        </div>
      </section>

      {/* Formules, sur le bleu de la section privatisation de l'accueil */}
      <section id="formules" className="w-full scroll-mt-10 bg-blue" aria-labelledby="formules-titre">
        <div className="container-site flex flex-col gap-12 py-20 lg:py-[110px]">
          <div className="flex max-w-[771px] flex-col gap-4">
            <p data-fade className="label">
              Formules
            </p>
            <h2 id="formules-titre" data-split className="title-xl">
              À midi comme le soir
            </h2>
          </div>
          <div data-cards className="grid gap-[9px] md:grid-cols-2">
            {FORMULES.map((f) => (
              <article key={f.titre} className="flex flex-col gap-6 border border-charbon p-8 lg:p-[51px]">
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-[40px] uppercase leading-[1.05]">{f.titre}</h3>
                  <p className="label">{f.quand}</p>
                </div>
                <ul className="flex flex-col">
                  {f.lignes.map(([l, p]) => (
                    <li key={l} className="flex items-baseline justify-between gap-6 border-t border-charbon/25 py-4 font-mono text-[16px] uppercase leading-[26px]">
                      <span>{l}</span>
                      <span className="whitespace-nowrap">[{p}]</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-[15px] font-light leading-[24px]">{f.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Une table vous attend au coin du feu" />
    </SitePage>
  );
}
