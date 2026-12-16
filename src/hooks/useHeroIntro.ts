'use client'
import { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

// Parallaxe du hero au scroll, et sonnerie de la pastille WhatsApp.
// L'entrée du hero (rideau, mots, pastilles) est en CSS, dans components/landing/landing.css : elle part au premier
// affichage. Lancée ici, à l'hydratation, elle cachait puis rejouait un hero déjà visible.
// Balisage attendu dans le scope : data-hero-zoom (image plus haute que son cadre), data-hero-content,
// data-hero-ring (pastille WhatsApp qui sonne) > data-hero-ring-wave (onde)
export function useHeroIntro(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Le logo WhatsApp sort de sa pastille et sonne, de temps en temps, une fois l'entrée du hero passée
      const ring = gsap.timeline({ repeat: -1, repeatDelay: 3.5, delay: 2.2 })
      ring.to('[data-hero-ring]', { scale: 1.35, x: -4, y: -8, duration: 0.35, ease: "back.out(3)" })
        .fromTo('[data-hero-ring]', { rotate: -14 }, { rotate: 14, duration: 0.07, repeat: 9, yoyo: true, ease: "sine.inOut" }, ">-0.05")
        .fromTo('[data-hero-ring-wave]', { scale: 1, opacity: 0.8 }, { scale: 2.2, opacity: 0, duration: 0.9, ease: "power2.out" }, "<")
        .to('[data-hero-ring]', { scale: 1, x: 0, y: 0, rotate: 0, duration: 0.5, ease: "power3.inOut" }, ">+0.05")

      // Au scroll : la photo descend moins vite que la page, le texte s'éloigne
      const scroll = { trigger: scope.current, start: "top top", end: "bottom top", scrub: true }
      gsap.to('[data-hero-zoom]', { yPercent: 12, ease: "none", scrollTrigger: scroll })
      gsap.to('[data-hero-content]', { y: -90, opacity: 0.3, ease: "none", scrollTrigger: scroll })
    })
  }, { scope })
}
