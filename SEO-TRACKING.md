# Suivi SEO — Artichaud Studio
Document vivant à mettre à jour au fil des actions et des relevés. Complète `SEO_CHECKLIST.md` (historique des correctifs déjà traités) et s'appuie sur `FULL-AUDIT-REPORT.md` / `ACTION-PLAN.md` (audit du 6 août 2026).

**Dernière mise à jour :** 7 août 2026 (données réelles GSC/GA4 connectées + correctifs complémentaires)

---

## 1. Checklist des actions (issue de l'audit du 6 août 2026)

### Phase 0 — Technique (semaine 1-2) — ✅ terminée le 06/08/2026
- [x] Publier l'article `creation-site-internet-paris-erreur` (renommé en `.mdx`, contenu corrigé : lien mort vers `/blog/piliers-seo-2024` remplacé par `/blog/piliers-seo-2026`, placeholders `[Image of...]` retirés, tutoiement homogénéisé en vouvoiement)
- [x] Images OG Paris/Boulogne **+ Refonte** (bug identique trouvé) : remplacées par génération dynamique via `opengraph-image.tsx` (Next.js `next/og`) plutôt que des fichiers statiques manquants
- [x] `alt` descriptifs ajoutés : 4 images du portfolio sur les pages projet (`ProjectClient.tsx`), logo mobile navbar, 4 photos équipe `/about` (Clément, Charlotte), vignette hover `Highlight.tsx`
- [x] `og:title` et `twitter:title` homepage raccourcis à 56 caractères
- [x] Maillage interne : 4 articles de blog orphelins + `/works/all` ajoutés à `relatedLinksData.ts` (repris sur ~15 pages via le composant `RelatedLinks`). **Bug racine trouvé et corrigé** : les cartes projet de `TrustedSection.tsx` (page `/about`) pointaient vers `/works/1`, `/works/2`, `/works/3`, `/works/4` (mauvais champ `project.id` au lieu de `project.slug`) — corrigé vers les vrais slugs (`charitio`, `keleti`, `disobey`, `lumyn`)
- [x] Crawlers IA déclarés explicitement dans `robots.ts` (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.)
- [x] Header CSP ajouté dans `next.config.ts`
- [x] Schema `FAQPage` retiré de `/faq`, `/tarifs`, `/refonte-site-internet`, `/creation-site-internet-boulogne-billancourt` — contenu FAQ visible conservé partout

**Vérification :** `npm run build` passe sans erreur, ESLint ne signale aucune nouvelle erreur sur les fichiers modifiés (les erreurs restantes sont préexistantes, hors du périmètre de ces corrections).

