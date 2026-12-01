---
tags: [methode, integration, plateforme, wordpress, shopify, webflow, wix]
maj: 2026-12-01
source: recherche web du 1er décembre 2026 (voir les notes de chaque plateforme), et projet Chez Sophie (Next.js puis WordPress)
---

# Choisir la plateforme d'un site client

Première question posée par [[Skill artichaud-maquette]] : sur quoi le site sera-t-il fait ? La réponse change ce que
le client pourra modifier, les animations possibles, le coût récurrent et la dépendance à un éditeur.
Détails par plateforme : [[Intégration WordPress]], [[Intégration Shopify]], [[Intégration Webflow et Wix]].

## Comparatif (décembre 2026)

| Critère | Next.js sur mesure | WordPress (thème bloc) | Shopify (thème OS 2.0) | Webflow | Wix Studio |
|---|---|---|---|---|---|
| Fidélité à la maquette | Totale | Totale avec un thème sur mesure ; moyenne avec un constructeur de page | Bonne jusqu'au panier (checkout non thémable) | Très bonne | Bonne en statique |
| Animations avancées | Totales | Totales (GSAP dans le thème, prouvé sur Chez Sophie) | Bonnes (Custom Elements par section) | Très bonnes (natif + code) | Limitées (natif simple, GSAP seulement en Custom Element isolé) |
| Autonomie du client | Faible sans CMS headless | Forte (textes, photos, blog) | Forte (catalogue, contenus de sections) | Forte (Edit mode, CMS) | Très forte |
| Coût récurrent indicatif | 0 à 20 $/mois (Vercel Hobby interdit en commercial) | Hébergement 5 à 30 €/mois + maintenance | Basic ≈ 36 €/mois en mensuel, + transactions et apps *(à vérifier)* | 15 à 39 $/mois + Workspace | ≈ 17 à 36 $/mois |
| Performance | Excellente (statique) | Bonne si thème léger et peu d'extensions | Bonne (les apps alourdissent) | Bonne | Moyenne (JS de Wix lourd) |
| SEO | Contrôle total | Excellent (SEOPress) | Bon (URL imposées) | Très bon en natif | Bon, contrôle serveur limité |
| Dépendance | Aucune | Faible ; sécurité à suivre (91 % des failles 2025 dans les extensions, Patchstack) | Forte | Moyenne à forte (export partiel) | Totale (pas d'export) |

## Recommandations par type de client

- **Gîte** : WordPress si le client veut modifier ses textes, photos et articles (cas de [[Chez Sophie — site gîte]]) ;
  Next.js si Artichaud maintient le site ; Webflow si le client veut gérer chambres et activités en CMS avec
  plusieurs langues. Le moteur de réservation du gestionnaire de canaux se branche en widget dans tous les cas.
- **Restaurant** : la carte change souvent → WordPress ou Webflow (carte en CMS) ; Wix si la commande en ligne
  intégrée est prioritaire.
- **Artisan** : Next.js statique (coût quasi nul) ou WordPress s'il veut publier des actualités ou des réalisations.
- **Petite boutique** : Shopify avec un thème sur mesure. Pas de headless pour une TPE.
- **Le client impose Wix** : motion design limité aux fonctions natives, une ou deux sections en Custom Element au
  plus, écrit noir sur blanc dans le devis.

Liens : [[Skill artichaud-maquette]] · [[Audit de maquette]] · [[Critique SEO d'un site vitrine]]

## Sources

- https://vercel.com/docs/limits/fair-use-guidelines
- https://getkanal.com/fr/blog/prix-shopify
- https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/
- https://webflow.com/blog/simplified-plans-and-updated-pricing-2026
- https://www.lafabriquedunet.fr/blog/prix-site-wix/
- Notes de plateforme liées ci-dessus pour le reste.
