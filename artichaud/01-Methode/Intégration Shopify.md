---
tags: [methode, integration, shopify]
maj: 2026-12-01
source: recherche web du 1er décembre 2026 (shopify.dev, changelog Shopify, dépôts Horizon / Dawn / Skeleton, paquets npm gsap et lenis) ; pas encore de projet Shopify livré par Artichaud
---

# Intégration Shopify — boutique sur mesure, animée et éditable

Bonnes pratiques pour intégrer une maquette Figma au pixel près sous Shopify. Procédure pas à pas :
`plateformes/shopify.md` du [[Skill artichaud-maquette]]. Aucun projet Shopify n'a encore été livré : tout ce qui
suit vient de la documentation, à confirmer au premier projet.

**Versions au 1er décembre 2026** : Shopify CLI 5.1.0, theme-check 4.1.0, Horizon 4.5.0, Dawn 16.2.0, GSAP 3.15.1,
Lenis 1.3.29.

## 1. Approche

**Thème sur mesure en architecture Online Store 2.0** (templates JSON, sections, theme blocks), sur un socle de
l'agence. Composants commerce complexes repris de Horizon (licence de type MIT).

- **Horizon** : thème de référence depuis l'Edition Summer '25, framework de blocs génériques ; son README dit
  « Functional, not pixel-perfect ». Le forker pour une maquette = écraser beaucoup de CSS/JS et suivre un upstream
  rapide.
- **Dawn** : ancienne référence, pour maintenir les boutiques existantes.
- **Skeleton** (`shopify theme init`) : sa branche `main` est passée en « block-first » (`{% block %}`,
  `{% partial %}`), qui dépend d'une feature preview (juillet 2026) : ne pas livrer un client sur ce modèle ;
  épingler une release ou cloner son propre socle.
- Thème du Theme Store personnalisé : seulement si la maquette a été dessinée dessus.
- Hydrogen (headless) : seulement si le client n'a pas besoin de l'éditeur de thème.
- Visuel et animations dans le thème ; logique métier (avis, abonnements, formulaires, traduction) en apps « Built
  for Shopify » (moins de 10 points Lighthouse perdus), avec `@app` limité aux zones prévues.

## 2. Pixel perfect et édition par le client

Principe : **le client édite le contenu, pas la géométrie.**

- Une section du thème = une section de la maquette. Réglages : `inline_richtext`, `richtext`, `image_picker`,
  `url`, `product`, `collection` ; variantes fermées en `select` ; `range` borné ; `visible_if`.
- Theme blocks privés (`_nom`), static blocks (masquables, ni supprimables ni déplaçables), `max_blocks`, `limit`,
  `enabled_on` / `disabled_on`. Section blocks et theme blocks ne coexistent pas dans une même section.
- **Page verrouillée** : sections sans `presets`, posées dans le JSON → ni ajout ni suppression depuis l'éditeur.
- Contenus répétés (équipe, FAQ, témoignages) en metaobjects ; libellés de l'éditeur en français (`t:` +
  `locales/fr.schema.json`).
- Limites : 25 sections par template, 50 blocs par section, 1 250 blocs par template, 8 niveaux d'imbrication,
  `settings_data.json` ≤ 1,5 Mo. Aucun réglage par point de rupture.
- Hors contrôle : CSS personnalisé du client ; **Canvas** (octobre 2026) laisse Sidekick modifier les fichiers des
  thèmes custom, et un thème édité dans Canvas ne se télécharge plus ni ne se met à jour → livrer `AGENTS.md` et
  `DESIGN.md` (lus par Sidekick, 50 Ko max) et faire dupliquer le thème avant tout essai.

## 3. Design system

- `color_palette` (juin 2026, 2 à 20 couleurs nommées, recommandé pour les nouveaux thèmes) ; schémas de couleurs
  proposés en `select` dans les sections.
