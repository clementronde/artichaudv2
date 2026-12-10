// Bloc de contenu propre à une landing (Boulogne, Paris, refonte, analyse), rendu dans MetierLanding après les avis :
// des sections de texte, de cartes, une FAQ et des liens vers les guides du blog, dans l'ordre donné.
// Même mise en page que VilleSeo. Chaque bloc peut porter un bouton d'action, sous son titre.

import Link from "next/link";
import type { RelatedLink } from "@/components/seo/relatedLinksData";
// Dépliage en douceur des réponses de la FAQ (data-fold)
import "./landing.css";

// Bouton sous le titre d'un bloc : vers le formulaire (#commander) ou, sur la page d'analyse, vers le champ d'analyse (#analyser)
type Cta = { label: string; href: string; text?: string; variant?: "pink" | "outline" };
type Base = { label: string; title: string; cta?: Cta };
type TextBlock = Base & { type: "text"; paragraphs: string[] };
type CardsBlock = Base & { type: "cards"; items: { title: string; text: string }[] };
type FaqBlock = Base & { type: "faq"; items: { q: string; a: string }[] };
type LinksBlock = Base & { type: "links"; items: RelatedLink[] };
export type LandingSeoBlock = TextBlock | CardsBlock | FaqBlock | LinksBlock;

const DM = "font-[family-name:var(--font-dm-sans)]";

const Heading = ({ label, title }: { label: string; title: string }) => (
  <>
    <p className="text-[16px]">{label}</p>
    <h2 className="text-[32px] md:text-[40px] leading-[1.2]">{title}</h2>
  </>
);

// Même bouton pilule que les sections de MetierLanding
const CtaLink = ({ cta }: { cta: Cta }) => (
  <Link
    href={cta.href}
    className={`group/cta inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full px-[30px] py-[16px] ${DM} text-[16px] leading-[1.44] transition-colors duration-300 md:text-[18px] ${
      cta.variant === "pink"
        ? "bg-[#f70046] text-white hover:bg-[#d4003c]"
        : "border border-[#30041b] bg-white text-[#30041b] hover:border-[#f70046] hover:bg-[#f70046] hover:text-white"
    }`}
  >
    <span aria-hidden className="transition-transform duration-300 group-hover/cta:translate-x-1">→</span>
    {cta.label}
  </Link>
);

const CtaBox = ({ cta }: { cta: Cta }) => (
  <div className="flex flex-col gap-4 pt-4">
    {cta.text && <p className={`${DM} max-w-[340px] text-[16px] leading-[1.5] text-[#30041b]/70`}>{cta.text}</p>}
    <CtaLink cta={cta} />
  </div>
);

// Cartes sur deux colonnes, en damier (une sur deux en bordeaux). Un nombre impair commence par une rangée de trois :
// pas de carte seule à côté d'une case vide
const COL_SPAN = { 1: "md:col-span-6", 2: "md:col-span-3", 3: "md:col-span-2" } as const;
function cardRows(count: number): (1 | 2 | 3)[] {
  const rows: (1 | 2 | 3)[] = [];
  let left = count;
  if (count % 2 === 1 && count >= 3) {
    rows.push(3);
    left -= 3;
  }
  while (left > 0) {
    rows.push(left >= 2 ? 2 : 1);
    left -= 2;
  }
  return rows;
}

