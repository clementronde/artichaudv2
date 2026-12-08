'use client'

import Link from "next/link";
import Image from "next/image";
import { CanvasEffect } from "@/components/ui/canvas-effect";
import { motion, Variants } from "framer-motion";
import { useState } from "react";

// Le studio n'est plus à Boulogne-Billancourt (siège à La Baule-Escoublac, travail à distance) :
// cette page s'adresse aux entreprises de Boulogne sans laisser croire à une adresse sur place.

// --- ACCORDION ---
const AccordionItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between py-6 text-left group"
      >
        <span className={`text-lg font-medium ${isOpen ? "text-black" : "text-gray-800"}`}>{question}</span>
        <span className="relative flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white transition-all duration-300 group-hover:border-[#F70046] group-hover:bg-[#F70046]">
          <motion.svg
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="h-4 w-4 text-gray-500 group-hover:text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </motion.svg>
        </span>
      </button>
      <motion.div initial={false} animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
        <div className="pb-6 pt-0 text-gray-600 leading-relaxed">{answer}</div>
      </motion.div>
    </div>
  );
};

// --- ANIMATIONS ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
// Hero : le H1 reste visible dès le rendu serveur (LCP), seul le glissement est animé
const heroStagger: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } };
const heroTitle: Variants = { hidden: { y: 40 }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } };

// --- PROJECTS ---
const projects = [
  { title: "Lumyn", cat: "Webflow & Branding", href: "/works/lumyn", img: "/projects/Lumyn.avif" },
  { title: "Keleti Design", cat: "Portfolio Minimaliste", href: "/works/keleti", img: "/projects/Keleti.avif" },
  { title: "Disobey", cat: "E-shop & Identité", href: "/works/disobey", img: "/projects/Disobey.avif" },
  { title: "Jobmi", cat: "Naming & Branding", href: "/works/jobmi", img: "/projects/Jobmi.avif" },
];

// --- OFFERS --- (mêmes formules et prix que la landing « site en 7 jours », src/components/landing/metiers.ts)
const offers = [
  {
    offerId: "express-site",
    name: "Site web",
    price: "1 500 €",
    detail: "Un site sur mesure pour une entreprise de Boulogne qui a déjà son identité et veut plus de demandes.",
    items: ["Maquettes sur mesure", "Site rapide et responsive", "Contenus modifiables", "Référencement de base", "En ligne en 7 jours ouvrés"],
  },
  {
    offerId: "express-pack",
    name: "Pack complet",
    price: "2 000 €",
    detail: "L'identité et le site livrés ensemble : votre activité en ligne en 7 jours ouvrés.",
    items: ["Logo et mini-charte", "Site vitrine sur mesure", "Formulaire de contact", "Optimisé mobile et Google", "En ligne en 7 jours ouvrés"],
  },
  {
    offerId: "express-identite",
    name: "Identité graphique",
    price: "1 000 €",
    detail: "Une identité claire et cohérente, déclinée sur tous les supports de votre activité.",
    items: ["Logo et charte graphique", "Cartes de visite", "Papeterie et documents", "Visuels réseaux sociaux", "Livrée en 7 jours ouvrés"],
  },
];

// --- PROCESS ---
const steps = [
  { id: "01", title: "Appel découverte", desc: "30 minutes en visio pour comprendre votre activité, vos clients à Boulogne et ce qu'ils tapent sur Google." },
  { id: "02", title: "Structure & SEO local", desc: "Pages, textes et mots-clés de la ville (Boulogne, Boulogne-Billancourt, 92100), alignés sur votre fiche Google." },
  { id: "03", title: "Maquette", desc: "On vous présente la maquette en visio. Vos retours sont intégrés avant les finitions." },
  { id: "04", title: "Mise en ligne", desc: "Votre site est en ligne et référencé en 7 jours ouvrés. On vous montre comment le modifier vous-même." },
];

// --- TESTIMONIALS ---
const testimonials = [
  {
    name: "Victoria Lauro",
    role: "Fondatrice, Chez June",
    text: "Réactif, professionnel, efficace et toujours disponible pour trouver des solutions adaptées à nos besoins. Un vrai partenaire de confiance au quotidien.",
  },
];

