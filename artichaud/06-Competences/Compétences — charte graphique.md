---
tags: [competences, direction-artistique, charte-graphique, figma]
maj: 2026-12-10
---

# Compétences — charte graphique

Ce qu'on a appris en dupliquant le modèle de charte ([[Modèle de charte — KillCal]]) pour un client. À relire avant
chaque nouvelle charte ; à compléter après chaque projet (problème rencontré → solution).

## Pièges du modèle (relevés à l'analyse, 2026-12-08)

- **Logos détachés** : sur les diapos, les logos sont des copies (groupes de vecteurs), pas des instances. Les
  remplacer un par un par des instances du composant « Logotypes » du client, en gardant le centre, la couleur et la
  taille optique (même surface quand les proportions changent).
- **Couleurs reliées à une bibliothèque distante** (« Template Charte Graphique ») : les rebrancher sur des variables
  locales du client, sans jamais modifier la bibliothèque.
- **Restes d'une ancienne charte** (Factory) : description « Il existe 2 versions du logo Factory… » sur 21 diapos,
  exemples d'affiche, composants Factory. Les chercher par texte et par composant avant de livrer.
- **Numérotation des interdits** toute à « 01 », faute « Sous-tire » dans le sommaire.

## Pièges de Figma (API des scripts)

- Copier une page avec `page.clone()` transforme ses composants en **instances des originaux** : on ne peut plus
  modifier le sommaire sur la copie sans toucher l'original. Travailler plutôt sur une copie du fichier (Figma →
  Dupliquer) ou dans le fichier du client où la page a été collée.
- On ne peut pas copier des calques d'un fichier à un autre par script : les logos d'un autre fichier passent par un
  export SVG (outil de téléchargement des assets) puis `figma.createNodeFromSvg`.
- Une police absente de Figma bloque toute modification du texte : vérifier `listAvailableFontsAsync` avant, et
  demander la police si elle manque.

## Leçons de la première charte (Chez Sophie, 2026-12-08)

Problème rencontré → solution. Détail du projet : [[Chez Sophie — charte graphique]].

- **Identifiant de variable sans préfixe** : `getVariableByIdAsync('27:1002')` renvoie `null`. → Toujours écrire
  `'VariableID:27:1002'`.
- **La liaison remplace l'opacité de la peinture** par l'alpha de la variable : un trait blanc à 15 % relié à
  « Blanc » devient opaque. → Créer une variable « Blanc 15 % » (alpha 0,15) pour les traits ; laisser en dur les
  autres peintures semi-transparentes (en gardant leur opacité).
- **Relier une peinture à la variable à laquelle elle est déjà reliée ne rafraîchit pas sa couleur** : si la
  peinture de base est noire, elle reste noire à l'écran (carrés noirs sur les diapos 22, 23, 25). → Toujours donner
  comme base la valeur de la variable (`color` = `valuesByMode`, sans `boundVariables`), puis relancer le script
  « Réparer les couleurs » de `figma-snippets.md` après chaque passe.
- **Les instances gardent des liaisons distantes en surcharge** : après la passe sur les diapos et le composant,
  187 peintures du sommaire étaient encore reliées à la bibliothèque du modèle. → Faire une dernière passe sur tous
  les calques, instances comprises, puis le contrôle.
- **Opacité de calque trompeuse** : un rectangle jaune à 6 % d'opacité de calque compte comme « fond jaune » pour
  un script de contraste, qui passe alors à tort les textes en foncé (diapo 36). → Tenir compte de `opacity` du
  calque et de ses parents avant de changer la couleur d'un texte ; vérifier sur la capture.
- **Texte clair sur le jaune** : l'accent clair (jaune) rend illisibles les textes blancs posés dessus (en-tête de la
  diapo 24, pastilles jaunes des spécimens). → Passer ces textes en Framboise.
