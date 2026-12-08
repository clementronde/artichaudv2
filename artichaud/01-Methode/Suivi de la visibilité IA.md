---
tags: [methode, seo, geo, ia, mesure]
maj: 2026-12-08
source: méthode du skill ai-search de graphed-inc/marketing-skills (MIT, lu le 2026-12-08), adaptée pour un usage sans l'outil Graphed
---

# Suivi de la visibilité IA

Mesurer si ChatGPT, Perplexity, Gemini, l'aperçu IA de Google ou Claude **citent et recommandent** le studio (ou un
client) sur des questions d'achat, puis en tirer des actions. Méthode reprise de Graphed `ai-search` sans leur outil
(voir le verdict dans [[Outils SEO]]). Dans le [[Playbook SEO par priorité]], c'est du B tier.

## 1. Les prompts

- 20 à 50 prompts en français, sur 4 à 6 thèmes. Sources :
  - requêtes d'achat de 3 mots ou plus, sans nom de marque, une seule par groupe de variantes ;
  - questions conversationnelles de moins de 25 mots, avec une vraie contrainte (budget, métier, ville, outil actuel),
    sans marque, sans concurrent, sans année ;
  - requêtes Search Console de 5 mots ou plus formulées comme une question (`gsc.py longtail`) ;
  - mots exacts des clients (demandes de devis, appels, avis).
- Exemples : « Quelle agence pour créer le site d'un plombier à Lyon, budget 1 500 € ? », « Wix ou agence pour un
  restaurant ? », « Combien coûte un site vitrine d'artisan ? ».
- Étape d'achat : comparatif, alternative, prix, « meilleur » = bas de l'entonnoir ; « comment », « problème » =
  milieu ; le reste = haut.
- Exclure du calcul les prompts qui contiennent la marque.
- Concurrents = 3 à 6 agences qui vendent la même chose. Les annuaires et comparateurs (La Fabrique du Net, Codeur…)
  se suivent comme **sources citées**, pas comme concurrents.
- Un fichier de 10 faits de référence (offres, prix, délais, fondateurs, zone) pour repérer les erreurs.

## 2. Relever les réponses

- Une fois par mois, chaque prompt **deux fois** (les réponses varient).
- Soit à la main dans les applications, en navigation privée et en français ; soit par API avec recherche web et
  localisation France (OpenAI web search, Gemini grounding, Perplexity Sonar, Claude web search), environ 1 centime
  par réponse. Les réponses API ne sont pas exactement celles que voient les utilisateurs des applications.
- Ne pas automatiser les interfaces grand public (contraire aux conditions des éditeurs).

## 3. Lire chaque réponse (Claude, en JSON, résultats dans un tableur)

- Marque nommée ? recommandée ? premier choix ? position dans la liste.
- Sentiment par marque (positif si recommandée, négatif si l'IA met en garde), avec une raison courte.
- Marques non suivies (nouveaux concurrents), liste ordonnée des marques recommandées.
- Contradictions avec les faits de référence (les omissions ne comptent pas), confusion avec un homonyme.
- Détection de la marque par nom, domaine ou alias. Un nom d'un seul mot doit porter une majuscule et ne compte pas
  en début de phrase.

## 4. Indicateurs

| Indicateur | Calcul |
|---|---|
| Visibilité | part des réponses hors marque qui nomment la marque |
| Part de voix | mentions de la marque / mentions de toutes les marques suivies |
| Recommandation | part des réponses qui la recommandent ; part où elle est premier choix |
| Citation | part des réponses qui citent le domaine |
| Position moyenne | rang dans la liste recommandée |

- Sources citées : nettoyer les URL (utm, redirections Google, ancres), classer chaque domaine (nous, concurrent,
  communauté, avis, référence, éditorial). **Cibles prioritaires** : les domaines cités dans des réponses qui nomment
  un concurrent mais pas nous.
- Opportunité : marque présente dans moins de 34 % des réponses alors qu'un concurrent est nommé.
- Question ouverte : au moins 50 % des réponses ne recommandent personne, ou le leader est sous 34 %.

## 5. Plan d'action

- Note d'impact (0-100) : 100 × (0,35 × demande + 0,25 × étape + 0,25 × (1 − visibilité) + 0,15 × min(1,
  concurrents gagnants / 3)). Étape : bas = 1, milieu = 0,7, haut = 0,4. **Demande** : à défaut de volumes, prendre
  les impressions Search Console du groupe de requêtes (mcp-gsc), normalisées entre 0 et 1.
