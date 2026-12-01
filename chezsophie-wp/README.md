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

1. Hébergement : o2switch (offre unique, PHP 8.3, sauvegardes, SSL gratuit) ou équivalent français. Installer WordPress depuis le panneau de l'hébergeur.
2. Zipper le dossier `theme/chezsophie` et l'envoyer dans Apparence → Thèmes → Ajouter → Téléverser.
3. Créer le contenu : soit en lançant `setup/setup-content.php` sur le serveur (accès SSH : `php setup-content.php /chemin/vers/wordpress https://chezsophie.fr`), soit à la main (Pages → Ajouter « Accueil », insérer les compositions « Chez Sophie » dans l'ordre, puis Réglages → Lecture → page d'accueil statique).
4. Extensions conseillées : **SEOPress** (titres, descriptions, sitemap), une extension SMTP pour les e-mails (ex. FluentSMTP), et un formulaire si le client en veut un (ex. Fluent Forms). Pas de constructeur de page : le thème n'en a pas besoin.
5. Vérifier : Réglages → Permaliens sur « Titre de la publication », Google Search Console, et la fiche Google Business Profile du gîte.

## Points d'attention

- **Police PP Editorial Old** : la licence téléchargée est réservée à un usage personnel. Acheter la licence web (Pangram Pangram) avant la mise en ligne. Le dépôt GitHub étant public, les fichiers de police y sont visibles.
- **Coordonnées** (téléphone, e-mail, adresse) et données structurées LodgingBusiness : dans `patterns/footer.php` et `inc/seo.php`, à confirmer avec la cliente.
- **Lien Playground** : le fichier `playground/blueprint.json` lit le thème sur la branche `main`. Il fonctionne une fois ce dossier fusionné dans `main`, et n'a pas pu être testé depuis l'environnement de développement (site Playground inaccessible). Adresse : `https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/clementronde/artichaudv2/main/chezsophie-wp/playground/blueprint.json`.
