// Crawl SEO léger : lit le sitemap en ligne et contrôle les balises clés de chaque URL (Node 18+, aucune dépendance).
// Usage : node crawl.mjs https://exemple.fr sortie.json
// Signale : statut HTTP, title > 60 ou < 30 caractères, description absente ou hors 70-160, canonical différente,
// noindex, og:image absente ou icône, nombre de H1 ≠ 1, moins de 300 mots, pas de BreadcrumbList,
// moins de 3 liens entrants depuis le contenu (header, nav et footer exclus).
const SITE = (process.argv[2] || '').replace(/\/$/, '');
const out = process.argv[3] || 'crawl.json';
if (!SITE) { console.error('Usage : node crawl.mjs https://exemple.fr sortie.json'); process.exit(1); }
import { writeFileSync } from 'node:fs';

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const sitemap = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: m[1].match(/<loc>(.*?)<\/loc>/)?.[1],
  lastmod: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
}));

const pick = (html, re) => (html.match(re)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim();
const strip = (s) => s.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();

async function audit({ loc, lastmod }) {
  const res = await fetch(loc, { redirect: 'manual', headers: { 'user-agent': 'Mozilla/5.0 (compatible; seo-check)' } });
  const html = await res.text();
  const body = html.match(/<body[\s\S]*<\/body>/)?.[0] ?? '';
  const main = body.replace(/<header[\s\S]*?<\/header>/g, '').replace(/<footer[\s\S]*?<\/footer>/g, '').replace(/<nav[\s\S]*?<\/nav>/g, '');
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => strip(m[1]));
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => {
    try { const j = JSON.parse(m[1]); const arr = j['@graph'] ?? [j]; return arr.map((x) => [].concat(x['@type']).join('+')).join(','); } catch { return 'INVALID'; }
  });
  const links = [...main.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
  return {
    url: loc.replace(SITE, '') || '/',
    status: res.status,
    lastmod,
    title: pick(html, /<title>([\s\S]*?)<\/title>/),
    desc: pick(html, /<meta name="description" content="([^"]*)"/),
    canonical: ((c) => (c ? c.replace(SITE, '') || '/' : '(aucun)'))(pick(html, /<link rel="canonical" href="([^"]*)"/)),
    robots: pick(html, /<meta name="robots" content="([^"]*)"/),
    ogImage: pick(html, /<meta property="og:image" content="([^"]*)"/).replace(SITE, ''),
    ogW: pick(html, /<meta property="og:image:width" content="([^"]*)"/),
    h1: h1s,
    words: strip(main).split(' ').length,
    jsonld: ld,
    internalLinks: new Set(links).size,
    links: [...new Set(links)],
  };
}

const results = [];
const queue = [...sitemap];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const item = queue.shift();
    try { results.push(await audit(item)); } catch (e) { results.push({ url: item.loc, error: String(e) }); }
  }
}));
results.sort((a, b) => a.url.localeCompare(b.url));
writeFileSync(out, JSON.stringify(results, null, 2));

// Inlinks : combien de pages du sitemap pointent vers chaque URL
const inlinks = {};
for (const r of results) for (const l of r.links ?? []) inlinks[l.replace(/\/$/, '') || '/'] = (inlinks[l.replace(/\/$/, '') || '/'] ?? 0) + 1;

for (const r of results) {
  if (r.error) { console.log('ERR', r.url, r.error); continue; }
  const flags = [];
  if (r.status !== 200) flags.push(`HTTP ${r.status}`);
  if (r.title.length > 60) flags.push(`title ${r.title.length}c`);
  if (r.title.length < 30) flags.push(`title court ${r.title.length}c`);
  if (!r.desc) flags.push('desc absente'); else if (r.desc.length > 160 || r.desc.length < 70) flags.push(`desc ${r.desc.length}c`);
  if (r.canonical !== r.url) flags.push(`canonical=${r.canonical}`);
  if (r.robots && /noindex/.test(r.robots)) flags.push(`ROBOTS ${r.robots}`);
  if (!r.ogImage || /icon/.test(r.ogImage)) flags.push(`og:image=${r.ogImage || 'aucune'}`);
  if (r.h1.length !== 1) flags.push(`${r.h1.length} H1`);
  if (r.words < 300) flags.push(`${r.words} mots`);
  if (!r.jsonld.some((t) => /Breadcrumb/.test(t))) flags.push('pas de Breadcrumb');
  const inl = inlinks[r.url] ?? 0;
  if (inl < 3) flags.push(`${inl} liens entrants`);
  console.log(`${r.url} | lastmod ${r.lastmod?.slice(0, 10)} | ${r.words}m | LD: ${r.jsonld.join(' / ')}\n   title(${r.title.length}): ${r.title}\n   H1: ${r.h1.join(' || ').slice(0, 120)}\n   ⚠ ${flags.join(' ; ') || 'OK'}`);
}
