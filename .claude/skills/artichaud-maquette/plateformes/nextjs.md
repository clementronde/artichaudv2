# Next.js sur mesure

Pour : site maintenu par Artichaud, animations sans limite, coût d'hébergement quasi nul. Le client ne modifie pas
le contenu lui-même (sauf si on ajoute un CMS headless : Sanity, Payload…, hors socle).
Référence : `chezsophie/` (gîte) et `aquapure/` (plombier, branche du vault).

## Construire

1. `<slug>` = nom court du client en minuscules (`chezsophie`, `aquapure`). Copier `template/` vers `<slug>/`,
   remplacer les `__PLACEHOLDERS__` (nom, métadonnées, couleurs, polices), `npm install`.
2. Ajouter `<slug>` aux exclusions du site principal : `"exclude"` de `tsconfig.json` et `globalIgnores` de
   `eslint.config.mjs` à la racine (sinon le build du site Artichaud échoue).
3. Assets dans `<slug>/public/images/`, polices dans `<slug>/public/fonts/` chargées avec `next/font/local`
   (`declarations` d'`ascent-override` si les métriques le demandent).
4. **Tokens** : couleurs et polices dans `tailwind.config.ts`, avec les noms de la maquette.
5. **Sections** : un composant par section dans `src/components/`.
6. **Animations** : par attributs `data-*` gérés par `src/components/motion/ScrollAnimations.tsx` (liste en tête
   du fichier), plus des timelines dédiées dans les composants pour le hero et les sections épinglées. Lenis pour le
   défilement fluide.
7. **SEO** : `metadata` (title, description, Open Graph, `metadataBase`), JSON-LD dans le layout, `sitemap.ts` et
   `robots.ts`.

## Servir et vérifier

`npx next build`, puis `npx next start -p 3100` en arrière-plan (libérer le port avec `fuser -k 3100/tcp`), puis les
captures et comparaisons de l'étape 4 du skill sur `http://localhost:3100`.

## Mettre en ligne

Suivre `Aperçu en ligne d'un site` : export statique (`scripts/make-preview.sh`), publication en Artifact privé
(fichiers listés par `scripts/preview-files.py`), puis instructions Vercel (Root Directory = `<slug>`) pour une vraie
adresse publique. Vercel Hobby interdit l'usage commercial : plan Pro (20 $/siège/mois) ou hébergement statique
(o2switch, Netlify, Cloudflare Pages).
