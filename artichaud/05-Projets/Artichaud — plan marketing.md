# Artichaud — plan marketing

Analyse, le 15/12/2026, d'un plan marketing en anglais collé dans la conversation : cible idéale, positionnement,
messages, canaux classés, feuille de route sur 30 jours. Le plan a été confronté au site et aux données.

## Déjà en place (environ la moitié de la feuille de route sur 30 jours)

- Trois offres à prix fixe : artisan, restaurant, site en 7 jours (1 500 € le site, 2 000 € avec l'identité).
- Suivi des conversions : balise Google avec Consent Mode v2, événements `contact_click`, `select_formule`,
  `simulator_quote` et `analyse_site`. Conversions Google Ads (formulaire de landing, clic WhatsApp) avec
  conversions améliorées (`src/lib/googleAds.ts`).
- Diagnostic gratuit : appel découverte de 30 minutes et outil d'analyse gratuite de site.
- Pages SEO artisan et restaurant (landings et guides), article sur le prix d'un site, maillage vers les offres.
- Pages d'atterrissage publicitaires `/offre/*` (en noindex) : le test Google Ads proposé existe déjà.
- Avis clients sur l'accueil ; une fiche Google Maps existe, mais avec l'adresse de Boulogne (J01 de l'audit).

## Erreurs du plan

- **Budget de la cible** : le plan dit 2 000 à 15 000 € par projet. Les offres réelles coûtent 1 500 et 2 000 €,
  plus 350 €/mois en option pour la visibilité.
- **Réseaux sociaux** : le plan vend « marque, site, réseaux, SEO ». Le studio ne vend pas de gestion des réseaux,
  seulement des visuels pour les réseaux dans les packs d'identité. Ne pas promettre ce qui n'est pas vendu.
- **Références** : seule Caisse d'Épargne Île-de-France (identité du podcast Génération Impact) est un nom connu.
  Rockstar est un collectif musical rock, pas une grande marque.
- **Variantes par ville des pages artisan et restaurant** : refusé. Risque de pages satellites, et règle du
  studio : pas de page d'info ville (voir [[Site Artichaud — SEO]]).
- **SEO local « [ville] »** : impossible tant que l'adresse diffère selon les sources (J01).
- **Objectifs à 30 jours** : 8 à 10 appels pour 50 messages suppose qu'un contact sur 5 ou 6 réserve un appel.
  C'est très optimiste pour de la prospection à froid.

## À reprendre

- Études de cas « problème, démarche, résultat » sur 3 projets réels. Cela règle aussi les pages projets trop
  minces non indexées (J02). Il faut des résultats chiffrés fournis par le studio, jamais inventés.
- Prospection appuyée sur l'outil d'analyse gratuite : liste de commerces locaux au site faible, message avec 2 ou 3
  constats précis. En B2B, l'e-mail de prospection est permis sans accord préalable si le message concerne
  l'activité du destinataire, avec l'identité de l'expéditeur et un moyen de refuser.
- Publications LinkedIn des fondateurs : avant/après, conseils courts.
- Partenaires : experts-comptables, CCI, CMA, espaces de coworking.
- Annuaires avec avis : Sortlist, La Fabrique du Net, Malt (J05).
- Mesurer les demandes par canal : la question « Comment nous avez-vous connus ? » dans les formulaires est un
  préalable.

Liens : [[Site Artichaud — SEO]] · [[Compétences — SEO]]
