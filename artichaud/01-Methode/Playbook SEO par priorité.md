---
tags: [methode, seo, priorites, a-reproduire]
maj: 2026-12-08
source: playbook SEO classé S → D partagé par Clément le 2026-12-08, appliqué au site Artichaud le même jour
---

# Playbook SEO par priorité

Les actions SEO ne se valent pas. On travaille dans cet ordre : **S** (ce qui amène des clients) d'abord, **D**
(balises, données structurées, vitesse) en dernier. Leçon du 8 décembre 2026 : une matinée passée sur des images de
partage et des données structurées (D) a moins pesé que trois liens et deux prix placés au bon endroit (S).

Outils : [[Google Search Console (mcp-gsc)]], [[Outils SEO]], commande [[Skill artichaud-seo]].
Seuils pour trier : [[Règles chiffrées SEO]]. Mesure des réponses des IA : [[Suivi de la visibilité IA]].
Mettre à jour une page à partir de ses requêtes (Google + Bing) : [[Requêtes manquantes d'une page]].
Pièges connus : [[Compétences — SEO]]. Exemple complet : [[Site Artichaud — SEO]].

## S — ce qui amène des clients

### Trouver les mots-clés qui vendent
- Noter les mots exacts des clients (demandes de devis, appels, questions) et les comparer aux titres des pages.
- Dans Search Console, isoler les requêtes d'achat (prix, devis, agence, création, « pour artisan »…) et les
  regrouper par besoin : une requête = une page cible.
- Regarder la saisie semi-automatique de Google pour les problèmes précis.
- **Ouvrir les résultats Google** de chaque groupe : le format dominant (guide, comparatif, page offre) est celui à
  produire. Exemple : « création site internet artisan » = surtout guides et comparatifs, donc c'est le guide qui doit
  remonter ; la page offre vise « clé en main », « tout compris ».
- Viser un acheteur et un usage précis (« site pour restaurant en 7 jours ») plutôt qu'un terme large.

### Construire les pages dont l'acheteur a besoin
- Prix et contenu des formules sur une page, et **rappelés à côté de chaque question de budget** dans les articles.
- Comparatifs sur les mêmes critères, pages « pourquoi changer », bouton d'action visible (appel découverte, devis).

### Autorité thématique
- Partir d'une page offre, lister les questions des acheteurs, un guide large + une page par question détaillée.
- Relier le guide large et les pages détaillées dans les deux sens (le guide général Artichaud ne citait pas les
  guides artisan et restaurant, ses deux articles les plus vus).

### Gain d'information (ce que les autres pages n'ont pas)
- Lire les 10 premiers résultats, les avis et forums, et repérer la question sans réponse.
- Faire interviewer l'équipe par Claude pour récolter des exemples vécus, des prix et délais réels.
- Analyser ses propres données (projets, demandes) pour une réponse que personne d'autre ne peut donner.

### Améliorer l'existant
- Pages qui perdent des clics, pages en **position 7 à 25** avec des impressions : les mettre à jour en premier.
- Requêtes sans réponse dans la page qui les reçoit → ajouter un H2 ou une FAQ.
- Titres faibles : réécrire pour dire pourquoi cliquer (le chiffre, la promesse, la réponse).
- Pages qui se partagent une requête : fusionner ou différencier, rediriger l'ancienne URL.

### Liens internes utiles
- Lier les articles aux pages offre, à côté de la question à laquelle l'offre répond.
- Lier les pages sans lien entrant ; mettre pages offre et guides dans le footer.
- Ancre qui décrit la destination, variée selon la phrase. Mesurer les clics pour garder les liens utiles.

## A — se faire citer
- Entrer dans les comparatifs et listes qui rankent sur nos requêtes (proposer l'ajout exact, avec un argument testé).
- Récupérer les mentions sans lien, rediriger les anciennes URL qui ont des liens.
- Repérer les ressources que les concurrents se font lier ; proposer la preuve qui manque.
- Remplacer des ressources mortes citées ailleurs.
- Publier des statistiques originales (méthode et échantillon expliqués, phrases faciles à citer).
- Répondre aux demandes de journalistes avec un chiffre ou un exemple vécu.
- Proposer un visuel ou une courte vidéo à un article qui en manque.
- **Outil gratuit** qui répond à un calcul d'acheteur (chez Artichaud : `/simulateur`), à proposer aux guides.
- Échanges de liens éditoriaux seulement s'ils servent le lecteur.

## B — à faire ensuite
- Pages programmatiques (villes, métiers) seulement avec des faits propres à chaque page, petit lot d'abord, lien vers
  l'offre. Seuils Artichaud : alerte à 30 pages locales, stop à 50.
- Publier sur les plateformes qui rankent déjà (LinkedIn, Medium, YouTube) avec un lien vers le site.
- Recommandations des IA : liste fixe de questions d'achat, testée moteur par moteur, citations notées à part.
- SEO local : catégorie précise, coordonnées identiques partout, avis honnêtes après chaque projet, photos réelles.
- Montrer qui écrit : auteur réel, expérience liée, page À propos factuelle.
- Pages importantes accessibles : inspection d'URL, pas de noindex involontaire, sitemap, liens crawlables, canonical.

## C — opportuniste
Sujets d'actualité (Google Trends), études de cas chez les éditeurs des outils qu'on utilise, annuaires et profils
officiels, avis sur les plateformes, recyclage en vidéos et carrousels, **job SEO répétable confié à Claude** (c'est
[[Skill artichaud-seo]]), suivi des leads par page d'arrivée.

## D — hygiène
Descriptions précises, titre = promesse du H1, image de partage 1200 × 630, données structurées conformes au contenu
visible (test des résultats enrichis), images compressées, scripts inutiles retirés, llms.txt.

## Tactique : longue traîne dans Search Console
Performances → Ajouter un filtre → Requête → Personnalisé (regex) : `^(\S+\s){4,}\S+$` (5 mots ou plus).
En script : `gsc.py longtail <site>`. Sur artichaud-studio.fr (sept.–déc. 2026) : 202 requêtes, 2 439 impressions,
0 clic ; plusieurs questions déjà en position 3 à 7 (« quel site internet choisir pour un restaurant ? »,
« comment réussir la création d'un site internet pour une PME ? ») à transformer en H2 ou FAQ.
