---
tags: [outil, seo, search-console, mcp]
maj: 2026-12-08
source: installation du 2026-12-08 sur le poste de Clément (Windows), propriété sc-domain:artichaud-studio.fr
---

# Google Search Console dans Claude Code (mcp-gsc)

Serveur MCP open source [AminForou/mcp-gsc](https://github.com/AminForou/mcp-gsc) (paquet `mcp-search-console`) :
donne à Claude les vraies données Search Console (requêtes, pages, positions, inspection d'URL, sitemaps).
C'est ce qui manquait aux audits d'août et d'octobre 2026. Utilisé par [[Skill artichaud-seo]].

## Installation (≈ 15 min, une fois)

1. **Google Cloud Console**, projet dédié : activer la *Google Search Console API*.
2. **Google Auth Platform → Image de marque** : nom, e-mail d'assistance, e-mail développeur ; page d'accueil
   `https://artichaud-studio.fr`, confidentialité et conditions → `/mentions-legales` (elle contient les deux).
   **Pas de logo** : un logo impose une validation Google de plusieurs jours.
3. **Audience → Publier l'application**. En « Test », Google refuse tout compte non listé (*Erreur 403 access_denied*)
   et la connexion expire tous les 7 jours. Publiée, l'appli affiche « non validée » : Paramètres avancés → Continuer.
4. **Clients → Créer un ID client OAuth → type « Application de bureau »**, télécharger le JSON.
   Un client « Application Web » échoue (*redirect_uri_mismatch*) : mcp-gsc ouvre un port local au hasard, que seuls
   les clients de bureau acceptent.
5. Ranger le JSON hors des dépôts et de OneDrive : `C:\Users\Charment\.config\mcp-gsc\client_secrets.json`.
6. Ajouter le serveur, lecture seule, pour tous les projets :
   ```powershell
   claude mcp add gsc --scope user -e GSC_OAUTH_CLIENT_SECRETS_FILE=C:\Users\Charment\.config\mcp-gsc\client_secrets.json -- uvx mcp-search-console
   ```
7. Première utilisation : une page Google s'ouvre, se connecter avec `artichaud.studio@gmail.com` (propriétaire de
   `sc-domain:artichaud-studio.fr` et `sc-domain:artichaud-studio.com`). Le jeton est enregistré dans
   `C:\Users\Charment\AppData\Local\mcp-gsc\mcp-gsc\token.json` et se renouvelle seul.

Les outils `gsc` apparaissent dans les **nouvelles** sessions. Dans une session ouverte avant l'installation, passer
par les scripts de [[Skill artichaud-seo]] (`scripts/gsc.py`), qui réutilisent le même jeton.

## Ce qu'on peut demander

| Besoin | Outil MCP | Script |
|---|---|---|
| Propriétés accessibles | `list_properties` | `gsc.py sites` |
| Clics, impressions, positions par requête / page | `get_search_analytics`, `get_advanced_search_analytics` | `gsc.py pull` puis `analyze` |
| Comparer deux périodes | `compare_search_periods` | `gsc.py analyze` (3 mois vs 3 mois) |
| Requêtes d'une page | `get_search_by_page_query` | `analyze` (requête × page) |
| Longue traîne (5 mots +) | `get_advanced_search_analytics` avec filtre regex | `gsc.py longtail` |
| Indexation d'une URL | `inspect_url_enhanced`, `batch_url_inspection` | `gsc.py inspect` |
| Sitemaps | `get_sitemaps`, `list_sitemaps_enhanced` | — |

Les outils qui modifient la propriété (ajout/suppression de site ou de sitemap) restent désactivés : on ne met jamais
`GSC_ALLOW_DESTRUCTIVE=true`.

## Limites à connaître
- Les requêtes rares sont anonymisées : la somme des requêtes visibles (≈ 10 300 impressions) est inférieure au total
  de la propriété (12 380 sur la même période).
- API d'inspection d'URL : environ 2 000 inspections par jour et par propriété.
- `dataState: all` inclut les données fraîches non consolidées, comme l'interface ; `final` a 2 à 3 jours de retard.
- Une position 1,0 sans aucun clic sur des dizaines d'impressions peut venir d'une citation dans l'aperçu IA de Google
  (hypothèse, à vérifier en regardant la page de résultats) : vu sur « création site vitrine » → guide « créer un site
  internet », 145 impressions, 0 clic.
