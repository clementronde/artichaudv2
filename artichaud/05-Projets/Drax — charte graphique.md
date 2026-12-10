---
tags: [projet, direction-artistique, charte-graphique, drax, figma]
client: Drax Informatique (prestataire informatique, Paris)
statut: livrée (à valider)
maj: 2026-12-10
---

# Drax — charte graphique

Deuxième charte faite avec la méthode ([[Charte graphique — méthode]]) et le skill [[Skill artichaud-charte]].
Les diapos du modèle ([[Modèle de charte — KillCal]]) ont été passées aux logos, couleurs, polices et textes de Drax.
Même client que le site : [[Drax Informatique — site]].

- Fichier : `figma.com/design/ZJO0wpY9WC8X9U0L4TmL5x/Drax?node-id=1-2`, page « 🎨 Charte graphique — Drax ».
- Logos : composant « Logotypes » (`184:187`), dans le même fichier. Il a 3 variantes :
  - Primaire (logo complet) ;
  - secondaire (logo moyen) ;
  - Monogramme (le symbole en crochets).
- Photos : celles de la maquette du site (page `1:3`). Ce sont des photos de stock.

## Entrées reçues

| Élément | Choix de Clément |
|---|---|
| Couleurs | Variables « Collection 1 » : Cool White #E3EFFB, Lime Green #00FDBA, Ocean Blue #3B17FF, Darl Blue #060B30, Charcoal #292B3A |
| Polices | Titres Bomstad Display Medium, sous-titres Bomstad Display Regular, texte Google Sans Flex (relevées dans la maquette : elles ne sont pas en variables) |
| Diapos retirées | Chapitres Layout et Réseaux sociaux, palette secondaire (diapo 23). Il reste 50 diapos. |
| Ratio (diapo 25) | Dark Blue 25 %, Cool White 25 %, Ocean Blue 20 %, Lime Green 20 %, Charcoal 10 %. Valeurs saisies par Clément, à la place des miennes (55 / 25 / 10 / 5 / 5). |
| Mockups | Aucun. Les diapos 13, 20, 57 à 60 et 62 à 66 restent vides. |

## Choix faits (à valider avec le client)

- **Rôles du modèle** :
  - fond Darl Blue ;
  - sommaire #0A1038 ;
  - formats #0F1641 ;
  - accent Ocean Blue ;
  - clair Cool White ;
  - noir Charcoal.

  Les nouvelles couleurs sont dans la collection « Charte Drax » (avec « Cool White 15 % » pour les traits).
- **Logos** :
  - version officielle (symbole bleu et vert, nom Cool White) partout où c'est possible ;
  - noir et blanc : Cool White sur fond sombre, Darl Blue sur fond clair ;
  - panneau Ocean Blue : Cool White ;
  - panneau sombre des diapos 8 et 17 : Lime Green.
- **Zones de sécurité** : x = 2 épaisseurs de crochet du symbole, soit 33,2 px, 29,5 px et 49,5 px sur les diapos 9, 10 et 18.
- **Tailles minimum** :
  - complet : 150 px / 52,9 mm ;
  - moyen : 120 px / 42,3 mm ;
  - monogramme : 100 px / 35,2 mm.

  Ces tailles sont plus grandes que celles du modèle : en dessous, « INFORMATIQUE » devient illisible.
- **Interdits** (diapo 12) :
  - étirer de +33 % ;
  - ajouter un contour Lime Green et une ombre ;
  - passer le symbole à droite ;
  - recolorer en orange #FF6B0D ;
  - incliner de −6° ;
  - retourner en miroir.
- **Dégradé** (diapo 24) : de l'Ocean Blue au Darl Blue.
- **Iconographie** : les 5 photos de la maquette, avec la diapo 46 en noir et blanc.
- **Textes** : 14 descriptions écrites au nom de Drax. Exemples : « Votre prestataire informatique à Paris pour les TPE et PME », plus une phrase sur l'infogérance.

## Reste à faire

- [ ] **Bomstad Display** : la police est installée sur le poste de Clément, mais les scripts n'y ont pas accès. Les titres et sous-titres sont donc en **Syne**, une police d'attente de même largeur. Pour passer en Bomstad Display, dans Figma desktop :
  - Variables locales → « Charte Drax » ;
  - mettre « Bomstad Display » dans Polices/Titres et dans Polices/Sous-titres ;
  - les graisses Medium et Regular restent les mêmes.

  Ensuite, recontrôler les diapos 21, 26, 27, 29, 44 et 56 : un titre plus large peut à nouveau déborder.
- [ ] Faute « Darl Blue » dans la variable du client : non renommée, à corriger dans Figma si Clément le veut. Les textes et noms de calques disent déjà « Dark Blue ».
- [ ] Remplacer les photos de stock par de vraies photos de l'équipe et des bureaux.
- [ ] Mockups (diapos 13 et 20, print, goodies) : plus tard, sur demande.
- [ ] Faire valider les tailles minimum, la répartition des logos en couleurs et le dégradé.

## Leçons

Elles sont reportées dans [[Compétences — charte graphique]] :
- police locale invisible aux scripts ;
- débordements dus à une police plus large ;
- chapitres retirés ;
- cadre qui rétrécit autour de son centre ;
- texte de la couleur de son panneau ;
- skill pas fusionné dans `main`.

Liens : [[Charte graphique — méthode]] · [[Modèle de charte — KillCal]] · [[Skill artichaud-charte]] · [[Drax Informatique — site]] · [[Chez Sophie — charte graphique]]
