---
name: artichaud-charte
description: Crée dans Figma la charte graphique complète d'un client Artichaud en dupliquant le modèle de charte (KillCal, 67 diapos 1920 × 1080) — remplace les 3 logos (complet, moyen, responsive), les couleurs, les polices et tous les textes, refait les interdits, les zones de sécurité et les tailles minimum ; ne fait pas les mockups (enseigne, mug, sac, goodies, print). À utiliser dès qu'on fournit des logos de client pour une charte graphique ou une direction artistique. Usage : /artichaud-charte <lien Figma du fichier de travail> [logos] [couleurs] [polices] [notes]
argument-hint: <lien Figma> [logos : liens Figma ou SVG] [couleurs : nom + hex] [polices : titre, sous-titre, texte + graisses] [notes : client, métier, ville, ton, photos]
---

# Artichaud — charte graphique complète, à partir du modèle

Entrées : `$ARGUMENTS` — le lien Figma du fichier où construire la charte, puis les logos, couleurs, polices et
notes libres. Le résultat est une page Figma de 67 diapos, au nom du client, dans la même construction que le modèle.

## 0. Lectures obligatoires (vault)

Vault Artichaud : dossier `artichaud/` de la branche `claude/serene-hopper-oo0762` du dépôt
`clementronde/artichaudv2`. S'il n'est pas dans la copie de travail :
`git clone --branch claude/serene-hopper-oo0762 https://github.com/clementronde/artichaudv2.git artichaudv2-vault`.

1. `08-Direction-artistique/Modèle de charte — KillCal.md` : le modèle diapo par diapo, où sont les logos, les
   couleurs, les polices, les règles de calcul et les restes à ne pas recopier. **Le lien du modèle est dans cette
   note.**
2. `08-Direction-artistique/Charte graphique — méthode.md` : ce qu'on remplace, refait, ne fait pas ; répartition
   des couleurs ; règles d'écriture.
3. `06-Competences/Compétences — charte graphique.md` : pièges déjà rencontrés.

À côté de ce fichier : `figma-snippets.md` (scripts `use_figma` de remplacement), `scripts/planches.py` (planches
de captures pour vérifier).

Charger le skill `figma:figma-use` avant le premier appel `use_figma`, et `figma:figma-generate-design` avant le
premier appel qui modifie le fichier. Appeler `create_session` avec la clé du fichier avant toute lecture.

## 1. Rassembler les entrées

Il faut, avant de toucher au fichier :

| Entrée | Correspondance dans la charte |
|---|---|
| **logo complet** | Logotype (principal) — diapos 1, 3, 5, 7, 9, 11, 12, 36, 67 |
| **logo moyen** | Logotype secondaire — diapos 4, 6, 8, 10, 11 |
| **logo responsive** | Monogramme — diapos 15 à 19, avatars 52 à 54 |
| couleurs (nom + hex, principales / secondaires) | rôles : fond, fond du sommaire, fond des formats, accent, clair, 4e couleur |
| polices (titre, sous-titre, texte courant + graisses) | rôles « Titre », « Sous-titre », « Texte courant » et toute l'interface du document |
| nom, métier, ville, ton, accroche | textes des descriptions, réseaux sociaux |
| photos (facultatif) | iconographie 45 à 49 |

- Logos : accepter des calques Figma **vectoriels** (composant, cadre ou groupe de vecteurs) ou des fichiers SVG.
  Refuser PNG / JPG (demander le SVG). Si les logos sont déjà dans le fichier de travail (composant « Logotypes »
  avec `Primaire`, `Secondaire`, `Monogramme`, comme dans le fichier Chez Sophie), demander seulement de confirmer.
- Tout ce qui manque : **une seule** question AskUserQuestion (4 questions au plus), puis attendre. Pour les
  couleurs, proposer la répartition sur les rôles (méthode, tableau « Répartition ») et la faire valider.
- Vérifier les polices dans Figma (`figma.listAvailableFontsAsync()`, noms de graisses exacts). Une police absente
  bloque : demander à Clément de l'ajouter à Figma, et s'arrêter.

## 2. Préparer le fichier de travail

- **Ne jamais transformer l'original** du modèle. Travailler soit sur une copie du fichier modèle (dans Figma :
  menu du fichier → Dupliquer), soit dans le fichier du client où la page du modèle a été collée. Sans l'une ou
  l'autre, l'expliquer en 3 étapes à Clément et attendre le lien. Pas de `page.clone()` : ses composants deviennent
  des instances de l'original.
- Lecture seule d'abord : pages, page de la charte, cadres `1` à `67`, composants « Sommaire logotype » et
  « Logotypes », collections de variables, polices utilisées. Comparer au modèle (note du vault) : s'il manque des
  diapos ou si la construction diffère, le signaler avant de continuer.
- Renommer la page « Charte graphique — <Client> ».

## 3. Logos → composant du client

