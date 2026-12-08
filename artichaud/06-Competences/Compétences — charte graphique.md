---
tags: [competences, direction-artistique, charte-graphique, figma]
maj: 2026-12-08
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

Liens : [[Charte graphique — méthode]] · [[Skill artichaud-charte]]
