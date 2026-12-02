---
tags: [competences, methode, integration, a-reproduire]
maj: 2026-12-02
source: projet Chez Sophie (05-Projets/Chez Sophie — site gîte.md), intégration Figma, 4 séries de retours client, puis version WordPress
---

# Compétences acquises — intégration pixel perfect

Ce que l'intégration du site [[Chez Sophie — site gîte]] nous a appris. Chaque point a déjà coûté un écart visible avec Figma : les vérifier **avant** de chercher ailleurs. C'est la base de la commande [[Skill artichaud-maquette]] ; compléter cette page à chaque nouveau problème résolu.

## 1. Typographie

- **`leading-normal` de Tailwind vaut 1,5**, pas l'interlignage natif de la police. Figma `leading-[normal]` → écrire `leading-[normal]` (valeur CSS) ou la valeur calculée en px.
- **USE_TYPO_METRICS** : si une police active ce drapeau avec des métriques « typo » différentes de « hhea » (cas de PP Editorial Old : typo 820/-300, hhea 1100/-300/100), Linux et Windows placent la ligne de base **~9 px plus haut** que macOS et Figma. Contrôle :
  ```bash
  python3 -I -c "from fontTools.ttLib import TTFont as T;t=T('police.woff2');h=t['hhea'];o=t['OS/2'];print(t['head'].unitsPerEm,h.ascent,h.descent,h.lineGap,o.sTypoAscender,o.sTypoDescender,o.sTypoLineGap,bool(o.fsSelection&128))"
  ```
  Correction : `declarations` de `next/font/local` avec `ascent-override`, `descent-override`, `line-gap-override` = valeurs hhea ÷ unitsPerEm, en %.
- **Taille optique** : une police variable avec axe `opsz` (Google Sans Flex…) change de chasse selon la taille. Sans l'axe dans le fichier, le texte est **~3 % plus étroit** que Figma (crédit du footer : 226 px au lieu de 233). Demander l'axe à Google Fonts (`opsz,wght@6..144,200..700`).
- **`clamp()` trop petit à la largeur de référence** : la formule doit atteindre son max à la largeur de la maquette. Pour un min `m` à 375 px et un max `M` à 1440 px : pente `p = (M − m) / 1065`, valeur `clamp(m, (m − 375·p)px + 100·p vw, M)`. Vérifier en mesurant la hauteur des titres (n lignes × interlignage).
- **Espaces de taille différente** dans un paragraphe (Figma met parfois un espace en 45 px dans un texte en 38 px) : `<span className="text-[1.18em] leading-[0]"> </span>`, sinon la ligne grandit de ~11 px.
- Les retours à la ligne voulus de la maquette (un paragraphe par ligne dans Figma) → `<br />`.
- **Licence** : la version Befonts de PP Editorial Old est « Personal Use Only ». Interdit sur un site client sans licence web (Pangram Pangram), et à ne pas committer dans un dépôt public.

## 2. Mise en page

