# Guide restaurant : requêtes Google et Bing, et chute des citations Copilot (08/12/2026)

Page : https://artichaud-studio.fr/blog/site-internet-restaurant-guide
Données :
- Google Search Console du 07/09 au 06/12/2026 ;
- Bing Webmaster Tools par l'API, plus le rapport « AI Performance », lu dans l'interface ;
- liste complète des requêtes dans `requetes-guide-restaurant-bing-2026-12-08.csv`.

Méthode : `artichaud/01-Methode/Requêtes manquantes d'une page.md` (vault).

## A. En bref

| | Google | Bing |
|---|---|---|
| Requêtes | 41 | 25 |
| Impressions | 1 205 | 55 |
| Clics | 0 | 0 |
| Position sur « création site internet restaurant » | 40,8 | 9,3 |

- **Même constat que pour le guide artisan.** Bing place l'article dans le top 10 sur les requêtes principales, Google à la 40e place. Le texte répond à la question ; c'est la confiance que Google accorde au site qui manque (liens, ancienneté, avis).
- **La requête principale est commerciale.** « création site internet (pour) restaurant » et ses variantes font près de 1 000 des 1 205 impressions Google. Elles devraient aller à la landing `/creation-site-internet-restaurant`.
- **La landing n'a eu qu'une impression Google en trois mois.**
  - Aucune page du site en ligne ne pointe vers elle.
  - Google l'a indexée le 23/10 et ne l'a pas revisitée depuis.
  - Bing ne l'a jamais découverte.
- **Copilot citait surtout ce guide.** 114 des 157 citations du site viennent de lui. Les citations se sont arrêtées après le 3 novembre (détail en section F).

## B. Ce que la page couvre déjà, et ce qui manque

| Requête | Source | Google : impressions / position | Bing : impressions / position | Couvert ? |
|---|---|---|---|---|
| création site internet restaurant (+ variantes) | les deux | ~985 / 30–58 | ~34 / 4–10 pour la plupart | Oui, mais l'intention est commerciale : à la landing |
| quel site internet choisir pour un restaurant ? | Google | 25 / **6,6** | — | En FAQ seulement : à remonter en H2 |
| quel type de site pour un restaurant | Bing | — | 1 / 3 | Même manque |
| comment créer un site internet de restaurant | Google | 23 / 30,6 | — | **Non** : pas de section « étapes » |
| comment créer un site web pour restaurant, créer un site de restaurant | Google | 15 / 29–37 | — | Non |
| concevoir un site pour un restaurant, ce qu'il faut pour la conception d'un site de restaurant | Bing | — | 3 / 5–10 | Non |
| creation site internet vitrine restaurant | Google | 48 / 28,5 | — | Non : « site vitrine » n'apparaît que dans les tags |
| création site internet restaurateur(s) | Google | 50 / 29–31 | — | Faiblement : « restaurateurs » une seule fois, au détour d'une phrase |
| que contient un site de restaurant | Bing | — | 1 / 5 | Oui (« Ce que doit absolument contenir… ») |
| pourquoi créer un site pour son restaurant, différence entre un restaurant avec site et sans site | les deux | 1 / 34 | 1 / 10 | Oui (« Pourquoi un site internet est indispensable… ») |
| création site internet cuisiniste | Bing | — | 7 / 4,3 | Hors sujet : à ignorer |

