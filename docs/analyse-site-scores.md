# Analyse gratuite de site : calcul des scores et du verdict

Page : `/analyse-site-internet-gratuite`. Route : `POST /api/analyse-site`. Calcul : `src/lib/analyse/report.ts`.
Toute modification des règles ci-dessous doit être reportée dans ce fichier, et inversement.

## Ce qui est mesuré

| Source | Ce qu'on en tire |
|---|---|
| Google PageSpeed Insights v5 (Lighthouse, stratégie mobile) | Scores Performance, Accessibilité, SEO ; mesures de labo (FCP, LCP, TBT, CLS, Speed Index) ; audits contraste, taille des cibles, taille du texte, viewport ; capture d'écran mobile ; pistes de vitesse |
| Données CrUX (vrais visiteurs Chrome, via la même réponse PSI) | LCP, INP, CLS au 75e centile, quand Google en a pour la page ou, à défaut, pour le domaine |
| HTML de la page (lu par notre serveur, 1,5 Mo au plus) | Titre, description, H1, volume de texte, images sans `alt`, données structurées, `noindex`, viewport, zoom, boutons d'action, liens `tel:`, formulaires, modules de réservation, outil du site (WordPress, Wix…) |

L'outil ne juge pas l'esthétique. Le pilier « Confort sur mobile » ne contient que des tests mesurables.

## Les quatre piliers (sur 100)

Chaque vérification vaut **1** (ok), **0,5** (à améliorer) ou **0** (problème), pondérée par son poids. Le score de vérification d'un pilier est la moyenne pondérée, ramenée à 100. Une vérification qui n'a pas pu être faite est retirée du calcul, elle ne compte pas comme un échec.

