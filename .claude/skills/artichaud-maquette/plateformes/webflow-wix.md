# Webflow et Wix Studio — montage guidé, code d'animation livré, vérification sur le site publié

Ces deux plateformes se construisent dans leur éditeur visuel, dans le navigateur. Sans connecteur qui pilote
l'éditeur, Claude ne monte pas le site lui-même : il livre **un guide de montage section par section, le code
d'animation et les réglages**, puis **vérifie le site publié** contre Figma et corrige le guide ou le code.
Bonnes pratiques et sources : `01-Methode/Intégration Webflow et Wix.md` du vault.

Avant de commencer, chercher un connecteur Webflow ou Wix dans la session (`ListConnectors` ou les outils
disponibles) : s'il existe, charger ses instructions et l'utiliser pour créer variables, classes et éléments ; sinon,
procéder comme ci-dessous.

## Webflow

### Ce qu'il faut savoir avant l'audit

- Animations : **Interactions with GSAP** natives (déclencheur → cible → action, SplitText, scrub au défilement)
  couvrent la plupart des entrées et des effets liés au défilement. Le défilement fluide (Lenis), les sections
  épinglées complexes et les carrousels en boucle demandent du **code**. Règle : un seul propriétaire par élément
  (jamais une interaction native et un ScrollTrigger codé sur la même cible).
- Édition client : **Edit mode** et *client seats* (le client a un compte Webflow) ; tout ce qu'il modifie va en CMS
  ou en propriétés de composants.
- Le code personnalisé ne tourne pas dans le canvas du Designer : il se teste sur l'URL `*.webflow.io`.
- Coût : plan de site Basic (≈ 15 $/mois, sans CMS) ou Premium (≈ 25 à 39 $/mois, CMS), plus le Workspace de l'agence.

### Livrer

Dossier `<slug>-webflow/` :

1. `GUIDE.md` — montage section par section :
   - **variables** à créer (couleurs, tailles fluides en `clamp()`, espacements) avec leurs valeurs Figma ;
   - **classes Client-First** (`section_<nom>`, `<nom>_component`, utilitaires `padding-global`, `container-large`,
     `padding-section-large`, `heading-style-h2`…), tailles en rem (base 16 px) ;
   - pour chaque section : structure des éléments (arbre), classes, réglages par point de rupture (base 992 px et
     plus, 991, 767, 478 ; 1280/1440/1920 si la maquette le demande), composants et leurs propriétés, ce qui va en
     CMS ;
   - interactions natives à créer (déclencheur, cible, actions, durées et courbes de la maquette) ;
   - **attributs personnalisés** `data-anim="…"` à poser sur les éléments animés par le code ;
   - polices à téléverser (woff2, licence web) et images à importer (déjà compressées, avec `alt`).
2. `anim.js` — un seul fichier : Lenis + GSAP synchronisés, animations déclenchées par `data-anim` (même logique que
   `template/src/components/motion/ScrollAnimations.tsx`), `gsap.matchMedia()` et mouvement réduit, `ScrollTrigger.refresh()`
   après polices et images. GSAP et ses plugins activés dans *Site settings → GSAP integration* (pas de second
   chargement par CDN) ; Lenis inclus dans le fichier. Hébergement de `anim.js` : jsDelivr depuis le dépôt GitHub,
   **épinglé à un commit**, ou Webflow Cloud.
3. `head.html` et `before-body.html` — les extraits à coller dans les réglages du site ou de la page (50 000
   caractères maximum par champ) : CSS d'état initial (éviter le flash avant animation), balise du script.

### Vérifier

Captures et comparaisons de l'étape 4 du skill sur l'URL `*.webflow.io` (autoriser l'hôte dans le réseau de la
session si besoin), avec `emulateMedia({ reducedMotion: 'reduce' })` et la lecture conditionnelle « skip to end »
des interactions natives. Corriger le guide ou `anim.js`, faire republier, recomparer.

## Wix Studio

### Ce qu'il faut savoir avant l'audit

- Fidélité statique au pixel près réaliste (grilles de section, CSS grid avancée, `global.css`). Motion design
  avancé : **non**. Animations natives (onglet Motion : entrée, boucle, défilement lié à la position, sticky, cartes
  empilées par sticky + « Shrink ») ; pas de timeline maîtresse, pas de défilement fluide natif.
- GSAP ou Lenis réels : seulement dans un **Custom Element** (Web Component) qui contient toute la section animée,
  dont le contenu n'est alors plus éditable visuellement par le client (sauf attributs ou CMS). Conditions : plan
  Premium, domaine connecté, sans publicité Wix. Limiter à une ou deux sections et **l'écrire dans le devis**.
- Velo (`$w`) n'accède pas au DOM ; aucun export du code (dépendance totale à Wix). Studio Two (novembre 2026) est
  trop jeune pour un projet client.

### Livrer

Dossier `<slug>-wix/` : `GUIDE.md` (montage section par section, points de rupture 1001 / 751-1000 / 320-750,
réglages de texte proportionnel, animations natives à régler), et pour chaque section en Custom Element un fichier
`<section>.js` autonome (le Web Component, GSAP importé dans le fichier) avec ses attributs.

### Vérifier

Sur l'URL publiée : faire défiler lentement et attendre la fin des animations natives avant la capture (elles ne
sont pas pilotables par code), découper les sections par coordonnées (les identifiants `comp-…` sont instables).
