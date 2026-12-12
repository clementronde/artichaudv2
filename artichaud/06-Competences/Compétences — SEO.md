---
tags: [competences, seo, nextjs, search-console, a-reproduire]
maj: 2026-12-08
source: travail SEO du site Artichaud (audits du 2026-08-06 et du 2026-10-17, session du 2026-12-08) — [[Site Artichaud — SEO]]
---

# Compétences acquises — SEO

Chaque point a déjà coûté du temps ou du classement. Les vérifier **avant** de chercher ailleurs. Base de
[[Skill artichaud-seo]] ; compléter à chaque nouveau problème résolu.

## 1. Priorités
- **Blog : écrire pour l'acheteur, pas pour le curieux** ([[Stratégie éditoriale d'un site vitrine]]). Sur le site
  Artichaud, les sujets actualité Google, tutos SEO et « faut-il un site » ont eu ~0 impression en 3 mois. Les
  requêtes d'achat (métier, prix, délai) en ont eu des milliers.
- **Un tableau de moyennes du marché doit le dire** dans le titre de colonne, la description et le résumé. Sinon les
  IA attribuent la moyenne à l'entreprise : « 5 à 8 semaines selon Artichaud Studio », vu le 08/12/2026.
- **Avant de réécrire une page, partir des requêtes qu'elle reçoit déjà** ([[Requêtes manquantes d'une page]]) :
  sur le guide artisan, les manques étaient les étapes, le choix de solution et les métiers, pas la requête de tête.
- En position 50 et plus, le titre pèse peu : changer le contenu d'abord, le titre ensuite.
- **Le D tier ne fait pas remonter un site.** Balises, données structurées et images de partage sont de l'hygiène.
  Ce qui compte d'abord : les requêtes d'achat, la page qui leur répond, les liens et prix au bon endroit
  ([[Playbook SEO par priorité]]).
- **Regarder le format des résultats Google avant de choisir la page à pousser.** « création site internet artisan »
  montre surtout des guides et comparatifs : pousser le guide, pas la landing.
- **Vérifier la cohérence des prix entre articles et offre**, y compris le résumé en tête d'article (`summary` du
  front matter). Les guides annonçaient « 3 000 à 6 000 € en studio » alors que l'offre Artichaud est à 1 500 € :
  le lecteur concluait qu'on était trop cher.
- **Une landing sans aucun lien entrant ne ressort pas**, même indexée. Footer + liens depuis les articles du sujet.

## 2. Next.js (App Router)
- **`openGraph` d'une page remplace entièrement celui du layout** (fusion superficielle). Une page qui déclare
  `openGraph` sans `images` n'a plus d'image de partage. Mettre une image par défaut dans le layout racine **et**
  dans chaque `openGraph` de page.
- Gabarit de titre `"%s | Marque"` : au-delà de 70 caractères, passer `{ absolute: titre }`. Helper `pageTitle()`
  dans `src/lib/seo.ts`.
- **`breadcrumb` n'est pas une propriété de `BlogPosting`** : un `BreadcrumbList` imbriqué dans l'article est ignoré.
  Le déclarer comme objet JSON-LD à part (tableau `[article, fil d'Ariane]` dans le même `<script>`).
- Image JSON-LD en URL absolue ; auteur relié par `@id` au fondateur déclaré dans le JSON-LD de l'organisation.
- `WebSite` (nom + `alternateName`) sur l'accueil : c'est ce que Google lit pour afficher le nom du site.
- **Sitemap : pas de `lastmod` fictif.** Une même date figée sur toutes les pages (29/05/2026, y compris des pages
  créées en novembre) fait ignorer toutes les dates du sitemap. Ne dater que ce qui a une vraie date (articles :
  `modifiedDate`). `priority` et `changefreq` sont ignorés par Google.
- Les images de partage `.avif` ne s'affichent ni sur Facebook, ni sur LinkedIn, ni sur WhatsApp : prévoir un JPG.

## 3. Search Console et Google Cloud
- Identifiant OAuth **Application de bureau**, pas Application Web (sinon *redirect_uri_mismatch*).
- Application OAuth « en test » → *Erreur 403 access_denied* pour tout compte non listé. La publier (sans logo).
- Requêtes anonymisées : ne pas additionner les requêtes pour retrouver le total de la propriété.
- La version `www.` peut garder des impressions des mois après la redirection 301 (1 093 → 313 en trois mois).
- Search Console ne dit pas quand une page est citée par une IA ; le rapport AI Performance de **Bing Webmaster
  Tools** le fait pour Copilot ([[Outils SEO]]).
