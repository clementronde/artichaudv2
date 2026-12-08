---
tags: [outil, seo, evaluation]
maj: 2026-12-08
source: dépôts GitHub lus le 2026-12-08 (lecture seule, rien installé sauf claude-seo et mcp-gsc)
---

# Outils SEO évalués

Verdicts sur les outils et skills SEO proposés au studio. **Rien n'est installé sans accord.** Ce qu'on reprend
d'un outil, c'est souvent sa méthode : elle est recopiée dans les notes de méthode, pas l'outil lui-même.

| Outil | Verdict | Coût | Ce qu'on en garde |
|---|---|---|---|
| [claude-seo](https://github.com/AgriciDaniel/claude-seo) | **Installé** (skills `claude-seo:*`) | gratuit ; certains sous-skills demandent DataForSEO ou des clés API | audits, schéma, SEO local, analyse des résultats Google |
| [mcp-gsc](https://github.com/AminForou/mcp-gsc) | **Installé**, lecture seule | gratuit | toutes les données Search Console → [[Google Search Console (mcp-gsc)]] |
| [Bing Webmaster Tools](https://www.bing.com/webmasters) | **Branché** le 8/12 (compte Google du studio, clé API en local, `bing.py` testé) | gratuit | requêtes que Google masque, rapport AI Performance (citations Copilot) → [[Requêtes manquantes d'une page]] |
| [open-seo](https://github.com/every-app/open-seo) | Écarté | clé DataForSEO payante + application à héberger | rien pour l'instant |
| [Illyism/seo-skills](https://github.com/Illyism/seo-skills) (32 skills, MIT) | Méthode reprise, **ne pas installer** | gratuit, mais la plupart finissent sur les offres payantes de l'auteur | seuils Search Console, format attendu, page, titres, maillage, preuves → [[Règles chiffrées SEO]] |
| [graphed-inc/marketing-skills `ai-search`](https://github.com/graphed-inc/marketing-skills) (MIT) | Méthode reprise, **ne pas utiliser l'outil** | compte Graphed obligatoire + crédits | suivi des réponses des IA → [[Suivi de la visibilité IA]] |
| Scribiz (MCP de transcription) | Inutile pour le SEO | freemium, 30 min/mois | — |
| AI SEO Tracker (aiseotracker.com) | Écarté | audit 49 $, 79 $/mois | le suivi se fait à la main ou par API ([[Suivi de la visibilité IA]]) |
| awesome.tools | Écarté | gratuit contre un lien retour, sinon 49 à 149 $ | annuaire de logiciels, hors cible |

## claude-seo : les sous-skills utiles au studio

| Besoin | Skill | Remarque |
|---|---|---|
| Quel format Google attend sur une requête (guide, offre, comparatif) | `seo-sxo`, `seo-cluster` | remplace DataForSEO pour le « format attendu » |
| Site d'un artisan, d'un restaurant, d'un gîte | `seo-local` | fiche Google, NAP, avis, pages de ville |
| Visibilité dans les IA, robots, llms.txt | `seo-geo`, `seo-agentic` | ne pas bloquer les robots de recherche des IA |
| Qualité d'un article (expérience, preuves) | `seo-content`, `seo-content-brief` | avant de réécrire un guide |
| Données structurées | `seo-schema` | jamais d'`aggregateRating` sans vrais avis |
| Contrôle technique | `seo-technical`, `seo-page`, `seo-sitemap`, `seo-images` | D tier : après le reste |
| Pages « X ou Y », « alternative à » | `seo-competitor-pages` | « Wix ou studio », « agence ou freelance » |
| Pages par ville ou par métier | `seo-programmatic` | seulement avec des faits propres à chaque page |
| Audit complet noté | `seo-audit` | utile pour un prospect ; pour nos sites, [[Skill artichaud-seo]] part des données |
| Payants ou avec clé | `seo-dataforseo`, `seo-maps`, `seo-backlinks`, `seo-google` | `seo-google` fait doublon avec mcp-gsc |

## Bing Webmaster Tools

- Connexion : compte Microsoft **ou compte Google** (bouton « Sign In »). Le site d'Artichaud y est déjà depuis
  octobre 2026 (thèmes IA consultés le 18/10). Pour un nouveau site : « Ajouter un site » → « Importer depuis Google
  Search Console » ; données au bout d'environ un jour.
- **AI Performance** (préversion depuis février 2026, enrichie en juin 2026 : intentions, thèmes, part de citation,
  comparaison) : citations dans Copilot, les résumés IA de Bing et certains partenaires, avec les requêtes qui
  déclenchent la citation (« grounding queries ») et les pages citées, sur environ 3 mois. Il n'y a ni clics, ni
  trafic, ni filtre par canal, et ChatGPT n'est pas couvert.
- Export : Performances de recherche filtrées sur une page → CSV → `gsc.py page … --bing export.csv`.
- API : une clé par utilisateur (Paramètres → Accès API), valable pour tous ses sites. Les API SOAP et POX sont
  retirées depuis le 31/08/2026 ; l'API JSON (`https://ssl.bing.com/webmaster/api.svc/json/<Méthode>`) garde les
  mêmes méthodes et la même clé. Script : `bing.py` du skill ([[Skill artichaud-seo]]).
  - `sites`, `queries`, `page` : les requêtes ;
  - `weekly` : impressions, clics et position d'une page par semaine ;
  - `url` : dernière exploration, code HTTP, découverte ;
  - `crawl` : pages explorées et indexées par jour ;
  - `issues` : URL en erreur ;
  - `sitemaps` : sitemaps lus et nombre d'URL ;
  - `quota` : URL encore soumissibles (100 par jour pour Artichaud) ;
  - `submit` : soumet des URL (SubmitUrlBatch). C'est une action réelle, à lancer **seulement avec l'accord de
    l'utilisateur**. La propriété `www.` accepte les URL sans www. La réponse est vide : c'est la baisse du quota
    qui confirme que Bing a pris les URL.
  - Une date négative renvoyée par l'API veut dire « jamais » (page jamais découverte).
- Dans AI Performance, le tableau caché sous le graphique (lu avec `get_page_text`) donne les citations **par
  jour**. Si un panneau masque les onglets Grounding Queries / Pages, recharger la page.
- **La clé ne passe jamais par le chat** : la copier dans Bing, puis la ranger depuis le presse-papiers dans
  `%USERPROFILE%\.config\bing-webmaster\api_key.txt` (commande PowerShell dans la fiche du skill). Hors dépôt,
  hors OneDrive.
- AI Performance n'a pas d'API connue : le lire dans l'interface (navigateur intégré de Claude, session connectée).
  Adresses directes :
  - `https://www.bing.com/webmasters/aiperformance?siteUrl=<propriété>` (onglets Grounding Queries / Pages,
    bouton Download all) ;
  - `https://www.bing.com/webmasters/searchperf?siteUrl=<propriété>` (performances de recherche).
- L'API renvoie des lignes par semaine ; `bing.py` les additionne sur la période. Ses totaux sont un peu inférieurs à
  ceux de l'interface (277 contre 324 impressions sur trois mois pour Artichaud) : comparer l'API à l'API.
- La propriété peut porter le `www.` même si le site canonique n'en a pas (cas d'Artichaud) : copier l'adresse exacte
  depuis l'interface.
- **IndexNow automatique** : modèle de workflow GitHub Actions dans le skill
  (`templates/indexnow-github-action.yml`). Il envoie le sitemap en ligne à IndexNow après chaque mise en ligne
  Vercel en production, sans secret. En service sur Artichaud dès que `.github/workflows/indexnow.yml` est poussé.
- Sources : [annonce Bing (février 2026)](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview),
  [mise à jour de juin 2026](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare),
  [accès à l'API](https://learn.microsoft.com/en-ca/bingwebmaster/getting-access).

## Illyism/seo-skills : détail du verdict

**Repris** (adapté au français et à mcp-gsc, dans [[Règles chiffrées SEO]]) :
- les routines Search Console : cannibalisation, positions 5-20, CTR sous le plancher, requêtes émergentes,
  indexation. Les trois contrôles chiffrés sont désormais dans `gsc.py analyze` ([[Skill artichaud-seo]]) ;
- le « verrouillage du format » avant d'écrire, à partir du top 5 des résultats Google ;
- la vérification d'une page (on-page), la formule de titre, la mise à jour d'un article (blog-refresher) ;
- le maillage interne chiffré et la base de preuves (proof-kb) ;
- les règles d'écriture sans tics d'IA (unslop-seo, à franciser).

**À garder pour plus tard** :
- `verify-redirects.sh` : lit un CSV `ancienne,nouvelle`, vérifie 301/308, un seul saut, code 200 final, version
  http comprise. Aucun identifiant ; utile pour les **refontes de sites clients** (Next.js renvoie 308). À lancer sous
  Git Bash ; ajouter un timeout à curl ;
- `internal-link-graph.mjs` : graphe des liens d'un dépôt. Il raterait les liens écrits `href: '/…'` (fichier
  `relatedLinksData.ts`, footer, navbar) et les routes dynamiques : notre `crawl.mjs`, qui lit le site en ligne,
  compte déjà les liens entrants depuis le contenu ;
- la vague « galeries de design » des annuaires : One Page Love, Land-book, Minimal Gallery, Lapa Ninja ; plus
  GoodFirms et ProvenExpert. Pertinent pour un studio, à proposer site par site.

**Signaux d'alerte** (raisons de ne pas installer) :
- presque chaque skill renvoie vers un produit de l'auteur (LinkDR, AI SEO Tracker, Awesome Tools, Scribiz…) ;
  quatre ne servent qu'à vendre ;
- quatre skills demandent de télécharger et suivre des instructions hébergées chez l'auteur : elles peuvent changer
  à tout moment (risque d'injection) ;
- la connexion Search Console proposée passe par un serveur tiers qui garde les jetons : on a mcp-gsc ;
- achat de liens et placements sponsorisés sans `rel="sponsored"` (contraires aux règles anti-spam de Google),
  e-mails variés pour passer les filtres anti-spam, `block-ai-scrapers` qui cache des instructions pour les IA dans
  les pages ;
- chiffres non sourcés (« +92,8 % de clics », « page 1 au jour 14 ») : du marketing ;
- seuils qui se contredisent d'un skill à l'autre (titre 40-55 ou 50-60 caractères) : on en a fixé un seul ;
- aucun mot sur le SEO local, Google Business Profile ou la France.

## Graphed `ai-search` : détail du verdict

- Ce n'est pas un skill local : c'est une application à déployer sur Graphed Cloud (base, tâches planifiées, serveur
  MCP de 34 outils). Tout le code passe par le SDK Graphed : **inutilisable sans compte**. GA4 et Search Console
  seraient copiés chez eux.
- Les réponses ChatGPT, Gemini, AI Overview et Copilot viennent de cloro, qui automatise les interfaces grand public :
  probablement contraire aux conditions d'OpenAI et de Google.
- Pensé pour un SaaS américain : regex en anglais, pays US par défaut, volumes DataForSEO quasi nuls sur nos requêtes
  locales.
- Points RGPD : transcriptions de clients envoyées à des LLM, prospection à froid (Apollo, Instantly), script de
  suivi des visiteurs sur 90 jours, logs bruts avec les IP.
- Le coût en crédits est faible (environ 1 $ par analyse de 30 prompts) : ce n'est pas lui le frein.
- **Repris** : la méthode de mesure (prompts, lecture des réponses, indicateurs, sources citées, plan d'action noté,
  trafic IA dans GA4, logs des robots) → [[Suivi de la visibilité IA]].

Liens : [[Playbook SEO par priorité]] · [[Compétences — SEO]] · [[Skill artichaud-seo]]
