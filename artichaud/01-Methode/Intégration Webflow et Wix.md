---
tags: [methode, integration, webflow, wix]
maj: 2026-12-01
source: recherche web du 1er décembre 2026 (pages Webflow, GSAP et Wix lues à travers les extraits du moteur de recherche, réseau de la session fermé à ces sites) ; pas encore de projet Webflow ou Wix livré par Artichaud
---

# Intégration Webflow et Wix Studio — sites vitrines animés

Bonnes pratiques pour reproduire une maquette Figma animée sur Webflow ou Wix Studio. Procédure :
`plateformes/webflow-wix.md` du [[Skill artichaud-maquette]] (guide de montage + code d'animation livrés, puis
vérification du site publié). Choix de la plateforme : [[Choisir la plateforme]].

## Webflow

**GSAP** : racheté par Webflow (octobre 2024), entièrement gratuit depuis le 30 avril 2025 (SplitText,
ScrollSmoother, MorphSVG compris). SplitText réécrit (50 % plus léger). Versions 3.14 (déc. 2025), 3.15 (avril 2026).

**De Figma à Webflow**
- Plugin officiel Figma to Webflow : Auto Layout obligatoire, Chrome ou appli Figma, variables synchronisées en
  px/em/rem, composants convertis seulement en mode synchronisation, aucune interaction transférée ; modes de
  variables (clair/sombre) non supportés *(sources contradictoires, à vérifier)*.
- Usage conseillé : le plugin pour les variables et les gros blocs, puis reconstruction propre en **Client-First
  (Finsweet)** : classes de composant (`section_hero`, `hero_content`), utilitaires (`padding-global`,
  `container-large`, `padding-section-large`, `heading-style-h2`), tailles en rem, option « Fluid responsive ».
- Variables Webflow : `clamp()`, `calc()`, `min()`, `max()`, `color-mix()` acceptés.
- Composants : props, variants, slots ; interactions limitées à un composant possibles.

**Animations natives — Interactions with GSAP** (été 2025, par défaut sur les nouveaux sites) : déclencheur →
cible → action, timeline, SplitText, stagger, scrub au défilement (ScrollTrigger), Lottie/Spline/Rive, presets,
chargement par page. Épinglage : seulement des tutoriels tiers *(à vérifier)*. Défilement fluide : code obligatoire.

**Code personnalisé**
- *Site settings → GSAP integration* : Webflow héberge et enregistre les plugins, mais les charge sur tout le site ;
  pour une page seulement, une balise `<script>` dans les réglages de la page.
- Code dans *Page settings → Before `</body>`* ou un Embed, 50 000 caractères par champ, non dépanné par le support.
- Organisation : un bundle versionné (jsDelivr depuis GitHub ou Webflow Cloud) déclenché par des attributs
  `data-anim` ; Lenis synchronisé à GSAP.
- Retours d'agences (Codrops 2026) : Lenis coupé sur mobile (sticky saccadé quand la barre d'adresse se replie) ;
  cartes empilées en `position: sticky` + un seul ScrollTrigger en scrub, plutôt qu'un pin par carte.
- Un seul propriétaire par élément (pas d'interaction native + ScrollTrigger codé sur la même cible).
- Mouvement réduit : lecture conditionnelle « no animation » / « skip to end » ; `gsap.matchMedia()` dans le code.

**Responsive** : base Desktop (≥ 992 px), puis 991, 767, 478 ; options 1280, 1440, 1920 ; styles en cascade.

**Édition client** : l'ancien Editor est retiré (4 août 2026) → Edit mode et *client seats* (rôles Marketer,
Content editor, Reviewer), compte Webflow obligatoire, sièges gratuits sur les plans Workspace. Mettre en CMS ou en
props tout ce que le client modifie ; vérifier que les éléments masqués avant animation restent éditables.

**SEO** : balises, méta et Open Graph par page et sur les modèles CMS, sitemap, redirections 301, JSON-LD en code
alimenté par le CMS, Localization avec hreflang (payante). llms.txt sans effet SEO prouvé (Webflow le dit).

**Coûts** (refonte du 13 mai 2026) : Starter gratuit, Basic ≈ 15 $/mois (sans CMS), Premium ≈ 25 à 39 $/mois
*(à vérifier sur webflow.com/pricing)*, plus le Workspace.

**Export** : HTML/CSS/JS possible mais CMS vide, formulaires et langues hors service : porte de sortie, pas
portabilité. DevLink exporte des composants React (interactions GSAP comprises).

