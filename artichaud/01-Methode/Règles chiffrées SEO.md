---
tags: [methode, seo, search-console, contenu, maillage]
maj: 2026-12-08
source: méthodes de Illyism/seo-skills (MIT, lu le 2026-12-08), adaptées au français et à mcp-gsc ; seuils de l'auteur non vérifiés (à vérifier)
---

# Règles chiffrées SEO

Seuils et étapes pour décider vite. Ce sont des **heuristiques** (celles de Illyism/seo-skills, sauf mention) : elles
servent à trier, pas à prouver. Ordre d'usage : d'abord les contrôles Search Console (§ 1) et le format attendu
(§ 2), ensuite la page. Contexte : [[Playbook SEO par priorité]] · outils : [[Outils SEO]].

## 1. Contrôles Search Console

Les trois premiers sont calculés par `gsc.py analyze` ([[Skill artichaud-seo]]), `--min` fixe le seuil d'impressions
(30 pour un petit site ; l'auteur prend 100 à 200 pour un gros).

| Contrôle | Fenêtre | Règle | Réponse |
|---|---|---|---|
| **Cannibalisation** | 90 j, requête × page | au moins deux pages prennent chacune ≥ 15 % des impressions d'une requête ; ignorer si une page tient la position ≤ 2,5 | une page cible par requête : fusion (301), canonical, ou recibler le guide qui double la page offre |
| **CTR sous le plancher** | 90 j, position ≤ 8 | position 1-1,5 : < 14 % · 1,6-2,5 : < 7 % · 2,6-3,5 : < 4,5 % · 3,6-5,5 : < 2,5 % · 5,6-8 : < 1,2 % | **regarder d'abord la page de résultats** (aperçu IA, annonces) ; sinon réécrire titre et description |
| **Requêtes émergentes** | 3 mois contre 3 mois | nouvelle requête, ou impressions × 3, au-dessus du seuil | un H2 en question dans la page qui la reçoit, ou une page dédiée |
| Positions 5-20 | 28 j | hors marque, regroupées par page | les pages à pousser en premier |
| Indexation | — | 15 à 25 URL prioritaires par passe | `gsc.py inspect` |

Nos requêtes d'achat étaient en position 42 à 56 en décembre 2026 : hors de la zone 5-20. Pour nous, cannibalisation
et format attendu passent avant le reste.

## 2. Format attendu (avant d'écrire)

1. Relever le top 10 sur google.fr (navigation privée, ou `claude-seo:seo-sxo`).
2. Classer le top 5 : page offre, liste/comparatif, article, forum, outil.
3. **3 pages offre ou plus → landing. 3 listes ou plus → liste. Mélangé → copier le format des positions 1 à 3.**
4. Compter tableaux, H2 et mots du top 5 ; noter le format retenu dans le plan avant de rédiger.
5. Regrouper deux mots-clés sur une même page s'ils partagent au moins 3 URL du top 10 (2 URL : seulement si le type
   dominant est le même ; 0 ou 1 : pages séparées).

## 3. Vérifier une page

- Contenu et navigation dans le HTML serveur, en vrais `<a href>` ; code 200 ; canonical vers soi ; une redirection
  au plus ; robots de recherche des IA autorisés (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Bingbot).
- **Titre** : la requête en tête + un fait concret (prix, délai) + la marque. Viser 50 à 60 caractères affichés ;
  au-delà, Google coupe. Côté Next.js, `pageTitle()` retire le suffixe de marque au-delà de 70. Un seul H1, aligné
  sur le titre. Exemple : « Création site internet artisan : 1 500 €, en 7 jours ».
- Les 80 à 120 premiers mots répondent à la requête. Les H2 sont de vraies questions d'acheteur.
- Un vrai tableau HTML (prix, délais, inclus) dans la moitié haute, et 3 à 5 questions/réponses visibles.
- Page offre à un clic de la navigation. Si tout passe, ne pas faire de retouche cosmétique.
- Titres : écrire 3 à 5 options, livrer un tableau avant/après, ne jamais changer l'URL pour y mettre une année.

## 4. Mettre à jour un article

1. Search Console filtrée sur l'URL, top 10, « Autres questions posées », 5 concurrents (mots, H2, ce qu'ils ont
   d'unique, date).
2. Tableau d'écarts : sujet couvert par 4 concurrents ou plus = priorité haute ; 2-3 = moyenne ; 1 = basse. Un angle
   que personne ne couvre = opportunité.
3. Valider le plan avant d'écrire. Garder l'URL, la voix et les ancres existantes.
4. Ajouter la date de mise à jour (`modifiedDate`), l'année à côté de chaque chiffre, des paragraphes de 2 ou 3
   phrases, une FAQ.

## 5. Maillage interne

- Page offre avec moins de 3 liens entrants **dans le texte** : orpheline ; 3 à 9 : sous-liée. Menu et pied de page
  ne comptent pas (`crawl.mjs` les exclut).
- Sources : les articles qui font le plus de clics sur 90 jours.
- 2 à 4 liens par article, un seul par page cible, au moins un dans les 40 % supérieurs du texte.
- Ancres de 3 à 7 mots descriptifs, au moins 5 ancres différentes par page cible, aucune ancre identique plus de
  3 fois sur le site. Jamais de `nofollow` en interne.
- Un encart d'appel à l'action par article, juste après la section qui expose le problème.

## 6. Base de preuves

- Une fiche de référence du site : offres, prix, délais, ce qu'on ne fait pas (pour Artichaud :
  `src/data/offers.ts`). Quand un prix change, chercher l'ancien chiffre partout.
- Les preuves, avec leur source, en 5 catégories : mesures, résultats clients, vraies captures, chiffres agrégés,
  échecs vécus. Une page offre en couvre au moins 4 et ouvre sur un fait concret dans ses 2 premières phrases.
- Une preuve manque : poser 3 à 5 questions précises, laisser un marqueur `[PREUVE À FOURNIR]`, ne jamais inventer.
- Idées pour Artichaud : délai réel par projet livré, scores Lighthouse, avant/après Search Console d'un client,
  citation client autorisée, captures des sites livrés.

## 7. Écrire sans tics d'IA

- Remplacer l'adjectif par le mécanisme ou le chiffre. Test : si un concurrent pouvait signer le paragraphe, le
  réécrire.
- Réponse dans les 40 premiers mots ; au moins un H2 en question suivi d'une réponse en 1 ou 2 phrases.
- Pas d'urgence artificielle ni de peur de rater : le studio vend par la preuve.

Liens : [[Playbook SEO par priorité]] · [[Compétences — SEO]] · [[Critique SEO d'un site vitrine]]