- Types de tâches :
  - page pour gagner un prompt ; comparaison honnête par concurrent ; page de réponse claire pour une question ouverte ;
  - page citée mais non recommandée : une première phrase qui dit pour qui, quoi, à quel prix ;
  - fait erroné : corriger le site, puis remonter à la page qui en est la source ;
  - confusion d'homonyme : titre, H1 et JSON-LD `Organization` avec `sameAs`.
- Cycle : brouillon, validation, mise en ligne avec relevé des chiffres, nouvelle mesure sur les mêmes prompts. La
  tâche n'est close que si le taux de recommandation monte.

## 6. Trafic venu des IA (GA4)

- Groupe de canaux GA4 « IA », source de session qui correspond à :
  `.*(chatgpt|openai|perplexity|claude|gemini|bard|copilot|meta\.ai|deepseek|grok|you\.com).*`
- Croiser par page : pages citées, sessions IA, clics et impressions Search Console.
- Search Console n'a pas de filtre IA : surveiller les impressions qui montent pendant que les clics baissent, et une
  position 1 sans clic (possible citation dans l'aperçu IA). Questions en français :
  `^(comment|quel|quelle|quels|quelles|qui|pourquoi|combien|où|est-ce|faut-il|meilleur|meilleure|top|comparatif)\b| vs `
  ou toute requête de 6 mots ou plus.

## 7. Robots des IA (logs serveur)

- Identifier le robot par une sous-chaîne du user-agent, en testant les noms longs d'abord (Claude-SearchBot avant
  ClaudeBot).
- Trois familles : entraînement (GPTBot, ClaudeBot, Google-Extended, CCBot) ; recherche (OAI-SearchBot,
  Claude-SearchBot, PerplexityBot, Googlebot, bingbot) ; **à la demande d'un utilisateur** (ChatGPT-User, Claude-User,
  Perplexity-User) : le meilleur signal qu'une IA lit vraiment la page.
- Alerte à partir de 5 erreurs 4xx/5xx en 30 jours (403 = pare-feu, 404 = redirection à prévoir). Lister les pages
  du sitemap qu'aucun robot n'a lues.
- Page bloquée : réponse 401, 403, 429 ou 503, page de vérification Cloudflare, ou contenu inférieur à 30 % de la
  version navigateur.
- Bloquer un robot d'entraînement est un choix ; bloquer un robot de recherche ou de requête utilisateur est une
  erreur grave. Contrôle automatisé : `claude-seo:seo-geo`, `claude-seo:seo-agentic`.
- RGPD : filtrer les IP des visiteurs avant toute analyse des logs.

## 8. Quand les citations Copilot chutent

1. **Accès technique.**
   - `bing.py url` : la page répond en 200 et a bien été explorée.
   - `bing.py issues` : aucune erreur.
   - Vérifier ensuite le canonical, l'absence de noindex et le texte dans le HTML serveur.
2. **Dater la chute.** Relever les citations par jour dans AI Performance, puis les regrouper par semaine.
3. **Croiser avec la position Bing.** Lancer `bing.py weekly` sur la page citée. Peu d'impressions par semaine
   rendent la position bruitée.
4. **Croiser avec le site.** Lire le `git log` sur la période, et écarter les changements suivis de citations.
5. **Vérifier la page commerciale.** Lire les grounding queries. Si elles sont commerciales, la landing
   correspondante doit être découverte par Bing.
6. **Vérifier l'indexation.** Comparer les pages indexées (`bing.py crawl`) au sitemap (`bing.py sitemaps`), et
   vérifier qu'IndexNow est vraiment appelé (onglet Actions de GitHub, workflow IndexNow : un passage par mise en
   ligne, HTTP 200 ou 202).

Cas traité : guide restaurant, décembre 2026 ([[Site Artichaud — SEO]]).

Liens : [[Playbook SEO par priorité]] · [[Outils SEO]] · [[Site Artichaud — SEO]]
