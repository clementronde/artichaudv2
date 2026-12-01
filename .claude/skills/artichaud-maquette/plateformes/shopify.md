# Shopify — thème Online Store 2.0 sur mesure

Pour : site qui vend en ligne. Approche retenue : **thème sur mesure en architecture Online Store 2.0** (templates
JSON, sections, theme blocks), une section Shopify par section de la maquette, animations GSAP + Lenis dans les
fichiers du thème. Les composants commerce complexes (formulaire produit, sélecteur de variantes, tiroir panier,
recherche prédictive) peuvent être repris de Horizon (licence de type MIT). Pas de page builder, pas d'app pour le
visuel. Bonnes pratiques et sources : `01-Methode/Intégration Shopify.md` du vault.

## Ce qu'il faut savoir avant l'audit

- Le pixel perfect s'arrête au **panier** : le checkout n'est pas thémable (seulement couleurs, logo, polices via
  l'éditeur de checkout).
- URL imposées : `/products/`, `/collections/`, `/pages/`, `/blogs/`. Données structurées natives sur produits et
  articles seulement ; `Organization`/`LocalBusiness` à écrire à la main.
- Le client édite le contenu par l'éditeur de thème : réglages de section et de blocs. Le client peut aussi ajouter
  du CSS personnalisé et, depuis octobre 2026, laisser Sidekick (Canvas) modifier les fichiers : livrer `AGENTS.md`
  et `DESIGN.md` à la racine du thème, et lui faire dupliquer le thème avant tout essai.
- Pas de réglage par point de rupture : prévoir des paires desktop/mobile de réglages si une section en a besoin.
- Accès à demander à l'utilisateur (étape bloquante) : une **boutique** où installer le thème. Trois cas, dans
  l'ordre de préférence :
  1. **Connecteur Shopify** connecté à la session (outils `mcp__Shopify__*`) : lister les thèmes avec
     `graphql_query`, travailler sur un thème non publié avec `theme_bash` (charger d'abord le skill du connecteur
     `editing-themes` avec `use_skill`), vérifier avec `theme_screenshot` (1440 et 390 px), enregistrer avec
     `theme_commit`, ne jamais `theme_publish` sans accord. Sans boutique, le connecteur peut créer une
     **PreviewStore** (verrouillée par mot de passe jusqu'à ce que l'utilisateur la réclame) : seulement avec son
     accord explicite.
  2. **Shopify CLI** (`npm i -g @shopify/cli`) sur une boutique de développement ou une *client transfer store* :
     l'authentification se fait dans le navigateur de l'utilisateur, ou avec un mot de passe Theme Access qu'il
     fournit sans le coller dans la conversation.
  3. Aucun accès : construire le thème dans le dépôt, le valider avec `shopify theme check`, et livrer le zip avec
     les instructions. Dire clairement que le rendu n'a pas pu être comparé à Figma.

## Construire

1. Dossier `<slug>-shopify/` (structure plate imposée : `layout/`, `sections/`, `blocks/`, `snippets/`, `templates/`,
   `config/`, `locales/`, `assets/` — **sans sous-dossiers dans `assets/`**, 20 Mo max par fichier).
   Ajouter `"<slug>-shopify/**"` aux `globalIgnores` de `eslint.config.mjs`.
2. **Design system** : `config/settings_schema.json` avec un `color_palette` (couleurs nommées de la maquette) et
   des schémas de couleurs proposés en `select` dans les sections (pas de sélecteur libre). Variables CSS générées
   dans un `{% style %}` du layout (le Liquid n'est pas rendu dans `{% stylesheet %}`). Tokens statiques
   (espacements, rayons) dans `assets/base.css`.
3. **Polices de marque** : woff2 dans `assets/`, `@font-face` avec `asset_url` placé avant `{{ content_for_header }}`,
   préchargement de la graisse principale, `font-display: swap`, non exposées dans l'éditeur si la charte les fige.
4. **Une section par section Figma** (`sections/<nom>.liquid`) :
   - réglages de contenu : `inline_richtext` (titres), `richtext`, `image_picker`, `url`, `product`, `collection` ;
     variantes fermées en `select` (2 ou 3 mises en page réellement dessinées) ; `range` toujours borné ;
     `visible_if` pour masquer les réglages hors contexte ; libellés en français (`t:` + `locales/fr.schema.json`) ;
   - éléments répétés en theme blocks (`blocks/_<nom>.liquid`, privés grâce au `_`), avec `max_blocks` ; éléments
     fixes (média du hero, contrôles d'un carrousel) en **static blocks** (`{% content_for "block", type, id %}`) ;
   - **page verrouillée** : sections **sans `presets`**, posées dans `templates/index.json` dans l'ordre de la
     maquette → ni ajoutables ni supprimables par le client ; header et footer en section groups ;
   - limites : 25 sections par template, 50 blocs par section, 8 niveaux d'imbrication.
5. **Images** : `image_url` + `image_tag` avec `widths` (4 à 6 valeurs) et `sizes` ; image du premier écran avec
   `loading: 'eager', fetchpriority: 'high', preload: true` ; chargement différé à partir de la 3e section avec
   `{% unless section.index > 2 %}` (jamais `<=` : `section.index` vaut nil dans l'éditeur). Les photos passent par
   `image_picker` (redimensionnées par le CDN), pas par `assets/`.
6. **Animations** : `assets/gsap.min.js`, `ScrollTrigger.min.js`, `SplitText.min.js`, `lenis.min.js` en
   `<script src="{{ 'gsap.min.js' | asset_url }}" defer>` dans l'ordre de dépendance (pas de CDN : Theme Check
   signale `RemoteAsset`). Un **Custom Element par section animée** : animations créées dans `connectedCallback`
   (dans un `gsap.matchMedia()`), annulées dans `disconnectedCallback` par `mm.revert()` — l'éditeur re-rend une
   section en la retirant puis en la remettant. `ScrollTrigger.refresh()` sur `shopify:section:load` et
   `shopify:section:reorder` ; carrousels qui vont au bloc choisi sur `shopify:block:select`.
   **Lenis désactivé quand `Shopify.designMode` est vrai** (l'éditeur fait défiler lui-même jusqu'à la section).
   Ne jamais masquer l'image principale du premier écran derrière une animation JS (CSS `@keyframes` à la place).
   `data-lenis-prevent` et `lenis.stop()` sur le tiroir panier, le menu et la recherche.
7. **SEO** : `page_title`, `page_description`, `canonical_url` et Open Graph dans `layout/theme.liquid`,
   `structured_data` sur produits et articles, JSON-LD `Organization`/`LocalBusiness` écrit à la main.

## Servir et vérifier

- Connecteur : `theme_screenshot` du thème non publié (desktop 1440, mobile 390). Si la maquette n'est pas en
  1440 px, exporter Figma à 1440 de large pour `compare.py` (même largeur des deux côtés).
- CLI : `shopify theme dev --store <boutique>` (aperçu local avec rechargement), ou `shopify theme push --unpublished`
  puis l'aperçu `https://<boutique>.myshopify.com/?preview_theme_id=<id>&pb=0` (barre d'aperçu masquée) pour
  `capture.js` à la largeur de la maquette. Boutique protégée : `--store-password`.
- `shopify theme check --fail-level error` sans erreur ; Lighthouse ≥ 60 en performance et ≥ 90 en accessibilité
  (seuils du Theme Store, bon plancher contractuel), sur accueil, produit et collection.
- Vérifier aussi dans l'éditeur de thème : sections non supprimables, réglages compréhensibles, animations qui
  survivent à une modification de réglage.

## Mettre en ligne

- Boutique à céder au client : *client transfer store* (Dev Dashboard), puis transfert ; boutique existante :
  accès collaborateur. Pousser en non publié, faire valider, publier avec l'accord du client.
- Intégration GitHub (synchronisation branche ↔ thème) possible si le thème n'a pas d'étape de compilation.
- **Après le lancement**, exclure `templates/*.json`, `sections/*.json` et `config/settings_data.json` des envois
  (`.shopifyignore` ou `--ignore`) : sinon un envoi écrase les contenus saisis par le client.
- Coût récurrent à annoncer : abonnement Shopify (Basic ≈ 36 €/mois en mensuel), frais de transaction, apps.