- Recadrage d'image Figma `h-[215.6%] top-[-94.81%]` → `object-position: 50% Y%` avec `Y = |top| ÷ (h − 100)`. Ici `94,81 ÷ 115,6 = 82 %`.
- Décor **ancré au bord de la page** (branche qui sort du bord gauche) alors que le contenu est centré : `left: calc(-57px - max(var(--g), (100cqw - 1512px) / 2 + var(--g)))` avec `container-type: inline-size` sur la section (`cqw` évite l'erreur due à la barre de défilement de `vw`).
- Décor « derrière le bloc, dont seule la tige dépasse » (fleur du footer) : deux exemplaires, l'un sous le bloc, l'autre dans le bloc (`overflow: clip`), mêmes positions, **mêmes durées d'animation** (sinon ils se désynchronisent).
- Bande centrée plus large que l'écran : `justify-content: center` déborde des deux côtés. Le parent ne doit pas couper ; `overflow-x: clip` seulement sur `main`. `overflow: clip` ne casse pas `position: sticky`, `overflow: hidden` si.
- Les URL d'assets Figma **expirent** : tout télécharger dès la lecture. Les « .png » sont souvent des JPEG de 8 à 15 Mo → JPEG qualité 82 à 2 × la taille affichée (≈ 120 Mo → 6 Mo sur Chez Sophie).
- Texte clair sur photo claire en mobile (ciel du footer) : voile dégradé réservé au mobile.

## 3. Animations (GSAP, ScrollTrigger, Lenis)

- **Épinglage dans un parent flex** (le `<main>` en `flex-col`) : ScrollTrigger désactive l'espace réservé par défaut et la suite de la page passe par-dessus. Envelopper la section dans un `<div>` bloc et passer `pinSpacing: true`.
- **Transform CSS posé avant hydratation** (`translateY(100%)` pour cacher un panneau) : GSAP le lit en pixels et le garde **en plus** de `yPercent`. Mettre `y: 0` dans le `from` et le `to`.
- **`filter: none` → `brightness(0.8)`** : GSAP part de `brightness(0)`, la carte devient presque noire. Toujours un `fromTo` depuis `brightness(1)`.
- **Masques de lignes (SplitText)** : ils rognent jambages et accents avec un interlignage serré. `unclipDescenders` du socle, puis `revert()` en fin d'animation.
- **Texte qui disparaît trop tôt** dans une section épinglée (retour client : « je ne vois pas le texte du premier point ») : ne pas faire disparaître le texte sortant en fondu ; laisser le panneau entrant le recouvrir, et garder un temps de lecture au début (`tl.to({}, { duration: 0.45 })`).
- **Pile de cartes collantes** : sans précaution, les cartes du dessous se tassent sous la dernière en fin de section. Marges qui s'annulent (`margin-bottom: (n−1−i)·pas`, `margin-top: −(n−i)·pas`) pour que la pile reparte d'un bloc, et `min-height` du titre collant = hauteur visuelle de la pile pour qu'ils se libèrent ensemble.
- **ScrollTrigger et éléments collants** : ne jamais utiliser un élément `sticky` comme déclencheur ; calculer les positions à partir du conteneur non collant et des hauteurs.
- Décor qui suit un titre collant : il peut chevaucher la section suivante en fin de course → `data-sticky-fade`.
- Filets de sécurité : rideau d'ouverture et éléments `data-intro` réapparaissent seuls après 5–6 s si les scripts ne se chargent pas (animation CSS `forwards`, qui l'emporte sur les styles en ligne).

## 4. Vérification

- **Images en chargement différé** absentes des captures pleine page : passer toutes les `img` en `loading="eager"` et faire défiler la page avant la capture (fait par `scripts/capture.js`).
- **Port déjà occupé** : `next start` échoue en silence et l'ancien serveur répond (CSS en erreur 500). `fuser -k 3100/tcp` avant de relancer.
- Mesurer une largeur de texte : servir les polices en HTTP (`python3 -m http.server`), pas en `file://` dans une page vide (la police ne se charge pas, la mesure est fausse).
- Un écart de 1–2 px sur des liens de menu vient du rendu du texte (Figma ≠ navigateur) : le signaler, ne pas décaler les éléments pour « tricher ».
- Objectif tenu sur Chez Sophie : **0,4 à 1,8 % de pixels différents par section** à 1512 px.

## 5. Retours client à anticiper