**Pièges** : code personnalisé absent du canvas du Designer (tester sur `*.webflow.io`) ; flash avant animation
(état initial en CSS) ; GSAP chargé deux fois ; pin-spacer qui casse flex/grid ; `refresh()` après polices et images ;
ancres avec Lenis via `lenis.scrollTo`.

## Wix Studio

- Studio Editor (2023) ; **Studio Two** annoncé le 2 novembre 2026 (IA, couche React/TypeScript, export React en
  bêta, sans migration depuis Studio) : trop jeune pour un client.
- **Fidélité** : grilles de section, CSS grid avancée, stacks, `global.css` ; texte proportionnel à l'écran
  (pas pour boutons et formulaires) ; plugin Figma to Wix Studio (largeur du frame = largeur d'édition, polices
  téléversées d'abord). Points de rupture : ≥ 1001, 751-1000, 320-750, personnalisables. Statique au pixel près :
  oui ; motion design avancé : non.
- **Animations natives** (Motion) : entrée, boucle, défilement lié à la position, souris, clic, sticky, cartes
  empilées par sticky + « Shrink ». Pas de timeline maîtresse ni de défilement fluide natif.
- **Code** : Velo (`$w`, pas de DOM, timeline `wix-animations`) ; GSAP réel seulement dans un **Custom Element**
  qui contient toute la section (plus éditable visuellement), avec plan Premium et domaine connecté ; sécurité
  frontend renforcée (décembre 2025) qui peut bloquer d'anciens scripts.
- **Édition client** : rôle « Client », permissions par page, CMS, apps Bookings / Restaurants / Stores.
- **SEO** : rendu serveur, réglages par page, redirections ; JSON-LD limité *(à vérifier)* ; pas d'accès aux en-têtes.
- **Coûts** : ≈ 17 à 159 $/mois selon le forfait ; en France à partir de 16,80 € TTC/mois *(à vérifier)*.
- **Pièges** : aucun export du code ; un site Wix classique ne passe pas à Studio.

## Vérifier contre Figma

1. Exports Figma à l'échelle 1 aux largeurs de la maquette.
2. Playwright sur l'URL publiée (`*.webflow.io`, URL Wix gratuite), polices chargées, défilement complet pour les
   images différées et les entrées animées.
3. Neutraliser les animations : Webflow → `emulateMedia({ reducedMotion: 'reduce' })` + « skip to end » ; Wix →
   défilement lent et attente de la fin des animations.
4. Comparaison par section ([[Comparaison pixel avec Figma]]) ; sur Wix, découper par coordonnées (identifiants
   `comp-…` instables).

## Sources

- https://webflow.com/blog/gsap-becomes-free · https://gsap.com/community/standard-license/
- https://help.webflow.com/hc/en-us/articles/40538857574419-Use-GSAP-in-Webflow
- https://help.webflow.com/hc/en-us/articles/46300264646803-Interactions-with-GSAP-vs-Classic-Interactions
- https://webflow.com/updates/introducing-webflow-interactions-powered-by-gsap
- https://webflow.com/integrations/figma-to-webflow
- https://finsweet.com/client-first/docs/fluid-responsive
- https://help.webflow.com/hc/en-us/articles/41843932314259-Use-functions-in-variable-values
- https://webflow.com/blog/legacy-editor-deprecation · https://webflow.com/updates/client-seats
- https://webflow.com/blog/simplified-plans-and-updated-pricing-2026
- https://brixtemplates.com/blog/can-you-export-a-webflow-website-understanding-code-export-limitations
- https://tympanus.net/codrops/2026/01/14/a-site-for-sore-eyes-combining-gsap-and-webflow-to-showcase-flim/
- https://tympanus.net/codrops/2026/06/10/building-horeca-advanced-motion-design-in-webflow-without-the-performance-trade-offs/
- https://www.wix.com/press-room/home/post/wix-introduces-studio-two-a-truly-open-ai-native-visual-editor-for-professional-web-creation
- https://www.wix.com/studio/academy/tutorials/stacked-card-scrolling-effect
- https://support.wix.com/en/article/studio-editor-adding-a-custom-element
- https://dev.wix.com/docs/develop-websites-sdk/code-your-site/best-practices/about-frontend-security
- https://support.wix.com/en/article/studio-editor-managing-breakpoints
- https://support.wix.com/en/article/studio-editor-exporting-your-designs-from-figma
- https://support.wix.com/en/article/wix-studio-inviting-a-client-to-join-a-site