| Pilier | Poids dans la note | Calcul |
|---|---|---|
| Rapidité | 30 | Score Performance de Lighthouse, tel quel |
| Visibilité sur Google | 25 | 70 % nos vérifications + 30 % score SEO de Lighthouse |
| Confort sur mobile | 20 | 70 % nos vérifications + 30 % score Accessibilité de Lighthouse |
| Prise de contact | 25 | 100 % nos vérifications (rien d'équivalent dans Lighthouse) |

### Vérifications et poids

**Visibilité sur Google**
- Page autorisée dans Google (pas de `noindex` dans la page ni dans l'en-tête `X-Robots-Tag`) : 20
- HTTPS valide : 15
- Titre : 15 (à améliorer sous 10 ou au-delà de 65 caractères)
- Description : 10 (à améliorer sous 50 ou au-delà de 160 caractères)
- H1 présent : 10
- Volume de texte : 15 (ok dès 300 mots, à améliorer dès 100)
- Images décrites : 5 (à améliorer si 25 % au plus n'ont pas d'`alt`)
- Données structurées (JSON-LD ou microdonnées) : 5

Si le HTML n'a pas pu être lu, les audits Lighthouse `document-title`, `meta-description`, `image-alt` et `is-crawlable` prennent le relais (ok si le score de l'audit atteint 0,9).

**Confort sur mobile**
- Balise viewport avec `width=device-width` : 35
- Zoom autorisé (même règle que Lighthouse : ni `user-scalable=no`, ni `maximum-scale` sous 5) : 10
- Contraste des textes (audit `color-contrast`) : 25
- Taille des boutons et des liens (audit `target-size`, ou `tap-targets`) : 20
- Taille du texte (audit `font-size`) : 10

**Prise de contact** (lue dans le HTML seulement)
- Bouton d'action (devis, contact, réserver, appeler…) : 40
- Numéro cliquable (`tel:`) : 30
- Formulaire de contact ou module de réservation : 30. Un simple lien vers une page de contact donne « à améliorer ». Un formulaire de recherche ne compte pas.

## Note globale et couleurs

- Note globale = moyenne des piliers mesurés, pondérée par 30 / 25 / 20 / 25. Si un pilier manque (Google indisponible, par exemple), les poids des autres sont renormalisés.
- Couleurs, mêmes seuils que Lighthouse : vert à partir de 90, orange de 50 à 89, rouge sous 50.

## Verdict : « Votre site vous sert-il ? »

| Note | Niveau | Réponse |
|---|---|---|
| 80 et plus | 1 | Oui, il fait bien son travail |
| 60 à 79 | 2 | En partie : il vous fait perdre des contacts |
| 40 à 59 | 3 | Pas assez : il freine votre activité |
| moins de 40 | 4 | Pas vraiment : en l'état, il joue contre vous |

**Bloquants** : page exclue de Google, pas de HTTPS (ou certificat invalide), pas de viewport mobile, ou pilier « Prise de contact » sous 40. Un bloquant interdit le niveau 1 : le verdict descend au niveau 2.

## Recommandations et formule conseillée

Chaque problème donne une recommandation de priorité 1 (urgent), 2 ou 3, reliée à la formule qui le règle :

- **Suivi Présence (`presence`, 350 €/mois)** : réglages sans refaire le site. Noindex, HTTPS, vitesse moyenne (50 à 89), numéro cliquable, formulaire sur une autre page, zoom, titre, description, H1, texte un peu court, `alt`, données structurées.
- **Refresh (`refonte`, 1 500 €, 7 jours ouvrés)** : ce qui touche la structure du site. Vitesse sous 50 ou CrUX « lent », aucun bouton d'action, aucun formulaire, pas d'affichage mobile, contraste, taille des boutons, taille du texte, texte quasi absent (moins de 100 mots).

**Formule conseillée** en tête du bilan : `presence` au niveau 1, ou au niveau 2 si aucune recommandation urgente ne relève de la refonte ; `refonte` sinon. Le formulaire de rappel est pré-rempli avec l'adresse analysée et la note.

Choix à valider : une vitesse moyenne (50 à 89) renvoie vers le suivi mensuel plutôt que vers la refonte.

## Chiffres cités sur la page

Tous vérifiés à la source, le 8 décembre 2026 :
- 53 % des visites mobiles abandonnées au-delà de 3 s : Google, *The Need for Mobile Speed*, 2016 (https://blog.google/products/admanager/the-need-for-mobile-speed/).
- 43 % des sites ont de bons Core Web Vitals sur mobile : HTTP Archive, Web Almanac 2024, chapitre Performance (https://almanac.httparchive.org/en/2024/performance).
- 29 % des sites passent le test de contraste sur mobile : HTTP Archive, Web Almanac 2024, chapitre Accessibilité (https://almanac.httparchive.org/en/2024/accessibility).

## Données et sécurité

- Rien n'est stocké : ni l'adresse, ni le bilan. L'adresse n'est pas écrite dans les journaux, et les événements d'analyse (`analyse_site`) ne contiennent ni l'adresse ni la note.
- L'adresse est transmise à Google PageSpeed Insights, ce que dit le texte sous le formulaire.
- Protection SSRF : http et https seulement, ports 80 et 443, résolution DNS et refus de toute adresse privée, de bouclage, locale ou réservée (IPv4 et IPv6) à chaque connexion, redirections comprises (5 au plus) ; 12 s au total, 1,5 Mo au plus après décompression.
- Limites : 5 analyses par visiteur toutes les 10 minutes, 40 par instance, 6 en même temps. Le visiteur est reconnu par une empreinte de son adresse IP (SHA-256 avec un sel tiré au hasard au démarrage), gardée en mémoire 10 minutes au plus. Cloudflare Turnstile en mode « interaction seulement », vérifié côté serveur.

## Variables d'environnement

- `PAGESPEED_API_KEY` (facultative) : sans clé, l'outil marche sur le quota partagé de Google, vite épuisé. À créer dans Google Cloud (API PageSpeed Insights), puis à ajouter dans Vercel.
- `TURNSTILE_SECRET_KEY` et `NEXT_PUBLIC_TURNSTILE_SITE_KEY` : les mêmes que le formulaire de contact. En production, l'analyse est refusée sans la clé secrète.