- Les numéros 01/02/03 d'une maquette sont lus comme une narration : la cliente voulait un rideau entre chapitres, **pas** une pile de cartes. La pile de cartes allait sur la section « titre à gauche + cartes à droite ».
- Toujours confirmer où va un effet demandé (« les cartes s'empilent ») quand plusieurs sections ont des cartes : une mauvaise section = une itération perdue.
- Bouton du hero en blanc avec texte de couleur : demandé après coup ; vérifier le contraste (vert #b2a837 sur blanc ≈ 2,3:1, à signaler).

## 6. WordPress (thème bloc)

Appris en portant Chez Sophie en thème bloc WordPress 7.1 (bonnes pratiques générales : [[Intégration WordPress]]).

- **Blocs « invalides » dans l'éditeur** : le HTML d'une composition doit être exactement celui que le bloc core
  produirait. Une classe présente dans `class=""` mais absente du `className` du commentaire JSON (ou l'inverse), une
  balise ajoutée à la main (`<strong class="…">` dans un paragraphe) → bloc invalide. Contrôle : `scripts/wp-check.js`
  (`invalid []` attendu). Les éléments purement décoratifs (voile du hero, clones de galerie, bouton du menu mobile)
  se créent en JS.
- **Pas d'attributs `data-*` sur les blocs core** : animations déclarées par classes (`anim-parallax-18`,
  `anim-drift-m90`), valeur lue dans le nom de la classe.
- **Verrouiller sans bloc personnalisé** : `metadata.patternName` sur le groupe racine de chaque composition → mode
  `contentOnly` en WordPress 7 (textes et images modifiables, structure protégée).
- **Spécificité contre les styles des blocs** : `.wp-block-image` met une marge et `height: auto` en (0,1,1) ;
  remettre à zéro avec `figure.wp-block-image` et cibler nos images en `figure.<préfixe>-… img` (0,1,2), quel que soit
  l'ordre de chargement des feuilles.
- **Ordre des règles CSS** : une règle de base écrite *après* le `@media` qui la surcharge l'annule (le titre
  `position: sticky` des Activités redevenait `relative`). Base d'abord, `@media` ensuite.
- **Apostrophes** : `wptexturize` remplace `'` par `’`, plus large → retours à la ligne décalés par rapport à la
  maquette. `add_filter( 'run_wptexturize', '__return_false' )` si la maquette utilise l'apostrophe droite.
- **Espaces de la maquette** : deux espaces plus larges (45 px au lieu de 38) fixaient les retours à la ligne de
  l'accroche ; WordPress les fusionne → `<span class="cs-gap"> </span>` avec une taille de police agrandie.
- **Captures pleine page** : WordPress ajoute `sizes="auto"` aux images différées ; même en `loading="eager"` elles
  restent vides hors écran → retirer `auto,` de `sizes` avant la capture (fait par `scripts/capture.js`).
- **Scripts PHP lancés hors WordPress** : ne pas nommer une variable `$wp` (écrase l'objet global : « add_query_var()
  on string ») ni `$theme` (effacée par `wp-settings.php`) → un seul tableau au nom distinctif (`$artichaud`).
  Après `switch_theme()`, le `functions.php` du thème n'est pas encore chargé : le `require` soi-même.
- **Nom du site avec apostrophe** : jamais entre guillemets simples dans du PHP généré ; nowdoc ou
  `wp_get_theme()->get( 'Name' )` (piège trouvé en testant `wp-new-theme.sh`).
- **Langue française dans un conteneur** : `wp_download_language_pack()` échoue (« A valid URL was not provided ») car
  PHP ne résout pas les hôtes derrière le proxy ; télécharger le zip `fr_FR` avec curl (fait par `wp-local.sh`). Sur
  un vrai hébergement, l'appel fonctionne.
- **Serveur PHP intégré** : `php -S` doit avoir `-t wordpress` (sinon les fichiers statiques sont en 404), et être
  lancé avec `exec` et ses redirections sur le sous-shell, sinon un pipe reste ouvert et le script ne rend jamais la
  main.
- **WP-CLI et Playground CLI indisponibles ici** (exécutable téléchargé refusé, Playground sans réseau) : installation
  et contenu par de petits scripts PHP qui chargent `wp-load.php`.
- **Ordre des articles** : la Query Loop trie par date ; dater les articles de démonstration dans l'ordre de la maquette.
- **Composition incluse dans un script** : un `include` de composition au niveau global écrase les variables du
  script (`$p` d'une boucle de la composition « chapitres » remplaçait la fonction `$p()` du script de contenu :
  « Call to undefined function … »). Inclure les compositions **dans une fonction** (`$build`), déjà fait dans le socle.
- **Gabarits HTML et liens** : un gabarit ne peut pas appeler `home_url()` ; un lien écrit `/blog/` casse dans un
  sous-dossier et dans l'aperçu statique → filtre `render_block` qui réécrit `href="/` en adresse complète.
- **Formulaires dans l'aperçu statique** : aucun serveur ne répond. `wp-static-export.py` ajoute
  `window.artichaudStaticPreview = true` à chaque page ; les scripts affichent alors la confirmation avec une
  mention « aperçu de démonstration » au lieu d'un faux envoi ou d'une erreur.
- **Bouton à texte doublé** (effet de défilement au survol) recopié dans le menu mobile : « RéserverRéserver ».
  Lire le premier `span` du bouton, pas tout son texte.
- **Tests automatiques et apparitions au défilement** : un lien du pied de page masqué jusqu'à ce que l'animation
  se déclenche n'est pas cliquable par Playwright (« element is not visible ») ; faire défiler à la molette ou
  suivre son adresse. Ce n'est pas un défaut pour un visiteur.
- **Transition CSS sur transform + animation GSAP** : des cartes avec `transition: transform` (soulèvement au
  survol) restaient décalées de la valeur de départ de leur `gsap.from()` (70 px) et chevauchaient le bouton
  suivant ; le style en ligne laissé par GSAP bloquait aussi le survol. Couper la transition pendant l'entrée
  (`gsap.set(el, { transition: 'none' })`) puis `clearProps: 'transform,transition'` à la fin. Repéré par un
  commentaire client sur l'aperçu, pas par les captures en mouvement réduit : mesurer aussi avec animations.
- **Paiement en ligne** : ne jamais saisir de carte sur le site du client ; page de paiement hébergée (Stripe
  Checkout), montant recalculé côté serveur juste avant, paiement vérifié au retour par l'API (`payment_status`
  = `paid`, référence en `metadata`), pas d'après l'adresse de retour. Page `/paiement/` en `noindex` et sans cache.
  Pour tester sans compte : un mu-plugin local qui intercepte `pre_http_request` vers `api.stripe.com` et simule
  les réponses (vérifie l'encodage des paramètres et tout le parcours). Webhook à prévoir en production.
- **Pages qui s'ouvrent au milieu** (« ça slide vers le bas ») : après un retour arrière ou un rechargement, le
  navigateur remet l'ancienne position, et ScrollTrigger remet lui-même `history.scrollRestoration` sur « auto »
  après chaque recalcul (le réglage « manual » posé à la main ne tient pas). `ScrollTrigger.clearScrollMemory('manual')`
  au démarrage, puis retour en haut au chargement et sur `pageshow` (sauf ancre). Un clic sur un lien n'en souffre
  pas : tester aussi le retour arrière et le rechargement.
- **En-tête transparent sous un bandeau court** : le fond de l'en-tête apparaissait à 75 % de la hauteur d'écran,
  plus bas que les bandeaux de couleur des pages intérieures : texte blanc illisible sur le crème entre les deux.
  Seuil = bas de la première section moins la hauteur de l'en-tête.
- **Montrer l'étape de paiement dans une démo** sans compte Stripe : une étape aux couleurs du site, carte de test
  publique (4242…) préremplie, champs désactivés et sans `name`, mention « démonstration ». Jamais une imitation de
  la page Stripe, jamais un champ qui accepte une vraie carte.
- **Lien WordPress Playground qui plante au chargement** : l'étape `git:directory` télécharge le dépôt dans le
  navigateur ; celui d'Artichaud fait 370 Mo (images d'autres projets) → plantage. Installer le thème depuis un zip
  servi par raw.githubusercontent.com (`scripts/wp-theme-zip.py`, accès navigateur autorisé, 6 Mo). Le `runPHP` de
  Playground passe par une requête web : pas de `STDERR` (erreur fatale), et le redimensionnement des photos y est
  très lent (le couper). Reproduire les étapes sur un WordPress local neuf avant de donner le lien.
