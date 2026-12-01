---
name: artichaud-maquette
description: Intègre au pixel près un site Artichaud Studio à partir d'une maquette Figma (lien + notes), sur la plateforme choisie (WordPress, Shopify, Webflow, Wix Studio ou Next.js sur mesure). Demande d'abord la plateforme, puis audit obligatoire (polices, grille et alignements, couleurs, assets, animations possibles sur cette plateforme, responsive, critique SEO et mots-clés ciblés), construction selon les bonnes pratiques de la plateforme, comparaison chiffrée section par section avec Figma, corrections, aperçu en ligne, fiche projet dans le vault. À utiliser dès qu'un lien Figma de site ou de landing client est fourni pour intégration. Usage : /artichaud-maquette <lien Figma> [plateforme] [notes]
argument-hint: <lien Figma> [wordpress | shopify | webflow | wix | next] [notes : client, métier, ville, mots-clés, ton, fichiers joints…]
---

# Artichaud — maquette Figma → site pixel perfect, sur la plateforme du client

Entrées : `$ARGUMENTS` — un lien Figma (obligatoire), éventuellement la plateforme, puis des notes libres (client,
métier, zone géographique, mots-clés visés, ton, contraintes, fichiers joints comme des polices).
Sans lien Figma, demander le lien et s'arrêter.

## 0. Choisir la plateforme (toujours en premier)

Avant tout autre appel d'outil :

1. Si `$ARGUMENTS` nomme la plateforme (« wordpress », « wp », « shopify », « webflow », « wix », « next », « sur
   mesure », « code »), la retenir sans poser de question.
2. Sinon, la demander avec **AskUserQuestion** (une seule question, en-tête « Plateforme ») :
   « Sur quelle plateforme le site de <client> sera-t-il fait ? », avec ces options :
   - **WordPress** — le client modifie textes, photos et articles lui-même ; thème bloc sur mesure, hébergement
     au choix (o2switch conseillé) ;
   - **Shopify** — le site vend en ligne (boutique, panier, paiement) ; thème sur mesure, abonnement Shopify ;
   - **Webflow ou Wix Studio** — le client a déjà un compte ou veut un éditeur visuel ; on livre la structure,
     le code d'animation et un guide de montage, puis on vérifie le site publié ;
   - **Next.js sur mesure** — Artichaud maintient le site, animations sans limite, coût d'hébergement quasi nul.
   Si la réponse est « Webflow ou Wix Studio » sans préciser, demander lequel.
   Si l'utilisateur hésite, recommander d'après `01-Methode/Choisir la plateforme.md` du vault (gîte, restaurant,
   artisan, boutique) en une phrase, puis reposer la question.
3. Noter la plateforme en tête de `AUDIT.md` et suivre le guide correspondant, à côté de ce fichier :

| Plateforme | Guide de construction | Bonnes pratiques et sources (vault) |
|---|---|---|
| WordPress | `plateformes/wordpress.md` | `01-Methode/Intégration WordPress.md` |
| Shopify | `plateformes/shopify.md` | `01-Methode/Intégration Shopify.md` |
| Webflow, Wix Studio | `plateformes/webflow-wix.md` | `01-Methode/Intégration Webflow et Wix.md` |
| Next.js sur mesure | `plateformes/nextjs.md` | `02-Outils/Aperçu en ligne d'un site.md` |

Lire le guide de la plateforme **en entier** avant l'étape 2 : il dit ce que la plateforme permet (animations,
édition par le client, limites) et donc ce que l'audit doit prévoir.

## Lectures obligatoires dans le vault

Vault Artichaud : dossier `artichaud/` de la branche `claude/serene-hopper-oo0762` du dépôt
`clementronde/artichaudv2`, gardé à part de la branche principale. S'il n'est pas dans la copie de travail :
`git clone --branch claude/serene-hopper-oo0762 https://github.com/clementronde/artichaudv2.git artichaudv2-vault`.

- `06-Competences/Compétences — intégration pixel perfect.md` : les pièges déjà rencontrés, dont la section de la
  plateforme choisie (obligatoire) ;
- la note de bonnes pratiques de la plateforme (tableau ci-dessus) ;
- `01-Methode/Audit de maquette.md`, `Animations de site vitrine.md`, `Critique SEO d'un site vitrine.md` ;
- `02-Outils/Comparaison pixel avec Figma.md` et `Aperçu en ligne d'un site.md` ;
- les fiches de `05-Projets/` marquées `#a-reproduire` (ex. `Chez Sophie — site gîte.md`, versions Next et WordPress).

