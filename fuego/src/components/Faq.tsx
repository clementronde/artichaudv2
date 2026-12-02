/** Questions fréquentes : <details> natif (fonctionne sans JS), signe + qui tourne en × à l'ouverture. */
export default function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="flex flex-col">
      {items.map(([q, a]) => (
        <details key={q} className="group border-t border-charbon/25 last:border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-mono text-[16px] uppercase leading-[26px] [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden className="relative block size-4 shrink-0 transition-transform duration-500 ease-expo group-open:rotate-45">
              <span className="absolute left-0 top-1/2 h-px w-4 bg-charbon" />
              <span className="absolute left-1/2 top-0 h-4 w-px bg-charbon" />
            </span>
          </summary>
          <p className="max-w-[760px] pb-6 font-mono text-[15px] font-light leading-[25px]">{a}</p>
        </details>
      ))}
    </div>
  );
}
