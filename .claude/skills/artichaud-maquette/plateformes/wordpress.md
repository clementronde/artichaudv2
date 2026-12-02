# WordPress — thème bloc sur mesure

Pour : client qui modifie lui-même ses textes, ses photos et son blog. Approche retenue : **thème bloc (FSE) sur
mesure**, une composition (pattern) verrouillée par section de la maquette, blocs core uniquement, design system dans
`theme.json`, CSS et JS du thème. Pas de constructeur de page (Elementor, Divi…), pas de Tailwind.
Bonnes pratiques et sources : `01-Methode/Intégration WordPress.md` du vault. Référence complète : `chezsophie-wp/`.

## Ce qu'il faut savoir avant l'audit

- Le client édite le **contenu** (textes, images, boutons, articles) ; la **mise en page** est protégée : les
  compositions portent `metadata.patternName`, WordPress 7 les ouvre alors en mode `contentOnly`.
- Tout ce que fait la version Next.js est faisable : épinglage, cartes empilées, galerie en boucle, titres découpés.
  Les animations vivent dans `assets/js/site.js`, jamais dans l'éditeur.
- Les blocs core n'acceptent **pas d'attributs `data-*`** : les animations se déclarent par **classes** `anim-*`.
- Contenus structurés répétés (chambres, tarifs, horaires) : articles ou type de contenu dédié ; Secure Custom Fields
  seulement si un vrai champ structuré est nécessaire.
- À prévoir dans le devis : extension SEO (SEOPress), formulaire + SMTP si contact, hébergement (o2switch ≈ 7 € HT/mois),
  licence web des polices, multilingue éventuel (Polylang).

## Construire

1. Créer le projet à partir du socle :
   `bash scripts/wp-new-theme.sh <slug> <préfixe> "<Nom>" <slug>-wp` (préfixe CSS de 2-3 lettres, ex. `cs`).
   Ajouter `"<slug>-wp/**"` aux `globalIgnores` de `eslint.config.mjs` à la racine.
2. **theme.json** : palette de la maquette (slugs = noms Figma), polices en `fontFace` locales (`file:./assets/fonts/…`,
   avec `ascentOverride`/`descentOverride`/`lineGapOverride` si la police a des métriques à corriger, comme en Next).
   Le socle ferme déjà les choix libres (couleurs, tailles, espacements, bordures) et coupe `blockGap`.
   Ajuster `layout.contentSize` / `wideSize` et `custom.site.max` à la largeur de la maquette.
3. **Assets** : photos dans `assets/images/` (puis importées en médiathèque par le script de contenu : srcset
   automatique, remplaçables par le client), décors SVG au même endroit, polices woff2 dans `assets/fonts/`
   (préchargement : tableau `$fonts` de `inc/assets.php`).
