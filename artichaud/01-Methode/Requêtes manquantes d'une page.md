---
tags: [methode, seo, contenu, search-console, bing, a-reproduire]
maj: 2026-12-08
source: fil partagé le 2026-12-08 (méthode « GSC + Bing Webmaster Tools → Claude trouve les requêtes manquantes ») ; appliqué au guide artisan du site Artichaud le même jour
---

# Requêtes manquantes d'une page (Google + Bing)

Avant de mettre à jour une page, on part des requêtes **qu'elle reçoit déjà**. On repère celles auxquelles elle ne
répond pas, ou mal, et on vérifie dans Google ce que la requête attend. Dans le [[Playbook SEO par priorité]], c'est
« améliorer l'existant » (S tier). Les seuils sont dans [[Règles chiffrées SEO]].

Pourquoi Bing en plus de Google :
- Bing Webmaster Tools montre parfois des requêtes que Search Console masque (requêtes anonymisées, petites pages) ;
- son rapport **AI Performance** (préversion depuis février 2026) dit quand une page est citée dans Copilot et dans
  les résumés IA de Bing, avec les requêtes qui ont déclenché la citation. Google ne donne rien d'équivalent
  ([[Outils SEO]]).

## Étapes

1. **Exporter les requêtes de la page.**
   - Google : `gsc.py page <site> <url> requetes.csv` ([[Skill artichaud-seo]]).
   - Bing : `bing.py page <site> <url> bing.csv` (clé API rangée en local), ou l'export CSV de l'interface
     (Performances de recherche → filtre sur la page), puis `--bing bing.csv` sur la commande Google. Chaque requête
     est marquée « GSC », « Bing » ou « les deux ».
2. **Regrouper** les variantes (« création site internet artisan », « creation site web artisan »…). Une requête
   vue seulement dans Bing est une vraie demande, pas du bruit.
3. **Comparer chaque groupe à la page** : bien couvert, faiblement couvert (en passant, enfoui, vague), absent, ou
   **mauvaise intention** (la requête veut une autre page : la noter pour une page dédiée). Citer le passage qui
   répond, ou « aucun ».
4. **Regarder les résultats Google** des groupes principaux et de chaque groupe absent ou faible qui a des
   impressions : intention dominante, format dominant (liste, guide, comparatif, outil, page offre), ce que les
   premières pages ont en plus (sections, tableaux, FAQ, exemples, prix), et les blocs à viser (« Autres questions
   posées », extrait).
5. **Prioriser** : impressions (les deux moteurs), position (5 à 20 = gains rapides), écart de CTR (beaucoup
   d'impressions et peu de clics : titre ou extrait), effort (un paragraphe, une section, une nouvelle page).
6. **Livrer** les parties A à E (prompt ci-dessous) dans le dossier d'audit du site.
7. **Appliquer** seulement les corrections factuelles : prix tirés de la source, liens, incohérences. Pour le reste
   (nouvelles sections, cas client), c'est l'humain qui décide et apporte les faits. Ensuite, demander l'indexation
   et ajouter des liens internes.

> Garde-fou du fil d'origine : l'IA repère les manques, l'humain décide. Un SEO 100 % automatique est la meilleure
> façon de se faire pénaliser.

## Prompt (version Artichaud)

```
Tu es stratège SEO senior. Voici une page de mon site et les requêtes pour lesquelles elle a des impressions dans
Google Search Console et Bing Webmaster Tools. Trouve les requêtes auxquelles la page ne répond pas ou mal, et dis
exactement quoi changer.

Page : <URL> — requête principale : <mot-clé> — ce que vend le site : <une ligne>
Contenu : <coller l'article, ou « lis le fichier <chemin> »>
Requêtes (CSV de gsc.py page, colonnes requete;source;gsc_*;bing_*) : <coller ou chemin>

1. Fusionne et nettoie : un seul tableau, source GSC / Bing / les deux ; regroupe les variantes ; signale ce que
   Bing montre et Google non (c'est une vraie demande).
2. Pour chaque groupe : bien couvert / faible / absent / mauvaise intention (page dédiée). Cite le passage ou
   « aucun ».
3. Pour les groupes principaux et chaque groupe absent ou faible qui a des impressions, regarde les résultats
   Google : intention, format dominant, ce que les premières pages ont et pas moi, blocs à viser.
4. Priorité haute / moyenne / basse selon impressions, position (5-20 = rapide), écart de CTR, effort.

Rends :
A. Résumé en 3 à 5 phrases : plus gros manques, gains les plus rapides.
B. Tableau : groupe | exemples | source | impressions | position | couverture | priorité.
C. Recommandations par priorité : requêtes visées, quoi ajouter ou changer, où dans la page, titre de section
   proposé + 2 ou 3 phrases de contenu, et la preuve (intention ou résultats Google).
D. 2 ou 3 titres (moins de 60 caractères, requête principale en tête) et descriptions (moins de 155 caractères).
E. Pages à créer pour les groupes « mauvaise intention » : titre et mot-clé.

Règles : aucun chiffre, avis ou cas client inventé (marquer [PREUVE À FOURNIR]) ; prix tirés de la source du site ;
signaler les chiffres non sourcés déjà présents ; pas de sujet hébergement.
```

## Ce qu'on a appris en l'appliquant (guide artisan, 8 décembre 2026)

- Les groupes les plus utiles ne sont pas les plus gros. La tête (« création site internet artisan », 4 389
  impressions) est déjà couverte par le titre. Ce qui manquait, ce sont les questions qui suivent : comment le créer,
  quelle solution choisir, ce qui change selon le métier.
- Le même mot (« site internet artisan ») recouvre trois formats dans Google :
  - un guide pour la requête large ;
  - des comparatifs d'outils pour « quelle solution », « meilleur » ou « plateforme » ;
  - des pages par métier pour « menuisier », « plombier ».

  Une seule page ne peut pas tout gagner.
- Les requêtes de navigation vers d'autres sites (« site internet artisan-conseils.fr ») gonflent les impressions :
  les écarter.
- En position 50 et plus, changer le titre ne sert à rien tant que le contenu n'a pas bougé.
- L'analyse fait ressortir des chiffres non sourcés et un cas client hypothétique : les corriger fait partie du
  travail.
- Bing a ajouté deux questions que Google ne montrait pas (« faut-il un blog sur un site d'artisan »,
  « pourquoi un artisan a besoin d'un site internet ») : déjà couvertes. Surtout, il classe la page en position 4
  là où Google la place à la 73e : le texte répond à la requête, il manque de la confiance.
- Résultat complet : `artichaud-studio.fr-audit/ANALYSE-guide-artisan-2026-12-08.md` (dépôt du site) →
  [[Site Artichaud — SEO]].

Liens : [[Règles chiffrées SEO]] · [[Playbook SEO par priorité]] · [[Suivi de la visibilité IA]]
