# Chez Sophie — version WordPress

Thème bloc WordPress sur mesure (WordPress 7.0 minimum, PHP 8.1 minimum), fidèle à la maquette Figma et au site Next.js `chezsophie/` : mêmes polices, mêmes couleurs, mêmes animations (GSAP + ScrollTrigger + SplitText, défilement doux Lenis).

```
chezsophie-wp/
├── theme/chezsophie/      le thème (c'est lui qu'on installe sur le WordPress du client)
│   ├── theme.json         couleurs, polices, tailles : les seuls choix proposés dans l'éditeur
│   ├── patterns/          les sections de la page (hero, intro, galerie, chapitres, activités, avis, blog, pied de page)
│   ├── templates/, parts/ gabarits (accueil, article, page, 404) et en-tête / pied de page
│   ├── inc/               réglages, chargement des fichiers, images, données structurées (SEO)
│   └── assets/            CSS, JS, polices, images, bibliothèques d'animation (servies par le site, pas de CDN)
├── setup/setup-content.php  crée le contenu de démonstration (photos, 3 articles, page d'accueil)
└── playground/blueprint.json  ouvre le site dans WordPress Playground (navigateur, sans serveur)
```

## Pages du site

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `/` | la maquette Figma, au pixel près |
| La Maison | `/la-maison/` | chiffres clés, séjour, chambres, extérieurs, ferme, bande de photos, équipements, infos pratiques |
| Les Activités | `/activites/` | trois univers (nature, terroir, patrimoine) avec leurs balades et adresses, la ferme voisine |
| Galerie | `/galerie/` | mosaïque de photos, filtres, agrandissement plein écran |
| Blog | `/blog/` | tous les articles, filtre par catégorie ; pages d'article avec « À lire aussi » |
| Réservation | `/reserver/` | calendrier des disponibilités, voyageurs, options, prix calculé en direct, coordonnées |
| Paiement | `/paiement/` | récapitulatif, acompte de 30 % ou totalité, conditions de vente, paiement sécurisé, confirmation (page non indexée) |
| Contact | `/contact/` | coordonnées, formulaire, accès en voiture, en train, à vélo |
| Mentions légales, CGV, CGU | `/mentions-legales/`, `/cgv/`, `/cgu/` | textes types, éléments entre crochets à compléter |

Les pages intérieures n'existent pas dans la maquette Figma (seule l'accueil y est dessinée) : elles reprennent ses
composants (panneaux de couleur, cartes, pastilles, typographie, animations).

## Réservation, paiement et contact

**Parcours** : page Réservation (dates, voyageurs, options, coordonnées) → page Paiement (récapitulatif, acompte de
30 % ou totalité, conditions de vente) → page de paiement sécurisée de Stripe (carte, Apple Pay, Google Pay) →
retour sur la page Paiement : « Votre séjour est réservé », e-mails de confirmation au voyageur et à la propriétaire.

