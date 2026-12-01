---
tags: [methode, integration, wordpress, a-reproduire]
maj: 2026-12-01
source: recherche web du 1er décembre 2026 (pages wordpress.org lues à travers les extraits du moteur de recherche, voir « Limites ») et projet Chez Sophie WordPress
---

# Intégration WordPress — site vitrine sur mesure et animé

Bonnes pratiques pour intégrer une maquette Figma au pixel près sous WordPress, en laissant le client modifier son
contenu. Procédure pas à pas : `plateformes/wordpress.md` du [[Skill artichaud-maquette]]. Exemple complet :
[[Chez Sophie — site gîte]] (dossier `chezsophie-wp/`). Pièges rencontrés : [[Compétences — intégration pixel perfect]].

**Versions au 1er décembre 2026** : WordPress 7.0 (20 mai 2026) et 7.1 (19 août 2026, en maintenance) ;
theme.json version 3 (pas de version 4) ; GSAP 3.15.1 ; Lenis 1.3.

## 1. Approche

**Thème bloc (FSE) sur mesure, compositions (patterns) verrouillées, blocs core ; blocs personnalisés dynamiques
seulement si un bloc core ne suffit pas ; Secure Custom Fields ou ACF seulement pour des données structurées**
(tarifs, chambres, horaires).

- WordPress 7.0 : mode `contentOnly` par défaut pour les compositions non synchronisées et les template parts, CSS
  personnalisé par bloc, visibilité par appareil, menus mobiles en blocs, blocs déclarés en PHP seul.
- WordPress 7.1 : styles responsive (`@mobile`, `@tablet`) et points de rupture configurables, états `:hover` /
  `:focus` dans theme.json, éditeur toujours dans une iframe, traitement des images dans le navigateur.