- **Images d'une autre page** : `figma.getImageByHash` renvoie `null` tant que la page qui contient l'image n'est
  pas chargée. → `await autrePage.loadAsync()` d'abord ; un remplissage `{ type: 'IMAGE', imageHash, scaleMode:
  'FILL' }` marche ensuite sur la page de la charte. Noir et blanc : `filters: { saturation: -1 }`.
- **Sommaire qui passe à la ligne ou se décale** : les instances surchargent `textAutoResize` et la largeur ; un
  texte en « remplir » avec `WIDTH_AND_HEIGHT` se place n'importe où dans sa colonne. → Sur le composant **et** sur
  chaque instance : textes en `HUG` + `WIDTH_AND_HEIGHT`, colonnes en largeur ajustée (`HUG`), listes verticales en
  hauteur `AUTO`. Comparer à la capture du modèle : tout est aligné à gauche.
- **`strokeWeight` peut valoir `figma.mixed`** (un symbole) : le convertir en texte plante le script. → Tester
  `typeof` avant.
- **Interdit « réorganiser les éléments »** : le logo est un seul vecteur. → Le couper par sous-ensembles de
  `vectorPaths` (Chez Sophie : chemins 0-3 « CHEZ », 4-9 « SOPHIE », 10 et plus le colibri), puis déplacer une partie.
- **Miroir** : `relativeTransform` avec une échelle −1 ; **taille** d'une instance : `inst.rescale(k)` ; calque libre
  dans un cadre en mise en page automatique : `layoutPositioning = 'ABSOLUTE'`.
- **Police des titres pas encore fournie** : ne pas bloquer. → Mettre une police proche, nommer les calques
  « Titre · <police> <graisse> » et les passer tous d'un coup quand la police arrive.
- **Diapo cachée dans le modèle** (61, `visible = false`) : invisible sur la capture de page. → Le contrôle liste
  les diapos cachées.

## Leçons de la deuxième charte (Drax, 2026-12-10)

Pour chaque problème rencontré, la solution retenue. Détail du projet : [[Drax — charte graphique]].

- **Skill introuvable.**
  - Problème : `artichaud-charte` n'existe que sur la branche du vault (`claude/serene-hopper-oo0762`, worktree `artichaudv2-vault`) et en copie sur `claude/zealous-bell-6oha5v`. Une session ouverte sur `main` du dépôt ne le voit pas dans ses commandes.
  - Solution : le dossier du skill a été copié dans `.claude/skills/` du dépôt du site (2026-12-10). Il faut recopier ce dossier à chaque modification du skill. Sans cette copie, il faut ouvrir la session sur le worktree du vault. Avec `git show` dans Git Bash, préfixer avec `MSYS_NO_PATHCONV=1`, sinon le chemin est altéré.
- **Police installée en local, invisible aux scripts.**
  - Problème : Bomstad Display n'apparaît pas dans `listAvailableFontsAsync`.
  - Solution :
    1. choisir une police d'attente de même largeur, en mesurant un titre de la maquette (Syne, ratio ≈ 1,00) ;
    2. créer des variables STRING « Polices/Titres », « Polices/Titres graisse », etc. ;
    3. relier `fontFamily` et `fontStyle` de chaque texte à ces variables.

    Le client passe ensuite tout en vraie police en changeant deux valeurs dans Figma desktop.
- **Police plus large que celle du modèle.**
  - Problème :
    - les spécimens à 200 px sortent de la diapo (27, 29, 31) ;
    - un titre en largeur automatique est tronqué (29) ;
    - les numéros « ( 0X ) » chevauchent la fin du titre (26, 44, 56) ;
    - « Couleurs » dépasse à droite (21).
  - Solution :
    - spécimens en `textAutoResize = 'HEIGHT'` et largeur `FILL` ;
    - bloc entre y = 124 et y = 1029 (espacement 157) ;
    - numéro à 19 px du bout du titre, comme dans l'intercalaire 2 ;
    - titre aligné à droite sur son numéro.

    Après le passage d'une police à une autre, comparer toujours chaque largeur de texte avec celle de son cadre.
- **Cadre en hauteur ajustée qui rétrécit autour de son centre.**
  - Problème : en réduisant `itemSpacing`, le bloc a bougé (y = 124 → 274).
  - Solution : changer l'espacement **d'abord**, la position **ensuite**.
- **Texte de la couleur de son panneau.**
  - Problème : le remappage Blanc → Cool White a rendu invisible la description de la diapo 31 (Cool White sur un panneau Cool White).
  - Solution : après le remappage, contrôler le contraste de chaque texte avec le fond qu'il recouvre.
- **Chapitres retirés par le client.**
  - Problème : les diapos ont été supprimées, mais le sommaire les cite encore.
  - Solution : retirer les entrées du composant et de toutes ses variantes et instances, puis renuméroter les chapitres et les en-têtes « ( 0X ) ».
- **Logo avec une mention en petites lettres** (« INFORMATIQUE »).
  - Problème : aux tailles minimum du modèle, la mention devient illisible.
  - Solution : calculer la taille minimum sur la mention (complet 150 px, moyen 120 px).
- **Zone de sécurité.**
  - Problème : un pourcentage de la hauteur du logo ne correspond à rien dans le dessin.
  - Solution : partir d'un élément du logo (ici x = 2 épaisseurs de crochet). C'est plus parlant.
- **Anneau du ratio.**
  - Problème : les arcs doivent suivre les valeurs saisies par le client.
  - Solution : arcs de `startingAngle = −π/2`, dans le sens horaire, chaque part valant `2π × pct / 100`. Garder les valeurs du client plutôt qu'une proposition, et mettre à jour la phrase de description. Un segment de la couleur du fond reste lisible grâce à son contour.
- **Bandes derrière les exemples de texte** (diapos 28, 30, 32).
  - Problème : ce sont des repères de lignes du modèle (rectangles Cool White à 5 %), une bande par ligne du texte d'exemple. Après le changement de texte, elles ne tombaient plus sous les lignes, et il y en avait trop. Le client les a prises pour un défaut.
  - Solution :
    - nombre de lignes = hauteur du texte ÷ interligne en px ;
    - une bande par ligne, haute de 65 % de l'interligne, centrée sur la ligne, aussi large que le texte, placée derrière lui (`insertChild(0, …)`, puis `layoutPositioning = 'ABSOLUTE'` dans un cadre en mise en page automatique) ;
    - supprimer les bandes en trop.
- **Pastille bleue illisible** (diapo 28).
  - Problème : le texte était en Charcoal sur l'Ocean Blue.
  - Solution : écrire les textes posés sur l'accent en Cool White, comme sur les diapos 30 et 32.

Liens : [[Charte graphique — méthode]] · [[Skill artichaud-charte]]
