---
tags: [projet, integration, chezsophie, a-reproduire]
client: Chez Sophie (gîte, Belforêt-en-Perche)
statut: livré (aperçu)
maj: 2026-12-02
---

# Chez Sophie — site gîte

Site vitrine d'un gîte de charme, intégré au pixel près depuis la maquette Figma « Landing » (page 🏠 Gîte, cadre 1512 × 7345). Premier projet mené avec la méthode qui est devenue [[Skill artichaud-maquette]].

- Code : dossier `chezsophie/` (Next.js) et `chezsophie-wp/` (WordPress) du dépôt `artichaudv2` (branche `claude/zealous-bell-6oha5v`, puis `main`)
- Maquette : `figma.com/design/DPvM3zfAeTVthBIsYijxQr/Landing?node-id=1-4`
- Architecture reprise du site AquaPure (projet Next autonome, GSAP + Lenis, animations par attributs `data-*`)

## Charte

- Polices : PP Editorial Old (Ultralight, Ultralight Italic, Regular, Italic — fichiers fournis, licence **personnelle uniquement**) ; Google Sans Flex (graisses 200 à 700 + taille optique).
- Couleurs : crème `#fff9f0`, framboise `#25040f`, rose `#f580a0`, vert `#b2a837`, sapin `#202304`, jaune `#fadf99`, bleu `#bfe2fd`, marron `#210e02`.
- Grille : marges 60/61 px, écart de 152 px entre sections, colonnes de 613 px.

## Sections et animations

| Section | Animation retenue |
|---|---|
| Hero | rideau framboise + logo, photo qui se dézoome, titre ligne par ligne, flèche en boucle |
| Accroche | texte qui se colore mot à mot au scroll |
| Galerie | carrousel en boucle, accélère avec la vitesse de scroll |
| La Maison / Les Extérieurs / La Ferme | section épinglée, rideau : photo puis panneau qui recouvrent le chapitre précédent |
| Activités | titre fixe, cartes qui s'empilent (celles du dessous reculent), branche fleurie qui pousse puis s'efface |
| Avis | bande de cartes qui glisse, fleur en parallaxe, icônes qui surgissent |
| Blog | photos dévoilées de bas en haut, zoom et soulignement au survol |
| Footer | paysage en parallaxe, fleurs qui se balancent, logo dévoilé |

## Comparaison avec Figma (1512 px)

Hero 0,75 % · accroche 0,89 % · galerie 0,35 % · chapitres 1,2 à 1,8 % · activités 0,60 % · avis 0,73 % · blog 1,5 % · footer 0,37 %.

## Retours client (dans l'ordre)

1. « Le titre doit rester fixe et les cartes défiler » (Activités) → titre `sticky`, branche fleurie qui l'accompagne puis s'efface.
2. « Je ne vois pas le texte du premier point au-dessus de Les Extérieurs » → le texte de La Maison ne disparaît plus en fondu, il est recouvert par le panneau suivant.
3. « Les cartes s'empilent » → d'abord compris pour les chapitres 01/02/03 (erreur), puis appliqué aux cartes d'activités ; chapitres remis en rideau.
4. Bouton du hero : fond blanc, texte et pastille en vert.

## Version WordPress (décembre 2026)

Le même site en **thème bloc WordPress 7.1** sur mesure (`chezsophie-wp/`), pour que la cliente modifie elle-même
textes, photos et articles. Méthode devenue la branche WordPress de [[Skill artichaud-maquette]] ; bonnes pratiques :
[[Intégration WordPress]].