4. **Une composition par section** dans `patterns/<section>.php`, sur le modèle de `patterns/hero.php` :
   - en-tête PHP (`Title`, `Slug: <slug>/<section>`, `Categories: <slug>`, `Viewport Width`) ;
   - un `core/group` `tagName: section` avec `metadata: {"name": …, "patternName": "<slug>/<section>"}` et une
     classe maison `<p>-<section>` ;
   - images via `<slug>_image( 'fichier.jpg', 'alt', 'classes' )` (bloc Image relié à la médiathèque), décors via
     `<slug>_asset()` ;
   - classes de bloc et classes HTML **identiques** (le commentaire JSON `className` et l'attribut `class`), sinon le
     bloc est « invalide » dans l'éditeur ;
   - pas de balise hors bloc (`<span>` décoratif, `<br>` dans un bouton…) : tout ce que l'éditeur ne sait pas
     produire rend le bloc invalide. Les éléments purement décoratifs ajoutés par le script (voile, clones de
     galerie, bouton du menu mobile) sont créés en JS.
   - texte enrichi (RichText) : seulement `<strong>`, `<em>`, `<a>`, `<br>` ; pas de classes sur ces balises.
5. **En-tête et pied de page** : `patterns/header.php` et `patterns/footer.php`, appelés par `parts/*.html`.
   Liens d'ancre écrits `home_url( '/#ancre' )` pour fonctionner depuis les articles.
6. **CSS** (`assets/css/site.css`) : porter la maquette avec les classes maison. Règles du socle à garder :
   - `figure.wp-block-image { margin: 0 }` et les images ciblées en `figure.<p>-… img` (spécificité suffisante
     contre les styles des blocs, quel que soit l'ordre de chargement) ;
   - espacement entre sections par `.<p>-main > * + *` (blockGap est coupé) ;
   - ne jamais cibler `wp-container-…` ni `is-layout-…` (changent d'un rendu à l'autre) ;
   - écrire les règles de base **avant** les `@media` qui les surchargent (piège déjà rencontré : un
     `position: relative` placé après la règle `sticky` l'annulait) ;
   - `assets/css/editor.css` : neutraliser dans l'éditeur ce qui gêne (éléments fixes, pleine hauteur, pistes de
     carrousel, éléments collants).
7. **Animations** (`assets/js/site.js`) : le socle gère Lenis, l'en-tête (fond, masquage, menu mobile), les ancres et
   les classes génériques (`anim-split`, `anim-fade`, `anim-stagger`, `anim-clip`, `anim-parallax-N`, `anim-drift-mN`,
   `anim-grow`, `anim-sway-N`, `anim-pop`, `anim-words`, `is-intro`). Ajouter les timelines propres au projet
   (hero, section épinglée, cartes empilées, galerie en boucle) en copiant celles de
   `chezsophie-wp/theme/chezsophie/assets/js/site.js`. États masqués avant animation en CSS sous
   `.js` + `prefers-reduced-motion: no-preference`, avec un `@keyframes` de secours.
8. **Contenu de démonstration** : remplir le tableau `$artichaud` de `setup/setup-content.php` (photos, ordre des
   sections, nom, slogan) ; ajouter les articles de blog sur le modèle de `chezsophie-wp/setup/setup-content.php`.
9. **SEO** : `inc/seo.php` (JSON-LD du type le plus précis : `LodgingBusiness`, `Restaurant`, `Plumber`…), un seul H1
   (dans la composition hero), titres et descriptions par l'extension SEO une fois en ligne.
10. Écrire `<slug>-wp/README.md` sur le modèle de `chezsophie-wp/README.md` (ce que le client modifie, lancer en
    local, mettre en ligne, points d'attention) et, si utile, `playground/blueprint.json`.

## Servir et vérifier

1. WordPress local sans Docker ni base de données (PHP + SQLite) :
   `bash scripts/wp-local.sh <slug>-wp/theme/<slug> <scratchpad>/wp <port>`, puis
   `php <slug>-wp/setup/setup-content.php <scratchpad>/wp/wordpress http://127.0.0.1:<port>` (il affiche l'id de la
   page Accueil). Prérequis réseau : `wordpress.org`, `downloads.wordpress.org` et `api.wordpress.org` autorisés
   (sinon proposer l'ajout avec `update_environment`). Pas de WP-CLI : les scripts PHP font le travail.
2. Captures et comparaisons de l'étape 4 du skill sur `http://127.0.0.1:<port>` : `capture.js` neutralise déjà
   `sizes="auto"` des images différées de WordPress (sinon elles restent vides en capture pleine page).
3. Contrôle du site et de l'éditeur : `node scripts/wp-check.js http://127.0.0.1:<port> <id-accueil> <préfixe>`.
   Attendu : `erreurs []`, `invalid []`, `contentOnly` dans les modes, `overflow 0` à toutes les largeurs.
   Les services tiers injoignables (Gravatar, s.w.org) sont listés à part : sans effet.
4. Tester déconnecté (la barre d'administration décale l'en-tête et les sections épinglées) ; le socle compense déjà
   l'en-tête fixe avec `.admin-bar`.

## Mettre en ligne

1. **Aperçu privé** : instantané statique du WordPress local, publié en Artifact :
   `python3 -I scripts/wp-static-export.py http://127.0.0.1:<port> <scratchpad>/wppreview "<Nom> WordPress"`, puis
   `scripts/preview-files.py` et la publication (racine = `<scratchpad>/wppreview`). Préciser à l'utilisateur que
   l'aperçu montre le site public, pas l'administration.
2. **Démo de l'administration** : `playground/blueprint.json` : thème installé depuis un **zip** servi par
   raw.githubusercontent.com (`python3 -I scripts/wp-theme-zip.py <thème> <slug>-wp/playground/<slug>.zip`, à refaire
   à chaque modification du thème), puis `writeFile` + `runPHP` du script de contenu avec l'argument `playground`
   (pas de STDERR : Playground lance le PHP par une requête web ; photos sans variantes, trop lentes dans le
   navigateur), `features.networking` à `true`. **Pas de `git:directory`** sur ce dépôt : il télécharge le dépôt
   entier dans le navigateur (370 Mo) et Playground plante au chargement. Lien :
   `https://playground.wordpress.net/?blueprint-url=<URL raw du blueprint>`, ou `#` suivi du blueprint encodé pour
   pointer une branche de travail. Avant de donner le lien : reproduire ses étapes sur un WordPress local neuf
   (thème dézippé, script lancé par une requête web). Le signaler comme non testé dans Playground si
   playground.wordpress.net est injoignable d'ici. Limites à dire : WordPress temporaire, clé Stripe de test
   seulement, pas d'aller-retour vers Stripe Checkout (refuse les cadres) ni de webhook.
3. **Production** : hébergeur avec PHP 8.3 (o2switch conseillé), WordPress installé depuis son panneau, thème zippé
   et téléversé, contenu créé par un **bouton de l'administration** (Apparence → « Créer le contenu du site », même
   fonction que le script SSH ; modèle : `chezsophie-wp/theme/chezsophie/inc/demo.php`, à prévoir dès le départ :
   le client veut voir le site « en live », pas dans Playground ; essai gratuit : TasteWP, 2 jours sans compte),
   extensions SEOPress + SMTP (+ formulaire), client en
   rôle **Éditeur**, `DISALLOW_FILE_EDIT`, sauvegardes, « Demander aux moteurs de ne pas indexer » décoché au
   lancement. Après le lancement, la base et les médias appartiennent au client : ne plus les écraser.
