// Bloc de contenu propre à une landing (Boulogne, Paris, refonte), rendu dans MetierLanding après les avis :
// des sections de texte, de cartes, une FAQ et des liens vers les guides du blog, dans l'ordre donné.
// Même mise en page que VilleSeo.

import Link from "next/link";
import type { RelatedLink } from "@/components/seo/relatedLinksData";

type TextBlock = { type: "text"; label: string; title: string; paragraphs: string[] };
type CardsBlock = { type: "cards"; label: string; title: string; items: { title: string; text: string }[] };
type FaqBlock = { type: "faq"; label: string; title: string; items: { q: string; a: string }[] };
type LinksBlock = { type: "links"; label: string; title: string; items: RelatedLink[] };
export type LandingSeoBlock = TextBlock | CardsBlock | FaqBlock | LinksBlock;

// Cartes en damier sur deux colonnes : une sur deux en bordeaux
const isDark = (i: number) => (Math.floor(i / 2) + (i % 2)) % 2 === 1;

const Heading = ({ label, title }: { label: string; title: string }) => (
  <>
    <p className="text-[16px]">{label}</p>
    <h2 className="text-[32px] md:text-[40px] leading-[1.2]">{title}</h2>
  </>
);

function Block({ block }: { block: LandingSeoBlock }) {
  if (block.type === "cards") {
    return (
      <section data-reveal-group className="flex flex-col gap-[50px] px-6 md:px-10">
        <div data-reveal="up" className="flex max-w-[760px] flex-col gap-[14px]">
          <Heading label={block.label} title={block.title} />
        </div>
        <div className="grid grid-cols-1 gap-[5px] md:grid-cols-2">
          {block.items.map((item, i) => (
            <div
              key={item.title}
              data-reveal="card"
              className={`flex flex-col gap-4 px-[36px] py-[32px] ${isDark(i) ? "bg-[#30041b] text-white" : "bg-[#f2f2f2]"}`}
            >
              <h3 className="text-[22px] font-medium">{item.title}</h3>
              <p className="text-[16px] leading-[1.5]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section data-reveal-group className="grid grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-5 md:px-10">
      <div data-reveal="up" className="flex flex-col gap-[14px] md:col-span-4">
        <Heading label={block.label} title={block.title} />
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
        <div className="flex flex-col md:col-span-7 md:col-start-6">
          {block.items.map((item) => (
            <details key={item.q} data-reveal="up" className="group border-b border-[#30041b]/20 py-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] md:text-[22px]">
                <h3>{item.q}</h3>
                <span aria-hidden className="text-[28px] leading-none transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="pt-4 text-[16px] leading-[1.5] text-[#30041b]/75">{item.a}</p>
            </details>
          ))}
        </div>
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