- Des requêtes de navigation vers d'autres sites (« site internet artisan-conseils.fr ») gonflent les impressions
  d'une page : les écarter avant d'analyser.
- **Être cité par une IA ne suit pas le classement Google** : le guide restaurant, en position 42 sur Google, fait
  25 % des citations de Copilot sur « site internet pour restaurant » (Bing AI Performance, déc. 2026). Mesurer les
  deux.
- **Comparer la position Bing et la position Google d'une même requête** : si Bing classe la page en première page
  et Google à la 70e place, le contenu répond bien à la requête. Ce qui manque sur Google, c'est la confiance
  (preuves, liens, avis), pas le texte (« création sites artisan » : Bing 4,4, Google 73, déc. 2026).
- La propriété Bing d'Artichaud porte le `www.` alors que le site canonique n'en a pas : utiliser l'adresse exacte
  de la propriété dans l'API et les URL de rapports.
- L'outil de recherche web de Claude n'est pas localisé en France : recouper sur google.fr en navigation privée
  avant de choisir le format d'une page.
- **Dater une chute de citations IA.** Mettre côte à côte :
  - les citations par jour du rapport AI Performance (le tableau sous le graphique), regroupées par semaine ;
  - la position Bing hebdomadaire de la page (`bing.py weekly`) ;
  - le `git log` du site.

  Une hypothèse tombe si les citations continuent après le changement suspect. Guide restaurant : la refonte du
  18/10 est suivie de 23 citations la semaine suivante, elle est donc exclue.
- Copilot cite surtout sur des **requêtes commerciales** (« creation site internet pour restaurant »). La page faite
  pour cette requête, souvent une landing, doit être connue de Bing : le vérifier avec `bing.py url`.
- **Bing n'indexe qu'une partie du sitemap** (Artichaud : 31 à 34 pages sur 75, déc. 2026). IndexNow n'aide que
  s'il est vraiment déclenché, avec une liste d'URL complète, générée depuis le sitemap, pas tenue à la main.
  Next.js : `import sitemap from '@/app/sitemap'`, puis `sitemap().map((e) => e.url)` dans la route IndexNow.
  Pour une page urgente, `bing.py submit`, avec l'accord de l'utilisateur : Bing la prend tout de suite, sans
  attendre la mise en ligne de la route.
- **Déclencher IndexNow après chaque mise en ligne (site Vercel + GitHub)** : un workflow GitHub Actions sur
  l'événement `deployment_status`, filtré sur `state == 'success'` et `environment == 'Production'` (nom exact
  donné par Vercel ; les déploiements de branche sont `Preview`). Il lit le `sitemap.xml` en ligne et envoie les
  URL à `api.indexnow.org`. La clé IndexNow est publique par conception (fichier servi à la racine) : pas de
  secret à créer, et la route protégée du site devient inutile pour ça. Réponse 200 ou 202 = reçu ; 403 = clé
  introuvable ; 422 = URL hors du domaine. Modèle : `templates/indexnow-github-action.yml` du skill. Le
  workflow ne tourne que s'il est présent dans le commit déployé. Vérifié sur Artichaud le 08/12 : HTTP 200 pour
  75 URL, environ 10 s après la mise en ligne ; les passages Preview apparaissent « skipped » dans Actions.
- **La page d'une ancienne adresse ne se supprime pas, elle se reformule.** Une landing locale peut garder sa
  position longtemps sans lien interne (Boulogne : position 7 à 12 six semaines après le retrait des liens, et des
  impressions en hausse). Si elle affirme encore une présence sur place, la corriger avant de la relier :
  - dire l'ancienne adresse au passé et nommer le siège actuel (ce que la personne qui a connu l'adresse cherche) ;
  - retirer carte, adresse et `LocalBusiness` avec adresse ; mettre un `Service` avec `areaServed` (la ville)
    rattaché à l'organisation ;
  - remplacer les arguments de proximité par ce qui reste vrai à distance (prix fixe, délai, interlocuteurs
    directs) et par des conseils de SEO local utiles au lecteur ;
  - chercher dans Search Console les confusions de ville (Boulogne-Billancourt / Boulogne-sur-Mer) : c'est un
    conseil concret à donner dans la page ;
  - risque à noter : la carte Google favorise les adresses sur place, la requête « agence web + ville » peut baisser.
