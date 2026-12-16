import Link from 'next/link';
import { STUDIO_PHONE } from '@/data/contact';

// Encadré Artichaud des articles : l'offre du sujet de l'article (formule, prix, délai) et un lien vers sa landing.
// Le contenu vient de getBlogLinks (src/lib/blogLinks.ts) ; l'article choisit seulement où le placer (<OffreArtichaud />).
// Sous le bouton, le numéro du studio : le lecteur prêt à parler appelle sans passer par la landing.
export type Offre = {
  eyebrow: string;
  title: string;
  facts: string[];
  cta: string;
  href: string;
};

export default function OffreArtichaud({ eyebrow, title, facts, cta, href }: Offre) {
  return (
    <aside className="not-prose my-10 rounded-2xl border border-[#F70046]/20 bg-[#FDF4E7] p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
      <div className="flex-1">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F70046] mb-2">{eyebrow}</span>
        <p className="text-xl md:text-2xl font-bold text-arti-black leading-snug mb-3">{title}</p>
        <ul className="flex flex-col gap-2">
          {facts.map((fact) => (
            <li key={fact} className="flex gap-3 text-base leading-relaxed text-gray-700">
              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F70046]" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col items-start md:items-center gap-3 shrink-0">
        <Link
          href={href}
          suppressHydrationWarning
          className="group inline-flex items-center justify-center gap-2 bg-[#F70046] text-white px-6 py-4 rounded-full font-bold whitespace-nowrap hover:bg-[#d4003c] transition-colors duration-300"
        >
          <span>{cta}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
        <p className="text-sm text-gray-600">
          ou appelez-nous au{' '}
          <a href={STUDIO_PHONE.href} className="whitespace-nowrap font-semibold text-arti-black underline underline-offset-4 hover:text-[#F70046]">
            {STUDIO_PHONE.label}
          </a>
        </p>
      </div>
    </aside>
  );
}
