import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollAnimations from "@/components/motion/ScrollAnimations";

/** Cadre commun des pages intérieures : navigation, contenu (écart de 110 px entre sections comme l'accueil), footer. */
export default function SitePage({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="flex flex-col items-stretch gap-[72px] overflow-x-clip md:gap-[96px] lg:gap-[110px]">
        {children}
        <Footer />
      </main>
      <ScrollAnimations />
    </>
  );
}