- Composant **« Logotypes »** avec trois variantes : `Property 1=Primaire` (complet), `Property 1=Secondaire`
  (moyen), `Monogramme` (responsive). S'il existe déjà avec les logos du client, le garder.
- Depuis un SVG : `figma.createNodeFromSvg(svg)` (avec `width`, `height` et `viewBox` dans le SVG ; un appel
  `use_figma` est limité à 50 000 caractères : réduire la précision des coordonnées si le SVG est trop lourd).
  Depuis un autre fichier Figma : exporter le calque en SVG (outil de téléchargement des assets Figma), puis
  importer. Jamais de redessin à la main.
- Une seule couleur de remplissage par logo (clair), contraintes `SCALE` sur les vecteurs pour qu'une instance
  redimensionnée suive. Garder aussi une copie non aplatie du logo complet (symbole et texte séparés) pour
  l'interdit « réorganiser ».

## 4. Couleurs → variables locales

- Créer la collection locale « Charte <Client> » : une variable par rôle (`Fond`, `Fond sommaire`, `Fond formats`,
  `Accent`, `Clair`, `Clair 15 %` — même couleur, opacité 15 % sur la peinture —, `Quatrième`) et une par couleur de la
  palette du client (principales et secondaires), avec des `scopes` précis.
- Rebrancher toutes les peintures reliées aux variables de la bibliothèque du modèle sur les variables locales
  (correspondance par nom : Violet → Fond, Violet clair → Fond sommaire, Rose → Accent, Blanc → Clair, Blanc 15% →
  Clair 15 %, Noir → Quatrième), puis convertir les couleurs en dur listées dans la note du modèle
  (#410625 → Fond formats, #F2F2F2 et #FFFFFF → Clair, #121111 et #181818 → Quatrième…). Script :
  `figma-snippets.md`, « Couleurs ». Ne jamais modifier la bibliothèque.
- Compter avant / après : il ne doit plus rester aucune peinture reliée à la bibliothèque du modèle (instances du
  sommaire comprises : dernière passe avec `TOUT = true`), puis lancer « Réparer les couleurs » (une liaison refaite
  sur la même variable garde sinon l'ancienne couleur à l'écran).
- Identifiants de variables toujours avec le préfixe `VariableID:` ; l'opacité d'une peinture reliée est celle de
  la variable (d'où `Clair 15 %` pour les traits).

## 5. Polices

- Remplacer par rôle (script `figma-snippets.md`, « Polices ») : taille ≥ 100 px (titres d'intercalaire,
  spécimens) → police des titres ; en-têtes et chapitres du sommaire (Bold 16 capitales) → police du texte courant
  en gras ; sous-parties du sommaire, descriptions (Light 16-20) → texte courant ; numéros de page → texte courant.
  Spécimens : 27-28 police des titres, 29-30 sous-titres, 31-32 texte courant, 33 les trois (y compris les
  libellés en Inter).
- Mettre à jour les textes qui nomment les polices : « DM sans », « SemiBold », « DM SEMI BOLD », « FONT SIZE : 60 »,
  « LINE HEIGHT : 115% », « TRACKING : 0% »… avec les vraies valeurs du client (garder les tailles du modèle sauf
  demande ; ajuster l'interligne si la police est plus haute).
- Commencer par le composant « Sommaire logotype » (une fois pour toutes les diapos), puis les diapos.
- Après le changement : chercher les textes qui débordent de leur cadre (une police plus large casse les titres
  à 200 px) et réduire la taille juste ce qu'il faut, de la même façon sur tous les intercalaires. Sommaire :
  script « Sommaire » de `figma-snippets.md` (composant **et** chaque instance).
- Police des titres pas encore dans Figma : ne pas attendre. Mettre une police proche, nommer chaque titre
  « Titre · <police> <graisse> », le dire à Clément, et les passer tous d'un coup quand la police est là.

## 6. Logos sur les diapos

Remplacer chaque copie de logo par une instance du bon logo (tableau « Où sont les logos » de la note du modèle :
`Group 15442` → complet, `Group 15443` → moyen, `Vector` ≈ 196 × 171 → monogramme). Script :
`figma-snippets.md`, « Logos ». Règles :

- même centre ; même **surface** que l'ancien logo quand les proportions changent (un logo plus haut ne doit pas
  paraître plus gros), sans sortir de son panneau ni toucher un texte ;
- même rôle de couleur que l'ancien (clair sur fond, fond sur clair, accent sur fond, fond sur accent), via les
  variables locales ;
- dans les cadres en mise en page automatique (diapos 11, 19), insérer l'instance à la même place dans le cadre.

## 7. Diapos à refaire

- **9, 10, 18 — zone de sécurité** : redessiner les repères (traits clairs 15 %, bandes blanches 3 %) autour du
  nouveau logo, à x de ses bords ; x = un élément mesurable du logo, à défaut 15 % de sa hauteur ; l'écrire dans la
  description.
- **11, 19 — taille minimum** : instances à 120 px (complet), 121 px (moyen), 100 px (monogramme) de large sauf
  illisibilité ; cotes « 120px / 42,3mm » recalculées (mm = px × 25,4 ÷ 72, dixième inférieur, virgule).
- **12 — interdits** : les six cas avec le logo complet du client (étiré +33 % en largeur ; couleur hors palette ;
  contour accent ; tourné de −6° ; éléments réorganisés ; miroir), numérotés 01 à 06, libellés conservés.
- **22, 23 — couleurs** : bandes et carrés aux couleurs principales et secondaires, codes « # XXXXXX » mis à jour.
- **24 — dégradé** : accent → mélange accent / fond → fond.
- **25 — ratio** : proportions proposées (≈ 60 / 25 / 10 / 5 %), angles de l'anneau recalculés, légende avec les
  noms des couleurs du client.
- **37 à 42 — grilles** : « Facto Grid » → « Grille <Client> » (titres et composant du sommaire).
- **39, 41, 43 — exemples d'affiche Factory** : retirer tout le contenu Factory (photos, `Logo/Factory`, tampons
  TFAW, pictos, adresse). Faire ce que Clément a choisi : un exemple simple sur la grille (titre dans la police des
  titres, photo du client ou cadre vide, logo complet) ou un cadre vide. S'il n'a rien dit, demander à l'étape 1.

## 8. Textes

- Réécrire chaque encadré de description (le texte « Il existe 2 versions du logo Factory… » ne doit rester nulle
  part) en suivant les règles d'écriture de la méthode : au nom du client, 4 lignes au plus (≈ 170 caractères),
  avec les valeurs chiffrées. Exemples :
  - 3 : « Le logo complet de <Client> réunit <symbole> et <nom>. C'est la version officielle, à utiliser dès que la
    place le permet. »
  - 4 : « Le logo moyen, sans <symbole>, sert quand la place manque : en-têtes, pieds de page, petits formats. »
  - 9 : « Rien ne doit entrer dans la zone de sécurité. Sa largeur x vaut <règle> : elle suit la taille du logo. »
  - 11 : « En dessous de 120 px de large (42,3 mm à l'impression), le logo devient illisible : passer au monogramme. »
  - 15 : « Le monogramme remplace le logo dans les petits espaces : icône d'application, photo de profil, favicon. »
- Remplacer « Kcal », « KCAL », « Paris, France » (diapos 15, 52, 53, 54) par le nom et la ville du client.
- Diapos 28, 30, 32, 36 : remplacer lorem ipsum et anglais par de vraies phrases du client (accroche, présentation).
- Page LinkedIn (54) : nom, secteur, accroche, texte « Infos » du client ; laisser l'interface LinkedIn telle quelle.
- Corriger les erreurs du modèle : « Sous-tire » → « Sous-titre », numéros d'interdits, texte « 28 » isolé.

## 9. Iconographie (45 à 49)

Photos fournies : les placer en remplissage (recadrage `FILL`), la diapo 46 en noir et blanc (saturation −1 sur
l'image). Photos déjà dans le fichier sur une autre page : `await page.loadAsync()` sur cette page avant
`getImageByHash` (script « Images » de `figma-snippets.md`). Sans photos : retirer les photos KillCal et laisser des cadres vides avec une diagonale, notés « à fournir ».
Ne jamais garder une photo d'un autre client.

## 10. Ce qu'on ne fait pas

Mockups et intégrations du logo sur des objets : 13 (enseigne — retirer la photo KillCal et laisser vide), 20, 55,
56 à 60 (print), 61 à 66 (goodies). Les diapos restent, vides, avec leur titre et le sommaire. Ne pas les supprimer
sauf demande.

## 11. Vérifier

1. Script de contrôle (`figma-snippets.md`, « Contrôle ») : textes interdits restants (Factory, Facto, Kcal, KCAL,
   lorem, ancienne police), peintures encore reliées à la bibliothèque du modèle, composants Factory, polices hors
   liste, textes qui débordent de leur parent, logos qui chevauchent un texte. Tout doit être à zéro.
2. Capture de la page entière (`get_screenshot` sur la page, `maxDimension` 12000), découpée par
   `scripts/planches.py` en planches de 9 diapos ; regarder chaque planche et la comparer au modèle diapo par diapo
   (mêmes compositions, aucun trou, aucun texte coupé).
3. Corriger, puis refaire uniquement les captures des diapos corrigées.

## 12. Livrer

- Réponse courte à Clément, en français simple : lien de la page Figma, ce qui a été remplacé, ce qui reste à
  fournir (photos, choix à valider : répartition des couleurs, ratio, exemples d'affiche), ce qui n'a pas été fait
  (mockups) et ce qui n'a pas pu être vérifié.
- Vault (sa branche, pas celle d'un site client) : fiche `05-Projets/<Client> — charte graphique.md` (entrées reçues,
  choix faits, retours du client), leçons ajoutées à `06-Competences/Compétences — charte graphique.md`, et la note du
  modèle mise à jour si le modèle a changé. Commit et push sur `claude/serene-hopper-oo0762`.
