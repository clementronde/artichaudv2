import type { ReactNode } from "react";
import Image from "next/image";

type Props = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  image: { src: string; alt: string; position?: string };
  children?: ReactNode;
};

/**
 * En-tête des pages intérieures, dans la composition du hero de l'accueil : photo à gauche, bloc bordeaux à droite avec le
 * titre de la page (H1) en Instrument Serif. La photo se dézoome à l'arrivée, le titre apparaît ligne par ligne.
 */
export default function PageHero({ label, title, intro, image, children }: Props) {
  return (
    <section className="relative flex w-full flex-col lg:h-[780px] lg:flex-row" aria-labelledby="titre-page">
      <div className="relative h-[52svh] min-h-[360px] w-full overflow-hidden bg-charbon lg:h-full lg:min-h-0 lg:w-1/2">
        <div data-zoom-in className="absolute inset-0 will-change-transform">
          <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={image.position ? { objectPosition: image.position } : undefined} />
        </div>
        <div className="absolute inset-0 bg-black/15" aria-hidden />
      </div>
      <div className="relative flex w-full flex-col justify-end bg-burgundy px-5 pb-14 pt-14 text-cream md:px-10 lg:w-1/2 lg:px-[56px] lg:pb-[72px] xl:pl-[138px] xl:pr-[60px]">
        <p data-fade className="label">
          {label}
        </p>
        <h1 id="titre-page" data-split className="mt-5 font-serif text-[clamp(44px,28px+3.9vw,88px)] font-normal uppercase leading-[1.02] [text-wrap:balance]">
          {title}
        </h1>
        {intro && (
          <div data-fade data-delay="0.2" className="body-text mt-8 max-w-[520px]">
            {intro}
          </div>
        )}
        {children && (
          <div data-fade data-delay="0.35" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