- **Une landing est une page de conversion, pas une page d'info** (règle de Clément, déc. 2026). Le texte SEO
  local sert la prise de contact : il vit dans le gabarit de conversion (chez Artichaud, `MetierLanding` avec le
  bloc local en `children`, chemin ajouté à `LANDING_PATHS`), à côté du formulaire et des formules. Une page
  « guide de la ville » (population, économie, quartiers) n'apporte aucune demande : la supprimer et la rediriger
  en 301 vers la landing de la ville, sans la relier.
- **Vérifier chaque chiffre clé avant de le citer**, à la source. Le « 75 % des internautes jugent la crédibilité
  d'une entreprise sur le design de son site », attribué à Stanford partout sur le web, est faux : l'étude Stanford
  Web Credibility Project (Fogg, 2002) dit 46,1 %. Chiffres vérifiés utilisables : 53 % des visites mobiles
  abandonnées au-delà de 3 s de chargement (Google, The Need for Mobile Speed, 2016) ; 61 % quittent un site mobile
  s'ils n'y trouvent pas vite ce qu'ils cherchent (Google, What Users Want Most From Mobile Sites Today, 2012).
- **Passer une vieille page sur le gabarit de conversion, c'est aussi la nettoyer** : prix et délais alignés sur les
  offres en vigueur, études de cas sans preuve retirées, promesses de rendez-vous sur place retirées si le studio
  n'y est pas. Une landing ne promet rien de plus que l'offre.
- **Une landing sans lien interne** est indexée par Google, mais elle n'est plus revisitée et ne reçoit presque pas
  d'impressions. Landing restaurant : dernière visite le 23/10, une impression en trois mois, `referring_urls` vide
  à l'inspection.

## 4. Poste Windows (Git Bash)
- Git Bash réécrit les arguments qui commencent par `/` (`/creation-site-internet` → `C:/Program Files/Git/…`).
  Préfixer par `MSYS_NO_PATHCONV=1`.
- Python sous Windows écrit en cp1252 : `python -X utf8` (avec `-I`, la variable `PYTHONIOENCODING` est ignorée).
- `git ls-tree` masque les chemins accentués derrière des guillemets : `git -c core.quotepath=false ls-tree …`.
- `uvx --from mcp-search-console python script.py` lance un script dans l'environnement de mcp-gsc sans rien
  installer, avec le même jeton OAuth.

## 5. Méthode de travail
- Le `main` local peut avoir des dizaines de commits de retard (sessions cloud) : `git fetch` et comparer avec le
  site en ligne **avant** d'auditer le code.
- Crawler le site en ligne (sitemap) plutôt que le code seul : des pages n'existaient pas dans la copie locale.
- Ne pas revenir sur une décision notée (ex. pages Boulogne non liées depuis le 26/10/2026) : apporter les données et
  laisser décider.
- Une modification locale non publiée ne compte pas. Avant de conclure qu'un lien existe, vérifier le HTML en ligne
  (`curl -s <url> | grep -o 'href="/page"'`).
- Avant d'optimiser un article, relire ses affirmations datées, juridiques ou chiffrées. Exemple : le guide
  restaurant datait l'obligation sur les allergènes de 2021, alors qu'elle date du 1er juillet 2015 (décret
  n° 2015-447). Une erreur de ce type coûte la confiance de Google et la citation par les IA.

## 6. Pack de skills d'audit SEO (installé le 12/12/2026)