Les résultats Google sur ces requêtes ont été vérifiés par une recherche web, non localisée (à revérifier depuis la France). Ils sont dominés par deux sortes de pages :
- des outils et des hébergeurs (Hostinger, OVHcloud, SumUp, Legalstart, Wix et d'autres créateurs) ;
- des guides en étapes (« en 8 étapes », « en 5 étapes »).

Quelques landings de freelances apparaissent sur la requête principale. Le format qui manque à l'article est donc **les étapes** et **le comparatif des solutions**, comme pour le guide artisan.

## C. Recommandations pour l'article

Fait le 08/12 :
- **date fausse corrigée** : la FAQ disait « Depuis 2021, l'affichage des allergènes est obligatoire ». L'obligation date du 1er juillet 2015, par le décret n° 2015-447, qui applique le règlement européen INCO. Elle porte sur les 14 allergènes majeurs, indiqués par écrit sans que le client ait à le demander ;
- **ligne de prix du résumé** alignée sur l'offre : 1 500 € à prix fixe, en 7 jours (`offers.ts` : « Restaurant · Site web — 1 500 € ») ;
- `modifiedDate` passée au 08/12/2026.

À faire :
1. **C1. « Quelle solution choisir pour le site d'un restaurant ? »**
   - Remplace « Quel CMS choisir » par un tableau : créateur en ligne / site fourni par un logiciel de réservation ou de caisse / freelance / studio, avec les lignes prix, délai, qui fait le travail, à qui appartient le site, réservation et référencement local.
   - Requêtes visées : « quel site internet choisir pour un restaurant » (position 6,6, gros potentiel de clics) et « quel type de site pour un restaurant ».
   - Même structure que la section C1 du guide artisan.
2. **C2. « Comment créer le site de votre restaurant, étape par étape »** : nom de domaine, photos et carte, pages, solution, fiche Google, mise en ligne et réservation. Requêtes visées : « comment créer un site internet de restaurant » (23 impressions, position 30,6) et les questions Bing sur la conception.
3. **C3. Les chiffres sans source.**
   - Phrases concernées :
     - « 87 % des clients recherchent un restaurant sur internet avant de réserver » ;
     - « 30 à 40 % de réservations supplémentaires » ;
     - « Plus de 80 % des recherches "restaurant près de chez moi" se font sur smartphone ».
   - Il faut trouver une source et la citer, ou retirer le chiffre. Un chiffre sans source affaiblit la confiance de Google et la probabilité d'être cité par une IA.
4. **C4. Retirer Boulogne, le Paris 16e et les Hauts-de-Seine** (lignes 29, 135 et 182) : le studio travaille à distance depuis le 26/10.
   - Remplacer aussi « nous avons accompagné plusieurs établissements de la région ». C'est une affirmation à prouver par un projet réel, ou à retirer.
   - **Fait en partie le 08/12** (page Boulogne reformulée) : la phrase de la ligne 182 est remplacée par « le studio travaille à distance, partout en France ». Les requêtes d'exemple (« brasserie Boulogne-Billancourt », « déjeuner d'affaires Paris 16 ») restent : ce sont des exemples, pas une implantation.
5. **C5. Les mots « restaurateur » et « site vitrine ».**
   - Les placer dans l'introduction et dans un H2.
   - Exemple : « Site vitrine de restaurant : ce qu'il doit contenir ».
   - Requêtes visées : « création site internet restaurateurs » (34 impressions) et « creation site internet vitrine restaurant » (48 impressions).
6. **C6. Un seul lien vers la landing suffit.** Les deux phrases ajoutées le 08/12 (prix, ligne 99, et conclusion, ligne 184) disent presque la même chose. Garder celle du prix et fondre l'autre dans la conclusion.

## D. Titre et meta

Actuellement :
- **title** : « Créer un site internet pour son restaurant en 2026 : le guide complet » (69 caractères, coupé dans Google) ;
- **meta**, tirée de l'excerpt : 165 caractères, coupée elle aussi.

Options de title (60 caractères maximum) :
- « Site internet pour restaurant : quelle solution, quel prix ? » (60), qui vise la question à 6,6 ;
- « Créer le site de son restaurant : étapes, prix, contenu » (55) ;
- « Site internet de restaurant : le créer étape par étape » (54).

Options de meta (155 caractères maximum) :
- « Menu, photos, réservation : ce que doit contenir le site d'un restaurant, quelle solution choisir, combien ça coûte et comment le créer étape par étape. » (152)
- « Quel site choisir pour un restaurant, que doit-il contenir, combien coûte-t-il ? Le guide pour créer le site de votre restaurant, étape par étape. » (146)

À ne changer qu'une fois C1 et C2 écrites : le titre doit promettre ce que la page contient.

## E. Pages à créer ou à recibler

- **La landing `/creation-site-internet-restaurant` doit porter la requête commerciale.** Elle est indexée par Google (dernière visite le 23/10), mais aucune page du site en ligne n'y renvoie. Le lien depuis le footer et les deux liens depuis le guide sont dans les modifications locales, pas encore publiées. Il faut :
  1. publier ces liens ;
  2. demander une nouvelle exploration dans Search Console ;
  3. la soumettre à Bing.
- **Le guide garde l'intention « guide »** : comment créer, quelle solution, que doit contenir le site.
- **Aucune nouvelle page** n'est justifiée par ces données.

## F. Pourquoi les citations Copilot se sont arrêtées début novembre

