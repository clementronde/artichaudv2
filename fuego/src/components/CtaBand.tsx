import Button from "@/components/Button";
import { RESERVE_HREF, SITE } from "@/lib/site";

/** Bandeau bordeaux d'appel à la réservation, en fin de page. */
export default function CtaBand({
  label = "Réservation",
  title = "Une table vous attend au coin du feu",
  href = RESERVE_HREF,
  action = "Réserver une table",
}: {
  label?: string;
  title?: string;
  href?: string;
  action?: string;
}) {
  return (
    <section className="w-full bg-burgundy text-cream" aria-label={label}>
      <div className="container-site flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-[110px]">
        <div className="max-w-[771px]">
          <p data-fade className="label">
            {label}
          </p>
          <h2 data-split className="title-xl mt-4">
            {title}
          </h2>
        </div>
        <div data-fade data-delay="0.2" className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href={href}>{action}</Button>
          <a href={SITE.phoneHref} className="link-figma text-cream">
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