### Correctifs complémentaires — 07/08/2026 (suite à la connexion Search Console / GA4)
- [x] **Tracking de conversion GA4** : ajout de l'événement `generate_lead` (`sendGAEvent`) déclenché à la soumission réussie du formulaire `/contact` (`src/app/contact/page.tsx`). Avant ce correctif, GA4 ne mesurait aucune conversion (0 lead, 0 qualifié, 0 converti sur 28 jours malgré 3 événements clés déjà configurés côté GA4 : `qualify_lead`, `close_convert_lead`, `purchase`).
- [x] **URLs www codées en dur corrigées** dans les schémas JSON-LD de 8 fichiers (`creation-site-internet-paris/page.tsx` + `ParisClient.tsx`, `creation-site-internet-boulogne-billancourt/page.tsx`, `refonte-site-internet/page.tsx`, `creation-site-vitrine-wordpress-webflow-wix/page.tsx`, `BlogPostSchema.tsx`, `ArticleJsonLd.tsx`) — remplacées par `SITE_URL` (non-www). Search Console montre que Google indexe encore majoritairement la version www (791 impressions) contre la version canonique (67 impressions) malgré la redirection 301 : ces schémas auto-référencés en www allaient à l'encontre de la consolidation.
- [x] **Bug NAP (Name-Address-Phone) corrigé** : `ParisClient.tsx` émettait un second schema `LocalBusiness` en doublon avec un numéro de téléphone différent (+33687538017) du reste du site (+33766489982) — schema dupliqué retiré, celui de `page.tsx` (cohérent) fait foi.
- [x] **4ᵉ image OG cassée trouvée et corrigée** : `og-cms-vitrine.jpg` (page `/creation-site-vitrine-wordpress-webflow-wix`) n'existait pas non plus — `opengraph-image.tsx` dynamique ajouté, comme pour Paris/Boulogne/Refonte.
- [x] Maillage croisé ajouté entre `site-internet-artisan-guide-complet` et `site-internet-restaurant-guide` (les deux articles à fort volume d'impressions GSC mais position très basse — 90 et 65) + `modifiedDate` mise à jour sur les deux.

**Reste à faire (bloqué sur déploiement) :** une fois ces changements poussés en production et l'événement `generate_lead` reçu par GA4 (Admin > Événements), le marquer comme événement clé (icône étoile) pour qu'il apparaisse dans les rapports de conversion.

### Phase 1 — Confiance / E-E-A-T (semaines 2-6)
- [ ] Nommer les fondateurs sur `/about` (nom, rôle, photo légendée, LinkedIn)
- [ ] Ajouter schema `Person` (fondateurs) lié à `Organization`
- [ ] Signature auteur sur les articles de blog
- [ ] Campagne d'avis Google Business Profile (objectif 15-20 avis / 90 jours)
- [ ] Compléter fiches PagesJaunes / Trustpilot / Sortlist
- [ ] Relier témoignages homepage ↔ études de cas `/works`

### Phase 2 — Contenu (mois 1-3)
- [ ] Reprendre la cadence blog (2 articles/mois)
- [ ] Rafraîchir 2-3 articles anciens (`modifiedDate`)
- [ ] Étendre prudemment les pages locales (Issy-les-Moulineaux, Neuilly, Sèvres, Meudon) — max 30 pages locales
- [ ] Créer 2-3 pages comparatif/alternative

### Phase 3 — Autorité / netlinking (mois 2-6)
- [ ] Netlinking local (CCI 92, annuaires, partenaires)
- [ ] PR digital à chaque projet livré
- [ ] Guest posts blogs français
- [ ] Partenariat contenu avec La Fabrique du Net

> Checklist technique antérieure (déjà en grande partie traitée) : voir `SEO_CHECKLIST.md`.

---

## 2. Tableau de suivi des KPIs

À remplir à partir de Google Search Console, Google Analytics, Google Business Profile et PageSpeed Insights. Fréquence recommandée : toutes les 2 semaines. Baseline établie le 07/08/2026 par connexion directe à GSC (`sc-domain:artichaud-studio.fr`, fenêtre 3 mois) et GA4 (propriété "Artichaud Studio - Website", 28 derniers jours).

| Date | Impressions GSC (3 mois) | Clics GSC (3 mois) | CTR moyen | Position moyenne GSC | Sessions GA4 (28j) | % sessions recherche organique | Utilisateurs actifs GA4 (28j) | Avis GBP (nb / note) | Articles publiés (cumul) | Leads GA4 trackés (28j) |
|---|---|---|---|---|---|---|---|---|---|---|
| 07/08/2026 (baseline réelle) | 3 170 | 19 | 0,6 % | 41,5 | 83 | 4,8 % (4 sessions) | 65 (dont ~28 en France) | 0 / — | 16 | 0 (tracking absent — corrigé le 07/08, effectif après déploiement) |
| 08/12/2026 (GSC via mcp-gsc, 07/09 → 06/12) | 12 380 | 74 | 0,6 % | 35,2 | — | — | — | — | 18 | — |
| | | | | | | | | | | |

**Notes sur la baseline :**
- Position moyenne en nette amélioration sur les 10 jours précédant le relevé (~45-50 → ~10-15) — tendance à confirmer sur le prochain relevé.
- La page canonique (sans www) de la homepage a une excellente position (4,9) mais ne capte que 67 des 858 impressions cumulées homepage — le reste va à la version www non consolidée (cf. correctif du 07/08/2026 ci-dessus).
- `blog/site-internet-artisan-guide-complet` (position 90) et `blog/site-internet-restaurant-guide` (position 65) cumulent 1 225 impressions à eux deux pour 0 clic — priorité de suivi pour le prochain relevé.

### Suivi par cluster de mots-clés

| Cluster | Position moyenne (07/08/2026) |
|---|---|
| Local (Boulogne-Billancourt, Paris, 92) | à isoler du relevé global au prochain point — actuellement agrégée dans la position moyenne de 41,5 |
| National (création de site web, agence SEO) | idem |

---

## 3. Suivi des positions par mot-clé prioritaire

| Mot-clé | Position baseline (06/08/2026) | Position actuelle | Objectif | Échéance |
|---|---|---|---|---|
| création site internet Boulogne-Billancourt | à relever (GSC) | | Top 3 | 3 mois |
| agence web Boulogne-Billancourt | à relever | | Top 3 | 3 mois |
| création site internet Paris | à relever | | Top 10 | 6 mois |
| agence branding Boulogne-Billancourt | à relever | | Top 10 | 6 mois |
| refonte site internet | à relever | | Top 10 | 6 mois |
| agence SEO Boulogne-Billancourt | à relever | | Top 10 | 6 mois |
| création de site web (national) | à relever | | Top 30 (réaliste 12 mois+) | 12+ mois |
| agence SEO (national) | à relever | | Top 30 (réaliste 12 mois+) | 12+ mois |

---

## 4. Journal des changements

| Date | Action réalisée | Résultat / note |
|---|---|---|
| 06/08/2026 | Audit SEO/GEO complet réalisé (voir `FULL-AUDIT-REPORT.md`) | Score composite ~65/100, E-E-A-T 35/100 identifié comme frein principal |
| 06/08/2026 | Phase 0 de l'`ACTION-PLAN.md` corrigée (8/8 points) | Article Paris publié, bug de liens `/works/1-4` corrigé, OG images Paris/Boulogne/Refonte régénérées dynamiquement, alt text, CSP, robots IA, FAQPage nettoyé. Build + lint validés |
| 07/08/2026 | Connexion directe à Search Console + GA4, baseline réelle établie | Voir tableau KPI ci-dessus. Découverte : SEO = 4,8 % du trafic seulement, 0 tracking de conversion, split www/non-www actif |
| 07/08/2026 | Correctifs suite données réelles : tracking `generate_lead` GA4, 8 fichiers avec URL www codées en dur corrigés, bug NAP (double schema, tél. différent) corrigé, 4ᵉ image OG cassée trouvée, maillage croisé artisan↔restaurant | Build + lint validés. Non commité — en attente de validation utilisateur pour push/déploiement |
| 08/12/2026 | Crawl des 75 URL du sitemap en ligne puis correctifs : image de partage par défaut (27 pages sans og:image : villes, landings, mentions légales), sitemap sans `lastmod` fictif (29/05/2026 partout) ni `priority`/`changefreq`, `lastmod` des articles = `modifiedDate`, schema `WebSite` sur l'accueil, `Service` + `BreadcrumbList` sur les 3 pages services, `BreadcrumbList` sur les articles (sorti de `BlogPosting` où il était invalide), projets et landings, titres > 70 caractères sans suffixe de marque (villes, landings), liens depuis 4 articles vers les landings restaurant / artisan / 7 jours (aucun lien entrant avant) | Build validé. Poussé sur `main` le 08/12 |
| 08/12/2026 | Search Console connectée (mcp-gsc). Actions S tier : prix fixes + liens landings dans la section prix des guides artisan / restaurant, landings dans le footer, guide général relié aux guides artisan / restaurant, titres Google réécrits (délai, Webflow). Plan complet : `artichaud-studio.fr-audit/PLAN-SEO-2026-12-08.md` | Build validé. 28 landings / villes inspectées : toutes indexées. Poussé sur `main` le 08/12 |
| 08/12/2026 | Analyse des requêtes manquantes du guide artisan (118 requêtes GSC, Bing pas encore branché) : `artichaud-studio.fr-audit/ANALYSE-guide-artisan-2026-12-08.md`. Résumé en tête de l'article corrigé (prix fixe Artichaud au lieu de « 3 000 à 6 000 € en studio ») | Manques : étapes, choix de solution, métiers, cas client réel. Sections à rédiger après l'entretien. Poussé sur `main` le 08/12 |
| 08/12/2026 | Guide artisan : sections « Comment créer le site de votre entreprise artisanale, étape par étape » (6 étapes) et « Quelle solution choisir pour le site d'un artisan ? » (tableau créateur en ligne / logiciel de devis / freelance / studio), `modifiedDate` au 08/12 | Build validé. Reste C3 à C7 de l'analyse. Poussé sur `main` le 08/12 |
| 08/12/2026 | Bing Webmaster Tools consulté (propriété `https://www.artichaud-studio.fr/`, 08/09 → 06/12) | Recherche : 324 impressions, 12 clics. AI Performance : 157 citations Copilot (guide restaurant 114, délai 25, vitrine/e-commerce 12, artisan 4). Presque plus aucune citation après le 03/11 : à surveiller |
| 08/12/2026 | Analyse Google + Bing du guide restaurant : `artichaud-studio.fr-audit/ANALYSE-guide-restaurant-2026-12-08.md` (41 requêtes Google, 25 Bing). FAQ allergènes corrigée (obligation depuis le 1er juillet 2015, pas 2021), ligne de prix du résumé alignée sur 1 500 €. Diagnostic de la chute des citations Copilot | Google : 1 205 impressions, 0 clic, position ~40 ; Bing : top 10 sur les mêmes requêtes. Landing restaurant orpheline sur le site en ligne (1 impression Google, jamais découverte par Bing). Citations : pas de blocage technique, refonte du 18/10 exclue ; coïncide avec la position Bing tombée à 25–47 en novembre. Bing n'indexe que 31–34 pages sur 75, IndexNow jamais déclenché |
| 08/12/2026 | Liste IndexNow générée depuis le sitemap (`src/app/api/indexnow/route.ts`). Landings restaurant, artisan, « site en 7 jours » et hub soumises à Bing (`bing.py submit`, quota 100 → 96) | Aucune des quatre n'était connue de Bing avant la soumission. À vérifier au prochain relevé : découverte et exploration (`bing.py url`). Reste : publier la route et appeler IndexNow après chaque mise en ligne |
| 08/12/2026 | Workflow `.github/workflows/indexnow.yml` : après chaque mise en ligne réussie en production sur Vercel, envoie les URL du sitemap en ligne à IndexNow. Aucun secret (clé IndexNow publique). Lancement manuel possible depuis l'onglet Actions | Testé à blanc : 75 URL lues, toutes sur artichaud-studio.fr. Poussé sur `main` le 08/12 ; regarder le premier passage dans Actions (HTTP 200 ou 202 attendu) |
| 08/12/2026 | Tout le travail SEO du 08/12 publié : commit `ef2852e` poussé sur `main`, mise en ligne Vercel en production réussie | Premier passage du workflow IndexNow : **HTTP 200 pour 75 URL** (les deux passages des déploiements Preview ont été ignorés, comme prévu). Liens vers les landings visibles sur le site en ligne |
| 08/12/2026 | Page `/creation-site-internet-boulogne-billancourt` reformulée (décision de Clément) : studio à distance, ancienne adresse dite au passé, siège actuel à La Baule-Escoublac ; formules réelles (1 000 / 1 500 / 2 000 €, 7 jours ouvrés) à la place des anciens prix ; section SEO local pour Boulogne ; carte et adresse retirées ; `LocalBusiness` avec adresse remplacé par `Service` (zone desservie Boulogne-Billancourt, Hauts-de-Seine). Page reliée : sitemap, footer, page Paris, article « choisir son agence web à Boulogne ». Page `/boulogne-billancourt` : l'adresse sur place retirée. Guides artisan et restaurant : phrases « nous avons accompagné plusieurs artisans / établissements de la région » retirées | Avant : 1 806 impressions en 3 mois, position ~12 ; elle montait encore sans lien interne (15–25 impressions/jour en sept.–oct., 35–65 fin novembre, position 7–12 début décembre). Risque : la carte Google favorise les adresses sur place, la position sur « agence web Boulogne » peut baisser. Build validé. Poussé sur `main` le 08/12 |
| 08/12/2026 | Landing Boulogne passée sur le gabarit de conversion des landings (`MetierLanding` : formulaire de rappel, formules 1 000 / 1 500 / 2 000 €, étapes, avis, WhatsApp, menu réduit), bloc local (studio à distance, SEO local, FAQ). Page `/boulogne-billancourt` (statistiques de la ville, sans conversion) supprimée et redirigée en 301 vers la landing | Règle de Clément : toute landing est une page de conversion, jamais une page d'info. Build validé. Poussé sur `main` le 08/12 (commit `4e851a2`) |
| 08/12/2026 | Landings `/creation-site-internet-paris` et `/refonte-site-internet` passées sur le gabarit de conversion `MetierLanding` (formulaire de rappel, formules, étapes, avis, WhatsApp, menu réduit). Paris : formules 1 000 / 1 500 / 2 000 €, 7 jours ouvrés, bloc local (studio à distance, SEO local par arrondissement, FAQ). Refonte : formules Suivi mensuel 350 €/mois, Refonte 1 500 € (offre Refresh), Nouveau départ 2 000 € ; chiffres clés sourcés (Google 2016 : 53 %, Google 2012 : 61 %, Stanford 2002 : 46 %) ; blocs diagnostic, redirections 301, WordPress/Webflow, FAQ. `LocalBusiness` sans adresse remplacé par `Service` sur les deux pages. Bloc commun `LandingSeo` + textes dans `landingSeoContent.ts` (Boulogne y passe aussi) | Retiré de l'ancienne version : prix périmés (« dès 2 000 € », « 2 500 à 6 000 € »), délai « 4 à 8 semaines », études de cas invérifiables (« +40 % de demandes », « temps de chargement divisé par 2 »), rendez-vous à Paris. Le « 75 % » souvent attribué à Stanford est faux (l'étude dit 46,1 %). Paris : aucune impression Google en 3 mois. Refonte : surtout « accompagnement refonte », « agence refonte seo », « expert refonte site wordpress » (position 9). Build validé |
| 08/12/2026 | Prix et délai du site vitrine alignés sur la décision de Clément (1 000 à 2 000 €, 1 à 2 semaines) partout où le site les annonçait encore à « dès 2 000 € » / « 4 à 8 semaines » : `llms.txt` et `llms-full.txt` (+ formules à prix fixe et liste des landings), `/tarifs` (carte, FAQ, métadonnées), `/faq`, page service création de site (« autour de 3 500 € »), page Services (pack Vitrine FR et EN), comparatif CMS, encart des articles, simulateur (base 1 000 €), offre `pack-vitrine`, articles délai (cas pratique « 7 à 8 semaines » réécrit, FAQ « une semaine n'est pas réaliste » corrigée), prix, créer un site, cahier des charges, agence web Boulogne | Constat GEO : une IA lisant `llms.txt` annonçait 2 000–5 000 € en 4–6 semaines et ignorait les offres en 7 jours. Non modifiés, faute de confirmation : e-commerce, sur-mesure, branding complet, maintenance 150–500 €/mois, SEO avancé (2 400 € / 800 €/mois), options du simulateur, références « Atelier Nova » et « Studio Lignes » de `llms.txt`. Build validé. Poussé sur `main` (`002a2ae`), en ligne, IndexNow passé |
| 08/12/2026 | Stratégie éditoriale du blog (`artichaud-studio.fr-audit/STRATEGIE-EDITORIALE-2026-12-08.md`) : niches artisans du bâtiment, restaurants, refonte, visibilité locale ; une action de contenu par semaine ; chaque article renvoie à la landing de son sujet. Article délai : moyennes du marché signalées comme telles (description, résumé, colonne « Délai moyen du marché », conclusion) | Un résumé IA attribuait à Artichaud « 5 à 8 semaines » (moyenne du marché). Méthode dans le vault : « Stratégie éditoriale d'un site vitrine ». Poussé sur `main` (`002a2ae`) |
| 09/12/2026 | Maillage du blog (stratégie, section 9) : `src/lib/blogLinks.ts` rattache chaque article à un sujet (site, artisan, restaurant, refonte, SEO, branding). Le bandeau de fin renvoie à la landing du sujet au lieu de `/contact` (Boulogne et Paris : landing de la ville ; SEO : outil d'analyse gratuite). Le bloc du bas affiche le pilier, l'article suivant du sujet, la landing et l'outil du sujet (simulateur ou analyse) au lieu de la même liste partout. Liens dans le texte vers les 4 articles orphelins (créer un site, 5 erreurs Paris, agence web Boulogne, rebranding : 2 liens chacun), lien vers le simulateur dans l'article prix, vers l'outil d'analyse dans l'article 10 erreurs | Build validé, destinations vérifiées sur les 18 pages générées. Reste : liens des landings vers leurs guides (sens retour), encadré Artichaud par type d'article. Poussé sur `main` le 09/12 |
| 09/12/2026 | Maillage, sens retour : bloc « Nos guides » (nouveau type `links` de `LandingSeo`) sur les 6 landings, 3 articles chacune (`guidesByLanding` dans `src/lib/blogLinks.ts`) : artisan → guide artisan, prix, cahier des charges ; restaurant → guide restaurant, prix, délai ; 7 jours → créer un site, délai, prix ; refonte → guide refonte, 10 erreurs, design et confiance ; Boulogne → agence web Boulogne, créer un site, prix ; Paris → 5 erreurs Paris, prix, créer un site. Placé après la FAQ, avant les étapes et le formulaire ; menu réduit inchangé | Build validé, liens vérifiés dans le HTML généré des 6 landings. Aucune landing ne renvoyait vers le blog avant. Poussé sur `main` (`17dd792`), en ligne, IndexNow passé |
| 09/12/2026 | Encadré Artichaud dans les articles (stratégie, section 4) : composant MDX `<OffreArtichaud />`, contenu par sujet dans `src/lib/blogLinks.ts` (formule, prix fixe, 7 jours ouvrés, bouton vers la landing du sujet, lien secondaire « réserver un appel »). Il remplace l'encadré de contact générique (`ContactCTA` vers `/contact`) : un seul encadré par article. Placé en tête pour l'article prix et les guides artisan et restaurant ; à la même place qu'avant ailleurs (après la réponse pour les comparatifs, là où l'offre devient pertinente pour les articles d'information). « Créer un site d'entreprise » : le 2ᵉ encadré de fin retiré (le bandeau suit). Branding : sans prix, la page service (logo dès 1 500 €) et les landings (identité graphique 1 000 €) ne disent pas la même chose | Build validé, 18 encadrés vérifiés dans le HTML généré (destination et titre). Non commité |
| 12/12/2026 | Audit complet avec le skill `seo-audit` (pack jakezward/seo-audit-skill) : exploration de 92 adresses, 81 inspections d'URL Search Console, 10 robots testés. Santé SEO 89, préparation aux IA 80. Six tâches : J01 adresse différente selon les sources (mentions légales La Baule ; lien Maps du balisage, PagesJaunes, Mappy, Sortlist à Boulogne), J02 12 pages du sitemap non indexées (5 articles, `/simulateur`, `/contact`, `/faq`, 4 projets), J03 page refonte sous-reliée, J04 3 pages orphelines, J05 peu de mentions tierces, J06 ancien sitemap www dans Search Console | Fichiers dans `artichaud-studio.fr-audit/seo-audit-artichaud-studio.fr/` (rapport, tableur, document, prompt). Non vérifié : vitesse réelle, rendu navigateur, Bing, trafic IA |
| 12/12/2026 | Corrections J03 et J04 de l'audit : pied de page avec « Refonte de site internet » (`/refonte-site-internet`, 10 liens internes avant) et « Questions fréquentes » (`/faq`, orpheline) ; Cherico ajouté à la liste `/works/all` ; lien vers `/artichaud-studio-orthographe` sur la page à propos | Build validé, liens vérifiés dans le HTML généré (accueil, à propos, projets, contact, un article). Après mise en ligne : demander l'indexation de `/faq` |
| 12/12/2026 | Liens depuis les pages fortes (clics et impressions Search Console) vers les pages non indexées : article délai → guide refonte et comparatif vitrine ou e-commerce ; article « Créer un site » → guide rebranding et guide refonte ; guide artisan → 10 erreurs ; bloc « Nos guides » de la landing Boulogne → 10 erreurs (4e article). Titres repris des recherches Search Console : article délai « Combien de temps pour créer un site internet ? » (110 impressions, position 20,6) et « Quel délai pour une refonte de site ? » (position 5,9) ; landing Boulogne « Votre agence web pour Boulogne-Billancourt » (500 impressions, position 10) et « Référencement de votre site à Boulogne » | Build validé, liens vérifiés dans le HTML généré. Relevé Search Console du même jour (questions, 7 mots et plus, positions 5 à 15) dans le vault |
| 16/12/2026 | Nouvel article `/blog/mode-ia-google` (Mode IA de Google), choisi au planificateur Google Ads : « mode ia » 110 000 recherches/mois en moyenne (+28 025 % sur un an), « mode ia google » 6 600, « désactiver mode ia google » 880 (+8 700 %), concurrence faible ; page 1 tenue par l'aide Google, une seule agence. Contenu : fonctionnement, accès, parades (vue Web, `udm=14` vérifié), 5 questions de clients testées dans le Mode IA le 16/12, chiffres Search Console « IA générative » du site (22/07–13/12 : 1 469 impressions, 10 clics, 7 % des impressions et 10 % des clics). Sujet `seo` dans `blogLinks.ts`, lien depuis l'article piliers SEO, `llms.txt` et `llms-full.txt` mis à jour. | Suivre les impressions sur « mode ia » et « désactiver mode ia google » vers le 16/01/2027. |
| 16/12/2026 | Articles orientés conversion (demande : « des articles à but de conversion »). Dans les 19 articles, devis et appel à 4 endroits : ligne sous « En bref », carte sous le sommaire (ordinateur), numéro sous le bouton de l'encadré Artichaud, bandeau de fin « Demander mon devis gratuit » vers `/contact` avec l'offre pré-remplie selon le sujet (`?offre=artisan`, `resto`, `refonte`, `presence`) et bouton « Appeler le 07 66 48 99 82 » (`src/data/contact.ts`). Le bandeau de fin ne renvoie plus vers les landings : l'encadré et les liens du bas les gardent. Encadré Artichaud publié en même temps (ligne du 09/12), y compris dans l'article Mode IA. | Comparer vers le 16/01/2027 les demandes du formulaire contact et les clics sur le numéro (`contact_click`, méthode phone) venus du blog. |
| | | |

---

## 5. Notes de méthode
- Toujours convertir les dates relatives en dates absolues dans ce fichier.
- Ne jamais ajouter de faux avis, notes ou `aggregateRating` fictif dans le schema — cohérent avec le nettoyage déjà fait (voir `SEO_CHECKLIST.md`, ligne "Supprimer l'aggregateRating fictif").
- Respecter la limite de pages locales SEO (alerte à 30, stop à 50) pour éviter le SEO programmatique low-quality.
- Revalider ce document après chaque phase de l'`ACTION-PLAN.md`.