- **« Je le voulais en live »** : Playground n'est pas un site en ligne (temporaire, dans l'onglet, sans retour
  Stripe ni webhook). Pour montrer un site WordPress à un client, prévoir dès le départ un bouton dans
  l'administration qui crée tout le contenu (pages, articles, photos, réglages) : thème en zip téléversé chez
  n'importe quel hébergeur, activé, un clic, sans SSH ni ligne de commande. Le script en ligne de commande appelle
  la même fonction. Essai gratuit et immédiat : site WordPress temporaire (TasteWP, 2 jours sans compte).
- **Page qu'aucun lien n'atteint** (ouverte par un script, comme `/paiement/`) : l'instantané statique ne la trouve
  pas ; `wp-static-export.py` prend une liste de chemins en 5e argument.
- **Pages intérieures sans maquette** : réutiliser les composants de l'accueil (ici le panneau des chapitres comme
  en-tête de page, les cartes de couleur en grille, les étiquettes du blog comme filtres) garde la DA sans inventer.
- Écart final avec Figma à 1512 px : 0,3 à 1,4 % par section (blog 2,7 % à cause du vrai contenu), états épinglés
  1,2 à 1,9 %.

## 7. Shopify, Webflow, Wix

Pas encore de projet livré : voir [[Intégration Shopify]] et [[Intégration Webflow et Wix]]. Ajouter ici les pièges du premier projet.

Liens : [[Skill artichaud-maquette]] · [[Audit de maquette]] · [[Animations de site vitrine]] · [[Chez Sophie — site gîte]] · [[Choisir la plateforme]]
