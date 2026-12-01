/**
 * Contrôle d'un site WordPress local : le site (erreurs JS, fichiers manquants, menu mobile, débordement horizontal)
 * et l'éditeur (blocs valides, mode d'édition du client).
 *
 *   node wp-check.js <url-du-site> <id-de-la-page> <préfixe-css> [identifiant] [mot-de-passe]
 *   ex. node wp-check.js http://127.0.0.1:8080 22 cs
 *
 * Attendu : erreurs [], invalid [], modes contenant "contentOnly" (compositions verrouillées), overflow 0.
 * Un bloc « invalid » = HTML d'une composition qui ne correspond pas à ce que le bloc core produirait (classe oubliée
 * dans le commentaire JSON, balise ajoutée à la main…) : corriger la composition, pas l'éditeur.
 */
const { chromium } = require('playwright');
(async () => {
  const [base, pageId, P, user = 'admin', pass = 'admin-local-only'] = process.argv.slice(2);
  if (!base || !pageId || !P) { console.log('usage : node wp-check.js <url> <id-page> <préfixe-css> [identifiant] [mot-de-passe]'); process.exit(1); }
  const browser = await chromium.launch();
  const errors = [];
  const external = new Set(); // services tiers chargés par WordPress (Gravatar, wordpress.org…) : bloqués hors réseau, sans effet sur le site
  const host = new URL(base).host;
  const watch = (pg, label) => {
    pg.on('pageerror', (e) => errors.push(`${label} pageerror ${e.message}`));
    pg.on('console', (m) => m.type() === 'error' && !m.text().startsWith('Failed to load resource') && errors.push(`${label} console ${m.text()}`));
    pg.on('response', (r) => r.status() >= 400 && errors.push(`${label} ${r.status()} ${r.url()}`));
    pg.on('requestfailed', (r) => (new URL(r.url()).host === host ? errors.push(`${label} échec ${r.url()}`) : new URL(r.url()).host && external.add(new URL(r.url()).host)));
  };
  for (const width of [390, 1024, 1440, 1920]) {
    const p = await browser.newPage({ viewport: { width, height: 900 } });
    watch(p, `site ${width}`);
    await p.goto(base + '/', { waitUntil: 'networkidle' });
    await p.waitForTimeout(1500);
    const r = await p.evaluate((P) => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      burger: !!document.querySelector(`.${P}-burger`) && getComputedStyle(document.querySelector(`.${P}-burger`)).display !== 'none',
      h1: document.querySelectorAll('h1').length,
    }), P);
    console.log(`site ${width}px`, JSON.stringify(r));
    await p.close();
  }
  const e = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  watch(e, 'éditeur');
  await e.goto(base + '/wp-login.php');
  await e.fill('#user_login', user);
  await e.fill('#user_pass', pass);
  await Promise.all([e.waitForNavigation(), e.click('#wp-submit')]);
  await e.goto(`${base}/wp-admin/post.php?post=${pageId}&action=edit`, { waitUntil: 'networkidle' });
  await e.waitForFunction(() => window.wp && wp.data && wp.data.select('core/block-editor').getBlocks().length > 0, null, { timeout: 60000 });
  const ed = await e.evaluate(() => {
    const s = wp.data.select('core/block-editor');
    const all = [];
    const walk = (bs) => bs.forEach((b) => { all.push(b); walk(b.innerBlocks); });
    walk(s.getBlocks());
    return {
      blocks: all.length,
      invalid: all.filter((b) => !b.isValid).map((b) => `${b.name} ${b.attributes.className || ''}`.trim()),
      modes: [...new Set(all.map((b) => s.getBlockEditingMode(b.clientId)))],
    };
  });
  console.log('éditeur', JSON.stringify(ed));
  console.log('erreurs', JSON.stringify(errors.filter((x) => !x.includes('favicon'))));
  if (external.size) console.log('services tiers injoignables (sans effet sur le site)', JSON.stringify([...external]));
  await browser.close();
})();