- Variables CSS générées dans un `{% style %}` du layout (le Liquid n'est pas rendu dans `{% stylesheet %}`).
- Police de marque en woff2 dans `assets/`, `@font-face` avant `content_for_header`, préchargée, non exposée dans
  l'éditeur ; `font_picker` seulement pour les polices de la bibliothèque Shopify. Vérifier la licence web.

## 4. Animations

- Fichiers locaux dans `assets/` (Theme Check signale les CDN). Poids : gsap 28 Ko gzip, ScrollTrigger 18 Ko,
  SplitText 3,7 Ko, Lenis 6 Ko. `<script defer>` dans l'ordre de dépendance, ou un bundle ESM unique.
- Événements de l'éditeur : `shopify:section:load` / `unload` / `select` / `deselect` / `reorder`,
  `shopify:block:select` / `deselect` (non annulables). Détection : `Shopify.designMode` (après
  `content_for_header`), `request.design_mode`.
- **Un Custom Element par section animée** : `connectedCallback` crée un `gsap.matchMedia()`,
  `disconnectedCallback` fait `mm.revert()` (l'éditeur retire puis remet la section à chaque modification).
- Lenis coupé en mode design (l'éditeur fait défiler jusqu'à la section) ; `data-lenis-prevent` et `lenis.stop()`
  sur tiroir panier, menu, recherche ; `refresh()` après les apps qui injectent du DOM.
- Ne jamais cacher l'image LCP derrière une animation JS (recommandation Shopify).
- Pin : aucun `transform` sur les ancêtres de l'élément épinglé.

## 5. Responsive et images

- `image_url` (largeur ou hauteur obligatoire, 5 760 px max) + `image_tag` (srcset, width, height, point focal) ;
  `widths` de 4 à 6 valeurs, toujours un `sizes` ; WebP/AVIF servis automatiquement.
- `image_tag` charge en eager les 3 premières sections et quand `section.index` vaut nil (éditeur) : écrire
  `{% unless section.index > N %}`, jamais `<=`. Héros : `loading: 'eager', fetchpriority: 'high', preload: true`.
- Les images de `assets/` ne sont pas redimensionnées : passer par `image_picker` ou Files.

## 6. Performance et SEO

- Seuils du Theme Store, bons planchers contractuels : Lighthouse performance ≥ 60, accessibilité ≥ 90 (accueil,
  produit, collection ; desktop et mobile). Lighthouse CI en GitHub Action.
- SEO natif : `page_title`, `page_description`, `canonical_url`, sitemap, `robots.txt.liquid`, hreflang ;
  `structured_data` sur produits et articles seulement (Organization et LocalBusiness à la main).
- URL imposées (`/products/`, `/collections/`, `/pages/`, `/blogs/`) ; checkout non thémable (pixel perfect jusqu'au
  panier).

## 7. Développement, vérification, déploiement

- Boutiques : dev store (non transférable), **client transfer store** pour une boutique à céder, accès collaborateur
  pour une boutique existante.
- CLI : `theme dev` (rechargement, `--theme-editor-sync`), `theme check`, `theme push --unpublished`, `theme share`,
  `theme preview --overrides`. **Après le lancement, exclure `templates/*.json`, `sections/*.json` et
  `config/settings_data.json`** des envois.
- Intégration GitHub : synchronisation branche ↔ thème (structure sans build ; branche compilée sinon).
- Vérification : aperçu `?preview_theme_id=…&pb=0`, captures aux largeurs Figma, animations coupées, comparaison par
  section (même chaîne que [[Comparaison pixel avec Figma]]), rendu dans l'éditeur de thème.
- Dans une session Claude, le **connecteur Shopify** donne `theme_bash` (modifier les fichiers d'un thème sur les
  serveurs Shopify, sans réseau), `theme_screenshot` (1440 et 390 px), `theme_commit`, `theme_publish`, et peut
  créer une PreviewStore verrouillée jusqu'à ce que l'utilisateur la réclame. Charger d'abord son skill
  `editing-themes`.

## 8. Pièges en venant de Figma ou de Next.js

1. Site multipage sans routeur : animations réinitialisées à chaque page ; transitions par View Transitions.
2. Pas de composants à état : le JS doit survivre aux re-rendus de l'éditeur.
3. Contenu élastique : pas de limite de caractères sur les réglages → tester des textes français longs.
4. `assets/` plat (pas de sous-dossiers, 20 Mo par fichier).
5. `section.index` nil dans l'éditeur → image LCP en lazy si la condition est mal écrite.
6. Un push CLI qui écrase les contenus du client.
7. Un thème dérivé de Dawn ou Horizon n'est pas éligible au Theme Store.

## Sources

- https://shopify.dev/docs/storefronts/themes/architecture/blocks
- https://shopify.dev/docs/storefronts/themes/architecture/limits
- https://shopify.dev/docs/storefronts/themes/architecture/sections/section-schema
- https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates
- https://shopify.dev/docs/storefronts/themes/architecture/settings/input-settings
- https://shopify.dev/docs/storefronts/themes/architecture/settings/fonts
- https://shopify.dev/docs/storefronts/themes/best-practices/editor/integrate-sections-and-blocks
- https://shopify.dev/docs/storefronts/themes/best-practices/javascript-and-stylesheet-tags
- https://shopify.dev/docs/storefronts/themes/best-practices/performance
- https://shopify.dev/docs/storefronts/themes/store/requirements
- https://shopify.dev/docs/api/shopify-cli/theme
- https://shopify.dev/docs/storefronts/themes/tools/github
- https://shopify.dev/docs/storefronts/themes/tools/lighthouse-ci
- https://shopify.dev/docs/apps/build/stores/client-transfer-stores
- https://shopify.dev/docs/storefronts/themes/seo/metadata
- https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid
- https://shopify.dev/changelog/posts/skeleton-theme-is-now-available
- https://shopify.dev/changelog/posts/color-palettes
- https://shopify.dev/changelog/posts/developer-preview-liquid-block-and-partial-tags
- https://www.shopify.com/news/introducing-canvas
- https://help.shopify.com/en/manual/online-store/themes/canvas/requirements
- https://raw.githubusercontent.com/Shopify/horizon/main/README.md
- https://community.shopify.dev/t/allow-turning-off-theme-editor-scroll-mechanism/28879
- https://webflow.com/blog/gsap-becomes-free