// --- ÊTRE TROUVÉ À BOULOGNE ---
const localSeo = [
  ["La fiche Google Business Profile", "Sur une recherche comme « restaurant Boulogne » ou « plombier 92100 », Google affiche d'abord une carte avec quelques établissements : c'est votre fiche Google qui y apparaît, pas votre site. Le site doit reprendre exactement la même adresse, le même téléphone et les mêmes horaires que la fiche."],
  ["Boulogne, Boulogne-Billancourt et 92100", "Vos clients tapent les trois. Le nom complet de la ville et le code postal doivent figurer dans le titre de la page d'accueil, dans les textes et dans le pied de page. Sans « Billancourt » ni « 92 », Google peut aussi vous montrer sur des recherches qui visent Boulogne-sur-Mer."],
  ["Les communes voisines", "Si vous travaillez aussi à Issy-les-Moulineaux, Sèvres, Saint-Cloud ou dans le 16e, présentez votre zone d'intervention sur une page dédiée, avec ce que vous y faites, plutôt qu'en liste de villes dans le pied de page."],
  ["Les avis Google", "Les avis comptent dans le classement de la carte. Demandez-en un à chaque client satisfait, et répondez à tous, y compris aux moins bons."],
];

export default function BoulogneClient() {
  return (
    <main className="w-full bg-white min-h-screen overflow-x-hidden">

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 md:pb-40 px-6 overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
          <CanvasEffect />
        </div>

        <motion.div
          className="relative z-10 max-w-5xl mx-auto text-center"
          initial="hidden"
          animate="visible"
          variants={heroStagger}
        >
          <motion.div variants={fadeInUp}>
            <span className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-[#F70046]/10 border border-[#F70046]/20 text-[#F70046] text-sm font-medium mb-8 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F70046]" />
              </span>
              Boulogne-Billancourt — Hauts-de-Seine 92
            </span>
          </motion.div>

          <motion.h1
            variants={heroTitle}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 text-balance"
          >
            Création de site internet<br className="hidden md:block" /> à Boulogne-Billancourt.
          </motion.h1>

          <motion.div
            variants={fadeInUp}
            className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mb-12 leading-relaxed space-y-4 text-balance"
          >
            <p>
              Pour une entreprise de Boulogne, le site doit sortir quand on tape « Boulogne », « Boulogne-Billancourt » ou « 92100 », et donner envie d&apos;appeler dès la première page.
            </p>
            <p>
              Artichaud Studio est un <strong className="text-white">studio web indépendant qui travaille à distance</strong>. Pour les TPE, PME et indépendants de Boulogne et du 92 : un site sur mesure à prix fixe, en ligne en 7 jours ouvrés.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="group relative px-8 py-4 bg-[#F70046] text-white font-bold rounded-full text-lg overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(247,0,70,0.3)] hover:shadow-[0_0_30px_rgba(247,0,70,0.6)]"
            >
              <span className="relative z-10">Demander un devis</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </Link>
            <Link href="#offres" className="relative px-8 py-4 text-white font-medium group">
              Voir les formules
              <span className="absolute bottom-3 left-8 right-8 h-[1px] bg-[#F70046] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── INTRO ────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-x-5 gap-y-12 items-start">
            <div className="hidden md:block md:col-span-1 pt-2">
              <span className="text-sm font-medium text-gray-500">À distance</span>
            </div>
            <div className="md:col-span-4 md:col-start-2">
              <h2 className="text-[36px] md:text-[56px] leading-[1.05] font-normal tracking-tight text-black">
                Un studio web à distance pour les entreprises de Boulogne-Billancourt.
              </h2>
            </div>
            <div className="md:col-span-3 space-y-6 text-lg leading-relaxed text-gray-600">
              <p>
                Artichaud Studio a été installé à Boulogne-Billancourt, rue d&apos;Aguesseau. Le studio est aujourd&apos;hui à La Baule-Escoublac, en Loire-Atlantique, et travaille à distance, partout en France : les échanges se font en visio et par téléphone.
              </p>
              <p>
                Pour votre référencement, ça ne change rien : être trouvé à Boulogne dépend de votre site et de votre fiche Google, pas de l&apos;adresse de votre prestataire.
              </p>
              <p>
                Branding, webdesign, développement et SEO local sont faits par le même duo, un développeur-stratège et une directrice artistique, du premier appel à la mise en ligne.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-3 pt-2 text-sm font-medium">
                <Link href="/creation-site-internet-7-jours" className="hover:text-[#F70046] transition-colors">Site en 7 jours →</Link>
                <Link href="/services/seo-referencement-naturel" className="hover:text-[#F70046] transition-colors">SEO local →</Link>
                <Link href="/tarifs" className="hover:text-[#F70046] transition-colors">Tarifs →</Link>
                <Link href="/boulogne-billancourt" className="hover:text-[#F70046] transition-colors">La ville & son tissu éco →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OFFRES ────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[#F6F6F3]" id="offres">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-x-5 gap-y-10 mb-14">
            <div className="hidden md:block md:col-span-1 pt-2">
              <span className="text-sm font-medium text-gray-500">Formules</span>
            </div>
            <div className="md:col-span-5 md:col-start-2">
              <h2 className="text-[36px] md:text-[56px] leading-[1.05] font-normal tracking-tight text-black">
                Trois formules à prix fixe, en ligne en 7 jours ouvrés.
              </h2>
            </div>
            <div className="md:col-span-2">
              <Link href="/tarifs" className="inline-flex rounded-full border border-black/15 px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white">
                Projets plus larges : tarifs
              </Link>
            </div>
          </div>

          <div className="md:ml-[calc(12.5%+0.625rem)] border-t border-black/15">
            {offers.map((offer) => (
              <div key={offer.name} className="grid grid-cols-1 md:grid-cols-7 gap-x-5 gap-y-6 py-10 border-b border-black/15">
                <div className="md:col-span-2">
                  <h3 className="text-2xl md:text-3xl font-normal text-black">{offer.name}</h3>
                  <p className="mt-2 text-xl font-medium text-[#F70046]">{offer.price}</p>
                </div>
                <div className="md:col-span-3 space-y-4">
                  <p className="text-lg leading-relaxed text-gray-600">{offer.detail}</p>
                  <Link href={`/contact?offre=${offer.offerId}`} className="inline-flex text-sm font-semibold text-black hover:text-[#F70046] transition-colors">
                    Choisir cette formule →
                  </Link>
                </div>
                <ul className="md:col-span-2 space-y-2 text-sm font-medium text-black">
                  {offer.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#F70046] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:ml-[calc(12.5%+0.625rem)] mt-10">
            <Link href="/contact" className="inline-flex rounded-full bg-black px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#F70046]">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      {/* ─── PROCESSUS ─────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-neutral-50 border-y border-gray-200">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-x-5 gap-y-10 mb-16">
            <div className="hidden md:block md:col-span-1 pt-2">
              <span className="text-sm font-medium text-gray-500">Méthode</span>
            </div>
            <div className="md:col-span-4 md:col-start-2">
              <h2 className="text-[36px] md:text-[56px] leading-[1.05] font-normal tracking-tight text-black">
                De l&apos;appel découverte à la mise en ligne, en 7 jours ouvrés.
              </h2>
            </div>
            <p className="md:col-span-3 text-lg leading-relaxed text-gray-600">
              Vous savez ce qui est travaillé, pourquoi, et comment chaque décision sert votre visibilité à Boulogne-Billancourt.
            </p>
          </div>

          <div className="md:ml-[calc(12.5%+0.625rem)] relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 z-0" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {steps.map((step) => (
                <div key={step.id} className="flex flex-col items-center text-center group">
                  <div className="w-24 h-24 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-2xl font-bold text-gray-400 group-hover:border-[#F70046] group-hover:text-black group-hover:scale-110 transition-all duration-300 shadow-sm mb-6">
                    {step.id}
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-black">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── RÉALISATIONS ──────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white" id="realisations">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-x-5 gap-y-10 mb-14">
            <div className="hidden md:block md:col-span-1 pt-2">
              <span className="text-sm font-medium text-gray-500">Preuves</span>
            </div>
            <div className="md:col-span-4 md:col-start-2">
              <h2 className="text-[36px] md:text-[56px] leading-[1.05] font-normal tracking-tight text-black">
                Quelques projets pour évaluer le niveau avant de lancer le vôtre.
              </h2>
            </div>
            <div className="md:col-span-3 flex items-end">
              <Link href="/works" className="inline-flex rounded-full border border-black/15 px-6 py-3 text-sm font-medium text-black hover:bg-black hover:text-white transition-colors">
                Voir toutes les réalisations
              </Link>
            </div>
          </div>

          <div className="md:ml-[calc(12.5%+0.625rem)] grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((p, i) => (
              <Link key={i} href={p.href} className="group block">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative aspect-video overflow-hidden rounded-2xl"
                >
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end justify-between p-6">
                    <div>
                      <h3 className="text-xl font-bold text-white">{p.title}</h3>
                      <p className="text-sm text-neutral-300">{p.cat}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TÉMOIGNAGES ───────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[#F6F6F3]">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-x-5 gap-y-10 mb-14">
            <div className="hidden md:block md:col-span-1 pt-2">
              <span className="text-sm font-medium text-gray-500">Avis clients</span>
            </div>
            <div className="md:col-span-4 md:col-start-2">
              <h2 className="text-[36px] md:text-[56px] leading-[1.05] font-normal tracking-tight text-black">
                Ce que nos clients disent de nous.
              </h2>
            </div>
          </div>

          <div className="md:ml-[calc(12.5%+0.625rem)] grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 flex flex-col gap-6 border border-black/5">
                <p className="text-lg leading-relaxed text-gray-700 flex-1">&ldquo;{t.text}&rdquo;</p>
                <div className="border-t border-gray-100 pt-5">
                  <p className="font-semibold text-black">{t.name}</p>
                  <p className="text-sm text-gray-400 mt-1">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── POURQUOI ──────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-x-5 gap-y-10">
            <div className="hidden md:block md:col-span-1 pt-2">
              <span className="text-sm font-medium text-gray-500">Pourquoi</span>
            </div>
            <div className="md:col-span-4 md:col-start-2">
              <h2 className="text-[36px] md:text-[56px] leading-[1.05] font-normal tracking-tight text-black">
                Pourquoi travailler avec un studio à distance quand on est à Boulogne ?
              </h2>
            </div>
            <p className="md:col-span-3 text-lg leading-relaxed text-gray-600">
              Ce qui fait un bon site, c&apos;est ce qu&apos;il contient et la façon dont il est construit, pas la distance entre votre entreprise et votre prestataire.
            </p>
          </div>

          <div className="md:ml-[calc(12.5%+0.625rem)] mt-14 divide-y divide-black/15 border-t border-black/15">
            {[
              ["Un prix fixe, annoncé avant de commencer", "1 000 €, 1 500 € ou 2 000 € selon la formule : vous savez ce que vous payez avant même l'appel découverte."],
              ["En ligne en 7 jours ouvrés", "Appel découverte, maquette, mise en ligne : le calendrier est fixé dès le départ."],
              ["Excellence technique", "Webflow, WordPress, Next.js : nous choisissons la technologie selon l'objectif, pas selon une habitude d'agence."],
              ["Une relation directe", "Pas de ticket anonyme ni de tunnel opaque : vous parlez aux personnes qui font votre site, en visio et par téléphone."],
            ].map(([title, text]) => (
              <div key={title} className="grid grid-cols-1 md:grid-cols-7 gap-x-5 gap-y-4 py-9">
                <h3 className="md:col-span-2 text-2xl font-normal text-black">{title}</h3>
                <p className="md:col-span-4 text-lg leading-relaxed text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ÊTRE TROUVÉ À BOULOGNE ────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-neutral-950 text-white">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-x-5 gap-y-10 mb-14">
            <div className="hidden md:block md:col-span-1 pt-2">
              <span className="text-sm font-medium text-white/40">SEO local</span>
            </div>
            <div className="md:col-span-4 md:col-start-2">
              <h2 className="text-[36px] md:text-[56px] leading-[1.05] font-normal tracking-tight">
                Être trouvé sur Google quand on est à Boulogne.
              </h2>
            </div>
            <p className="md:col-span-3 text-lg leading-relaxed text-white/60">
              Quatre points qu&apos;on règle sur chaque site d&apos;une entreprise de Boulogne-Billancourt, et que vous pouvez vérifier sur le vôtre dès aujourd&apos;hui.
            </p>
          </div>

          <div className="md:ml-[calc(12.5%+0.625rem)] border-t border-white/15">
            {localSeo.map(([title, text]) => (
              <div key={title} className="grid grid-cols-1 md:grid-cols-7 gap-x-5 gap-y-4 py-9 border-b border-white/15">
                <h3 className="md:col-span-2 text-2xl font-normal text-white">{title}</h3>
                <p className="md:col-span-4 text-lg leading-relaxed text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[#F6F6F3] border-t border-gray-100">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-x-5 gap-y-10 mb-14">
            <div className="hidden md:block md:col-span-1 pt-2">
              <span className="text-sm font-medium text-gray-500">FAQ</span>
            </div>
            <div className="md:col-span-4 md:col-start-2">
              <h2 className="text-[36px] md:text-[56px] leading-[1.05] font-normal tracking-tight text-black">
                Questions fréquentes sur la création de site à Boulogne-Billancourt.
              </h2>
            </div>
          </div>

          <div className="md:ml-[calc(12.5%+0.625rem)] max-w-3xl">
            <AccordionItem
              question="Combien coûte un site internet pour une entreprise de Boulogne-Billancourt ?"
              answer="Chez Artichaud, le site web est à 1 500 € et le pack complet (logo, mini-charte et site vitrine) à 2 000 €, à prix fixe et en ligne en 7 jours ouvrés. L'identité graphique seule est à 1 000 €. Pour un site vitrine plus large, comptez de 2 000 € à 8 000 € ; une boutique en ligne démarre à 8 000 €."
            />
            <AccordionItem
              question="Combien de temps faut-il pour créer mon site ?"
              answer="7 jours ouvrés pour le site web et le pack complet, de l'appel découverte à la mise en ligne. Un projet plus large se planifie au cas par cas, avec un calendrier fixé dès le devis."
            />
            <AccordionItem
              question="Mon site sera-t-il visible sur Google à Boulogne ?"
              answer="C'est notre priorité. Chaque site est structuré pour le référencement (titres, métadonnées, vitesse, données structurées), avec le nom de la ville et le code postal là où Google les attend. Pour la carte de Google, nous vous conseillons aussi sur votre fiche Google Business Profile, qui fait ressortir les recherches « votre activité + Boulogne »."
            />
            <AccordionItem
              question="Dois-je payer un abonnement mensuel ?"
              answer="Non, la création n'est pas un abonnement : vous payez le site une fois, au prix annoncé. La maintenance et le suivi du référencement sont proposés en option, au mois, si vous le souhaitez."
            />
            <AccordionItem
              question="Où est situé le studio ?"
              answer="Artichaud Studio a été installé rue d'Aguesseau, à Boulogne-Billancourt. Il n'y est plus : le studio est aujourd'hui à La Baule-Escoublac, en Loire-Atlantique, et travaille à distance avec des entreprises de toute la France, en visio et par téléphone."
            />
            <AccordionItem
              question="Comment se passe un projet à distance ?"
              answer="Tout commence par un appel découverte de 30 minutes, gratuit et sans engagement. Nous vous présentons ensuite la maquette en visio, intégrons vos retours, puis mettons le site en ligne. Une prise en main est incluse pour que vous puissiez le modifier vous-même."
            />
            <AccordionItem
              question="Travaillez-vous ailleurs qu'à Boulogne ?"
              answer="Oui, partout en France : à Paris, dans les Hauts-de-Seine (Issy-les-Moulineaux, Sèvres, Saint-Cloud, Neuilly-sur-Seine) comme ailleurs. Le travail se fait de la même façon, à distance."
            />
          </div>
        </div>
      </section>

      {/* ─── CTA FINAL ─────────────────────────────────────────────── */}
      <section className="relative py-40 px-6 overflow-hidden bg-[#050505] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <motion.div
          className="relative z-10 max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white">
            Parlons de votre<br />
            <span className="text-gray-500">futur site.</span>
          </h2>
          <p className="text-xl mb-12 text-neutral-400 max-w-2xl mx-auto font-light">
            Un appel découverte de 30 minutes, gratuit et sans engagement, pour cadrer votre site et votre visibilité à Boulogne-Billancourt.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/contact"
              className="group relative px-10 py-5 bg-white text-black font-bold rounded-full text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]"
            >
              <span className="relative z-10">Demander un devis</span>
              <div className="absolute inset-0 bg-[#F70046] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" />
            </Link>
            <Link href="/tarifs" className="text-white font-medium hover:text-[#F70046] transition-colors relative group">
              Voir les tarifs
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#F70046] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ─── LIENS INTERNES SEO ────────────────────────────────────── */}
      <div className="bg-black py-12 border-t border-neutral-900">
        <div className="container mx-auto px-6 text-center text-xs text-neutral-600">
          <p className="mb-4 uppercase tracking-widest font-bold text-neutral-500">Services & Ressources</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            <Link href="/services/creation-site-internet" className="hover:text-white transition-colors">Création de site internet</Link>
            <Link href="/creation-site-internet-7-jours" className="hover:text-white transition-colors">Site internet en 7 jours</Link>
            <Link href="/creation-site-internet-artisan" className="hover:text-white transition-colors">Site pour artisan</Link>
            <Link href="/creation-site-internet-restaurant" className="hover:text-white transition-colors">Site pour restaurant</Link>
            <Link href="/creation-site-internet-paris" className="hover:text-white transition-colors">Création de site à Paris</Link>
            <Link href="/boulogne-billancourt" className="hover:text-white transition-colors">Tissu éco Boulogne</Link>
            <Link href="/refonte-site-internet" className="hover:text-white transition-colors">Refonte de site internet</Link>
            <Link href="/services/seo-referencement-naturel" className="hover:text-white transition-colors">SEO & Référencement</Link>
            <Link href="/blog/agence-web-boulogne-billancourt-comment-choisir" className="hover:text-white transition-colors">Choisir son agence web à Boulogne</Link>
          </div>
        </div>
      </div>

    </main>
  );
}
