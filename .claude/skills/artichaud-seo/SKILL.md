---
name: artichaud-seo
description: Routine SEO d'Artichaud Studio sur un site dont on a la Search Console (le site du studio ou un site client) : extraction Search Console, regroupement des requêtes par intention d'achat, pages proches de la page 1, cannibalisation, longue traîne, vérification du format attendu dans Google, inspection d'indexation, crawl technique, puis actions classées S → D (le levier qui amène des clients d'abord), application dans le code, et enregistrement de tout ce qui est appris dans le vault. À utiliser pour « améliorer le SEO », « audit SEO », « point SEO mensuel », « pourquoi on ne ressort pas sur Google ». Usage : /artichaud-seo <site> [notes]
argument-hint: <sc-domain:exemple.fr | https://exemple.fr/> [notes : métier, offre, prix, zone, requêtes visées, décisions déjà prises…]
---

# Artichaud — routine SEO pilotée par les données

Entrées : `$ARGUMENTS` — la propriété Search Console (`sc-domain:exemple.fr` ou URL), puis des notes libres.
Sans propriété, lister celles accessibles (`gsc.py sites`) et demander laquelle.

## Lectures obligatoires dans le vault

Le vault est la branche `claude/serene-hopper-oo0762` du dépôt `artichaudv2` (dossier `artichaud/`). Si elle n'est pas
déjà présente : `git clone --branch claude/serene-hopper-oo0762 https://github.com/clementronde/artichaudv2.git artichaudv2-vault`.

1. `artichaud/01-Methode/Playbook SEO par priorité.md` : l'ordre des actions (S → D) et comment les faire avec nos outils.
2. `artichaud/06-Competences/Compétences — SEO.md` : pièges déjà rencontrés. Les vérifier avant de chercher ailleurs.
3. `artichaud/01-Methode/Règles chiffrées SEO.md` : seuils (cannibalisation, CTR, maillage, page, titres, preuves).
4. `artichaud/02-Outils/Google Search Console (mcp-gsc).md` et `artichaud/02-Outils/Outils SEO.md`.
5. La fiche du site dans `artichaud/05-Projets/` si elle existe (ex. `Site Artichaud — SEO.md`) : décisions déjà prises,
   chiffres de référence. Ne jamais revenir sur une décision notée sans nouvelle donnée.

## Prérequis

- Search Console connectée en lecture seule via mcp-gsc (outils `gsc` dans Claude Code). Sinon, suivre la fiche
  `Google Search Console (mcp-gsc)` : identifiant OAuth **Application de bureau**, application publiée.
- Les scripts de ce dossier tournent sans installation :
  `uvx --from mcp-search-console python -X utf8 scripts/gsc.py …` (connexion de mcp-gsc réutilisée) et
  `node scripts/crawl.mjs https://exemple.fr crawl.json`. Sous Git Bash, préfixer par `MSYS_NO_PATHCONV=1`.