Boîte à outils, à côté de ce fichier : `template/` (socle Next.js), `template-wordpress/` (socle de thème bloc),
`scripts/` (capture, comparaison, aperçu en ligne, WordPress local, contrôle de l'éditeur, export statique).
Références d'implémentation : `chezsophie/` (Next.js) et `chezsophie-wp/` (WordPress), branche
`claude/zealous-bell-6oha5v` et `main`.

Livrables, dans cet ordre :
1. `<slug>/AUDIT.md` (ou `<slug>-<plateforme>/AUDIT.md`) : l'audit, plateforme comprise.
2. Le site sur la plateforme choisie, conforme à la maquette au pixel près à sa largeur de cadre.
3. Un tableau de comparaison chiffrée avec Figma, et la liste de ce qui a été corrigé.
4. Un aperçu en ligne (lien privé) ou l'URL de test de la plateforme, le code poussé sur la branche de travail.
5. Pour une plateforme éditable : ce que le client peut modifier, et comment mettre en ligne.

## 1. Lire la maquette

1. Analyser l'URL : `figma.com/design/<fileKey>/<nom>?node-id=<a>-<b>` → `fileKey`, `nodeId = a:b`.
2. Charger le skill `figma:figma-design-to-code` (obligatoire avant `get_design_context`), puis `create_session`.
3. `get_metadata` sur le nœud : repérer le cadre de page (sa largeur = **largeur de référence**, souvent 1440 ou 1512),
   les sections et leurs `y`, et les cadres **hors page** (variantes d'une même section = états d'une animation,
   ex. chapitres 01/02/03 ; éléments posés à `x` négatif ou au-delà du cadre = carrousel ou débordement voulu).
4. `get_screenshot` du cadre entier avec `maxDimension` = hauteur du cadre, l'enregistrer dans le scratchpad
   (`figma/full.png`), puis le découper en tranches d'environ 1100 px pour le regarder en entier.
5. `get_design_context` section par section (`excludeScreenshot: true`, `skillNames: "figma-design-to-code"`),
   plus le cadre complet une fois : il donne les positions relatives et l'ordre d'empilement (z-index) des décors.
   Faire aussi `get_design_context` sur chaque variante hors page et chaque illustration décorative isolée.
6. `get_variable_defs` sur le cadre : les couleurs et styles nommés.
7. Télécharger **tout de suite** chaque asset (`curl -sf -L -o`) dans le dossier d'images du projet (voir le guide de
   la plateforme) : les URL expirent. Vérifier le vrai format avec `file` (des « .png » sont souvent des JPEG),
   repérer les doublons avec `md5sum`.

## 2. Auditer avant de coder

Remplir `AUDIT.md` à partir du modèle `artichaud/_modeles/Fiche audit maquette.md`, en suivant la grille de
`Audit de maquette`, puis montrer à l'utilisateur un résumé court. L'audit couvre obligatoirement :

- **Plateforme** : celle retenue, et ce qu'elle change pour ce projet (ce que le client pourra modifier, animations
  faisables nativement ou en code, limites : voir le guide de la plateforme).
- **Polices** : familles, graisses, tailles, interlignages, approche, axes variables (taille optique !), source
  (Google Fonts, fichiers fournis, licence payante), licence **web** (distincte de la licence bureau), et leurs
  métriques (USE_TYPO_METRICS, voir les compétences).
- **Grille et alignements** : largeur de référence, marges latérales, colonnes et gouttières, espacement vertical
  entre sections, alignements récurrents (x communs), éléments volontairement hors grille.
- **Couleurs** : variables Figma, valeurs réellement rendues (échantillonner le screenshot avec PIL), noms de tokens.
- **Assets** : liste, rôle, recadrages (`object-position` à calculer), décors SVG et leur position exacte.
- **Animations possibles** : par section, adaptées au métier du client, aux indices de la maquette (variantes,
  débordements, numérotation) et **à la plateforme**, d'après `Animations de site vitrine`. Toujours une version sans
  animation (mouvement réduit).
