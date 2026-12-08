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

Liens : [[Charte graphique — méthode]] · [[Skill artichaud-charte]]
