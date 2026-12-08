# Scripts `use_figma` pour dupliquer le modèle de charte

À coller dans `use_figma` (JavaScript de l'API des plugins Figma, `await` et `return` au premier niveau), en
remplaçant les valeurs entre `< >`. Règles : une page par appel (`setCurrentPageAsync` une seule fois), une tranche
d'une dizaine de diapos par appel pour les scripts qui modifient, toujours renvoyer les identifiants modifiés et
les erreurs.

> **État** : tous les scripts ont servi sur la charte Chez Sophie (2026-12-08) et ont été corrigés après coup.
> Rappels : les identifiants de variables s'écrivent `'VariableID:27:1002'` (sans le préfixe : `null`) ; relier une
> peinture donne à la peinture l'opacité de la variable ; et relier une peinture à la variable qu'elle a déjà ne
> rafraîchit pas sa couleur. Toujours passer comme base la valeur de la variable, puis lancer « Réparer les couleurs ».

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

Créer d'abord la collection locale (étape 4 du skill) et noter les identifiants des variables, avec leur préfixe
(`'VariableID:…'`). `Clair 15 %` est une variable de couleur dont l'alpha vaut 0,15 : c'est l'alpha de la variable
qui fixe l'opacité de la peinture reliée, pas l'opacité de la peinture.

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
// base = valeur de la variable (sinon la couleur affichée peut rester l'ancienne) ;
// une peinture semi-transparente qui n'est pas un trait à 15 % reste en dur, avec son opacité
const remap = async paints => {
  let changed = false; const out = [];
  for (const p of paints) {
    const v = await cible(p);
    if (!v) { out.push(p); continue; }
    const val = Object.values(v.valuesByMode)[0];
    if ((p.opacity ?? 1) < 0.99 && Math.abs((p.opacity ?? 1) - (val.a ?? 1)) > 0.02) {
      const q = Object.assign({}, p, { color: { r: val.r, g: val.g, b: val.b } }); delete q.boundVariables; out.push(q);
    } else {
      const base = Object.assign({}, p, { color: { r: val.r, g: val.g, b: val.b } }); delete base.boundVariables;
      out.push(figma.variables.setBoundVariableForPaint(base, 'color', v));
    }
    changed = true;
  }
  return changed ? out : null;
};
const TOUT = false;   // 1re passe : false (hors instances) ; dernière passe : true (surcharges du sommaire comprises)
const inInstance = (n, root) => { if (TOUT) return false; for (let p = n.parent; p && p !== root; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };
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

Les calques à l'intérieur des instances (sommaire) sont laissés de côté à la première passe : relancer le même
traitement sur le composant « Sommaire logotype » (ses 9 variantes), puis une dernière fois sur toutes les diapos
avec `TOUT = true`, car les instances gardent des couleurs du modèle en surcharge (187 sur Chez Sophie). Le dégradé
(diapo 24) et l'anneau du ratio (25) se refont à la main (étape 7). Les textes clairs posés sur l'accent clair
(jaune, crème) passent ensuite dans la couleur du fond, à la main, en vérifiant l'opacité du calque qui est
dessous (un rectangle à 6 % n'est pas un fond clair).

## Réparer les couleurs reliées restées fausses (à lancer après chaque passe)

```js
const page = await figma.getNodeByIdAsync('<id de la page>');
await figma.setCurrentPageAsync(page);
const same = (a, b) => Math.abs(a.r - b.r) < 0.003 && Math.abs(a.g - b.g) < 0.003 && Math.abs(a.b - b.b) < 0.003;
const cache = {}; const getV = async id => (id in cache) ? cache[id] : (cache[id] = await figma.variables.getVariableByIdAsync(id));
const loaded = new Set();
const load = async t => { for (const f of t.getRangeAllFontNames(0, t.characters.length)) { const k = f.family + '|' + f.style; if (!loaded.has(k)) { await figma.loadFontAsync(f); loaded.add(k); } } };
const fix = async paints => {
  let ch = false; const out = [];
  for (const p of paints) {
    const b = p.type === 'SOLID' && p.boundVariables && p.boundVariables.color;
    const v = b && await getV(b.id);
    if (v && !v.remote) { const val = Object.values(v.valuesByMode)[0];
      if (!same(p.color, val)) { const base = Object.assign({}, p, { color: { r: val.r, g: val.g, b: val.b }, opacity: val.a ?? 1 }); delete base.boundVariables; out.push(figma.variables.setBoundVariableForPaint(base, 'color', v)); ch = true; continue; } }
    out.push(p);
  }
  return ch ? out : null;
};
let n = 0;
for (const node of page.findAll(() => true)) for (const k of ['fills', 'strokes']) {
  if (!(k in node) || !Array.isArray(node[k]) || !node[k].length) continue;
  const r = await fix(node[k]); if (r) { if (node.type === 'TEXT') await load(node); node[k] = r; n++; }
}
return { réparés: n };
```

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
      const val = Object.values(v.valuesByMode)[0];   // base = valeur de la variable (voir « État »)
      for (const n of inst.findAll(n => n.type === 'VECTOR' || n.type === 'BOOLEAN_OPERATION'))
        n.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: val.r, g: val.g, b: val.b } }, 'color', v)];
      created.push(inst.id); removed.push(old.id); old.remove();
    } catch (e) { errors.push(`${name} ${old.id} ${e.message}`); }
  }
}
return { created, removed, errors };
```

Prérequis : dans le composant « Logotypes », les vecteurs ont des contraintes `SCALE` (sinon l'instance
redimensionnée garde des vecteurs à la taille d'origine). Pour agrandir une instance déjà posée : `inst.rescale(k)`.

## Sommaire : textes qui passent à la ligne ou se décalent

À lancer après le changement de police (une police plus large fait passer les rubriques à la ligne) :

```js
const page = await figma.getNodeByIdAsync('<id de la page>');
await figma.setCurrentPageAsync(page);
const loaded = new Set();
const load = async t => { for (const f of t.getRangeAllFontNames(0, t.characters.length)) { const k = f.family + '|' + f.style; if (!loaded.has(k)) { await figma.loadFontAsync(f); loaded.add(k); } } };
const set = page.findOne(n => n.type === 'COMPONENT_SET' && n.name === 'Sommaire logotype');
const roots = [set, ...page.findAllWithCriteria({ types: ['INSTANCE'] }).filter(i => i.name === 'Sommaire logotype')];
let n = 0;
for (const r of roots) {
  for (const f of r.findAll(x => x.type === 'FRAME' && x.layoutMode === 'VERTICAL')) { if (f.layoutSizingHorizontal === 'FIXED') f.layoutSizingHorizontal = 'HUG'; if (f.layoutSizingVertical === 'FIXED') f.layoutSizingVertical = 'HUG'; }
  for (const t of r.findAllWithCriteria({ types: ['TEXT'] })) {
    if (!t.parent.layoutMode || t.parent.layoutMode === 'NONE') continue;
    await load(t); t.layoutSizingHorizontal = 'HUG'; t.textAutoResize = 'WIDTH_AND_HEIGHT'; n++;
  }
}
return { textes: n };
```

Les instances surchargent la taille des textes : il faut passer sur chaque instance, pas seulement sur le
composant. Résultat attendu : toutes les rubriques alignées à gauche, sur une ligne, comme dans le modèle.

## Images et logo coupé

```js
// Photo d'une autre page du fichier : charger la page d'abord, sinon getImageByHash renvoie null
const pagePhotos = await figma.getNodeByIdAsync('<id de la page des photos>');
await pagePhotos.loadAsync();
cadre.fills = [{ type: 'IMAGE', imageHash: '<hash>', scaleMode: 'FILL' }];
// Noir et blanc (diapo 46)
cadre.fills = [{ type: 'IMAGE', imageHash: '<hash>', scaleMode: 'FILL', filters: { saturation: -1 } }];
// Interdit « réorganiser » : couper le vecteur du logo par sous-ensembles de chemins
const v = logoDetache.findOne(n => n.type === 'VECTOR');
const symbole = v.clone(); symbole.vectorPaths = v.vectorPaths.slice(10);   // chemins du symbole
v.vectorPaths = v.vectorPaths.slice(0, 10);                                  // chemins du nom
symbole.x += 260;                                                            // puis le déplacer
// Miroir : relativeTransform avec une échelle -1 sur x
const [[a, b, tx], [c, d, ty]] = n.relativeTransform;
n.relativeTransform = [[-a, b, tx + a * n.width], [-c, d, ty + c * n.width]];   // reste à la même place
```

Les indices des chemins dépendent du logo : les lister d'abord (`v.vectorPaths.length`, taille de chaque
`data`) et vérifier sur une capture.

## Contrôle avant de livrer (lecture seule)

```js
const page = await figma.getNodeByIdAsync('<id de la page>');
await figma.setCurrentPageAsync(page);
const BANNIS = /factory|facto|kcal|killcal|lorem|dm sans|tfaw|saint-ouen|il existe 2 versions/i;
const POLICES = ['<police des titres>', '<police des sous-titres>', '<police du texte>'];
const slideOf = n => { let p = n; while (p.parent && p.parent.type !== 'PAGE') p = p.parent; return p.name; };
const r = { textes: [], polices: {}, liaisonsModele: {}, composantsEtrangers: {}, debordements: [], titresAPasser: 0, cachees: [] };
for (const t of page.findAllWithCriteria({ types: ['TEXT'] })) {
  const s = slideOf(t);
  if (t.name.startsWith('Titre · ')) r.titresAPasser++;          // titres en police d'attente
  if (BANNIS.test(t.characters)) r.textes.push(`${s}: ${t.characters.slice(0, 50)}`);
  for (const f of t.getRangeAllFontNames(0, t.characters.length)) if (!POLICES.includes(f.family) && s !== '54') r.polices[`${f.family} ${f.style}`] = s;
  if (!t.visible) continue;
  const a = t.absoluteBoundingBox, b = t.parent.absoluteBoundingBox;
  if (a && b && t.parent.type !== 'PAGE' && (a.x < b.x - 1 || a.y < b.y - 1 || a.x + a.width > b.x + b.width + 1 || a.y + a.height > b.y + b.height + 1))
    r.debordements.push(`${s}: ${t.characters.slice(0, 30)}`);
}
// liaisons à la bibliothèque du modèle, instances et segments de texte compris
const ids = new Map();
const add = (id, s) => { if (!ids.has(id)) ids.set(id, new Set()); ids.get(id).add(s); };
for (const n of page.findAll(() => true)) for (const k of ['fills', 'strokes']) {
  if (!(k in n)) continue;
  if (n.type === 'TEXT' && k === 'fills' && n.fills === figma.mixed) { for (const seg of n.getStyledTextSegments(['fills'])) for (const p of seg.fills) if (p.boundVariables && p.boundVariables.color) add(p.boundVariables.color.id, slideOf(n)); continue; }
  if (Array.isArray(n[k])) for (const p of n[k]) if (p.boundVariables && p.boundVariables.color) add(p.boundVariables.color.id, slideOf(n));
}
for (const [id, set] of ids) { const v = await figma.variables.getVariableByIdAsync(id); if (!v || v.remote) r.liaisonsModele[(v && v.name) || id] = [...set].join(','); }
for (const i of page.findAllWithCriteria({ types: ['INSTANCE'] })) { const mc = await i.getMainComponentAsync(); if (mc && mc.remote) r.composantsEtrangers[mc.name] = slideOf(i); }
for (const f of page.children) if (!f.visible) r.cachees.push(f.name);
r.textes = r.textes.slice(0, 40); r.debordements = r.debordements.slice(0, 40);
return r;
```

Tout doit être vide, sauf : `composantsEtrangers` peut garder `Icon` (interface LinkedIn, diapo 54) et
`titresAPasser` compte les titres en police d'attente. `liaisonsModele` donne, pour chaque variable distante encore
utilisée, les diapos où elle reste : relancer « Couleurs » avec `TOUT = true` sur ces diapos, puis « Réparer les
couleurs ». Un débordement dans le sommaire se règle avec le script « Sommaire ».