Pack gratuit `jakezward/seo-audit-skill` (GitHub, commit `3e237f2`), 18 skills copiés dans `~/.claude/skills/` :
`seo-audit`, `seo-setup`, `seo-report`, `html-report`, `ai-search-visibility`, `local-seo-audit`, `indexing-health`,
`traffic-drop`, `content-decay`, `striking-distance`, `ctr-leak`, `cannibalization`, `titles-and-descriptions`,
`rising-and-lost-queries`, `brand-vs-nonbrand`, `money-pages`, `change-impact`, `onsite`. Paquets Python ajoutés :
`openpyxl` (tableur de l'audit) et `pillow` (logo).

- **Relu avant installation** : les 5 scripts de `seo-audit` (crawl, logo, tableur, doc, prompt de correction) ne
  font que lire le site audité, sur le même domaine, plus le service d'icônes de DuckDuckGo pour le logo. Pas de
  commande système, pas d'envoi de données, aucun pisteur dans les rapports.
- **Publicité dans les rapports** : par défaut, le rapport pousse Onsite (le produit de l'auteur, une connexion MCP
  payante à Search Console, GA4 et Bing) et finit sur un bouton « Speak with Known », une autre agence web. Pour un
  rapport remis à un prospect d'Artichaud, mettre `"cta": false` et `"miniCta": false` dans le JSON du rapport.
- **Doublon de nom** : le plugin `claude-seo` a aussi un `seo-audit` (`claude-seo:seo-audit`). Le pack s'appelle
  `seo-audit` tout court.
- **Ce que l'audit apporte** : un crawl complet, deux notes (santé SEO et préparation aux IA), des « jobs » classés
  par impact avec preuves, un tableur page par page et un prompt de correction pour un agent. Sans Onsite, il marque
  « non vérifié » ce qui demande Search Console ; on peut lui donner nos exports GSC (mcp-gsc) à la place.

Retour d'usage de `seo-audit` (premier audit, 12/12/2026) :
- Lancer `crawl.py` avec `python -P` (et non `-I`) pour les scripts qui ont besoin d'`openpyxl`, installé en `--user`.
- `batch_url_inspection` du serveur mcp-gsc accepte 10 URL par appel. Pour un site de moins de 200 pages, inspecter
  tout le sitemap. L'état « inconnue » du lot peut devenir « découverte » à l'inspection seule : citer les deux.
- L'API PageSpeed sans clé tombe vite en quota : prévoir une clé CrUX, sinon la vitesse reste « non mesurée ».
- Le gabarit du rapport garde ses libellés en anglais (« The short version », boutons). Le contenu peut être en français.
- Chercher la marque sur le web avant de noter l'identité : les annuaires révèlent les anciennes adresses.

## 7. Liste de conseils SEO reçue : ce qui s'applique (12/12/2026)

Liste type « steal this » circulant sur les réseaux, passée au crible sur artichaud-studio.fr :

| Conseil | Verdict | Comment le faire ici |
|---|---|---|
| Requêtes en question dans Search Console, une par H2 | Utile | Regex en français sur Requête, « Personnalisée » : `^(comment\|pourquoi\|quel\|quelle\|quels\|quelles\|combien\|quand\|où\|est-ce\|peut-on\|faut-il\|qu)\b`. Chaque question réelle devient un H2 avec sa réponse en 2 à 4 phrases |
| Requêtes de 7 mots et plus (`^(\S+\s){6,}\S+$`) | Utile | Ce sont des recherches tapées comme à une IA : y répondre dans la page existante la plus proche avant de créer une page |
| Positions 5 à 15 : requête exacte en H2 | Utile | Skill `striking-distance`. Ne changer que le H2 et le paragraphe dessous, jamais l'URL |
| Être dans les listes « alternatives à [concurrent] » | À adapter | Pour une agence : classements « meilleures agences web [ville] » (La Fabrique du Net, Sortlist, annuaires locaux). Travail hors site |
| Lier les nouvelles pages depuis les 5 pages les plus fortes | Utile | Pages fortes = clics et impressions Search Console. Lien dans le texte, pas seulement menu ou pied de page |
| Un prix sur chaque page SEO | Utile | Contrôle : chercher « € » dans le contenu principal du HTML exploré |
| IndexNow pour Bing | Déjà en place | Workflow GitHub après chaque mise en production |
| Copie Markdown de chaque page et llms.txt | Peu utile | llms.txt existe. Aucun effet prouvé ; les robots IA lisent déjà tout le texte dans le HTML brut |

Piège : les mises en ligne GitHub Pages déclenchent des passages IndexNow « skipped ». Pour savoir si Vercel a mis
en production, attendre un déploiement d'environnement `Production` au statut `success`, pas le premier passage IndexNow.