Citations du site par semaine (rapport AI Performance, toutes pages, 114 sur 157 pour ce guide) :

| Semaine du | 07/09 | 14/09 | 21/09 | 28/09 | 05/10 | 12/10 | 19/10 | 26/10 | 02/11 | 09/11 | 16/11 | 23/11 | 30/11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Citations | 32 | 2 | 4 | 36 | 24 | 7 | 23 | 7 | 18 | 0 | 2 | 0 | 2 |

Dernière journée forte : le 03/11, avec 12 citations. Depuis, 4 citations en un mois.

Questions de Copilot qui citaient le site (grounding queries) :

| Question de Copilot | Citations | Part des citations |
|---|---|---|
| creation site internet pour restaurant | 18 | 25 % |
| site internet pour restaurant | 18 | 25 % |
| création site internet restaurant | 7 | 24 % |

Copilot cherche donc la **requête commerciale**, et l'article y était une source sur quatre.

Position Bing hebdomadaire du guide, toutes requêtes (attention : 1 à 12 impressions par semaine) :

| Période | Position |
|---|---|
| août–septembre | 6 à 8 |
| semaines du 05/10 et du 19/10 | 15,6, puis 14,5 |
| semaines du 02/11, 09/11, 16/11 | 31, puis 24,7, puis 47 |
| semaines du 23/11 et du 30/11 | 6, puis 3 |

Ce qui est exclu :
- **Un blocage technique**, exclu.
  - Le guide répond en 200 et son canonical est correct.
  - Il n'a pas de noindex, et son texte est dans le HTML serveur.
  - bingbot est autorisé, et Bing l'a exploré le 08/12.
  - Bing ne signale aucun problème d'exploration.
- **La refonte du 18/10, exclue** (commit 725590b : H1 en double retiré, résumé « En bref », réponse de la FAQ coupée). Le site a eu 23 citations la semaine suivante et 12 le 03/11.

Ce qui reste plausible, sans preuve directe :
1. **Le guide est sorti du haut des résultats Bing en novembre** (positions 25 à 47), au moment exact où les citations s'arrêtent. Copilot choisit ses sources parmi les premiers résultats Bing.
2. **Sa position est revenue (6, puis 3) fin novembre, mais pas les citations.** Le rapport ne donne pas le nombre de questions posées à Copilot. On ne peut donc pas savoir si les gens ont moins posé la question, ou si Copilot a choisi d'autres sources (outils et hébergeurs, qui dominent ces requêtes).
3. **Le site a beaucoup changé entre le 26 et le 31/10.**
   - Le passage au travail à distance a retiré l'adresse et les coordonnées GPS des données structurées et a réduit llms.txt et llms-full.txt.
   - Les titres de plusieurs pages ont été réécrits.
   - Rien ne relie ces changements à la chute, mais ils précèdent la semaine où Bing a déclassé le guide.

Ce qui est sûr et se corrige :
- **Bing connaît mal le site** : 31 à 34 pages indexées sur les 75 du sitemap. Le sitemap actuel (sans www) a été lu le 05/12. L'ancien sitemap www date du 08/06.
- **La landing restaurant n'a jamais été découverte par Bing.** C'est pourtant la page faite pour la question commerciale que pose Copilot.
- **IndexNow n'est jamais déclenché.**
  - La route `/api/indexnow` existe et la clé est en ligne.
  - Mais rien ne l'appelle après un déploiement.
  - Sa liste d'URL (`getAllUrls()` dans `src/app/api/indexnow/route.ts`) ne contient ni les landings métier (restaurant, artisan), ni « site en 7 jours », ni le hub, ni les villes.

Correctifs (validés par Clément le 08/12) :
1. **Fait, poussé sur `main` le 08/12** : la liste IndexNow est générée à partir du sitemap (`getAllUrls()` lit `sitemap()`).
2. **Fait** : la landing restaurant, la landing artisan, « site en 7 jours » et le hub ont été soumis à Bing le 08/12
   (`bing.py submit`). Le quota est passé de 100 à 96, donc Bing les a acceptés.
3. **Fait, poussé sur `main` le 08/12** : `.github/workflows/indexnow.yml` envoie les URL du sitemap en ligne à IndexNow après
   chaque mise en ligne réussie en production. Il tourne à chaque mise en ligne en production.

Puis suivre chaque semaine :
- les citations, dans le rapport AI Performance ;
- la position Bing du guide et de la landing (`bing.py weekly`).
