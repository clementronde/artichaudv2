import type { ReactNode } from "react";
import AnchorLink from "@/components/AnchorLink";
import { clsx } from "@/lib/clsx";

const VARIANTS = {
  // Sur fond bordeaux ou photo : contour crème, le fond crème monte au survol
  cream: { box: "border-cream text-cream", fill: "bg-cream", hover: "text-charbon" },
  // Sur fond crème ou bleu : contour charbon, le fond charbon monte au survol
  charbon: { box: "border-charbon text-charbon", fill: "bg-charbon", hover: "text-cream" },
} as const;

type Props = {
  children: string;
  variant?: keyof typeof VARIANTS;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

/**
 * Bouton du site (modèle du « Réserver » de la nav) : le fond monte de bas en haut et le texte défile verticalement au
 * survol. Lien si `href`, sinon bouton.
 */
export default function Button({ children, variant = "cream", href, type = "button", onClick, disabled, className }: Props) {
  const v = VARIANTS[variant];
  const inner: ReactNode = (
    <>
      <span
        className={clsx("absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-expo group-hover:scale-y-100 group-focus-visible:scale-y-100", v.fill)}
        aria-hidden
      />
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full group-focus-visible:-translate-y-full">{children}</span>
        <span
          aria-hidden
          className={clsx("absolute inset-0 block translate-y-full transition-transform duration-500 ease-expo group-hover:translate-y-0 group-focus-visible:translate-y-0", v.hover)}
        >
          {children}
        </span>
      </span>
    </>
  );
  const cls = clsx(
    "group relative inline-block overflow-hidden whitespace-nowrap border px-5 py-3 text-center font-mono text-[14px] font-light uppercase leading-[21px] disabled:pointer-events-none disabled:opacity-40 xl:text-[16px]",
    v.box,
    className,
  );
  if (href)
    return (
      <AnchorLink href={href} className={cls}>
        {inner}
      </AnchorLink>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {inner}
    </button>
  );
}