- Facultatif : Bing Webmaster Tools. Avec la clé API rangée par l'utilisateur dans
  `%USERPROFILE%\.config\bing-webmaster\api_key.txt` : `python -I -X utf8 scripts/bing.py page <site> <url> bing.csv`,
  puis `gsc.py page … --bing bing.csv`. Sans clé : export CSV depuis l'interface. Ne jamais demander, afficher ni
  écrire la clé dans le chat. Le rapport AI Performance (citations Copilot) se lit dans l'interface.
  `bing.py submit` (soumission d'URL à Bing) est une action réelle : ne la lancer qu'avec l'accord explicite de
  l'utilisateur, pour des URL qu'il a validées.
- IndexNow automatique pour un site Vercel + GitHub : copier `templates/indexnow-github-action.yml` dans
  `.github/workflows/indexnow.yml` du site (avec l'accord de l'utilisateur : chaque mise en ligne enverra ses URL).
- Résultats intermédiaires dans le dossier temporaire de la session, jamais dans le dépôt du site.

## Étapes

1. **Extraire** : `gsc.py pull <site> data.json` (3 derniers mois + 3 précédents).
2. **Analyser** : `gsc.py analyze data.json --brand "<marque|clients>" --groups groups.json [--min 30]`.
   `groups.json` = groupes de requêtes par besoin (`{"artisan": "artisan|menuisier|plombier", …}`), à écrire d'après
   les requêtes vues. Relever : totaux et évolution, requêtes d'achat hors marque, pages proches de la page 1
   (position 7 à 25), CTR sous le plancher (regarder la page de résultats avant de réécrire : aperçu IA ?),
   requêtes émergentes, cannibalisation (deux pages à 15 % des impressions ou plus), pages qui perdent des clics,
   URL `www.` encore affichées.
3. **Longue traîne** : `gsc.py longtail <site>`. Les questions précises (« quel site internet choisir pour un
   restaurant ? ») deviennent des H2 ou des FAQ dans la page qui les reçoit déjà.
4. **Format attendu** : pour chaque grand groupe d'achat, regarder les résultats Google (WebSearch) et noter le format
   dominant (guide, comparatif, page offre, annuaire). La page qu'on pousse doit avoir ce format.
5. **Indexation** : `gsc.py inspect <site> <url> …` sur les pages offre, landings et pages récentes.
5 bis. **Page à mettre à jour** (la plus grosse en impressions sans clic, ou celle que l'utilisateur désigne) :
   `gsc.py page <site> <url> requetes.csv [--bing export.csv]`, puis la méthode et le prompt de
   `artichaud/01-Methode/Requêtes manquantes d'une page.md` (parties A à E dans le dossier d'audit du site).
   N'appliquer que les corrections factuelles ; les nouvelles sections et les cas clients reviennent à l'humain.
6. **Technique** : `node scripts/crawl.mjs <url du site> crawl.json` (titres, descriptions, canonical, og:image, H1,
   mots, fil d'Ariane, liens entrants depuis le contenu). C'est du D tier : le corriger, mais après le reste.
7. **Prioriser** avec le playbook : S (requêtes d'achat, pages proches de la page 1, prix et liens à côté des
   questions, footer, titres) → A (listes et comparatifs qui rankent, outil gratuit) → B (dont le suivi de la
   visibilité IA : `01-Methode/Suivi de la visibilité IA.md`) → C → D.
   Écrire le plan dans le dépôt du site (`<dossier d'audit>/PLAN-SEO-<date>.md`) avec qui fait quoi.
8. **Appliquer** ce qui ne demande ni décision ni information du client : liens internes, prix réels à côté des
   questions de budget, titres Google (`seoTitle` en front matter des articles), footer, données structurées.
   Lancer le build. Ne pas tester dans le navigateur si l'utilisateur teste lui-même.
9. **Ce qui revient à l'humain** (le lister à la fin, une question à la fois) : contenu vécu (entretien), décisions
   de positionnement (pages d'une ancienne zone), démarches externes (annuaires, comparatifs, avis).
10. **Enregistrer dans le vault** (obligatoire, branche du vault, pas celle du site) :
    - fiche du site dans `05-Projets/` : chiffres du relevé, décisions, actions faites, prochain relevé daté ;
    - `06-Competences/Compétences — SEO.md` : chaque nouveau piège ou solution ;
    - `02-Outils/` : tout nouvel outil ou skill évalué (verdict, coût, ce qu'on en reprend) ;
    - ce skill et ses scripts s'ils ont été améliorés ; puis commit sur la branche du vault.

## Règles

- Ne jamais inventer de volumes de recherche, d'avis, de notes ni de chiffres clients. Sans donnée : le dire.
- Les prix cités dans les contenus viennent de la source du site (`src/data/offers.ts` pour Artichaud).
- Titres : 70 caractères maximum avec le suffixe de marque, sinon titre sans suffixe (`pageTitle()` côté Next.js).
- Une requête = une page cible. Si deux pages se partagent une requête, choisir selon le format attendu par Google.
- Pas de contenu sur l'hébergement, les VPS ou les registrars dans les textes Artichaud.
- Lecture seule sur Search Console (`GSC_ALLOW_DESTRUCTIVE` jamais activé).
