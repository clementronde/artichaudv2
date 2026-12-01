---
tags: [skill, prompt, integration, figma, outil, wordpress, shopify, webflow, wix]
maj: 2026-12-01
---

# Skill `/artichaud-maquette`

Une commande Claude Code qui transforme une maquette Figma en site **au pixel près**, dans la qualité du site [[Chez Sophie — site gîte]], **sur la plateforme du client** : WordPress, Shopify, Webflow, Wix Studio ou Next.js sur mesure. Elle demande d'abord la plateforme ([[Choisir la plateforme]]), puis : audit de la maquette avant tout code, construction selon les bonnes pratiques de la plateforme, comparaison chiffrée avec Figma, critique SEO, aperçu en ligne.

- Fichier du skill : `.claude/skills/artichaud-maquette/SKILL.md` (branche du vault `claude/serene-hopper-oo0762` du dépôt `artichaudv2`)
- Guides par plateforme (dans le même dossier) : `plateformes/wordpress.md`, `shopify.md`, `webflow-wix.md`, `nextjs.md`
- Boîte à outils : `template/` (socle Next.js), `template-wordpress/` (socle de thème bloc), `scripts/` (capture, comparaison, aperçu en ligne, WordPress local, contrôle de l'éditeur, instantané statique d'un WordPress)
- Bonnes pratiques sourcées : [[Intégration WordPress]], [[Intégration Shopify]], [[Intégration Webflow et Wix]]
- Savoir-faire : [[Compétences — intégration pixel perfect]]

## Utilisation

Dans une session Claude Code ouverte sur la branche du vault (`claude/serene-hopper-oo0762`), ou sur un dépôt où le dossier du skill a été copié :

```
/artichaud-maquette https://www.figma.com/design/XXXX/Landing?node-id=1-4 wordpress Gîte dans le Perche, client Sophie Martin, mots-clés : gîte avec piscine Perche, location vacances Orne. Polices jointes. Même style que le site du plombier.
```

Le lien Figma est obligatoire. La plateforme (`wordpress`, `shopify`, `webflow`, `wix`, `next`) est facultative : sans elle, le skill pose la question en premier, avec une ligne d'explication par choix. Tout le reste est en notes libres : client, métier, ville, mots-clés visés, ton, site de référence, fichiers joints (polices). Le skill crée le dossier du site (`<slug>/`, `<slug>-wp/`, `<slug>-shopify/`…) et sa fiche `AUDIT.md`.

| Plateforme | Ce que Claude livre | Ce qu'il faut fournir |
|---|---|---|
| WordPress | thème bloc complet, contenu de démonstration, aperçu en ligne, README de mise en ligne | rien pour l'aperçu ; un hébergement pour la mise en ligne |
| Shopify | thème Online Store 2.0 complet | une boutique (connecteur Shopify, ou accès CLI) ; sinon thème non comparé à Figma |
| Webflow, Wix | guide de montage, code d'animation, vérification du site publié | le montage dans l'éditeur (sauf connecteur), l'URL de test |
| Next.js | site complet, aperçu en ligne | rien ; Vercel ou un hébergement statique pour l'adresse publique |

> Dans un autre dépôt ou une autre branche : copier le dossier `.claude/skills/artichaud-maquette/` au même chemin (il contient sa boîte à outils). Le skill clone lui-même le vault pour lire ses notes :
> `git clone --branch claude/serene-hopper-oo0762 https://github.com/clementronde/artichaudv2.git artichaudv2-vault`.
> En local, `~/.claude/skills/artichaud-maquette/` le rend disponible dans tous les projets.

## Prompt équivalent (si la commande n'est pas disponible)

```
Intègre au pixel près la maquette <lien Figma> sur <WordPress | Shopify | Webflow | Wix | Next.js> en suivant
.claude/skills/artichaud-maquette/SKILL.md du dépôt clementronde/artichaudv2 et le guide plateformes/<plateforme>.md
(audit d'abord : polices, alignements, couleurs, animations, responsive, critique SEO et mots-clés ; puis
construction, comparaison chiffrée avec Figma, corrections, aperçu en ligne).
Notes : <client, métier, ville, mots-clés, polices…>
```

## Ce que le skill garantit

| Étape | Garantie |
|---|---|
| Audit | `AUDIT.md` : polices (source, licence, métriques), grille et alignements, couleurs, assets, animations par section, plan responsive, critique SEO et mots-clés ([[Audit de maquette]], [[Critique SEO d'un site vitrine]]) |
| Plateforme | Demandée en premier ; guide de construction et note de bonnes pratiques propres à la plateforme ([[Choisir la plateforme]]) |
| Construction | Projet autonome sur la plateforme, tokens de la maquette, polices auto-hébergées, images compressées, animations GSAP + Lenis ([[Animations de site vitrine]]), contenu modifiable par le client sans casser la mise en page (plateformes éditables), SEO de base (métadonnées, JSON-LD, sitemap) |
| Contrôle | Moins de 2 % de pixels différents par section à la largeur de la maquette, états animés comparés aux variantes Figma, responsive de 390 à 1920 px sans défilement horizontal ([[Comparaison pixel avec Figma]]), interface du client vérifiée (WordPress : aucun bloc invalide) |
| Livraison | Aperçu en ligne ([[Aperçu en ligne d'un site]]), commit et push, rapport avec écarts, corrections, SEO et points à fournir |
| Vault | Fiche projet dans `05-Projets/`, nouveaux pièges ajoutés à [[Compétences — intégration pixel perfect]] |

Liens : [[Compétences — intégration pixel perfect]] · [[Chez Sophie — site gîte]] · [[Choisir la plateforme]] · [[Skill video-maquette]]
