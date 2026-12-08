# Scripts `use_figma` pour dupliquer le modèle de charte

À coller dans `use_figma` (JavaScript de l'API des plugins Figma, `await` et `return` au premier niveau), en
remplaçant les valeurs entre `< >`. Règles : une page par appel (`setCurrentPageAsync` une seule fois), une tranche
d'une dizaine de diapos par appel pour les scripts qui modifient, toujours renvoyer les identifiants modifiés et
les erreurs.

> **État** : « Inventaire » a été lancé sur le modèle le 2026-12-08 (lecture seule, résultats dans la note du
> modèle). « Couleurs », « Polices », « Logos » et « Contrôle » n'ont pas encore servi sur une vraie charte :
> au premier passage, les lancer sur une seule diapo, regarder la capture, puis élargir. Corriger ce fichier
> après le premier passage.

## Inventaire (lecture seule, testé)

```js
const page = await figma.getNodeByIdAsync('<id de la page>');
await figma.setCurrentPageAsync(page);
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const slides = page.children.filter(c => c.type === 'FRAME' && /^\d+$/.test(c.name)).sort((a, b) => +a.name - +b.name);
const out = [];
for (const s of slides) {
  const found = [];
  s.findAll(n => {
    if (n.type === 'INSTANCE') return false;
    if (n.type === 'GROUP' && /^Group 1544\d$/.test(n.name) && !(n.parent.type === 'GROUP' && /^Group 1544/.test(n.parent.name)))
      found.push(`${n.name} ${Math.round(n.width)}x${Math.round(n.height)} in ${n.parent.name}`);
    if (n.type === 'VECTOR' && n.name === 'Vector' && n.parent.type !== 'GROUP' && n.width > 25 && n.height > 25)
      found.push(`Vector ${Math.round(n.width)}x${Math.round(n.height)} ${n.fills.map(f => f.type === 'SOLID' ? hex(f.color) : f.type)} in ${n.parent.name}`);
    return false;
  });
  if (found.length) out.push(`#${s.name}: ${found.join(' | ')}`);
}
return out.join('\n');
```

## Couleurs : rebrancher sur les variables locales

Créer d'abord la collection locale (étape 4 du skill) et noter les identifiants des variables. `Clair 15 %` est une
variable de couleur avec une opacité de 0,15.

```js
const PAGE = '<id de la page>';
const SLIDES = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];   // une tranche par appel
const PAR_NOM = { 'Violet': '<id Fond>', 'Violet clair': '<id Fond sommaire>', 'Rose': '<id Accent>',
  'Blanc': '<id Clair>', 'Blanc 15%': '<id Clair 15 %>', 'Noir': '<id Quatrième>' };
const PAR_HEX = { '#30041B': '<id Fond>', '#390520': '<id Fond sommaire>', '#410625': '<id Fond formats>',
  '#F70046': '<id Accent>', '#F7F7F7': '<id Clair>', '#F2F2F2': '<id Clair>', '#FFFFFF': '<id Clair>',
  '#191919': '<id Quatrième>', '#121111': '<id Quatrième>', '#181818': '<id Quatrième>' };

