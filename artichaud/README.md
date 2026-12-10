---
tags: [accueil, motion, integration, seo, direction-artistique, vault]
maj: 2026-12-08
---

# Vault Motion — Artichaud

Base de références pour un exercice précis : **transformer une maquette ou un site en vidéo animée** (réseaux sociaux, showreel du studio). On y range des exemples de vidéos, des sites dont le motion design est remarquable, les outils pour produire ces vidéos, et la méthode qu'on applique.

Il sert aussi au second métier du studio : **intégrer au pixel près une maquette Figma en site** sur WordPress, Shopify, Webflow, Wix ou Next.js (audit, animations, SEO, comparaison chiffrée avec Figma), avec la commande `/artichaud-maquette`.

Et au **référencement** des sites du studio et des clients : données Search Console, priorités S → D, pièges connus, outils évalués, avec la commande `/artichaud-seo`.

Et à la **direction artistique** : une charte graphique complète pour chaque client, dupliquée d'un modèle à partir de ses logos, couleurs et polices, avec la commande `/artichaud-charte`.

S'ouvre tel quel dans [Obsidian](https://obsidian.md) (« Ouvrir un dossier comme coffre » → `artichaud/`), mais tout est en Markdown simple, lisible partout.

## Par où commencer

| Je veux… | Aller à |
|---|---|
| Comprendre ce qui fait une bonne vidéo de maquette | [[Principes du motion de maquette]] |
| Connaître les formats Reels / TikTok / LinkedIn / showreel | [[Formats réseaux sociaux]] |
| Choisir un outil (code ou no-code) | [[Comparatif des outils]] |
| Trouver de l'inspiration site | [[Galeries d'inspiration]], [[Studios de référence]], [[Sites remarquables]] |
| Trouver de l'inspiration vidéo | [[Vidéos de maquette et showreels]] |
| Ajouter une référence | dupliquer [[Fiche référence]] (dans `_modeles/`) |
| Voir le projet en cours | [[AquaPure — vidéo maquette]] |
| Vérifier une vidéo avant publication | [[Checklist vidéo]] |
| Savoir ce qu'on a appris (pièges, solutions) | [[Compétences — vidéo de maquette]] |
| Produire une nouvelle vidéo de site (commande `/video-maquette`) | [[Skill video-maquette]] |
| Intégrer une maquette Figma au pixel près (commande `/artichaud-maquette`) | [[Skill artichaud-maquette]] |
| Choisir la plateforme d'un site (WordPress, Shopify, Webflow, Wix, Next.js) | [[Choisir la plateforme]] |
| Intégrer sur WordPress, Shopify, Webflow ou Wix (bonnes pratiques sourcées) | [[Intégration WordPress]], [[Intégration Shopify]], [[Intégration Webflow et Wix]] |
| Auditer une maquette avant de coder (polices, grille, couleurs…) | [[Audit de maquette]] |
| Choisir les animations d'un site client | [[Animations de site vitrine]] |
| Faire la critique SEO d'un site vitrine | [[Critique SEO d'un site vitrine]] |
| Vérifier un site contre Figma, le mettre en ligne | [[Comparaison pixel avec Figma]], [[Aperçu en ligne d'un site]] |
| Savoir ce qu'on a appris en intégration | [[Compétences — intégration pixel perfect]] |
| Voir un site intégré de référence | [[Chez Sophie — site gîte]] |
| Faire le point SEO d'un site avec Search Console (commande `/artichaud-seo`) | [[Skill artichaud-seo]] |
| Savoir quoi faire en premier en SEO (S → D) | [[Playbook SEO par priorité]] |
| Trancher vite : cannibalisation, CTR, titres, maillage, preuves | [[Règles chiffrées SEO]] |
| Mettre à jour une page à partir de ses requêtes Google et Bing | [[Requêtes manquantes d'une page]] |
| Choisir les sujets du blog, le rythme et le maillage vers les landings | [[Stratégie éditoriale d'un site vitrine]] |
| Obtenir un deuxième avis de ChatGPT sur une stratégie | [[Demander un deuxième avis à ChatGPT]] |
| Mesurer si les IA (ChatGPT, Perplexity…) recommandent un site | [[Suivi de la visibilité IA]] |
| Brancher Search Console, choisir un outil SEO | [[Google Search Console (mcp-gsc)]], [[Outils SEO]] |
| Savoir ce qu'on a appris en SEO (pièges, solutions) | [[Compétences — SEO]] |
| Voir le suivi SEO du site Artichaud | [[Site Artichaud — SEO]] |
| Créer la charte graphique complète d'un client à partir de ses 3 logos (commande `/artichaud-charte`) | [[Skill artichaud-charte]] |
| Savoir ce que contient une charte et ce qu'on remplace | [[Charte graphique — méthode]], [[Modèle de charte — KillCal]] |
| Savoir ce qu'on a appris en charte graphique | [[Compétences — charte graphique]] |
| Voir une charte faite avec le modèle | [[Chez Sophie — charte graphique]], [[Drax — charte graphique]] |

## Arborescence

```
artichaud/
├── README.md                  ← cette page
├── 01-Methode/                ← principes, formats, checklist, audit, animations, plateformes, SEO (playbook, seuils, IA)
├── 02-Outils/                 ← Remotion, HyperFrames, capture, comparaison Figma, aperçu, Search Console, outils SEO…
├── 03-References-sites/       ← galeries, studios, sites remarquables
├── 04-References-videos/      ← exemples de vidéos de maquette / showreels
├── 05-Projets/                ← une fiche par vidéo, site produit ou suivi SEO
├── 06-Competences/            ← savoir-faire acquis, projet après projet
├── 07-Skills/                 ← commandes Claude Code et prompts prêts à l'emploi
├── 08-Direction-artistique/   ← chartes graphiques : méthode et modèle à dupliquer
├── _modeles/                  ← modèles de fiches (référence, projet vidéo, audit de maquette)
├── _a-trier.md                ← boîte de réception : coller un lien vite fait
└── medias/
    ├── videos/                ← exemples vidéo (voir medias/README.md)
    └── captures/              ← captures d'écran, GIF, images fixes
```

## Règles du vault

1. **Une référence = une raison.** On ne colle pas un lien sans écrire *pourquoi* il est là (la technique, le timing, l'idée de transition à reprendre).
2. **On cite la source.** Chaque fiche garde le lien d'origine et l'auteur (studio, designer). Les vidéos d'autres studios restent la propriété de leurs auteurs : on les garde pour étude interne, on ne les republie pas.
3. **On marque ce qui n'est pas vérifié.** Une info lue dans un article tiers porte la mention *(à vérifier)* tant que personne ne l'a constatée soi-même.
4. **Tags communs** : `#transition`, `#typo-animee`, `#scroll`, `#device-mockup`, `#3d`, `#rythme`, `#son`, `#9x16`, `#16x9`, `#a-reproduire`.

## Pour l'entraînement

Chaque vidéo produite a sa fiche dans `05-Projets/` : brief, storyboard, ce qui a marché, ce qu'on corrigerait. Avant une nouvelle vidéo, relire les fiches marquées `#a-reproduire` et les retours des projets précédents.
