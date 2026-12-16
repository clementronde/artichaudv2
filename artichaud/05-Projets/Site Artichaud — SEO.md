---
tags: [projet, seo, artichaud, a-reproduire]
client: Artichaud Studio (site du studio)
statut: en cours
maj: 2026-12-08
---

# Site Artichaud — SEO

Référencement du site du studio, **artichaud-studio.fr** : Next.js 16 sur Vercel, branche `main` du dépôt
`artichaudv2`, blog en MDX. Propriété Search Console : `sc-domain:artichaud-studio.fr`, lue avec
[[Google Search Console (mcp-gsc)]]. Méthode : [[Playbook SEO par priorité]] · commande : [[Skill artichaud-seo]].

Fichiers dans le dépôt du site :
- `SEO-TRACKING.md` : indicateurs et journal des actions ;
- `artichaud-studio.fr-audit/FULL-AUDIT-REPORT.md` et `ACTION-PLAN.md` : audit du 17/10/2026, avec `findings/` ;
- `artichaud-studio.fr-audit/PLAN-SEO-2026-12-08.md` : plan S → D, avec qui fait quoi.

## Positionnement et offre (à respecter dans tous les contenus)

- Depuis le **26/10/2026**, studio **à distance** : Boulogne-Billancourt est retirée du site. La page Boulogne existe
  encore mais n'est plus liée.
- Prix fixes, source `src/data/offers.ts` : site 1 500 €, identité graphique 1 000 €, pack complet 2 000 €, en ligne en
  7 jours. Les mêmes formules existent pour artisan, restaurant et « site en 7 jours ».
- Landings : restaurant (22/10), artisan (23/10), site en 7 jours (26/10), villes de Loire-Atlantique (10/11).
- Pas de contenu sur l'hébergement, les VPS ou les registrars.

## Historique

| Date | Étape | Chiffres |
|---|---|---|
| 06/08/2026 | Audit complet claude-seo, phase technique corrigée | score ~65/100, E-E-A-T 35 |
| 07/08/2026 | Search Console et GA4 branchés, suivi des leads `generate_lead` | 3 170 impressions, 19 clics, position 41,5 (3 mois) |
| 17/10/2026 | 2ᵉ audit (sans données Search Console) | 71/100, E-E-A-T 46 ; frein = confiance et preuves |
| 26/10/2026 | Passage au positionnement à distance, Boulogne retirée | — |
| 08/12/2026 | Search Console via mcp-gsc, playbook S → D appliqué | 12 380 impressions, 74 clics, CTR 0,6 %, position 35,2 (07/09 → 06/12) |

## Relevé du 8 décembre 2026 (07/09 → 06/12)

| Groupe de requêtes (hors marque) | Impressions | Clics | Position | Page montrée |
|---|---|---|---|---|
| Artisan (+ menuisier, plombier…) | 5 193 | 0 | 55,7 | guide blog artisan |
| Boulogne / 92 | 1 792 | 0 | 11,8 | page Boulogne (plus liée) |
| Restaurant | 1 138 | 0 | 41,6 | guide blog restaurant |
| Webflow | 363 | 0 | 16,0 | article Webflow (position 2 à 8 sur les 2 requêtes principales) |
| Délai | 250 | 1 | 22,1 | article délai |

- Plus de 90 % des impressions hors marque sont des requêtes d'achat : **la demande existe, la position manque**.
- Les 28 landings et pages villes inspectées sont indexées (crawl du 11/11 au 04/12).
- « création site internet artisan » : surtout des guides et comparatifs dans Google (La Fabrique du Net ×2, Codeur,
  WP Marmite, Obat, independant.io). C'est donc le guide qu'il faut faire monter ; la landing vise « clé en main »,
  « tout compris ».
- CTR sous le plancher : « création site vitrine » en position 1,0 avec 145 impressions et 0 clic (guide « créer un
  site internet ») ; « webflow pour pme » en position 2,5, 94 impressions, 0 clic. Possible aperçu IA : à vérifier
  dans la page de résultats.
- Requêtes émergentes : « création sites web artisan » (8 → 262 impressions), « création site internet menuisier »
  (19 → 112), « combien de temps pour créer un site internet » (23 → 106), « agence web boulogne » (35 → 223).
- Cannibalisation : « site internet clé en main artisan », le guide (position 67) passe devant la landing (56). Sur
  « création site internet pornic », la page La Plaine-sur-Mer (25) passe devant la page Pornic (46).
- Longue traîne (5 mots ou plus) : 202 couples requête/page, 2 439 impressions ; « quel site internet choisir pour un
  restaurant ? » en position 6,6.

## Actions du 8 décembre 2026 (non commitées sur `main` à cette date)

- **S** :
  - prix fixes et lien vers la landing dans la section prix des guides artisan et restaurant (ils annonçaient « 3 000
    à 6 000 € en studio ») ;
  - liens vers les landings restaurant, artisan et 7 jours depuis 4 articles et depuis le footer (aucun lien entrant
    avant) ;
  - guide général relié aux guides artisan et restaurant ;
  - titres Google réécrits sur les articles délai et Webflow.
- **D** :
  - image de partage par défaut dans le layout et dans chaque `openGraph` de page ;
  - sitemap sans fausses dates ;
  - JSON-LD `WebSite`, `Service` (`ServiceJsonLd`), fil d'Ariane séparé de `BlogPosting` ;
  - titres trop longs sans suffixe (`pageTitle()`).

## Analyse du guide artisan (8 décembre 2026)

