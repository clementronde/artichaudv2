---
tags: [skill, prompt, seo, search-console, outil]
maj: 2026-12-08
---

# Skill `/artichaud-seo`

Une commande Claude Code qui fait la routine SEO d'un site dont on a la Search Console (le site du studio ou celui
d'un client). Elle part des données plutôt que d'une liste de contrôle :
- extraction Search Console ;
- requêtes d'achat regroupées par besoin ;
- pages proches de la page 1, CTR sous le plancher, requêtes émergentes, cannibalisation, longue traîne ;
- format attendu dans Google, indexation, crawl technique.

Elle classe ensuite les actions de S à D ([[Playbook SEO par priorité]]), applique dans le code ce qui ne demande
aucune décision et **enregistre tout dans le vault**.

- Fichier du skill : `.claude/skills/artichaud-seo/SKILL.md` (branche du vault `claude/serene-hopper-oo0762` du dépôt
  `artichaudv2`)
- Scripts :
  - `scripts/gsc.py` : Search Console en lecture seule, commandes `sites`, `pull`, `analyze`, `longtail`, `inspect`,
    `page` (requêtes d'une page, fusion facultative avec un export Bing Webmaster Tools) ;
  - `scripts/crawl.mjs` : crawl du sitemap en ligne (titres, descriptions, canonical, og:image, H1, mots, fil
    d'Ariane, liens entrants depuis le contenu) ;
  - `scripts/bing.py` : Bing Webmaster Tools en lecture seule (API JSON), commandes `sites`, `queries`, `page`.
    Python sans dépendance, testé le 8/12/2026. Clé API dans `%USERPROFILE%\.config\bing-webmaster\api_key.txt`.
- Prérequis : [[Google Search Console (mcp-gsc)]] connecté (identifiant OAuth « Application de bureau »).

## Utilisation

```
/artichaud-seo sc-domain:artichaud-studio.fr point mensuel, comparer au relevé du 8 décembre
```

Sans propriété, le skill liste celles accessibles. Les notes libres donnent le contexte : métier, offre, prix, zone,
requêtes visées, décisions déjà prises.

Les scripts se lancent aussi à la main (depuis le dossier du skill, sous Git Bash) :

```
export GSC_OAUTH_CLIENT_SECRETS_FILE="C:/Users/<vous>/.config/mcp-gsc/client_secrets.json"
MSYS_NO_PATHCONV=1 uvx --from mcp-search-console python -X utf8 scripts/gsc.py pull sc-domain:exemple.fr data.json
MSYS_NO_PATHCONV=1 uvx --from mcp-search-console python -X utf8 scripts/gsc.py analyze data.json --brand "marque|client" --groups groups.json --min 30
MSYS_NO_PATHCONV=1 uvx --from mcp-search-console python -X utf8 scripts/gsc.py longtail sc-domain:exemple.fr
MSYS_NO_PATHCONV=1 uvx --from mcp-search-console python -X utf8 scripts/gsc.py inspect sc-domain:exemple.fr https://exemple.fr/page
MSYS_NO_PATHCONV=1 uvx --from mcp-search-console python -X utf8 scripts/gsc.py page sc-domain:exemple.fr https://exemple.fr/page requetes.csv --bing export-bing.csv
node scripts/crawl.mjs https://exemple.fr crawl.json
python -I -X utf8 scripts/bing.py sites
python -I -X utf8 scripts/bing.py page https://exemple.fr/ https://exemple.fr/page bing.csv
python -I -X utf8 scripts/bing.py weekly https://exemple.fr/ https://exemple.fr/page
python -I -X utf8 scripts/bing.py url https://exemple.fr/ https://exemple.fr/page https://exemple.fr/landing
python -I -X utf8 scripts/bing.py crawl https://exemple.fr/ --days 90
python -I -X utf8 scripts/bing.py issues https://exemple.fr/
python -I -X utf8 scripts/bing.py sitemaps https://exemple.fr/
python -I -X utf8 scripts/bing.py quota https://exemple.fr/
python -I -X utf8 scripts/bing.py submit https://exemple.fr/ https://exemple.fr/landing   # seulement avec l'accord de l'utilisateur
```

Ranger la clé Bing une fois (la copier dans Bing → Paramètres → Accès API, puis lancer dans PowerShell) :

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.config\bing-webmaster" | Out-Null; (Get-Clipboard).Trim() | Set-Content -NoNewline "$env:USERPROFILE\.config\bing-webmaster\api_key.txt"
```

`groups.json` regroupe les requêtes par besoin, par exemple
`{"artisan": "artisan|menuisier|plombier", "restaurant": "restaurant|resto"}`.

## Prompt équivalent (si la commande n'est pas disponible)

```
Fais la routine SEO de <propriété Search Console> en suivant .claude/skills/artichaud-seo/SKILL.md de la branche
claude/serene-hopper-oo0762 du dépôt clementronde/artichaudv2 : données Search Console d'abord, actions classées
S → D, application dans le code, puis enregistrement dans le vault (fiche du site, compétences, outils).
Notes : <métier, offre, prix, zone, décisions déjà prises…>
```

## Ce que le skill garantit

| Étape | Garantie |
|---|---|
| Données | Totaux 3 mois contre 3 mois, requêtes d'achat hors marque, groupes de besoin, seuils de [[Règles chiffrées SEO]] |
| Format | Le format dominant dans Google (guide, comparatif, page offre) est vérifié avant de choisir la page à pousser |
| Page | Requêtes manquantes de la page à mettre à jour (Google + Bing), recommandations A à E ([[Requêtes manquantes d'une page]]) |
| Priorités | Plan S → D écrit dans le dépôt du site (`PLAN-SEO-<date>.md`), avec qui fait quoi |
| Code | Liens internes, prix réels, titres, footer, données structurées appliqués ; build lancé |
| Vault | Fiche du site dans `05-Projets/`, nouveaux pièges dans [[Compétences — SEO]], outils évalués dans [[Outils SEO]], skill amélioré |
| Règles | Search Console en lecture seule, aucun chiffre inventé, prix tirés de la source du site |

Exemple complet : [[Site Artichaud — SEO]].

Liens : [[Playbook SEO par priorité]] · [[Suivi de la visibilité IA]] · [[Skill artichaud-maquette]]
