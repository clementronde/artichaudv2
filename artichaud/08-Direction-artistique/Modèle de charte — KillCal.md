---
tags: [direction-artistique, charte-graphique, modele, figma, a-reproduire]
maj: 2026-12-08
---

# Modèle de charte — KillCal

La charte graphique complète de **KillCal** (« KCAL », restauration) sert de modèle à toutes les chartes du studio :
on la duplique, puis on remplace logos, couleurs, polices et textes par ceux du client ([[Charte graphique — méthode]],
commande [[Skill artichaud-charte]]). Cette note décrit le modèle diapo par diapo : ce qu'il contient, comment il
est construit dans Figma, et ce qu'on en fait pour un nouveau client.

- **Copie de travail analysée** : fichier Figma « Chez Sophie », page **Charte Graphique** :
  https://www.figma.com/design/O8oP6IJBUtxOa5ddP1nA8j/Chez-Sophie?node-id=1-2
  (le même fichier contient la page **Maquette** du site Chez Sophie et, au-dessus des diapos, les trois logos de
  Chez Sophie déjà rangés dans le composant « Logotypes »).
- **Fichier d'origine KillCal** : lien à ajouter. Ne jamais transformer l'original : toujours travailler sur une copie.
- Analysé le 2026-12-08 (67 diapos, captures en planches, inventaire des calques).

## Construction du fichier

- **67 diapos de 1920 × 1080**, des cadres nommés `1` à `67` (le nom est le numéro de diapo, il reste le même quand
  on copie la page ailleurs ; les identifiants de calques, eux, changent).
- Rangement sur la page : une rangée par chapitre ; l'intercalaire du chapitre est dans la première colonne
  (x = 1003), les diapos du chapitre à sa droite, tous les 1960 px. Couverture (1) en haut, fin (67) en bas.
- **Sommaire** : la colonne de gauche (386 px, fond « Violet clair ») est une instance du composant local
  **« Sommaire logotype »**, une variante par chapitre (`Property 1=Logotype`, `Monogramme`, `Couleurs`,
  `Typographie`, `Layout`, `Iconographie`, `Réseaux sociaux`, `Print`, `Goodies`). Modifier ses polices et ses
  couleurs une fois sur le composant suffit pour toutes les diapos.
- **Les logos posés sur les diapos ne sont pas des instances** : ce sont des copies détachées (groupes de vecteurs).
  Le composant **« Logotypes »** (variantes `Property 1=Primaire`, `Property 1=Secondaire`, `Monogramme`) existe
  au-dessus des diapos mais n'est utilisé nulle part. À la duplication, remplacer chaque copie par une instance :
  la prochaine fois, changer le logo = changer le composant.