- Méthode 10up : theme.json = source des tokens, vrais styles dans des fichiers CSS, blocs dynamiques par défaut.
- **ACF ou SCF** : SCF est le fork maintenu par WordPress.org (fonctions d'ACF PRO gratuites, même API `get_field`) ;
  ACF PRO si on veut un éditeur commercial et son support. Contexte du procès WP Engine / Automattic *(à vérifier)*.
- **Constructeurs de pages** (Elementor, Bricks, Oxygen, Breakdance) : DOM et CSS imposés, licence en plus, client
  qui peut casser la maquette. Seulement si le client veut créer lui-même de nouvelles mises en page (Bricks d'abord).

## 2. Pixel perfect et édition par le client

- Une section Figma = une composition verrouillée (ou un bloc dynamique `block.json` + `render.php`).
  `metadata.patternName` sur le groupe racine → le client modifie textes et images, pas la structure (vérifié sur
  Chez Sophie : 111 blocs, tous en `contentOnly`).
- Blocs personnalisés : `"apiVersion": 3`, `"role": "content"` sur les attributs modifiables (sinon masqués en
  `contentOnly`), `supports` inutiles coupés, `customCSS: false`. Blocs dynamiques plutôt que statiques (pas d'erreur
  « contenu inattendu » quand on change le HTML).
- Variantes de la maquette (bouton contour…) en `register_block_style()`, jamais en réglages libres.
- theme.json : `color.custom`, `defaultPalette`, `typography.customFontSize`, `defaultFontSizes`,
  `spacing.customSpacingSize`, `defaultSpacingSizes` à `false` ; `fontLibraryEnabled` à `false`.
- Client en rôle **Éditeur** (pas d'accès à l'éditeur de site). `allowed_block_types_all` pour limiter les blocs.
- **Ce qui casse la mise en page** : `blockGap` (marges entre enfants → `settings.spacing.blockGap: null`),
  `is-layout-constrained` (largeur imposée), classes `wp-container-…` qui changent d'un rendu à l'autre (ne jamais
  les cibler), patterns core et distants (à retirer pour un éditeur propre).

## 3. Design system dans theme.json

- Polices locales via `fontFace` (WordPress génère les `@font-face` sur le site et dans l'éditeur) ; pas de Google
  Fonts à distance (performance, RGPD).
- Typographie fluide possible (`fluid.min` / `fluid.max` → `clamp()`), ou `clamp()` écrits dans le CSS (choix de
  Chez Sophie, pour atteindre la valeur max exactement à la largeur de la maquette).
- `settings.custom` → variables `--wp--custom--*` partagées par le CSS et le JS (courbes, durées).
- CSS global du thème, ou `wp_enqueue_block_style()` par bloc ; `add_editor_style()` pour l'éditeur.

## 4. Animations

- GSAP entièrement gratuit, usage commercial compris, depuis le 30 avril 2025 (SplitText, ScrollSmoother, MorphSVG
  compris). Seule restriction : construire un outil visuel d'animation sans code concurrent de Webflow.
- Fichiers dans le thème (pas de CDN), `wp_register_script( …, [ 'strategy' => 'defer', 'in_footer' => true ] )`.
  Les scripts de `wp_enqueue_scripts` ne sont **pas** chargés dans l'éditeur (ceux de `enqueue_block_assets` si).
- Interactivity API : utile pour un état d'interface (menu, accordéon), pas pour épingler ou synchroniser au
  défilement : GSAP pour ça.
- **Blocs core sans attributs `data-*`** : déclarer les animations par classes (`anim-split`, `anim-parallax-18`…).
- Éviter le flash avant animation : classe `js` ajoutée en tête de `<head>`, états masqués sous
  `.js` + `prefers-reduced-motion: no-preference`, `@keyframes` de secours qui réaffiche si le JS ne tourne pas.
- Accessibilité : `gsap.matchMedia()` et pas de Lenis en mouvement réduit ; SplitText `autoSplit: true` avec les
  animations créées dans `onSplit`.
- Lenis : `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`,
  `lagSmoothing(0)` ; `data-lenis-prevent` sur modales et widgets en iframe.
- Barre d'administration : décale l'en-tête et les sections épinglées pour un utilisateur connecté (32 px, 46 px
  sous 782 px) : tester déconnecté, compenser avec `.admin-bar`.
- `ScrollTrigger.refresh()` après `load` et `document.fonts.ready` ; images avant une section épinglée chargées
  sans différé.

## 5. Responsive et images

- Points de rupture 7.1 par défaut : 480 et 782 px (`settings.viewport`), en px (mélanger em et px casse les
  requêtes média : tickets Trac #65833, #65865).
- `wp_get_attachment_image()` (ou le bloc Image relié à la médiathèque) donne `srcset` et `sizes` ; tailles
  d'images aux ratios de la maquette avec `add_image_size()`.
- WordPress ajoute `sizes="auto"` aux images en chargement différé (6.7) : à neutraliser pour les captures pleine
  page (fait par `scripts/capture.js`).
- AVIF accepté si le serveur sait le traiter ; en 7.1, traitement possible dans le navigateur.

## 6. Performance et SEO

- CSS des blocs chargé seulement pour les blocs présents ; préchargement spéculatif des liens actif par défaut (6.8).
- **SEOPress** (éditeur français, léger, Pro ≈ 49 €/an/site) ; Rank Math si budget nul ; jamais deux extensions SEO.
- JSON-LD du sous-type le plus précis (`LodgingBusiness`/`BedAndBreakfast`, `Restaurant`, sous-type de
  `HomeAndConstructionBusiness`), en désactivant celui de l'extension pour éviter les doublons.
- Sitemap natif `/wp-sitemap.xml` (remplacé par celui de l'extension) ; décocher « Demander aux moteurs de ne pas
  indexer » au lancement.

## 7. Local, démo, mise en ligne

- **Local** : wp-env (Docker ou runtime Playground), Local, WordPress Studio, ou Playground CLI
  (`npx @wp-playground/cli@latest server --auto-mount`) ; wp-now est abandonné (juin 2026). Dans une session cloud
  Artichaud : `scripts/wp-local.sh` (PHP intégré + SQLite, sans Docker ni WP-CLI), prouvé sur Chez Sophie.
- **Démo** : blueprint Playground (`installTheme` en `git:directory`, `refType` obligatoire avec une branche, `path`
  pour un sous-dossier), lien `https://playground.wordpress.net/?blueprint-url=…`.
- **Hébergement en France** : o2switch (≈ 7 € HT/mois, support français, le plus recommandé aux agences),
  OVHcloud (au-delà de l'offre Perso), Infomaniak (Suisse). PHP 8.3.
- **Mise en ligne** : thème dans Git, déployé par SFTP/rsync ou téléversé en zip ; après le lancement, la base et
  les médias appartiennent au client. `DISALLOW_FILE_EDIT`, sauvegardes, double authentification.

## 8. Pièges en venant de Figma ou de Next.js

- Blocs statiques = HTML enregistré dans le contenu : le changer rend les blocs existants « non valides ».
- Tailwind ne voit pas les classes stockées en base et son reset casse l'éditeur : tokens theme.json + CSS classique.
- Formulaires (extension + SMTP), métadonnées (extension SEO), redirections 301 des anciennes URL à prévoir.
- Pas de transitions entre pages comme une application : View Transitions natives du navigateur *(à vérifier)*.
- Multilingue à anticiper (Polylang ou WPML) : les gîtes reçoivent des touristes étrangers.

## Limites de la recherche

wordpress.org, make.wordpress.org et developer.wordpress.org n'étaient pas ouverts directement pendant la
recherche (réseau de la session) : les points « officiels » viennent des extraits du moteur de recherche. Relire la
note de développement concernée avant de figer une syntaxe nouvelle (7.0 / 7.1).

## Sources

- https://make.wordpress.org/core/2026/05/14/wordpress-7-0-field-guide/
- https://make.wordpress.org/core/2026/08/05/wordpress-7-1-field-guide/
- https://make.wordpress.org/core/2026/03/15/pattern-editing-in-wordpress-7-0/
- https://make.wordpress.org/core/2026/03/03/php-only-block-registration/
- https://make.wordpress.org/core/2026/08/05/responsive-block-styles-and-configurable-viewports-in-wordpress-7-1/
- https://make.wordpress.org/core/2026/08/03/iframed-editor-changes-in-wordpress-7-1/
- https://core.trac.wordpress.org/ticket/65833 · https://core.trac.wordpress.org/ticket/65865
- https://developer.wordpress.org/block-editor/reference-guides/theme-json-reference/theme-json-living/
- https://developer.wordpress.org/news/2025/07/you-dont-need-theme-json-for-block-theme-styles/
- https://developer.wordpress.org/block-editor/how-to-guides/enqueueing-assets-in-the-editor/
- https://gutenberg.10up.com/reference/Blocks/custom-blocks/
- https://make.wordpress.org/core/2024/10/18/auto-sizes-for-lazy-loaded-images-in-wordpress-6-7/
- https://wordpress.org/plugins/secure-custom-fields/
- https://www.advancedcustomfields.com/blog/acf-6-8-9-released/
- https://webflow.com/blog/gsap-becomes-free · https://gsap.com/resources/fouc/
- https://github.com/darkroomengineering/lenis/blob/main/README.md
- https://make.wordpress.org/playground/2026/06/08/wp-now-is-deprecated-migrate-to-playground-cli/
- https://wordpress.github.io/wordpress-playground/blueprints/steps/resources/
- https://www.seopress.org/features/local-seo/
- https://developers.google.com/search/docs/appearance/structured-data/local-business
- https://wpformation.com/choisir-hebergement-wordpress/
