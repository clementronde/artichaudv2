"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';
import { useConsent } from '@/components/consent/ConsentProvider';

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/artichaud_studio/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/artichaud-studio' },
  { label: 'Tiktok', href: 'https://www.tiktok.com/@artichaud.studio' },
];

const Footer: React.FC = () => {
  const { t } = useLocale()
  const { openPreferences } = useConsent()

  const navItems = [
    { label: t.navbar.works, href: '/works' },
    { label: t.navbar.services, href: '/services' },
    { label: t.navbar.about, href: '/about' },
    { label: t.navbar.letsTalk, href: '/contact' },
  ]

  return (
    <>
      {/* SPACER */}
      <div className="footer-spacer pointer-events-none" />

      <footer
        className="footer-container relative flex flex-col justify-between"
        style={{
          zIndex: 1,
          backgroundColor: '#30041B',
          color: '#fff',
        }}
      >
        {/* TOP SECTION */}
        <div className="footer-content grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 max-w-7xl mx-auto w-full">

          {/* Colonne 1 - Let's talk */}
          <div className="flex flex-col gap-8">
            <h2
              className="text-4xl md:text-6xl lg:text-7xl font-normal tracking-tight"
              style={{ color: '#F70046' }}
            >
              {t.footer.letsTalk}
            </h2>
            <Link href="/contact" suppressHydrationWarning={true}>
              <motion.span
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 cursor-pointer text-base font-medium"
                style={{
                  borderColor: '#F70046',
                  color: '#F70046',
                }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(247, 0, 70, 0.1)' }}
                whileTap={{ scale: 0.95 }}
              >
                <span>→</span> {t.footer.getInTouch}
              </motion.span>
            </Link>
          </div>

          {/* Colonne 2 - Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-medium text-white mb-2">{t.footer.contactTitle}</h3>
            <a
              href="mailto:hello@artichaud-studio.com"
              className="text-white/60 hover:text-white transition-colors text-sm"
              suppressHydrationWarning={true}
            >
              hello@artichaud-studio.com
            </a>
            <a
              href="tel:0766489982"
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              07 66 48 99 82
            </a>
          </div>

          {/* Colonne 3 - Social */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-medium text-white mb-2">{t.footer.followTitle}</h3>
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                suppressHydrationWarning={true}
                target="_blank"
                className="text-white/60 hover:text-white transition-colors text-sm"
              >
                {social.label}
              </Link>
            ))}
          </div>

          {/* Colonne 4 - Overview + Services + Légal */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-medium text-white mb-2">{t.footer.overviewTitle}</h3>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                suppressHydrationWarning={true}
                className="text-white/60 hover:text-white transition-colors text-sm"
              >
                {item.label}
              </Link>
            ))}

            {/* --- SERVICES DÉTAILLÉS --- */}
            <h3 className="text-sm font-medium text-white mb-2 mt-6">{t.footer.servicesTitle}</h3>
            <Link
              href="/services/creation-site-internet"
              suppressHydrationWarning={true}
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              {t.footer.services.web}
            </Link>
            <Link
              href="/services/branding-identite-visuelle"
              suppressHydrationWarning={true}
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              {t.footer.services.branding}
            </Link>
            <Link
              href="/services/seo-referencement-naturel"
              suppressHydrationWarning={true}
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              {t.footer.services.seo}
            </Link>
            <Link
              href="/creation-site-internet"
              suppressHydrationWarning={true}
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              Création de site en Loire-Atlantique
            </Link>
            <Link
              href="/creation-site-internet-boulogne-billancourt"
              suppressHydrationWarning={true}
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              Création de site à Boulogne-Billancourt
            </Link>
            {/* Landings offre : liées depuis toutes les pages pour que Google les rattache aux requêtes « site internet artisan / restaurant » */}
            {[
              { href: '/creation-site-internet-artisan', label: 'Site internet pour artisan' },
              { href: '/creation-site-internet-restaurant', label: 'Site internet pour restaurant' },
              { href: '/creation-site-internet-7-jours', label: 'Site internet en 7 jours' },
              { href: '/refonte-site-internet', label: 'Refonte de site internet' },
              { href: '/analyse-site-internet-gratuite', label: 'Analyse gratuite de votre site' },
              { href: '/faq', label: 'Questions fréquentes' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                suppressHydrationWarning={true}
                className="text-white/60 hover:text-white transition-colors text-sm"
              >
                {item.label}
              </Link>
            ))}

            {/* --- MENTIONS LÉGALES --- */}
            <Link
              href="/mentions-legales"
              suppressHydrationWarning={true}
              className="text-white/40 hover:text-[#F70046] transition-colors text-xs uppercase tracking-wider mt-6"
            >
              {t.footer.legalNotices}
            </Link>
            <button
              type="button"
              onClick={openPreferences}
              className="text-left text-white/40 hover:text-[#F70046] transition-colors text-xs uppercase tracking-wider"
            >
              {t.consent.manage}
            </button>
          </div>
        </div>

        {/* BOTTOM SECTION - Giant Artichaud wordmark */}
        <div 
          className="footer-wordmark"
          aria-label="Artichaud"
        >
          <Image
            src="/artichaud.png"
            alt="Artichaud"
            width={1430}
            height={297}
            className="block h-auto w-full select-none"
            priority={false}
            sizes="100vw"
          />
        </div>
      </footer>
    </>
  );
};

export default Footer;