- **Couleurs** : 1 826 peintures sont reliées à des variables d'une **bibliothèque distante** (« Template Charte
  Graphique » et « Variable collection »), 665 sont en dur. Il n'y a ni styles de couleur ni styles de texte.
  Pour un client, créer des variables **locales** et y rebrancher les peintures (ne jamais modifier la bibliothèque :
  toutes les chartes qui l'utilisent changeraient).
- **Polices** : DM Sans partout (Light, Regular, Medium, SemiBold, Bold) ; Inter sur les libellés de la diapo 33 ;
  Montserrat, Roboto et Poppins dans les exemples d'affiche et la page LinkedIn.

## Les trois logos

| Terme du studio | Nom dans la charte | KillCal | Chez Sophie (composant « Logotypes ») |
|---|---|---|---|
| **Logo complet** | Logotype (logotype principal) | « KCAL » sur une ligne, 4 petits carrés aux angles | colibri + « CHEZ SOPHIE » (`Primaire`, 461 × 301) |
| **Logo moyen** | Logotype secondaire | « K / CAL » sur deux lignes, mêmes carrés | « CHEZ SOPHIE » seul (`Secondaire`, 461 × 200) |
| **Logo responsive** | Monogramme | le burger en pixels | colibri dans un O (`Monogramme`, 205 × 209) |

Calques des copies sur les diapos : `Group 15442` = logo complet (8 vecteurs : 4 lettres, 4 carrés),
`Group 15443` = logo moyen, `Vector` seul (≈ 196 × 171) = monogramme, `Group 1` = petit avatar rond.

### Où sont les logos (à remplacer)

| Diapo | Logo | Taille | Couleur → rôle |
|---|---|---|---|
| 1, 67 | complet, en bas à gauche | 544 × 205 | clair sur fond |
| 3 | complet, centré | 498 × 188 | clair |
| 4 | moyen | 282 × 254 | clair |
| 5 | complet ×2 (panneau « Noir » / « Blanc ») | 360 × 136 | clair sur fond, fond sur clair |
| 6 | moyen ×2 | 240 × 216 | idem |
| 7 | complet ×2 | 360 × 136 | accent sur fond, fond sur accent |
| 8 | moyen ×2 | 240 × 216 | idem |
| 9 | complet + repères de zone de sécurité | 498 × 188 | clair |
| 10 | moyen + repères | 246 × 222 | clair |
| 11 | complet 120 px et moyen 121 px + cotes | 120 × 45, 121 × 109 | clair |
| 12 | complet ×6 (interdits) | 289 × 109 | voir « Interdits » |
| 15 | monogramme + icône d'appli dans un téléphone | 196 × 171, 56 × 56 | clair |
| 16, 17 | monogramme ×2 (N&B, couleurs) | 196 × 171 | comme 5 et 7 |
| 18 | monogramme + repères | 158 × 136 | clair |
| 19 | monogramme 100 px + cote | 100 × 86 | clair |
| 36 | complet en petit sur les formats A4 | 63 × 24 | clair |
| 52, 53 | avatars des posts et stories | 29 × 29 | — |
| 54 | monogramme dans l'avatar LinkedIn | 88 × 78 | clair sur accent |

## Couleurs du modèle

| Variable (bibliothèque) | Hex | Rôle dans la charte | Peintures |
|---|---|---|---|
| Violet | #30041B | fond de toutes les diapos | 136 (+ 17 en dur) |
| Violet clair | #390520 | fond du sommaire | 11 (+ 56 en dur) |
| Rose | #F70046 | accent : étiquettes, bandes, versions couleur | 79 (+ 49 en dur) |
| Blanc (deux bibliothèques) | #F7F7F7 | textes, logos clairs, panneaux clairs | 642 + 788 |
| Blanc 15% | #F7F7F7 à 15 % | traits, repères, contours d'encadrés | 175 |
| Noir | #191919 | 4e couleur de la palette | 16 |

Couleurs en dur à convertir aussi : #410625 (fonds des formats A4 et des grilles, un cran plus clair que le
sommaire), #F2F2F2 et #FFFFFF (traits et cotes des grilles), #A2002E (milieu du dégradé), #B80097 (la couleur
« hors palette » de l'interdit), #121111 et #181818 (noirs). Les couleurs des exemples Factory (#0200A8, #F9F5E8,
#ED5454…) et de LinkedIn (#0A66C2, #0077B5, gris) ne sont pas des couleurs de la charte.

## Typographie du modèle

| Rôle | Modèle | Où |
|---|---|---|
| Titre d'intercalaire | DM Sans Regular 200, capitales, + « ( 0X ) » Regular 50 | 2, 14, 21, 26, 34, 44, 50, 56, 61 |
| En-tête de diapo | DM Sans Bold 16, capitales, « TITRE ( 0X ) » | toutes les diapos de contenu |
| Numéro de page | DM Sans Regular 16, « p. XX » | idem |
| Sommaire | Bold 16 capitales (chapitres), Light 16 (sous-parties) | composant |
| Encadré de description | DM Sans Light 20, cadre 494 × 162, contour clair 15 % | bas gauche de 21 diapos |
| Police des titres | SemiBold : spécimen 200 / 50, exemple 60 px, interligne 115 %, approche 0 % | 27, 28 |
| Police des sous-titres | Regular : spécimen, exemple 42 px, 144 %, 0 % | 29, 30 |
| Police du texte courant | Light : spécimen, exemple 16 px, 144 %, 0 % | 31, 32 |
| Ratio typographique | 3 tailles par rôle, approche −4 % / 0 % / 0 % | 33 |

## Diapo par diapo