function Cards({ block }: { block: CardsBlock }) {
  let index = 0;
  const placed = cardRows(block.items.length).flatMap((size, row) =>
    Array.from({ length: size }, (_, position) => ({ item: block.items[index++], span: COL_SPAN[size], dark: (row + position) % 2 === 1 })),
  );
  return (
    <section data-reveal-group className="flex flex-col gap-[50px] px-6 md:px-10">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div data-reveal="up" className="flex max-w-[760px] flex-col gap-[14px]">
          <Heading label={block.label} title={block.title} />
        </div>
        {block.cta && (
          <div data-reveal="up" className="flex flex-col gap-4 md:items-end">
            {block.cta.text && <p className={`${DM} text-[16px] text-[#30041b]/70`}>{block.cta.text}</p>}
            <CtaLink cta={block.cta} />
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 gap-[5px] md:grid-cols-6">
        {placed.map(({ item, span, dark }) => (
          <div
            key={item.title}
            data-reveal="card"
            className={`flex min-h-[220px] flex-col justify-between gap-10 px-[30px] py-[30px] md:px-[36px] md:py-[32px] ${span} ${dark ? "bg-[#30041b] text-white" : "bg-[#f2f2f2]"}`}
          >
            <h3 className="text-[22px] font-medium leading-[1.25]">{item.title}</h3>
            <p className={`max-w-[520px] text-[16px] leading-[1.5] ${dark ? "text-white/80" : "text-[#30041b]/80"}`}>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// Questions sur fond gris, numérotées ; la question ouverte passe en bordeaux, comme les cartes au survol
function Faq({ block }: { block: FaqBlock }) {
  return (
    <div className="flex flex-col gap-[5px] md:col-span-7 md:col-start-6">
      {block.items.map((item, i) => (
        <details
          key={item.q}
          data-reveal="up"
          data-fold
          className="group/faq bg-[#f2f2f2] transition-colors duration-500 open:bg-[#30041b] open:text-white [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center gap-4 px-[22px] py-[22px] md:gap-6 md:px-[34px] md:py-[28px]">
            <span aria-hidden className="w-[26px] shrink-0 text-[14px] tabular-nums text-[#f70046]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="flex-1 text-[18px] leading-[1.3] md:text-[22px]">{item.q}</h3>
            {/* Plus cerclé qui devient une croix à l'ouverture ; il passe au rose au survol */}
            <span
              aria-hidden
              className="relative flex size-[40px] shrink-0 items-center justify-center rounded-full border border-current transition-[transform,background-color,border-color,color] duration-300 group-open/faq:rotate-45 group-hover/faq:border-[#f70046] group-hover/faq:bg-[#f70046] group-hover/faq:text-white"
            >
              <span className="absolute h-px w-[14px] bg-current" />
              <span className="absolute h-[14px] w-px bg-current" />
            </span>
          </summary>
          <p className={`${DM} max-w-[640px] px-[22px] pb-[26px] text-[16px] leading-[1.5] text-white/75 md:pb-[32px] md:pl-[84px] md:pr-[34px]`}>
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}

function Block({ block }: { block: LandingSeoBlock }) {
  if (block.type === "cards") return <Cards block={block} />;

  return (
    <section data-reveal-group className="grid grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-5 md:px-10">
      <div data-reveal="up" className="flex flex-col gap-[14px] md:sticky md:top-32 md:col-span-4 md:self-start">
        <Heading label={block.label} title={block.title} />
        {block.cta && <CtaBox cta={block.cta} />}
      </div>
      {block.type === "text" ? (
        <div className="flex flex-col gap-6 text-[18px] md:col-span-7 md:col-start-6 md:text-[22px] leading-[1.4]">
          {block.paragraphs.map((p) => (
            <p key={p} data-reveal="up">{p}</p>
          ))}
        </div>
      ) : block.type === "links" ? (
        <div className="flex flex-col md:col-span-7 md:col-start-6">
          {block.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-reveal="up"
              className="group flex items-start justify-between gap-6 border-b border-[#30041b]/20 py-6"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-[18px] md:text-[22px] transition-colors group-hover:text-[#F70046]">{item.label}</h3>
                <p className="text-[16px] leading-[1.5] text-[#30041b]/75">{item.description}</p>
              </div>
              <span aria-hidden className="text-[28px] leading-none transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      ) : (
        <Faq block={block} />
      )}
    </section>
  );
}

export default function LandingSeo({ blocks }: { blocks: LandingSeoBlock[] }) {
  return (
    <div className="flex flex-col gap-24 md:gap-[150px] text-[#30041b]">
      {blocks.map((block) => (
        <Block key={block.title} block={block} />
      ))}
    </div>
  );
}
