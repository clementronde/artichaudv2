# Fuego — site vitrine du restaurant

Landing page Next.js (App Router) + Tailwind, intégrée au pixel près depuis la maquette Figma
`DPvM3zfAeTVthBIsYijxQr` (cadre `152:630` « Landing_Restaurant », 1512 px) avec la commande `/artichaud-maquette`.
Audit de la maquette : `AUDIT.md`.

## Lancer

```bash
cd fuego
npm install
npm run dev
```

## Mettre en ligne (gratuit : Cloudflare Pages)

Hébergement gratuit, usage commercial autorisé, HTTPS automatique. Aperçu client sur un sous-domaine du studio
(`fuego.artichaud-studio.fr`), puis le domaine du client quand il l'a acheté.

1. Cloudflare → Workers & Pages → Créer → Pages → Connecter à Git → dépôt `artichaudv2`.
2. Réglages du build :
   - branche de production : `main` (ou la branche de travail tant qu'elle n'est pas fusionnée) ;
   - préréglage : aucun ; dossier racine : `fuego` ;
   - commande de build : `npm run preview:static` ; dossier de sortie : `out` ;
   - variables : `NODE_VERSION` = `22`, `NEXT_PUBLIC_SITE_URL` = l'adresse publique (ex. `https://fuego.artichaud-studio.fr`).
3. Projet → Domaines personnalisés → ajouter `fuego.artichaud-studio.fr`, puis créer chez le gestionnaire DNS du domaine
   l'enregistrement CNAME indiqué (`fuego` → `<projet>.pages.dev`).
4. Chaque push sur la branche de production republie le site.

Autre hébergeur Next.js (Vercel, Netlify) : dossier racine `fuego`, variable `NEXT_PUBLIC_SITE_URL`. L'offre gratuite de Vercel
est réservée à un usage personnel non commercial.

## Aperçu statique

`npm run preview:static` → export autonome dans `out/` (voir le vault : « Aperçu en ligne d'un site »).

## Animations

Attributs `data-*` gérés par `src/components/motion/ScrollAnimations.tsx` (liste en tête du fichier), timelines
dédiées dans `Hero.tsx` (ouverture), `Privatisation.tsx` (pile de polaroïds 01/03) et `Actualites.tsx` (carrousel en
boucle). Défilement fluide Lenis synchronisé à GSAP. Tout est désactivé si l'utilisateur a demandé à réduire les
animations.

## Pages

| Route | Fichier | Contenu |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Accueil (maquette Figma, au pixel près) |
| `/la-carte` | `src/app/la-carte/page.tsx` | Carte par rubriques (`src/lib/carte.ts`), formules |
| `/l-esprit-fuego` | `src/app/l-esprit-fuego/page.tsx` | Histoire, trois piliers, citation, engagements |
| `/privatisation` | `src/app/privatisation/page.tsx` | Formats, inclus, demande de devis, FAQ |
| `/reservation` | `src/app/reservation/page.tsx` | Réservation de table en 4 étapes (`src/components/Booking.tsx`) |
| `/contact` | `src/app/contact/page.tsx` | Coordonnées, horaires, formulaire |

Les pages intérieures reprennent la DA de l'accueil (en-tête `PageHero`, grille 459 / 925, filets, boutons, animations
`data-*`). Dans l'export statique, les liens deviennent relatifs (`src/lib/routes.ts`).

**Démonstration, à brancher avant la mise en production** : la réservation (disponibilités simulées, rien n'est envoyé →
TheFork, Zenchef…), les formulaires de contact et de privatisation (récapitulatif + e-mail prérempli → Formspree, Resend…).

## Contenu à fournir

- Adresse exacte (la « rue de la Reine » n'est pas confirmée dans le 11e), domaine, e-mail et téléphone définitifs.
- Vrais avis clients (les trois avis sont en lorem ipsum).
- Carte complète (page ou PDF) pour « Voir le menu », outil de réservation (TheFork, Zenchef…).
- Articles du blog (trois fois le même titre dans la maquette), pages Privatisation, liens Instagram et Facebook.
- Carte réelle (intitulés, prix, formules) à la place de la carte d'exemple de `src/lib/carte.ts`.
- Textes de l'esprit Fuego et de la privatisation (capacités, tarifs, acompte, FAQ) rédigés pour la démonstration.
- Mentions légales.