Action pour un nouveau client : **remplacer** (logos, couleurs, polices, textes), **refaire** (recalculer ou
redessiner avec les nouveaux logos), **vider** (ne pas faire, laisser un cadre vide), **retirer** (contenu d'un autre
client).

| Diapo | Contenu | Action |
|---|---|---|
| 1 | couverture : logo complet en bas à gauche | remplacer |
| 2 | intercalaire LOGOTYPE ( 01 ) | remplacer la police |
| 3 | logotype + description | remplacer, réécrire la description |
| 4 | logotype secondaire | remplacer, réécrire |
| 5, 6 | noir & blanc (complet, moyen) : panneau fond / panneau clair | remplacer |
| 7, 8 | couleurs (complet, moyen) : panneau fond / panneau accent | remplacer |
| 9, 10 | zone de sécurité (complet, moyen) : traits et bandes autour du logo | **refaire** les repères autour du nouveau logo |
| 11 | taille minimum (complet, moyen) avec cotes px / mm | **refaire** les cotes |
| 12 | interdits : 6 cas | **refaire** avec le logo complet (voir plus bas) |
| 13 | mockup : enseigne photographiée avec le logo KCAL | **vider** (pas de mockup) |
| 14 | intercalaire MONOGRAMME ( 02 ) | remplacer |
| 15 | monogramme + téléphone (icône d'appli, nom « Kcal ») | remplacer, nom du client |
| 16, 17 | noir & blanc, couleurs | remplacer |
| 18 | zone de sécurité | **refaire** |
| 19 | taille minimum (100 px / 35,2 mm) | **refaire** |
| 20 | mockup (vide dans le modèle) | laisser vide |
| 21 | intercalaire COULEURS ( 03 ) | remplacer |
| 22 | primaire : 4 bandes pleine hauteur + hex | remplacer couleurs et hex |
| 23 | secondaire : 4 carrés (les mêmes 4 couleurs chez KillCal) | mettre la palette secondaire du client |
| 24 | dégradé accent → fond | refaire avec les couleurs du client |
| 25 | ratio : anneau en 4 quarts, 25 % chacun, légende | refaire les proportions et la légende |
| 26 | intercalaire TYPOGRAPHIE ( 04 ) | remplacer |
| 27 à 32 | spécimen + exemple pour titre, sous-titre, texte courant | remplacer polices, noms, graisses, réglages |
| 33 | ratio typographique | remplacer (libellés en Inter à passer dans la police du client) |
| 34 | intercalaire LAYOUT ( 05 ) | remplacer |
| 35 | marge minimum X = 5 % sur deux A4 | remplacer les couleurs |
| 36 | colonnage typographique : 3 A4 avec petits logos et textes Factory | remplacer logos et textes |
| 37, 38, 40, 42 | grilles « Facto Grid » (composition, 1-2-3, 2-2-2, 4-2) | renommer « Grille <Client> », couleurs |
| 39, 41, 43 | exemples d'affiche **Factory** (photos, logo Factory, tampon TFAW, adresse à Saint-Ouen) | **retirer** le contenu Factory ; refaire un exemple simple avec le client ou laisser vide (à décider avec Clément) |
| 44 | intercalaire ICONOGRAPHIE ( 06 ) | remplacer |
| 45 à 49 | photos : couleurs, noir & blanc, plan d'ensemble, rapproché, gros plan (photos KillCal) | photos du client, sinon cadres vides |
| 50 | intercalaire RÉSEAUX SOCIAUX ( 07 ) | remplacer |
| 51 | formats de post 9:16, 16:9, 1:1, 4:5, 1:4 | couleurs |
| 52 | 3 posts 4:5 « Kcal, Paris, France » | nom, ville, avatar |
| 53 | 3 stories 9:16 « Kcal » | nom, avatar |
| 54 | page LinkedIn (bannière, avatar, accroche, textes en anglais et lorem) | nom, accroche, texte « Infos », avatar, couleurs |
| 55 | signature de mail (vide) | laisser vide |
| 56 à 60 | PRINT : carte de visite, template Word, affiche, tote bag (vides) | laisser vides |
| 61 à 66 | GOODIES N°1 à N°5 (vides) | laisser vides |
| 67 | fin : logo complet | remplacer |

## Les interdits (diapo 12)

Six cases de 289 × 109 (logo complet), libellé dessous, numéro au-dessus. À refaire avec le logo complet du client :

1. **Étirer** : logo déformé en largeur (384 × 109, soit +33 %). « Ne pas étirer ou modifier les proportions du logotype. »
2. **Hors palette** : logo dans une couleur absente de la palette (#B80097 chez KillCal ; choisir une couleur
   franchement étrangère à la palette du client). « Ne pas appliquer de couleurs en dehors de la palette »
3. **Effets** : logo avec un contour couleur accent (vecteur aplati + contour). « Ne pas ajouter d'ombre portée, de
   contour, de relief ou de dégradé »
4. **Incliner** : logo tourné de −6°. « Ne pas incliner, pivoter ou renverser le logotype. »
5. **Réorganiser** : éléments du logo déplacés (chez KillCal un carré d'angle déplacé et un supprimé, 347 × 165).
   Avec un logo symbole + texte : déplacer le symbole (à droite du texte, ou trop loin). « Ne pas réorganiser,
   supprimer les éléments internes du logo. »
6. **Symétrie** : logo retourné en miroir. « Ne pas appliquer de symétrie horizontale ou verticale »

Erreur du modèle à corriger : les six cases sont toutes numérotées « 01 » (mettre 01 à 06).

## Règles de calcul

- **Taille minimum** : millimètres = pixels × 25,4 ÷ 72, arrondis au dixième inférieur, virgule décimale
  (120 px → 42,3 mm ; 121 px → 42,6 mm ; 100 px → 35,2 mm). Garder les largeurs du modèle (complet 120 px, moyen
  121 px, monogramme 100 px) sauf si le logo du client devient illisible à cette taille (traits fins, petit texte) :
  alors monter jusqu'à ce qu'il soit lisible et le dire.
- **Zone de sécurité** : le modèle laisse une marge x = 29 px autour d'un logo de 188 px de haut, soit ≈ 15 % de la
  hauteur (le double du petit carré d'angle). Pour un client : x = un élément mesurable de son logo (hauteur d'une
  capitale, diamètre du symbole) ou, à défaut, 15 % de la hauteur du logo ; l'écrire dans la description.
  Les repères sont des traits clairs à 15 % et des bandes blanches à 3 % d'opacité.
- **Marge des formats** : X = 5 % (diapo 35).
- **Ratio des couleurs** : 25 % chacune dans le modèle, ce qui n'est pas réaliste ; proposer pour le client une
  dominante (≈ 60 %), une couleur de texte (≈ 25 %), l'accent (≈ 10 %) et la 4e (≈ 5 %), et le faire valider.

## Restes d'autres chartes dans le modèle (ne pas recopier)

- La description « Il existe 2 versions du logo Factory. Une version sans et une version avec baseline… » est
  répétée sur 21 diapos (3, 4, 9 à 11, 15, 18, 19, 24, 25, 27, 29, 31, 33, 35 à 38, 40, 42, 51) : c'est un texte
  d'une ancienne charte (Factory). Écrire une vraie description par diapo.
- Exemples d'affiche Factory (39, 41, 43) avec des composants de la bibliothèque Factory : `Logo/Factory`,
  `Stamps/TFAW`, `Pictos/Projets/TFAW`, `Pictos/Projets/WorldWide`, `Pictos/Arrow`, `Pictos/Chevron`.
- Textes Factory de la diapo 36 (« Workplace Strategy », « Rethink, rework, rebuild. », « Le fonctionnel toujours,
  l'anecdotique jamais. ») et nom de grille « Facto Grid ».
- Textes de démonstration : lorem ipsum (28, 32, 36, 43, 54), phrase anglaise de la diapo 30, texte « Infos » de la
  page LinkedIn (« We were tasked with creating a website for Monist… »).
- Faute dans le sommaire Typographie : « Sous-tire » → « Sous-titre ».
- Texte « 28 » isolé sur les diapos 27, 29 et 31 (vérifier s'il est visible ; le retirer).

Liens : [[Charte graphique — méthode]] · [[Skill artichaud-charte]] · [[Compétences — charte graphique]] · [[Chez Sophie — charte graphique]] (première charte faite) · [[Drax — charte graphique]]