- Calendrier : nuits déjà prises barrées, 2 nuits minimum ; prix en direct (290 € la nuit, 360 € en juillet-août,
  taxe de séjour). Tarifs, options, capacité, acompte (30 %) et échéance du solde (30 jours avant l'arrivée) :
  `chezsophie_booking_config()` dans `theme/chezsophie/inc/demandes.php`. Arrivée à moins de 30 jours : paiement
  en une fois.
- Le serveur revérifie tout avant de faire payer (dates encore libres, capacité, prix recalculé) et vérifie le
  paiement auprès de Stripe au retour (jamais d'après la seule adresse de retour). Une fois payée, la réservation
  bloque ses dates dans le calendrier.
- Chaque réservation apparaît dans l'administration, menu **Demandes** : « en attente de paiement », « confirmée »
  (avec montant payé et solde) ou « démonstration ». Les messages de contact y arrivent aussi, et par e-mail.
- Les coordonnées bancaires ne passent jamais par le site (saisies chez Stripe).
- **Stripe est obligatoire.** Sans clé, la page Paiement indique que le paiement en ligne n'est pas encore activé
  (avec le téléphone et l'e-mail de Sophie), aucune réservation ne peut être confirmée, et l'administration affiche
  un avertissement. Il n'y a pas de paiement simulé sur le site en ligne.
- **Mise en service** (Réglages → **Paiement (Stripe)**) : la cliente ouvre un compte Stripe (stripe.com, gratuit,
  environ 1,5 % + 0,25 € par paiement par carte européenne, à vérifier sur leur grille), puis :
  1. coller la clé secrète de test `sk_test_…` (vérifiée auprès de Stripe à l'enregistrement, jamais réaffichée) ;
  2. dans Stripe → Développeurs → Webhooks, ajouter l'adresse indiquée sur la page de réglages
     (`/wp-json/chezsophie/v1/stripe`), événements `checkout.session.completed` et
     `checkout.session.async_payment_succeeded`, puis coller le secret de signature `whsec_…` ;
  3. réserver avec la carte de test 4242 4242 4242 4242 et vérifier : réservation « confirmée », dates bloquées,
     deux e-mails ;
  4. remplacer par la clé `sk_live_…` et le secret du webhook réel.
  Les constantes `CHEZSOPHIE_STRIPE_SECRET` et `CHEZSOPHIE_STRIPE_WEBHOOK` de `wp-config.php` passent avant les réglages.
- Le webhook confirme la réservation même si le voyageur ferme l'onglet avant de revenir sur le site ; sa signature
  est vérifiée (HMAC SHA-256, 5 minutes de tolérance), et un événement reçu deux fois ne confirme qu'une fois.
- Testé avec une simulation de l'API Stripe (montants envoyés, vérification au retour, webhook signé, dates
  bloquées, pas de double confirmation), **pas encore avec un vrai compte Stripe** : étape 3 ci-dessus avant
  l'ouverture.
- Développement en local uniquement : `define( 'CHEZSOPHIE_PAYMENT_DEMO', true );` simule le paiement (étape carte
  de démonstration, réservation marquée « démonstration »). Jamais sur le site en ligne.
- **Pas encore fait** : rappel du solde par e-mail.
- **Pas fait** : synchronisation avec Airbnb / Booking / Gîtes de France (calendrier iCal), remboursement en ligne
  en cas d'annulation (à faire depuis le tableau de bord Stripe), chèques-vacances.
- Les nuits saisies à la main : option `chezsophie_booked` (liste de `[arrivée, départ]`) ; tant qu'elle est vide,
  des périodes de démonstration sont affichées. Installer une extension SMTP pour que les e-mails partent vraiment.
- Dans l'aperçu statique (lien de démonstration), la réservation et le paiement sont simulés, avec une mention
  « démonstration » sur la confirmation.

## Ce que le client peut modifier

- **Textes et photos de chaque section** depuis l'éditeur (Pages → Accueil). La mise en page est verrouillée : il change le contenu, pas la structure.
- **Articles de blog** (Articles → Ajouter) : les 3 plus récents s'affichent sur l'accueil, avec image, catégorie et temps de lecture.
- **Photos** dans la médiathèque : les tailles adaptées aux écrans sont générées automatiquement.
- **Titre et slogan** dans Réglages → Général.

Donner au client le rôle **Éditeur** (pas Administrateur) : il gère le contenu sans pouvoir casser le thème ni les extensions.

## Lancer le site en local

Prérequis : PHP 8.1 ou plus avec `pdo_sqlite`, `curl`, `unzip`.

```bash
bash .claude/skills/artichaud-maquette/scripts/wp-local.sh chezsophie-wp/theme/chezsophie /tmp/wp-chezsophie 8080
```

```bash
php chezsophie-wp/setup/setup-content.php /tmp/wp-chezsophie/wordpress http://127.0.0.1:8080
```

Puis ouvrir http://127.0.0.1:8080 (administration : `/wp-admin`, identifiant `admin`, mot de passe `admin-local-only`, local uniquement).

## Mettre le site en ligne

1. Hébergement : o2switch (offre unique, PHP 8.3, sauvegardes, SSL gratuit) ou équivalent français. Installer WordPress depuis le panneau de l'hébergeur. Pour un essai en ligne immédiat et gratuit, un site WordPress temporaire (ex. TasteWP, sans compte, quelques jours) suffit.
2. Thème : **Apparence → Thèmes → Ajouter → Téléverser** le fichier `playground/chezsophie.zip` (6 Mo, à refaire après chaque modification du thème : `python3 -I .claude/skills/artichaud-maquette/scripts/wp-theme-zip.py chezsophie-wp/theme/chezsophie chezsophie-wp/playground/chezsophie.zip`), puis **Activer**.
3. Contenu : un message propose aussitôt **« Créer le contenu du site »** (ou Apparence → **Contenu Chez Sophie**) : un clic crée les pages, les articles, les photos et les réglages (8 secondes en local). Sans interface : `php setup/setup-content.php /chemin/vers/wordpress https://chezsophie.fr` en SSH.
4. Paiement : **Réglages → Paiement (Stripe)** (voir plus haut).
5. Extensions conseillées : **SEOPress** (titres, descriptions, sitemap), une extension SMTP pour les e-mails (ex. FluentSMTP), et un formulaire si le client en veut un (ex. Fluent Forms). Pas de constructeur de page : le thème n'en a pas besoin.
6. Vérifier : Réglages → Permaliens sur « Titre de la publication », Google Search Console, et la fiche Google Business Profile du gîte.

## Points d'attention

- **Police PP Editorial Old** : la licence téléchargée est réservée à un usage personnel. Acheter la licence web (Pangram Pangram) avant la mise en ligne. Le dépôt GitHub étant public, les fichiers de police y sont visibles.
- **Coordonnées** (téléphone, e-mail, adresse) et données structurées LodgingBusiness : dans `patterns/footer.php`, `patterns/contact-formulaire.php` et `inc/seo.php`, à confirmer avec la cliente.
- **Contenus inventés pour la démonstration, à valider** : tarifs, options et caution ; noms et lits des chambres ; capacité (8 voyageurs) ; liste d'équipements ; conditions d'annulation et d'acompte ; adresses et balades de la page Activités ; textes des pages légales ; trois articles ajoutés (week-end, ferme, check-list).
- **Lien Playground** (WordPress complet dans le navigateur, administration comprise, connecté en administrateur) :
  le fichier `playground/blueprint.json` lit le thème sur la branche `main` ; il fonctionne une fois ce dossier
  fusionné dans `main`. Adresse : `https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/clementronde/artichaudv2/main/chezsophie-wp/playground/blueprint.json`.
  Le réseau y est activé pour que la clé Stripe puisse être vérifiée. Limites : c'est un WordPress temporaire (tout
  disparaît en fermant l'onglet), n'y mettre qu'une clé de **test** (les requêtes passent par le proxy réseau de
  Playground), et l'aller-retour vers la page de paiement Stripe n'y fonctionne pas (Stripe refuse de s'afficher
  dans le cadre de Playground, et le webhook ne peut pas l'atteindre) : l'essai complet se fait sur l'hébergement.
  Non testé depuis l'environnement de développement (site Playground inaccessible).