- **Contenu modifiable** (plateformes éditables) : pour chaque section, ce que le client change (textes, photos,
  liste d'éléments) et ce qui reste fixe (mise en page, décors, animations).
- **Responsive** : comportement prévu de chaque section à 390, 768, 1024, 1280, la largeur de référence et 1920 px.
- **Critique SEO** : type de site, intention de recherche, mots-clés ciblés (principal, secondaires, locaux, longue
  traîne), critique du contenu de la maquette (H1, hiérarchie, volume de texte, lorem ipsum, CTA, NAP), ce qui sera
  implémenté, l'outil SEO de la plateforme, ce qui reste à faire par le client (`Critique SEO d'un site vitrine`).
- **Risques et questions** : licences de polices, contenu manquant, coquilles de la maquette, liens sans cible,
  accès à fournir (boutique Shopify, compte Webflow, hébergement).

Continuer sans attendre de validation, sauf blocage réel : une police payante absente sans équivalent gratuit
acceptable, une maquette incomplète au point de ne pas savoir quoi construire, ou un accès à la plateforme que seul
l'utilisateur peut donner (voir le guide). Dans ce cas, poser la question.

## 3. Construire

Suivre le guide de la plateforme. Règles communes à toutes les plateformes :

- **Une section Figma = un composant** (composant React, composition WordPress, section Shopify, composant Webflow),
  mise en page en flex/grid (jamais la position absolue brute de Figma, sauf décors).
- **Valeurs Figma en px** à la largeur de référence ; tailles de titres fluides avec un `clamp()` qui **atteint sa
  valeur max à la largeur de référence** (formule dans les compétences).
- **Polices auto-hébergées** en woff2 (fontTools, `python3 -I`, `t.flavor = "woff2"` ; Google Fonts : sous-ensemble
  latin avec **tous les axes utilisés**), métriques vérifiées, préchargement des 1 ou 2 fichiers du premier écran.
- **Images** : gros rasters en JPEG qualité 82, largeur ≈ 2 × la taille affichée (PIL, LANCZOS), recadrages Figma
  traduits en `object-position`, SVG tels quels à leur taille d'origine.
- **Animations** : GSAP + ScrollTrigger + SplitText (gratuits, usage commercial compris) et Lenis, servis par le
  site (pas de CDN), déclarées par attributs ou par classes selon la plateforme, dans `gsap.matchMedia()` avec
  `(prefers-reduced-motion: no-preference)`. Rien d'indispensable à la lecture ne doit rester caché sans JS (filets
  de sécurité CSS). Jamais d'animation qui cache l'image principale du premier écran.
- **SEO** : un seul H1, hiérarchie H2/H3, `alt` descriptifs, JSON-LD adapté au métier, titres et descriptions,
  sitemap. Corriger les coquilles évidentes de la maquette et les lister dans le rapport.

## 4. Vérifier contre Figma (obligatoire)

1. Servir le site (le guide de la plateforme dit comment : `next start`, WordPress local, aperçu Shopify, URL de test
   Webflow ou Wix).
2. Capture pleine page en mouvement réduit à la largeur de référence, images forcées en chargement immédiat :
   `node scripts/capture.js <url> <largeur> <hauteur> <sortie.png>`. Le script affiche aussi la position des
   sections : les comparer aux `y` de Figma.
3. Comparaison par section : `python3 scripts/compare.py figma/full.png <sortie.png> '<sections JSON>' <dossier>`.
   Objectif : **moins de 2 % de pixels différents par section**. Regarder chaque superposition (`blend-*.png`) :
   un texte dédoublé = un décalage ; mesurer l'élément fautif dans la page (`getBoundingClientRect`) et corriger.
4. États animés : capturer avec animations (`--motion`) en faisant défiler jusqu'aux sections épinglées, et comparer
   chaque état de repos aux cadres de variantes Figma.
5. Responsive : captures à 390 (iPhone 13), 1024, 1280, 1920 ; vérifier `scrollWidth === innerWidth` (aucun
   défilement horizontal) et la lisibilité (texte clair sur photo claire, etc.).
6. Plateforme éditable : vérifier aussi l'interface du client (WordPress : `scripts/wp-check.js`, aucun bloc
   invalide ; Shopify : rendu dans l'éditeur de thème ; Webflow : Edit mode).
7. Répéter jusqu'à l'objectif. Ce qui reste (rendu du texte à ±2 px, anticrénelage) est signalé, pas masqué.

## 5. Mettre en ligne

Suivre le guide de la plateforme : aperçu privé (Artifact, charger d'abord le skill `artifact-design`), URL de test
de la plateforme, ou les deux ; instructions d'hébergement pour une vraie adresse publique. Committer sur la branche
de travail et pousser.

## 6. Vault

Les notes vont dans le vault (sa branche), pas dans la branche du site client.

- Créer la fiche projet `artichaud/05-Projets/<Client> — site.md` (plateforme, charte, sections et animations
  retenues, ce que le client modifie, écarts mesurés, retours client dans l'ordre, bilan), sur le modèle de
  `Chez Sophie — site gîte.md`.
- Ajouter à `06-Competences/Compétences — intégration pixel perfect.md`, dans la section de la plateforme, chaque
  **nouveau** problème résolu (symptôme, cause, correction), et mettre à jour son champ `maj`.
- Une bonne pratique de plateforme apprise en cours de route va dans la note `Intégration <plateforme>`, sourcée.
- Si l'utilisateur fait des retours, les traiter point par point et les consigner dans la fiche projet.

## 7. Rapport final

En français simple, court, dans cet ordre : lien de l'aperçu ; plateforme et pourquoi ; tableau des écarts par
section ; erreurs trouvées et corrigées ; animations par section ; ce que le client peut modifier (plateformes
éditables) ; résumé SEO (mots-clés retenus, ce qui est fait, ce qui reste) ; mise en ligne (hébergement, étapes,
coût récurrent) ; « À savoir » (licences de polices, coquilles corrigées, contenus à fournir, liens sans cible, ce
qui n'a pas pu être testé). Signaler un dépôt public si des fichiers sous licence restrictive y sont committés.