const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const page = await figma.getNodeByIdAsync(PAGE);
await figma.setCurrentPageAsync(page);
const vars = {}, remoteName = {};
const getVar = async id => vars[id] || (vars[id] = await figma.variables.getVariableByIdAsync(id));
const cible = async p => {
  if (p.type !== 'SOLID') return null;
  const b = p.boundVariables && p.boundVariables.color;
  if (b) {
    if (!(b.id in remoteName)) { const v = await figma.variables.getVariableByIdAsync(b.id); remoteName[b.id] = v && v.remote ? v.name : null; }
    return PAR_NOM[remoteName[b.id]] ? getVar(PAR_NOM[remoteName[b.id]]) : null;
  }
  return PAR_HEX[hex(p.color)] ? getVar(PAR_HEX[hex(p.color)]) : null;
};
const remap = async paints => {
  let changed = false; const out = [];
  for (const p of paints) { const v = await cible(p); if (v) { out.push(figma.variables.setBoundVariableForPaint(p, 'color', v)); changed = true; } else out.push(p); }
  return changed ? out : null;
};
const inInstance = (n, root) => { for (let p = n.parent; p && p !== root; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };
const loaded = new Set();
const load = async f => { const k = f.family + '|' + f.style; if (!loaded.has(k)) { await figma.loadFontAsync(f); loaded.add(k); } };
let changed = 0; const errors = [];
for (const name of SLIDES) {
  const s = page.findChild(c => c.type === 'FRAME' && c.name === name);
  if (!s) { errors.push('diapo absente ' + name); continue; }
  for (const node of [s, ...s.findAll(n => !inInstance(n, s))]) {
    try {
      if (node.type === 'TEXT') for (const f of node.getRangeAllFontNames(0, node.characters.length)) await load(f);
      for (const key of ['fills', 'strokes']) {
        if (!(key in node)) continue;
        if (node.type === 'TEXT' && key === 'fills' && node.fills === figma.mixed) {
          for (const seg of node.getStyledTextSegments(['fills'])) { const r = await remap(seg.fills); if (r) { node.setRangeFills(seg.start, seg.end, r); changed++; } }
          continue;
        }
        if (!Array.isArray(node[key]) || !node[key].length) continue;
        const r = await remap(node[key]);
        if (r) { node[key] = r; changed++; }
      }
    } catch (e) { errors.push(`${node.id} ${e.message}`); }
  }
}
return { slides: SLIDES, changed, errors: errors.slice(0, 20) };
```

Les calques à l'intérieur des instances (sommaire) sont laissés de côté : relancer le même traitement sur le
composant « Sommaire logotype » (ses 9 variantes), une fois. Le dégradé (diapo 24) et l'anneau du ratio (25) se
refont à la main (étape 7).

## Polices : remplacer par rôle

```js
const PAGE = '<id de la page>';
const SLIDES = ['26', '27', '28', '29', '30', '31', '32', '33'];
// Graisses exactes, vérifiées avec listAvailableFontsAsync
const TITRES = { family: '<police des titres>', style: '<graisse>' };
const SOUS_TITRES = { family: '<police des sous-titres>', style: '<graisse>' };
const TEXTE = { Light: { family: '<police du texte>', style: '<Light>' }, Regular: { family: '<police du texte>', style: '<Regular>' },
  Medium: { family: '<police du texte>', style: '<Medium>' }, SemiBold: { family: '<police du texte>', style: '<SemiBold>' },
  'Semi Bold': { family: '<police du texte>', style: '<SemiBold>' }, Bold: { family: '<police du texte>', style: '<Bold>' } };
const MODELE = ['DM Sans', 'Inter'];          // Montserrat, Roboto, Poppins : exemples Factory et LinkedIn, à part
const ROLE_DIAPO = { '27': TITRES, '28': TITRES, '29': SOUS_TITRES, '30': SOUS_TITRES };   // 31-32 : texte courant

const choisir = (slide, t, f, size) => {
  if (!MODELE.includes(f.family)) return null;
  if (slide === '33') { if (/^Titres/.test(t.characters)) return TITRES; if (/^Sous titre/.test(t.characters)) return SOUS_TITRES; }
  if (ROLE_DIAPO[slide] && size >= 40) return ROLE_DIAPO[slide];
  if (size >= 100) return TITRES;                        // titres d'intercalaire, spécimens
  return TEXTE[f.style] || TEXTE.Regular;               // interface, descriptions, texte courant
};
const page = await figma.getNodeByIdAsync(PAGE);
await figma.setCurrentPageAsync(page);
const loaded = new Set();
const load = async f => { const k = f.family + '|' + f.style; if (!loaded.has(k)) { await figma.loadFontAsync(f); loaded.add(k); } };
const inInstance = (n, root) => { for (let p = n.parent; p && p !== root; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };
let changed = 0; const errors = [], ids = [];
for (const name of SLIDES) {
  const s = page.findChild(c => c.type === 'FRAME' && c.name === name);
  for (const t of s.findAllWithCriteria({ types: ['TEXT'] }).filter(t => !inInstance(t, s))) {
    try {
      const segs = t.getStyledTextSegments(['fontName', 'fontSize']);
      for (const seg of segs) await load(seg.fontName);
      for (const seg of segs) { const nf = choisir(name, t, seg.fontName, seg.fontSize); if (nf) { await load(nf); t.setRangeFontName(seg.start, seg.end, nf); changed++; } }
      ids.push(t.id);
    } catch (e) { errors.push(`${t.id} ${e.message}`); }
  }
}
return { changed, texts: ids.length, errors: errors.slice(0, 20) };
```

## Logos : remplacer les copies par des instances

```js
const PAGE = '<id de la page>';
const SLIDES = ['1', '3', '4', '5', '6', '7', '8', '67'];   // puis 9, 10, 11, 15-19, 36, 54 ; la 12 se refait à part
const VARIANTE = { 'Group 15442': '<id Primaire>', 'Group 15443': '<id Secondaire>', 'Vector': '<id Monogramme>' };
const ROLE = { '#F7F7F7': '<id Clair>', '#30041B': '<id Fond>', '#F70046': '<id Accent>' };

const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const page = await figma.getNodeByIdAsync(PAGE);
await figma.setCurrentPageAsync(page);
const created = [], removed = [], errors = [];
for (const name of SLIDES) {
  const s = page.findChild(c => c.type === 'FRAME' && c.name === name);
  const olds = s.findAll(n => n.type !== 'INSTANCE' && (
    (n.type === 'GROUP' && /^Group 1544[23]$/.test(n.name) && !(n.parent.type === 'GROUP' && /^Group 1544/.test(n.parent.name))) ||
    (n.type === 'VECTOR' && n.name === 'Vector' && n.parent.type !== 'GROUP' && n.width > 25 && n.height > 25 && +name >= 15 && +name <= 19)));
  for (const old of olds) {
    try {
      const comp = await figma.getNodeByIdAsync(VARIANTE[old.name]);
      const vec = old.type === 'GROUP' ? old.findOne(n => n.type === 'VECTOR' && n.fills.length) : old;
      const couleur = vec && vec.fills[0] && vec.fills[0].type === 'SOLID' ? hex(vec.fills[0].color) : '#F7F7F7';
      const v = await figma.variables.getVariableByIdAsync(ROLE[couleur] || ROLE['#F7F7F7']);
      const inst = comp.createInstance();
      // même surface que l'ancien logo, sans sortir du panneau (marge 8 %)
      let k = Math.sqrt((old.width * old.height) / (comp.width * comp.height));
      const parent = old.parent;
      k = Math.min(k, (parent.width * 0.84) / comp.width, (parent.height * 0.84) / comp.height);
      inst.resize(comp.width * k, comp.height * k);
      parent.insertChild(parent.children.indexOf(old), inst);
      if (!('layoutMode' in parent) || parent.layoutMode === 'NONE') {
        inst.x = old.x + old.width / 2 - inst.width / 2;
        inst.y = old.y + old.height / 2 - inst.height / 2;
      }
      for (const n of inst.findAll(n => n.type === 'VECTOR' || n.type === 'BOOLEAN_OPERATION'))
        n.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }, 'color', v)];
      created.push(inst.id); removed.push(old.id); old.remove();
    } catch (e) { errors.push(`${name} ${old.id} ${e.message}`); }
  }
}
return { created, removed, errors };
```

Prérequis : dans le composant « Logotypes », les vecteurs ont des contraintes `SCALE` (sinon l'instance
redimensionnée garde des vecteurs à la taille d'origine).

## Contrôle avant de livrer (lecture seule)

```js
const page = await figma.getNodeByIdAsync('<id de la page>');
await figma.setCurrentPageAsync(page);
const BANNIS = /factory|facto|kcal|lorem|dm sans|tfaw|saint-ouen|il existe 2 versions/i;
const POLICES = ['<police des titres>', '<police des sous-titres>', '<police du texte>'];
const r = { textes: [], polices: {}, liaisonsModele: 0, composantsEtrangers: {}, debordements: [] };
for (const t of page.findAllWithCriteria({ types: ['TEXT'] })) {
  const s = (() => { let p = t; while (p.parent && p.parent.type !== 'PAGE') p = p.parent; return p.name; })();
  if (BANNIS.test(t.characters)) r.textes.push(`${s}: ${t.characters.slice(0, 50)}`);
  for (const f of t.getRangeAllFontNames(0, t.characters.length)) if (!POLICES.includes(f.family) && s !== '54') r.polices[`${f.family} ${f.style}`] = s;
  const a = t.absoluteBoundingBox, b = t.parent.absoluteBoundingBox;
  if (a && b && t.parent.type !== 'PAGE' && (a.x < b.x - 1 || a.y < b.y - 1 || a.x + a.width > b.x + b.width + 1 || a.y + a.height > b.y + b.height + 1))
    r.debordements.push(`${s}: ${t.characters.slice(0, 30)}`);
}
page.findAll(n => { for (const k of ['fills', 'strokes']) if (k in n && Array.isArray(n[k])) for (const p of n[k]) if (p.boundVariables && p.boundVariables.color) r._ids = (r._ids || new Set()).add(p.boundVariables.color.id); return false; });
for (const id of r._ids || []) { const v = await figma.variables.getVariableByIdAsync(id); if (!v || v.remote) r.liaisonsModele++; }
delete r._ids;
for (const i of page.findAllWithCriteria({ types: ['INSTANCE'] })) { const mc = await i.getMainComponentAsync(); if (mc && mc.remote) r.composantsEtrangers[mc.name] = (r.composantsEtrangers[mc.name] || 0) + 1; }
r.textes = r.textes.slice(0, 40); r.debordements = r.debordements.slice(0, 40);
return r;
```

`liaisonsModele` compte les variables distantes encore utilisées (doit être 0). Les composants distants de la page
LinkedIn (`Icon`) peuvent rester ; aucun composant Factory ne doit rester.
