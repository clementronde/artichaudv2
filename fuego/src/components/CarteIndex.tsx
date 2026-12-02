"use client";

import { useEffect, useState } from "react";
import AnchorLink from "@/components/AnchorLink";
import { CARTE } from "@/lib/carte";
import { clsx } from "@/lib/clsx";

/** Sommaire de la carte : reste fixe à côté des plats et souligne la rubrique en cours de lecture. */
export default function CarteIndex() {
  const [current, setCurrent] = useState(CARTE[0].id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    CARTE.forEach((r) => {
      const el = document.getElementById(r.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Rubriques de la carte" className="flex flex-col gap-4">
      <p className="label">La carte</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-3">
        {CARTE.map((r) => (
          <li key={r.id}>
            <AnchorLink
              href={`#${r.id}`}
              aria-current={current === r.id ? "true" : undefined}
              className={clsx(
                "link-underline font-serif text-[22px] uppercase leading-[1.25] transition-colors duration-500 lg:text-[30px]",
                current === r.id ? "text-charbon after:scale-x-100" : "text-charbon/45 hover:text-charbon",
              )}
            >
              {r.titre}
            </AnchorLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