Méthode [[Requêtes manquantes d'une page]], données Google seulement (Bing pas encore branché). Résultat complet :
`artichaud-studio.fr-audit/ANALYSE-guide-artisan-2026-12-08.md`, export `requetes-guide-artisan-2026-12-08.csv`.

- 118 requêtes, 5 228 impressions, 0 clic, position 57.
- Manques : étapes pour créer le site (62 impressions), choix de solution (231 impressions, Google montre des
  comparatifs d'outils ; « solution site internet artisan » en position 26), métiers (270 impressions, Google montre
  des pages par métier), cas client réel et exemples de sites.
- Mauvaise intention : « clé en main » / « tout compris » → landing (proposer le titre « Site internet clé en main
  pour artisan, prêt en 7 jours »).
- À corriger : cas pratique hypothétique (électricien à Boulogne), deux chiffres non sourcés, mentions de Boulogne et
  de la région parisienne.
- Fait le jour même : le résumé en tête d'article cite le prix fixe Artichaud (il annonçait « 3 000 à 6 000 € en
  studio »).
- Rédigé le 8/12 (accord de Clément) : C2 « Comment créer le site de votre entreprise artisanale, étape par étape »
  (6 étapes) et C1 « Quelle solution choisir pour le site d'un artisan ? » (tableau des 4 voies : créateur en
  ligne, logiciel de devis, freelance, studio ; puis l'outil). `modifiedDate` passé au 2026-12-08. Build validé.
- Reste : C3 (cas Destiny Carnets, après l'entretien de 30 min), C4 (métiers), C5 (FAQ bâtiment, maintenance, SEO),
  C6 (chiffres non sourcés), C7 (mentions de Boulogne), puis le titre. Relever les positions vers le 8 janvier.

## Bing Webmaster Tools (relevé du 8 décembre 2026, 08/09 → 06/12)

Connexion par le compte Google du studio. La propriété Bing est **`https://www.artichaud-studio.fr/`** (avec www),
mais les pages citées sont bien les URL sans www. À passer tel quel à `bing.py`.

- Recherche Bing : 324 impressions, 12 clics (CTR 3,7 %, contre 0,6 % sur Google).
- **AI Performance : 157 citations** dans Copilot et les résumés IA de Bing.

| Page citée | Citations |
|---|---|
| /blog/site-internet-restaurant-guide | 114 |
| /blog/delai-creation-site-internet | 25 |
| /blog/site-vitrine-ou-ecommerce-quelle-difference | 12 |
| /blog/site-internet-artisan-guide-complet | 4 |
| /blog/creer-site-internet-entreprise | 2 |

| Requête qui déclenche la citation | Intention (Bing) | Citations | Part de citation |
|---|---|---|---|
| creation site internet pour restaurant | Creation | 18 | 25 % |
| site internet pour restaurant | Informational | 18 | 25 % |
| temps moyen création site web | Informational | 9 | 13 % |
| création site internet restaurant | Learn and Solve | 7 | 24 % |
| temps création site web basique | Learn and Solve | 7 | 15 % |

- Le guide restaurant est en position 42 sur Google, mais il fait **un quart des citations** de Copilot sur sa
  requête : être cité par une IA ne suit pas le classement Google.
- Les citations s'arrêtent presque après le 3 novembre (2 le 19/11, 2 le 02/12) : diagnostic dans la section
  suivante.
- API (90 jours) : 87 requêtes, 277 impressions (l'interface en compte 324 sur sa période). Sur Bing, « création
  sites artisan » est en **position 4,4** (82 impressions) ; sur Google, la même requête est en position 73. Le
  guide répond donc à la requête : sur Google, c'est la confiance (preuves, liens, avis) qui manque.
- Conséquence : le guide restaurant mérite la même analyse que le guide artisan ([[Requêtes manquantes d'une page]]),
  et l'article délai, déjà cité, doit garder ses durées en tête de réponse.

## Analyse du guide restaurant et chute des citations Copilot (8 décembre 2026)

Rapport complet dans le dépôt du site : `artichaud-studio.fr-audit/ANALYSE-guide-restaurant-2026-12-08.md`, avec
le CSV `requetes-guide-restaurant-bing-2026-12-08.csv`.

| | Google | Bing |
|---|---|---|
| Requêtes | 41 | 25 |
| Impressions | 1 205 | 55 |
| Clics | 0 | 0 |
| Position sur « création site internet restaurant » | 40,8 | 9,3 |

- **Même constat que pour le guide artisan** : Bing met le guide dans le top 10, Google vers la 40e place. C'est la
  confiance qui manque sur Google, pas le texte.
- **Près de 1 000 des 1 205 impressions** viennent de « création site internet (pour) restaurant », une requête
  commerciale, qui devrait aller à la landing `/creation-site-internet-restaurant`.
- **La landing est orpheline sur le site en ligne.**
  - Aucun lien interne n'y renvoie. Le footer et les liens du guide sont dans les modifications locales non
    publiées.
  - Elle a eu une impression Google en trois mois.
  - Google l'a indexée le 23/10 et ne l'a jamais revisitée.
  - Bing ne l'a jamais découverte.
- **Manques de l'article** :
  - une section « Quelle solution choisir pour le site d'un restaurant ? », pour la requête « quel site internet
    choisir pour un restaurant », en position 6,6, aujourd'hui seulement en FAQ ;
  - une section « étapes » (« comment créer un site internet de restaurant », position 30,6) ;
  - les mots « restaurateur » et « site vitrine » ;
  - des sources pour les chiffres 87 %, 30 à 40 % et 80 % ;
  - retirer Boulogne, le Paris 16e et l'affirmation « plusieurs établissements de la région ».
- **Corrigé le 08/12** (non commité) :
  - la date de l'obligation sur les allergènes : le 1er juillet 2015, décret n° 2015-447, au lieu de « depuis
    2021 » ;
  - la ligne de prix du résumé : 1 500 € à prix fixe.
- **Titre** : 69 caractères aujourd'hui. Options sous 60 dans le rapport, à appliquer une fois les sections
  écrites.

**Chute des citations Copilot.** Citations par semaine, du 07/09 au 30/11 : 32, 2, 4, 36, 24, 7, 23, 7, 18, puis 0,
2, 0, 2. Dernière journée forte le 03/11.
- **Pas de blocage technique.** Réponse 200, canonical correct, pas de noindex, texte dans le HTML, bingbot autorisé.
- **La refonte des articles du 18/10 est exclue** : il y a eu 23 citations la semaine suivante.
- **Ce qui coïncide** : la position Bing hebdomadaire du guide est tombée à 31, 25, puis 47 entre le 2 et le
  22/11. Elle est remontée à 6, puis 3, fin novembre, mais pas les citations.
- **Ce qui reste invérifiable** :
  - le volume de questions posées à Copilot (absent du rapport) ;
  - l'effet des changements du site entre le 26 et le 31/10 : travail à distance, adresse retirée des données
    structurées, llms.txt réduit, titres réécrits.
- **Ce qui est sûr** :
  - Bing n'indexe que 31 à 34 pages sur les 75 du sitemap ;
  - IndexNow n'est jamais déclenché, et sa liste d'URL ne contient ni les landings métier, ni « site en 7 jours »,
    ni le hub, ni les villes.

## Décisions et points ouverts

- **Page Boulogne : reformulée (décision de Clément le 08/12).** Données avant le changement (Search Console,
  07/09 → 06/12) : 1 806 impressions, position ~12 ; sans aucun lien interne depuis le 26/10, elle montait encore
  (15–25 impressions par jour en septembre-octobre, 35–65 fin novembre, position 7 à 12 début décembre). Requêtes de
  tête : « création (de) site internet / web boulogne(-billancourt) » (~900 impressions, position ~8) et « agence web
  boulogne(-billancourt) » (~500, position ~10). La page affirmait encore une adresse sur place (texte, carte,
  `LocalBusiness`, FAQ) alors que le studio est à La Baule-Escoublac. Fait :
  - texte : studio à distance, ancienne adresse dite au passé, siège actuel nommé ; formules réelles (1 000, 1 500 et
    2 000 €, 7 jours ouvrés) au lieu des anciens prix ; section « Être trouvé sur Google quand on est à Boulogne »
    (fiche Google, « Boulogne / Boulogne-Billancourt / 92100 », confusion avec Boulogne-sur-Mer vue dans les
    requêtes, communes voisines, avis) ; carte et adresse retirées ;
  - données structurées : `Service` avec `areaServed` (Boulogne-Billancourt, Hauts-de-Seine) rattaché à
    l'organisation, à la place du `LocalBusiness` avec adresse ;
  - reliée depuis le sitemap, le footer, la page Paris et l'article « choisir son agence web à Boulogne » ;
  - page `/boulogne-billancourt` et guides artisan / restaurant : affirmations d'implantation ou de clients de la
    région retirées.
  À suivre au prochain relevé : position sur les deux groupes de requêtes. Risque connu : la carte Google favorise
  les adresses sur place, « agence web Boulogne » peut baisser.
  - **Le même jour, règle de Clément : toute landing est une page de conversion.** La landing Boulogne est passée
    sur le gabarit `MetierLanding` (formulaire de rappel, formules, étapes, avis, WhatsApp), avec le texte local
    dans le bloc commun `LandingSeo`. La page `/boulogne-billancourt` (statistiques de la ville, jugée « une horreur »)
    est supprimée et redirigée en 301 vers la landing. Poussé sur `main` (commit `4e851a2`).
  - **Paris et Refonte passées sur le même gabarit** (08/12/2026). Textes propres à chaque page dans
    `src/components/landing/landingSeoContent.ts`, rendus par `LandingSeo.tsx` (blocs texte, cartes, FAQ) ;
    contenus `paris` et `refonte` dans `metiers.ts`.
    - Paris : formules 1 000 / 1 500 / 2 000 €, SEO local par arrondissement, studio à distance. Aucune impression
      Google en 3 mois avant la refonte de la page.
    - Refonte : formules Suivi mensuel 350 €/mois, Refonte 1 500 € (offre Refresh), Nouveau départ 2 000 € ;
      blocs diagnostic, redirections 301, WordPress/Webflow, FAQ. Requêtes déjà vues : « accompagnement refonte »,
      « agence refonte seo », « expert refonte site wordpress » (position 9), « migration wix vers webflow » (19).
    - Retiré : prix périmés, délai « 4 à 8 semaines », études de cas invérifiables (« +40 % de demandes »),
      rendez-vous à Paris. `LocalBusiness` sans adresse remplacé par `Service`.
    - En ligne le 08/12 (commit `24ad376`) : formulaire et `Service` vérifiés sur le site en ligne, IndexNow HTTP 200
      pour 78 URL. `/boulogne-billancourt` renvoie bien vers la landing (308).
  - Reste hors gabarit : `/creation-site-vitrine-wordpress-webflow-wix`, qui est un comparatif (article), pas une
    landing.
- **Relevé du 08/12/2026 (Search Console, 08/11 → 07/12)** : 6 057 impressions, 31 clics, dont 4 948 impressions et
  4 clics hors marque. Guide artisan 2 654 impressions (position 45) ; Boulogne 1 087 (12, « agence web boulogne »
  position ~8, 0 clic) ; délai 597 (8,6) ; « créer un site internet entreprise » 555 (14,9, pas encore retravaillé) ;
  Webflow 212 (9,8, « avantages webflow » position 2,3, 85 impressions, 0 clic).
- **Constat GEO du 08/12/2026** :
  - `public/llms.txt` et `public/llms-full.txt` ne citent que les tarifs sur mesure (site vitrine 2 000–5 000 € en
    4–6 semaines, refonte 2 500–6 000 €), comme `/tarifs`, `/faq` et les pages services. Les offres en 7 jours
    (1 000 / 1 500 / 2 000 €, Refresh 1 500 €) vendues par toutes les landings n'y figurent pas : une IA qui lit ces
    fichiers annonce d'autres prix que les landings. À trancher avec Clément : les deux grilles coexistent-elles ?
  - Références « Atelier Nova » et « Studio Lignes » présentes seulement dans `llms.txt`, nulle part ailleurs sur le
    site (Chez June et Jobmi sont réels) : à confirmer ou retirer.
  - Le `sameAs` de l'organisation pointe vers la fiche Google Maps de Boulogne (coordonnées rue d'Aguesseau) :
    la fiche Google Business Profile n'est pas encore alignée sur le travail à distance.
  - `robots.txt` ouvre le site aux robots IA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended).
  - **Décision de Clément (08/12/2026) : site vitrine 1 000 à 2 000 €, en 1 à 2 semaines.** Appliqué partout
    (`llms.txt`, `llms-full.txt`, `/tarifs`, `/faq`, pages services, simulateur, offre `pack-vitrine`, articles délai,
    prix, créer un site, cahier des charges, agence web Boulogne). `llms.txt` liste désormais les formules à prix fixe
    et toutes les landings. Restent à confirmer : e-commerce, sur-mesure, branding complet, maintenance, SEO avancé
    (deux prix différents sur le site : 2 400 € les 3 mois et 800 €/mois), options du simulateur.
- Gain d'information sur les guides artisan puis restaurant : entretien de 30 min (projet Destiny Carnets, questions
  des artisans, délais et prix réels, erreurs vues). Une section par métier recherché (menuisier).
- Demander une place dans les comparatifs qui rankent (La Fabrique du Net : relation existante ; Codeur).
- Proposer le `/simulateur` aux articles « prix d'un site internet ».
- Liens « réalisé par Artichaud » sur les sites clients en ligne.
- Images de partage `.avif` des articles et projets à convertir en JPG.
- Suivi de la visibilité IA avec une liste fixe de prompts ([[Suivi de la visibilité IA]]).
- Bing : clé API rangée par Clément le 8/12, `bing.py` testé. Prochain relevé : `bing.py queries` et AI Performance
  dans l'interface, en même temps que Search Console.
- À vérifier : une requête Bing est l'adresse `zinaweb.com/blog/site-internet-artisan-guide-complet/` (même
  identifiant que notre guide) : possible copie de l'article.
- **IndexNow et Bing (accord de Clément le 08/12)** :
  - fait : la liste IndexNow (`src/app/api/indexnow/route.ts`) est désormais générée depuis le sitemap (75 URL au
    lieu de 18 pages fixes + projets + articles). Publié le 08/12 (commit `ef2852e`) ;
  - fait : landings restaurant et artisan, « site en 7 jours » et hub soumises à Bing le 08/12 par
    `bing.py submit`. Le quota est passé de 100 à 96, donc Bing les a acceptées ;
  - fait : `.github/workflows/indexnow.yml` (GitHub Actions) envoie les 75 URL du sitemap en ligne à IndexNow
    après chaque mise en ligne réussie en production (événement `deployment_status`, environnement
    `Production`), sans secret. Publié le 08/12 : premier passage **HTTP 200 pour 75 URL** ; les passages des
    déploiements Preview sont bien ignorés ;
  - reste à faire : vérifier au prochain relevé, avec `bing.py url`, que les quatre landings sont découvertes.
- **Guide restaurant** : écrire les sections C1 (quelle solution) et C2 (étapes) du rapport, puis changer le
  titre.

## Stratégie éditoriale (8 décembre 2026)

Méthode : [[Stratégie éditoriale d'un site vitrine]]. Rapport complet dans le dépôt du site :
`artichaud-studio.fr-audit/STRATEGIE-EDITORIALE-2026-12-08.md`.

- **Constat.**
  - Le blog porte 8 974 des 12 912 impressions de pages, mais seulement 10 clics.
  - Requêtes en forme de question : 686 impressions, 0 clic.
  - « Faut-il un site » : environ 20 impressions en 3 mois.
  - Actualité Google, IA, tutos SEO : environ 0. L'article « piliers SEO 2026 » n'a eu aucune impression.
- **CRM Notion** (66 prospects, tous en prospection directe) :

  | Secteur | Prospects |
  |---|---|
  | Restauration | 19 |
  | Santé / bien-être | 14 |
  | Services B2B | 11 |
  | Artisanat | 8 |

- **Niches, par ordre de priorité.**
  1. Artisans du bâtiment (menuisier d'abord : 172 impressions sans page dédiée).
  2. Restaurants.
  3. Refonte.
  4. Visibilité locale et IA, vers `/offre/presence-en-ligne` (page non indexée, 350 €/mois).

  Santé / bien-être plus tard, avec un article test.
- **Positionnement.** Les prix affichés ne suffisent plus : Kacz Web (dès 490 €) et Lucas Fonseque (800 à 5 000 € HT),
  indépendants à distance, le font déjà. À répéter dans chaque article :
  - le délai de 7 jours ouvrés, contre 14 à 15 jours chez les moins chers ;
  - un studio de design (identité et site dans le pack à 2 000 €) ;
  - deux personnes nommées.
- **Rythme.** Une action par semaine, en alternant un nouvel article et une vraie mise à jour. Calendrier du 14/12 au
  01/02 dans le rapport.
- **Articles à reprendre.**
  - « Prix site vitrine Île-de-France » : 27 impressions. Le reprendre en angle national (le studio travaille à
    distance).
  - « Refonte, quand et comment » : 0 impression, alors que « quand refaire son site » est l'une des meilleures cibles.
  - « Créer un site internet pour son entreprise » : 618 impressions, position 14, aucun lien entrant.
- **Correction GEO faite le 08/12 (non commitée).** Un résumé IA attribuait à Artichaud « 5 à 8 semaines », la moyenne
  du marché citée dans l'article délai. Corrigé : description, résumé, titre de colonne « Délai moyen du marché », lien
  vers le délai Artichaud, conclusion.
- **À coder ensuite** (pas fait) :
  - `getEndCta` (`src/app/blog/[slug]/page.tsx`) doit renvoyer à la landing du sujet, pas à `/contact` ;
  - le bloc `relatedLinkGroups.editorial` doit être remplacé par un bloc propre à chaque groupe ;
  - les 4 articles orphelins doivent être reliés ;
  - un encadré prix et délai en tête d'article.
- **Années dans les titres.** 12 articles sur 18 ont « 2026 » dans leur titre. Ne passer à 2027 que ceux qui sont
  vraiment mis à jour.
- **Deuxième avis de ChatGPT (09/12, GPT-6.2 Medium, compte de Clément)** ([[Demander un deuxième avis à ChatGPT]]).
  Sur nos données, ChatGPT a gardé nos 7 axes. Ajouts retenus :
  - une action d'acquisition par semaine sans alternance imposée, avec une semaine « liens » (comparatifs, sites
    clients) ;
  - études de cas, une action sur cinq ;
  - étude propriétaire « 100 sites d'artisans », mesurée avec l'outil d'audit (PR #40) ;
  - sujets refonte (prix, récupérer son site) ;
  - encadré prix placé selon le type d'article ;
  - question « Comment nous avez-vous connus ? » ;
  - liens dans les deux sens entre landing et articles.

  L'article achat / abonnement existe déjà chez Traxo (25 € HT/mois) et Devantio. Pour s'en distinguer : reconnaître
  quand l'abonnement est moins cher, comparer la propriété et la sortie, montrer de vrais devis, séparer le suivi à
  350 €/mois. L'URL ne porte pas d'année.

  Calendrier révisé sur 12 semaines (14/12 → 01/03), dans le rapport du dépôt, section 11.

## Outil d'analyse gratuite de site (8 décembre 2026)

Page `/analyse-site-internet-gratuite`, route `POST /api/analyse-site`. Branche `claude/analyse-site-gratuite` du
dépôt du site, **PR #40 fusionnée dans `main` le 09/12** (commit de fusion `44618a2`), juste après la PR #41 qui passe
Next.js de 16.4.3 à 16.4.6 (failles de sécurité). Calcul des notes et du verdict :
`docs/analyse-site-scores.md` dans le dépôt.

- **Ce que fait l'outil.** Le prospect tape son adresse et obtient un bilan en mots simples : note sur 100, réponse à
  « Votre site vous sert-il ? » (4 niveaux), quatre piliers (Rapidité 30, Visibilité sur Google 25, Prise de contact
  25, Confort sur mobile 20 ; cinq avec le design, voir plus bas), recommandations par priorité, chacune reliée à la formule qui la règle (Suivi Présence
  350 €/mois ou Refresh 1 500 €), puis le formulaire de rappel pré-rempli avec l'adresse et la note.
- **Sources des mesures.** Google PageSpeed Insights v5 (Lighthouse mobile, données CrUX des vrais visiteurs,
  capture d'écran) et le HTML de la page lu par notre serveur. Le pilier mobile ne contient que des tests mesurables
  (viewport, zoom, contraste, taille des boutons et du texte). L'esthétique n'était pas jugée dans la PR #40 :
  c'est l'objet de la PR #42 (section suivante).
- **Gabarit.** `MetierLanding`, comme toutes les landings : l'outil est dans le hero (`heroAction`), le bilan s'affiche
  juste en dessous (`afterHero`), puis formules, étapes, avis et formulaire. Textes SEO dans `analyseSeo`
  (`landingSeoContent.ts`) : « Quatre questions sur votre site », « Comment lire votre bilan », « Ce que l'outil ne
  fait pas », FAQ.
- **URL.** Choisie pour dire l'intention en clair (analyse + site internet + gratuite). Aucun volume de recherche
  vérifié : à mesurer dans Search Console après la mise en ligne.
- **Données structurées.** `WebApplication` (`applicationCategory` BusinessApplication, prix 0 €, `provider` =
  l'organisation) et fil d'Ariane.
- **Liens internes.** Footer (liste des landings) et sitemap. IndexNow suit sans rien faire : la liste est générée
  depuis le sitemap et envoyée après chaque mise en ligne en production.
- **Chiffres cités, tous vérifiés à la source.**
  - 53 % des visites mobiles abandonnées au-delà de 3 s (Google, *The Need for Mobile Speed*, 2016,
    blog.google) ;
  - 43 % des sites ont de bons Core Web Vitals sur mobile (HTTP Archive, Web Almanac 2024, Performance) ;
  - 29 % des sites passent le test de contraste sur mobile (Web Almanac 2024, Accessibilité).
  - Écartés, faute de pouvoir les lire à la source : les chiffres Think with Google « +32 % / +90 % / +123 % de
    rebond » et l'étude Deloitte « Milliseconds Make Millions ».
- **À retenir pour d'autres outils gratuits** (a-reproduire) :
  - le bilan finit sur une offre précise et un formulaire pré-rempli, pas sur un « contactez-nous » ;
  - rien n'est stocké sans consentement (ni adresse ni bilan, pas d'adresse dans les journaux ni dans GA4) ;
    l'adresse part chez Google PageSpeed, et la page le dit ;
  - sans clé, l'API PageSpeed tourne sur un quota partagé, vite épuisé : prévoir `PAGESPEED_API_KEY` ;
  - un outil qui va chercher une adresse tapée par un inconnu doit être protégé contre le SSRF (adresses privées
    refusées à chaque connexion, redirections comprises), limité en nombre et protégé par Turnstile.
- **Mesure.** Événement GA4 `analyse_site` (`step` : start, done, error), `select_formule` avec `source: 'bilan'`,
  et les demandes du formulaire `analyse-site`.
- **Reste à faire.**
  - Fait le 09/12 : clé PageSpeed créée par Clément dans Google Cloud et ajoutée dans Vercel
    (`PAGESPEED_API_KEY`). À contrôler : redéploiement fait après l'ajout, et requêtes visibles dans
    Google Cloud (API et services → PageSpeed Insights API → Métriques) après une analyse.
  - Clément : vérifier que `TURNSTILE_SECRET_KEY` est bien en production (sans elle, l'outil refuse d'analyser).
  - Ajouter l'outil dans `llms.txt` et `llms-full.txt` (fichiers tenus par la session des prix).
  - Un identifiant d'offre `analyse` dans `src/data/offers.ts` : le formulaire de la page part pour l'instant avec
    l'offre `refonte` par défaut.
  - Mentions légales : dire que l'adresse analysée est transmise à Google PageSpeed Insights.
  - Choix à valider : une vitesse moyenne (50 à 89) renvoie vers le suivi mensuel, pas vers la refonte.
  - Lier l'outil depuis les articles vitesse, refonte et « prix d'un site », et depuis la landing Refonte.

### Avis sur le design et qualité du site (9 décembre 2026)

Demande de Clément après un test sur draxintegrations.fr (site de 2015, très daté) : le bilan ne proposait qu'une
refonte « pour la vitesse » et ne disait rien de l'apparence, qui est pourtant ce qui fait partir un client.
Branche `claude/analyse-site-design`, commit `ee2f39a`, **PR #42 fusionnée dans `main` le 09/12** (commit de fusion
`df69dfa`) : l'avis design est en ligne. Le bilan refait et la correction du constat suivent dans la PR #43
(section suivante).

- **Choix de Clément.** Design jugé par une IA, **Claude Sonnet 5.5**, payée par une clé API Anthropic
  (`ANTHROPIC_API_KEY`). Coût estimé : environ 2 centimes par analyse, au tarif de 2 $ / 10 $ le million de jetons
  en entrée / sortie.
- **Pilier « Design et finition », 25 % de la note.** Nouveaux poids : design 25, rapidité 20, Google 20,
  contact 20, mobile 15. Le pilier vaut 60 % avis de Claude + 40 % vérifications de finition ; sans clé, la
  finition seule, et le bilan le signale.
- **Avis de Claude.** Il regarde les captures du premier écran, sur téléphone et sur ordinateur (PageSpeed lancé
  en mobile et en ordinateur). Six critères notés de 0 à 10 sur une échelle fixe : modernité, clarté du message,
  lisibilité, mise en page, finition et confiance, appel à l'action. Il donne aussi une première impression, les
  problèmes qui peuvent faire partir un client et les points forts. Consigne d'être juste, de dire « daté » et
  jamais « moche », et de ne pas vendre de refonte. Le bilan présente l'avis comme celui d'une IA, pas comme une
  mesure.
- **Vérifications de finition, sans IA.** Année « © » du bas de page, briques techniques anciennes (jQuery < 3,
  Bootstrap < 4, WordPress < 6, Revolution Slider, Flash, code pour Internet Explorer…), mentions légales, liens
  cassés (25 vers le site, 10 vers d'autres sites), images floues ou déformées, erreurs de chargement.
- **Verdict.** Un avis design sous 40 limite le verdict à « Pas assez ». Sous 50, la première recommandation est
  « Moderniser l'apparence de votre site » (refonte).
- **Test sur draxintegrations.fr, sans l'IA.** « © 2015 », quatre briques anciennes (jQuery 1.12, WordPress 5.0,
  Revolution Slider, code pour Internet Explorer), pas de mentions légales, un lien vers un site disparu : pilier
  design à 16 sur 100.
- **Chiffre ajouté, vérifié à la source.** Mentions obligatoires sur le site d'une entreprise, amende jusqu'à
  75 000 € pour une entreprise individuelle et 375 000 € pour une société (entreprendre.service-public.gouv.fr,
  fiche F37351). Il sert dans la recommandation « Ajouter vos mentions légales ».
- **Textes mis à jour.** Titre et description de la page (« design, vitesse, SEO »), « Cinq questions sur votre
  site », poids de la note, « Ce que l'outil ne fait pas », FAQ (« Comment l'IA juge-t-elle le design ? »), note
  sous le formulaire : les captures partent chez Anthropic.
- **À retenir pour d'autres outils gratuits** (a-reproduire) : quand une IA donne un avis, le dire clairement, lui
  donner une grille et une échelle fixes, et compléter son avis par des vérifications mesurables qui tiennent seules
  si l'IA n'est pas disponible. Borner la dépense (limite par jour dans le code et limite mensuelle dans la console).
- **Reste à faire.**
  - Clément : ajouter `ANTHROPIC_API_KEY` dans Vercel (Production et Preview), puis tester sur draxintegrations.fr.
    Sans la clé, l'outil en ligne marche sans l'avis design et le dit. Aucun vrai appel à Claude n'a encore été testé.
  - Clément : fixer une limite de dépense mensuelle dans la console Anthropic.
  - Mentions légales du site : dire aussi que les captures sont transmises à Anthropic.
  - Chaque analyse lance deux tests PageSpeed au lieu d'un : surveiller le quota dans Google Cloud.

### Bilan refait et texte du constat (9 décembre 2026)

Retour de Clément : bilan « pas pro », on s'y perd, « trop de chiffres, des chiffres dans tous les sens » ; et le texte
du constat qui s'allume au scroll « buggé » (plein, puis un filet qui s'éteint et se rallume). Commits `37b8757` et
`4be7726` sur `claude/analyse-site-design`, **PR #43 fusionnée dans `main` le 09/12** (commit de fusion `497133b`).

- **Bilan, dans le langage des sections de Charlotte.** Titre à gauche, contenu à droite, lignes dépliables comme la
  FAQ, cartes grises, bloc bordeaux. Un seul chiffre visible d'emblée : la note globale.
  1. Verdict : réponse, note en grand, captures ordinateur et téléphone réunies, appel et formule conseillée.
  2. « En bref » : les cinq piliers posés comme les cinq questions de la page, statut en mots (bon, à améliorer,
     faible) et le problème principal en une phrase ; vérifications et mesures de vitesse dépliables.
  3. « L'avis sur le design » : première impression, problèmes en cartes, points forts ; critères en mots, repliés.
  4. « Vos priorités » : bloc bordeaux au style des étapes, trois points d'abord.
  5. Pistes techniques pour le prestataire, repliées.
- **Texte du constat (toutes les landings `MetierLanding`, hook `useStatsStack`).** Trois causes : l'opacité animée
  sur des mots en ligne (filets au chevauchement des lettres), un déclencheur mesuré dans le bloc collé (sticky), et
  pas d'état de départ en CSS. Corrigé : couleur animée, déclencheur sur la section, état de départ `motion-safe`.
  Sur la page d'analyse, les positions des animations sont recalculées quand le bilan change de hauteur. L'intro de
  la home, d'« À propos » et des projets n'a pas ce défaut (mots en `inline-block`, état de départ en CSS).
- **À retenir** (a-reproduire) :
  - un bilan pour un prospect : une seule note visible, des mots plutôt que des scores, le détail chiffré replié ;
  - texte qui s'allume au scroll : animer la couleur, jamais l'opacité de mots en ligne ; ne pas déclencher une
    animation sur un élément sticky ; poser l'état de départ en CSS ; recalculer les déclencheurs (ScrollTrigger)
    dès qu'un contenu au-dessus change de hauteur.
- **Reste à faire.** Clément : vérifier en ligne (analyse, lignes dépliées, puis le constat, et le constat d'une
  autre landing).

### Deux notes, Design et Technique (9 décembre 2026)

Retour de Clément : draxintegrations.fr, site « horrible », sortait à **68 sur 100** ; le design doit peser dans la
note, pas seulement Google. Commit `4e3487d` sur `claude/analyse-deux-notes`, **PR #44 fusionnée** (merge
`49113b9`).

- **Deux notes sur 100 au lieu d'une**, côte à côte en haut du bilan :
  - **Design** : ce que voit un visiteur (60 % avis de Claude, 40 % finition) ;
  - **Technique** : ce que mesure Google (rapidité 30, Google 25, prise de contact 25, mobile 20).
- **Le verdict suit la plus faible** : les deux notes ne se compensent plus. Son texte nomme le côté qui pèche quand
  une note a au moins 15 points de retard sur l'autre.
- **Consigne de l'IA durcie** : un site aux codes d'il y a cinq ans ou plus (carrousel plein écran, petites polices,
  texte serré, dégradés et boutons en relief, photos de banque d'images datées) ne dépasse pas 4 sur 10 en
  modernité ni en finition.
- **Drax avec le nouveau calcul** (vitesse estimée, quota Google atteint en local) : technique 82, design 28 à 46
  selon l'avis de Claude, verdict « Pas vraiment » ou « Pas assez », formule Refresh.
- **À retenir** (a-reproduire) : dans un bilan, ne pas fondre dans une même moyenne ce qui se compense mal ; un site
  rapide mais daté fait fuir autant qu'un beau site lent. Deux notes, et le verdict sur la plus faible.
- **Reste à faire.** Clément : vérifier l'aperçu de la PR #44 sur draxintegrations.fr avec la clé Anthropic, et dire
  si l'avis de l'IA reste trop indulgent.

### Tailles de texte, animations, FAQ et boutons (10 décembre 2026)

- **PR #45, tailles de texte** (commit `caf6906`, branche `claude/analyse-typo`, ouverte) : le bilan suit l'échelle
  des landings de Charlotte. Chiffres 64 → 100, énoncé 32 → 45, titres de section 32 → 40, lignes dépliables
  18 → 22, cartes 22 medium, texte courant 16, légendes 14. Les deux notes passent sur une rangée pleine largeur.
- **PR #46** (commit `699eb7b`, branche `claude/analyse-animations-cta`, partie de celle de #45 ; ouverte,
  à fusionner après #45). Retour de Clément sur le site en ligne : animations jouées deux fois, section des
  questions moche, pas assez de boutons.
  - **Cause du double** : le HTML statique arrive avec le hero déjà dessiné, bien avant le JavaScript. GSAP lançait
    l'entrée à l'hydratation : il cachait le hero déjà vu puis le rejouait. Invisible en local, où le JavaScript
    arrive presque avec le HTML.
  - **Correction** : entrée du hero en CSS (`src/components/landing/landing.css`), jouée au premier affichage, sur
    toutes les landings `MetierLanding`. GSAP garde la parallaxe et la sonnerie WhatsApp. Piège : GSAP 3.13 replie
    les propriétés CSS `translate`, `scale` et `rotate` dans son transform, donc ces animations CSS vont sur des
    éléments que GSAP ne touche pas.
  - **FAQ** (`LandingSeo`, toutes les landings) : questions numérotées sur fond gris, question ouverte en bordeaux,
    réponse qui se déplie en douceur (`::details-content`).
  - **Cartes** : un nombre impair commence par une rangée de trois (« Cinq questions », « Référencement local » de
    Boulogne et Paris).
  - **Boutons** : chaque bloc de contenu peut porter un bouton sous son titre. Sur l'analyse : « Analyser mon site »
    (remonte au champ), « Appel découverte gratuit », « Poser ma question ».
- **À retenir** (a-reproduire) : une animation d'entrée lancée à l'hydratation rejoue un contenu déjà affiché sur une
  page statique ; la faire partir du premier affichage, en CSS.
- **Reste à faire.** Clément : fusionner #45 puis #46, et vérifier sur l'aperçu que l'entrée ne se joue qu'une fois.

## Maillage du blog (9 décembre 2026)

Prix et stratégie publiés : commit `002a2ae` sur `main`, en ligne, IndexNow passé.

Maillage codé (section 9 de la stratégie), build validé, poussé sur `main` le 09/12 (commit `c18740a`) :
- `src/lib/blogLinks.ts` : 6 sujets (site, artisan, restaurant, refonte, SEO, branding).
- Bandeau de fin : il renvoie à la landing du sujet et non plus à `/contact`.
  - SEO : vers l'outil d'analyse gratuite ;
  - branding : reste sur `/contact`, faute de landing.
- Bloc du bas : le pilier, l'article suivant du sujet, la landing et l'outil, au lieu de la même liste sur les 18 articles.
- Orphelins : 2 liens dans le texte pour chacun.
  - « Créer un site d'entreprise » ← délai, prix ;
  - « 5 erreurs Paris » ← 10 erreurs, design et confiance ;
  - « Agence web Boulogne » ← créer un site, cahier des charges ;
  - « Rebranding » ← design et confiance, nom de domaine.
- Simulateur lié depuis l'article prix ; outil d'analyse depuis l'article « 10 erreurs ».

Sens retour codé le 09/12, poussé sur `main` (commit `17dd792`) : bloc « Nos guides » sur les 6 landings,
après la FAQ et avant le formulaire, 3 articles chacune (pilier + prix ou délai). Aucune landing ne renvoyait au
blog avant.

Encadré Artichaud codé le 09/12 (build validé, non commité à cette date) : composant `<OffreArtichaud />`, contenu par
sujet dans `blogLinks.ts` (formule, prix fixe, 7 jours ouvrés, bouton vers la landing, lien « réserver un appel »). Il
remplace l'encadré de contact générique vers `/contact` : un seul encadré par article. En tête pour l'article prix et
les guides artisan et restaurant ; ailleurs, à la place de l'ancien encadré. Branding sans prix : la page service
annonce un logo dès 1 500 € et une identité complète dès 3 500 €, les landings une identité graphique à 1 000 €.
**À trancher par Clément.**

Reste :
- question « Comment nous avez-vous connus ? » dans les formulaires.

## Audit complet avec le skill seo-audit (12 décembre 2026)

Rapport, tableur, document et prompt de correction dans `artichaud-studio.fr-audit/seo-audit-artichaud-studio.fr/`
du dépôt du site (fichiers non commités). Notes : **santé SEO 89** (Bon), **préparation aux IA 80** (Bon).
Données : exploration de 92 adresses, 81 inspections d'URL Search Console, performances sur 28 jours et 6 mois,
10 robots testés sur 4 pages, 2 recherches web sur la marque.

Constats, dans l'ordre des tâches :
- **J01, adresse** : les mentions légales donnent La Baule-Escoublac, mais le lien Google Maps du `sameAs`
  (coordonnées 48.837, 2.243), PagesJaunes, Mappy et Sortlist placent le studio à Boulogne-Billancourt.
  PagesJaunes indique artichaud-studio.com. Homonyme : Artichaut Studio, architecture d'intérieur à Arcueil.
- **J02, indexation** : 12 pages du plan du site absentes de Google. 5 articles en ligne depuis 8 à 12 mois
  (refonte-quand-et-comment, erreurs-site-vitrine, impact-ui-confiance, guide-rebranding, vitrine-ou-ecommerce),
  `/simulateur`, `/contact`, `/faq` et 4 projets (`chez-sophie`, `fuego`, `comon`, `multiface`). 67 sur 79 indexées.
- **J03** : `/refonte-site-internet` reçoit 10 liens internes contre 92 pour les autres offres. Elle manque au
  pied de page (`Footer.tsx`, liste des offres). Elle est en position 42,5 sur 164 impressions en 28 jours.
- **J04** : pages orphelines `/faq` (inconnue de Google), `/artichaud-studio-orthographe`, `/works/cherico`.
- **J05** : présence tierce limitée à 4 annuaires (Sortlist, La Fabrique du Net, PagesJaunes, Mappy) et 2 avis.
- **J06** : l'ancien sitemap en www est encore déclaré dans Search Console (lu le 3 juin), à supprimer à la main.

Ce qui va bien :
- les 10 robots (Google, Bing, OpenAI, Anthropic, Perplexity, Apple) reçoivent les pages en entier ;
- 0 lien cassé, 0 redirection interne ;
- serveur à 293 ms en médiane ;
- pages de villes à 54 % de texte commun, toutes indexées.

Non vérifié : vitesse réelle des visiteurs (quota PageSpeed sans clé épuisé), rendu navigateur, Bing, trafic venu
des IA. Écart de prix à trancher : `/tarifs` annonce « à partir de 1 000 € », les offres en 7 jours 1 500 €.
`/offre/presence-en-ligne` est en noindex volontaire (page publicitaire).

Corrections faites le 12/12 (non commitées à cette date) :
- J03 : « Refonte de site internet » ajoutée à la liste des offres du pied de page (`Footer.tsx`).
- J04 : « Questions fréquentes » vers `/faq` dans le pied de page, Cherico dans la liste codée en dur de
  `src/app/works/all/page.tsx`, lien vers `/artichaud-studio-orthographe` dans `AboutIntro.tsx`.

Le reste revient au studio : fiches et adresse (J01), indexation demandée dans Search Console (J02), avis (J05),
ancien sitemap www (J06).

À retenir : la liste `/works/all` est codée en dur, séparée de `src/data/project.ts`. Un projet ajouté aux données
sans être ajouté à cette liste devient orphelin.

## Relevé des requêtes : questions, 7 mots et plus, positions 5 à 15 (12 décembre 2026)

Search Console, 12/09 → 10/12 (3 mois) : 77 clics, 13 031 impressions, 618 couples requête-page.

Questions qui comptent :
- « combien de temps pour créer un site internet » : 110 impressions, position 20,6 (article délai), plus ~60
  impressions sur ses variantes ;
- « quels sont les délais habituels pour une refonte de site… » : position 5,9 (article délai, partie refonte) ;
- « comment créer un site internet pour une entreprise » : 36 impressions, position 10,1 ;
- « quel site internet choisir pour un restaurant ? » : 23 impressions, position 6,5.

Positions 5 à 15, surtout la landing Boulogne :
- « création de site internet boulogne » : 273 impressions, position 7,7 ;
- « agence web boulogne-billancourt » et « agence web boulogne » : 500 impressions, position 10 ;
- « création de site web boulogne » : 216 impressions, position 8 ;
- « référencement de site web boulogne » : 121 impressions, position 10 à 14 ;
- e-commerce à Boulogne : 109 impressions, position 11 à 15.

Autres constats :
- « avantages webflow » : 158 impressions, position 7,6, 0 clic. Le H2 existe déjà : c'est le titre et la
  description qui ne font pas cliquer.
- Le guide artisan a déjà des H2 en question (pourquoi, comment, combien, quelle solution). Ses positions 45 à 58
  ne viennent pas des titres de section.
- Requêtes de 7 mots et plus : presque toutes sont des questions déjà listées. Quelques-unes sont des **prompts
  d'agents IA** (« my main motivations: … combien de temps faut-il pour créer un site web ? »). Elles montrent que
  des assistants IA interrogent Google et tombent sur l'article délai (position 3 à 5). À exclure des analyses.
- L'accueil en www ressort encore sur des requêtes Boulogne (position 11 à 14). L'ancien sitemap www est à
  supprimer (J06 de l'audit).

Liens ajoutés le même jour depuis les pages fortes vers les pages non indexées (poussés sur `main`, `a65a211`) :
- article délai → guide refonte, comparatif vitrine ou e-commerce ;
- article « Créer un site » → guide rebranding, guide refonte ;
- guide artisan → 10 erreurs ;
- bloc « Nos guides » de la landing Boulogne → 10 erreurs (4e article).

L'accueil n'a pas de lien ajouté : sa section blog affiche automatiquement les 3 derniers articles.

Titres repris des recherches réelles (même commit) :
- article délai : « Les délais moyens selon le type de site » devient « Combien de temps pour créer un site internet ? »,
  et « Et pour une refonte de site : est-ce plus rapide ? » devient « Quel délai pour une refonte de site ? ». La
  réponse commence par le chiffre (4 à 8 semaines, moyenne du marché) ;
- landing Boulogne : « Votre site internet à Boulogne-Billancourt » devient « Votre agence web pour
  Boulogne-Billancourt » (le texte dit que le studio travaille à distance), et « Être trouvé sur Google à Boulogne »
  devient « Référencement de votre site à Boulogne ».

À relever vers le 9 janvier : positions de ces 4 requêtes, et indexation des 5 articles liés.

## Article « Mode IA de Google » (16 décembre 2026)

Sujet choisi au planificateur Google Ads (voir [[Trouver un sujet tendance (planificateur Google Ads)]]) :
« mode ia » 110 000 recherches/mois en moyenne (+28 025 % sur un an), « désactiver mode ia google » 880 (+8 700 %).
Article `/blog/mode-ia-google` (sujet `seo` dans `blogLinks.ts`, lien depuis l'article piliers SEO, ajouté à
`llms.txt` et `llms-full.txt`). Titre Google : « Mode IA de Google : fonctionnement, désactivation et impact ».

Contenu : définition (« divise votre question en sous-thèmes et effectue des recherches simultanées », aide Google),
différence avec les Aperçus IA, 3 accès (google.com/ai, bouton Mode IA, appli Google), pas de réglage officiel pour
le désactiver, parades (vue Web, moteur `udm=14`, raccourci Chrome), conditions de Google pour être cité (page
indexée avec extrait, site inclus dans les fonctionnalités d'IA générative de la Search Console, pas de llms.txt
requis, données structurées non obligatoires), 6 points à vérifier, FAQ.

Différence avec les autres articles du sujet : données propres.
- **5 questions de clients posées au Mode IA le 16/12/2026** (google.fr, sans compte) :
  agence web à Boulogne (3 agences nommées avec adresse et note Google, puis Sortlist et PagesJaunes ; Artichaud
  absent) ; restaurant italien à Boulogne (5 restaurants notés 4,5 et plus, avis, prix, horaires) ; plombier à
  Boulogne le samedi (4 entreprises, sources PagesJaunes, annuaire de la ville, site d'un plombier) ; prix d'un
  site vitrine pour artisan (fourchette, source France Num de 2021 citée en premier ; Artichaud absent) ; délai de
  création (réponse complète sans besoin de cliquer). La réponse s'adapte au lieu de l'internaute.
- **Vérifié** : la vue Web (`udm=14`) retire la réponse IA, l'onglet « Mode IA » reste.
- **Search Console, portée IA générative, 22/07–13/12/2026** : 1 469 impressions et 10 clics (7 % et 10 % du
  site) ; taux de clic 0,68 % contre 0,47 %. Landing Boulogne : 4 de ses 9 clics. Articles à question précise très
  présents (créer un site d'entreprise 47 % des impressions, Webflow 34 %, délai 23 %), guides artisan et
  restaurant à 1 %. Le rapport regroupe Aperçus IA et Mode IA, sans requêtes.

Leçons pour les clients locaux : le Mode IA puise dans la fiche Google, les avis, les annuaires et le site ;
une information non écrite (horaires du samedi, réservation en ligne) ne peut pas être reprise.

Points ouverts : image de couverture réutilisée (`/blog/artichaud-seo-strategy.jpg`, libre jusque-là) ;
relevé des impressions sur « mode ia » vers le 16/01/2027.

## Articles orientés conversion et encadré publié (16 décembre 2026)

Demande du client : « des articles à but de conversion et non des petits abus de notoriété ». Commit `9f4769a` :
- encadré Artichaud publié dans les 19 articles (y compris Mode IA), avec le numéro du studio sous le bouton ;
- devis et appel à 4 endroits de chaque article (ligne sous « En bref », carte sous le sommaire, encadré, bandeau de
  fin) ; bandeau de fin vers `/contact` avec l'offre pré-remplie (`artisan`, `resto`, `refonte`, `presence`) ;
- le bandeau de fin ne renvoie plus vers les landings : l'encadré et le bloc du bas gardent ce lien.
Numéro utilisé : celui du site (pied de page, contact, données structurées), pas celui des pages offre des campagnes
(`OFFER_PHONE`). Mesure vers le 16/01/2027 : demandes du formulaire contact et `contact_click` phone depuis `/blog`.

## Retours sur l'article Mode IA : FAQ et offre plus haut (16 décembre 2026)

Retour du client après lecture : FAQ à ouvrir et fermer, offre trop basse (82 % du texte), carte de gauche trop
générique (« Un projet en tête ? » dans un article sur le Mode IA). Fait :
- FAQ en accordéon dans les 11 articles qui en ont une (`src/components/blog/rehypeFaqAccordion.ts`) ;
- carte de gauche et bloc sous « En bref » (mobile) = offre du sujet avec prix, ajustée pour 9 articles
  (`sides` et `sideBySlug` dans `src/lib/blogLinks.ts`) ; titre de l'encadré propre à l'article Mode IA ;
- encadré de l'article Mode IA remonté après l'introduction.
Encadrés encore bas : cahier des charges (fin d'article, mais juste après « Et si vous n'avez pas le temps de le
rédiger ? »), refonte et délai vers 55 % ; la carte et le bloc du haut couvrent le début de lecture.

## Prochain relevé

**Vers le 8 janvier 2027** : `/artichaud-seo sc-domain:artichaud-studio.fr`. Comparer la position du groupe artisan,
les clics des articles délai et Webflow, les impressions des landings, la cannibalisation « clé en main artisan ».
Côté Bing : citations par semaine (AI Performance), `bing.py weekly` sur le guide restaurant et la landing
restaurant, `bing.py url` sur les landings (découvertes ou non).
Outil d'analyse : impressions de `/analyse-site-internet-gratuite`, nombre d'événements `analyse_site` « done »
et demandes du formulaire `analyse-site`.
Ajouter une ligne au tableau d'historique ci-dessus.

Liens : [[Compétences — SEO]] · [[Règles chiffrées SEO]] · [[Outils SEO]]