- Une composition verrouillée par section (blocs core, `metadata.patternName` → `contentOnly`), design system dans
  `theme.json` (palette et polices fermées), CSS et JS du thème, mêmes animations que la version Next (classes
  `anim-*` au lieu d'attributs `data-*`).
- Photos importées dans la médiathèque par `setup/setup-content.php` (srcset automatique, remplaçables), 3 articles de
  blog réels, données structurées `LodgingBusiness`.
- Écarts avec Figma à 1512 px : hero 1,37 % (bouton blanc demandé) · accroche 0,89 % · galerie 0,33 % · activités
  0,60 % · avis 0,73 % · blog 2,67 % (vrai contenu : « 2min », coquille « campagne » corrigée) · footer 0,35 % ·
  chapitres épinglés 1,87 / 1,24 / 1,45 %.
- Éditeur : 111 blocs, aucun invalide. Aucun défilement horizontal de 390 à 1920 px.
- Aperçu privé (instantané statique du WordPress local) : https://claude.ai/artifact/TaqEAX6jcpBAWCq5FoM5CR
- Mise en ligne prévue : o2switch, SEOPress, extension SMTP, cliente en rôle Éditeur. Lien Playground à tester une
  fois le dossier sur `main`.

## Pages intérieures (2 décembre 2026)

Demande : « décliner les pages La Maison, activités, galerie, blog, réservation (sans aller jusqu'au bout) et
contact, pour mettre le site en ligne et le montrer à un client comme un site complet ». La maquette Figma ne
contient que l'accueil : les pages reprennent ses composants (panneaux de couleur des chapitres, cartes, pastilles,
serif fine + italique, boutons à pastille, fleurs qui se balancent).

| Page | Construction |
|---|---|
| La Maison | en-tête panneau framboise + photo, chiffres clés, 4 rangées photo/texte (séjour, chambres, extérieurs, ferme), bande de photos, équipements sur fond sable, 3 cartes infos pratiques |
| Les Activités | en-tête sapin, 3 univers : carte de couleur fixe + liste d'adresses avec étiquettes, panneau « la ferme voisine » |
| Galerie | en-tête marron, mosaïque 9 photos, filtres, visionneuse plein écran (clavier, flèches) |
| Blog | bandeau violet, filtre par catégorie, 6 articles (3 ajoutés), page d'article avec « À lire aussi » |
| Réservation | bandeau framboise, calendrier 2 mois (nuits prises barrées, 2 nuits min.), voyageurs, options, récapitulatif et prix en direct, demande enregistrée dans l'admin (« Demandes ») + e-mail ; 3 étapes, FAQ |
| Contact | bandeau sapin, coordonnées, formulaire, accès voiture/train/vélo |
| Légales | mentions légales, CGV, CGU : textes types à compléter |

- Vérifié : 450 blocs sans erreur dans l'éditeur, aucune erreur JS ni fichier manquant, pas de défilement
  horizontal de 390 à 1440 px, prix identique côté navigateur et serveur (924,90 € sur un séjour test), dates
  déjà prises refusées par le serveur. Accueil inchangé par rapport à Figma.
- Aperçu statique mis à jour (même lien), formulaires en mode démonstration.
- Pas fait (volontairement) : synchronisation iCal (Airbnb, Gîtes de France).

### Retours sur les pages intérieures

1. Commentaire sur l'aperçu : « Descendre le bouton en dessous des blocs » (infos pratiques de La Maison) → les
   cartes restaient 70 px trop bas après leur animation d'entrée (transition CSS du survol contre GSAP) et
   chevauchaient le bouton. Corrigé pour toutes les cartes du site.
2. « Quand je réserve le séjour il faut une page de paiement » → page `/paiement/` : récapitulatif, acompte de
   30 % ou totalité (paiement en une fois si l'arrivée est à moins de 30 jours), acceptation des CGV, paiement
   sur Stripe Checkout (carte, Apple Pay, Google Pay ; aucune donnée bancaire sur le site), retour vérifié auprès
   de Stripe, réservation confirmée, dates bloquées, e-mails au voyageur et à la propriétaire. Sans clé Stripe et
   dans l'aperçu : paiement simulé, signalé « démonstration ». Testé avec une simulation de l'API Stripe, pas
   encore avec un vrai compte ; webhook `checkout.session.completed` à ajouter avant l'ouverture.
3. « Je ne vois pas en ligne le règlement Stripe » + « ça slide vers le bas » → étape carte de démonstration aux
   couleurs du site (carte de test, champs désactivés) ; pages qui se rouvraient au milieu après retour arrière ou
   rechargement (ScrollTrigger remettait la restauration du défilement) corrigées ; en-tête illisible sous les
   bandeaux courts corrigé.
4. « À chaque clic vers la prochaine étape le scroll doit aller à l'endroit de l'action » + « on doit
   obligatoirement mettre Stripe » → défilement automatique vers la zone d'action (calendrier, voyageurs, champ
   oublié, choix du montant, carte, confirmation) ; Stripe obligatoire (plus de simulation en ligne), page
   Réglages → Paiement (Stripe) avec vérification de la clé, webhook signé. Reste : un vrai compte Stripe de test
   pour l'essai final, et un hébergement pour que le client voie la vraie page Stripe (l'aperçu statique ne peut
   pas appeler Stripe).
5. Lien Playground qui plante (dépôt de 370 Mo chargé dans le navigateur) → thème servi en zip ; puis « je le
   voulais en live » → bouton Apparence → Contenu Chez Sophie → « Créer le contenu du site » : zip téléversé chez
   un hébergeur (ou TasteWP pour un essai), activé, un clic (8 s), puis Réglages → Paiement (Stripe). Parcours
   testé sur un WordPress neuf ; pas encore sur un vrai hébergement ni avec un vrai compte Stripe.
- À valider avec la cliente : tarifs, options, caution, chambres, capacité, équipements, conditions d'annulation,
  adresses de la page Activités, textes légaux.

## Bilan

- Ce qui a marché : audit avant code, comparaison chiffrée section par section, aperçu en ligne publié dès la première version.
- À corriger la prochaine fois : demander à quelle section s'applique un effet quand plusieurs sections ont des cartes ; acheter la licence web des polices avant de committer dans un dépôt public ; **demander la plateforme dès le départ** (le site a été refait en WordPress après coup).
- Contenus à fournir par le client : témoignages (lorem ipsum), textes des cartes Activités (identiques), articles du blog, liens réseaux sociaux et pages légales.

Liens : [[Compétences — intégration pixel perfect]] · [[Skill artichaud-maquette]] · [[AquaPure — vidéo maquette]]
