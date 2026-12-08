"""Search Console en lecture seule, pour la routine SEO Artichaud.

Réutilise la connexion OAuth de mcp-gsc (jeton dans le dossier de config de mcp-gsc).
Lancer avec l'environnement du paquet, sans rien installer :

  set GSC_OAUTH_CLIENT_SECRETS_FILE=C:\\Users\\<vous>\\.config\\mcp-gsc\\client_secrets.json
  uvx --from mcp-search-console python -X utf8 gsc.py <commande> ...

Commandes :
  sites                                   propriétés accessibles
  pull <site> <sortie.json> [--end DATE]  3 derniers mois + 3 mois précédents (requête×page, page, requête)
  analyze <data.json> --brand REGEX [--groups groups.json] [--min N]
                                          pages, pages en perte, requêtes d'achat, proches de la page 1,
                                          CTR anormalement bas, requêtes émergentes, cannibalisation,
                                          groupes de requêtes (--min : impressions minimum, 30 par défaut)
  longtail <site> [--start DATE --end DATE --top N]
                                          requêtes de 5 mots ou plus (regex ^(\\S+\\s){4,}\\S+$)
  inspect <site> <url> [<url> ...]        état d'indexation (API URL Inspection, ~2 000/jour)
  page <site> <url> <sortie.csv> [--bing export.csv] [--start DATE --end DATE]
                                          requêtes d'UNE page (90 jours par défaut) ; avec --bing, fusion avec
                                          l'export Bing Webmaster Tools de la même page, source GSC / Bing / les deux

<site> s'écrit comme dans Search Console : sc-domain:exemple.fr ou https://www.exemple.fr/
Sous Git Bash, préfixer par MSYS_NO_PATHCONV=1 (sinon les chemins /page sont réécrits).
"""
import argparse, json, re, sys
from collections import defaultdict
from datetime import date, timedelta

# Intention d'achat pour une agence web / un artisan local (à compléter selon le client)
BUY = (r"agence|prix|tarif|co[uû]t|combien|devis|prestataire|freelance|cr[ée]ation|cr[ée]er|faire (un )?site|"
       r"refonte|clé en main|tout compris|abonnement|webdesign|branding|identit[ée] visuelle|logo|seo|"
       r"r[ée]f[ée]rencement|rapide|pas cher|meilleur|quel|choisir")


def service():
    import gsc_server  # fourni par le paquet mcp-search-console
    return gsc_server.get_gsc_service()


def query(svc, site, start, end, dims, regex=None, page=None):
    rows, start_row = [], 0
    while True:
        body = {'startDate': str(start), 'endDate': str(end), 'dimensions': dims, 'rowLimit': 25000,
                'startRow': start_row, 'dataState': 'all'}
        filters = []
        if regex:
            filters.append({'dimension': 'query', 'operator': 'includingRegex', 'expression': regex})
        if page:
            filters.append({'dimension': 'page', 'operator': 'equals', 'expression': page})
        if filters:
            body['dimensionFilterGroups'] = [{'filters': filters}]
        batch = svc.searchanalytics().query(siteUrl=site, body=body).execute().get('rows', [])
        rows += batch
        if len(batch) < 25000:
            return rows
        start_row += 25000


def short(url):
    # Chemin de la page ; garde « www. » devant pour repérer les URL non consolidées
    host = re.match(r'^https?://([^/]+)', url)
    path = re.sub(r'^https?://[^/]+', '', url) or '/'
    return ('www.' if host and host.group(1).startswith('www.') else '') + path


def cmd_sites(a):
    for s in service().sites().list().execute().get('siteEntry', []):
        print(s['siteUrl'], s['permissionLevel'])


def cmd_pull(a):
    end = date.fromisoformat(a.end) if a.end else date.today() - timedelta(days=2)
    start = end - timedelta(days=90)
    pstart, pend = start - timedelta(days=91), start - timedelta(days=1)
    svc = service()
    data = {
        'site': a.site, 'period': [str(start), str(end)], 'previous': [str(pstart), str(pend)],
        'query_page': query(svc, a.site, start, end, ['query', 'page']),
        'page': query(svc, a.site, start, end, ['page']),
        'page_prev': query(svc, a.site, pstart, pend, ['page']),
        'query': query(svc, a.site, start, end, ['query']),
        'query_prev': query(svc, a.site, pstart, pend, ['query']),
        'totals': query(svc, a.site, start, end, []),
        'totals_prev': query(svc, a.site, pstart, pend, []),
    }
    json.dump(data, open(a.out, 'w', encoding='utf-8'), ensure_ascii=False)
    print({k: len(v) for k, v in data.items() if isinstance(v, list)}, '→', a.out)


def cmd_analyze(a):
    d = json.load(open(a.data, encoding='utf-8'))
    brand = re.compile(a.brand, re.I)
    buy = re.compile(BUY, re.I)

    def line(r):
        return f"{r['impressions']:6.0f} imp {r['clicks']:3.0f} cl pos {r['position']:5.1f}"

    print(f"Période {d['period'][0]} → {d['period'][1]} (précédente {d['previous'][0]} → {d['previous'][1]})")
    for label, key in (('actuelle', 'totals'), ('précédente', 'totals_prev')):
        if d.get(key):
            t = d[key][0]
            print(f"  {label:11} {t['clicks']:.0f} clics, {t['impressions']:.0f} impressions, CTR {t['ctr']*100:.1f} %, position {t['position']:.1f}")

    prev = {r['keys'][0]: r for r in d['page_prev']}
    print('\n== Pages (par impressions)')
    for r in sorted(d['page'], key=lambda r: -r['impressions'])[:30]:
        p = prev.get(r['keys'][0])
        print(f"  {short(r['keys'][0])[:60]:60} {line(r)}  (avant : {p['impressions']:.0f} imp)" if p else f"  {short(r['keys'][0])[:60]:60} {line(r)}  (nouvelle)")

    print('\n== Pages qui perdent des clics')
    cur = {r['keys'][0]: r for r in d['page']}
    for u, p in prev.items():
        c = cur.get(u, {'clicks': 0, 'impressions': 0})
        if p['clicks'] > c['clicks']:
            print(f"  {short(u)[:60]:60} clics {p['clicks']:.0f}→{c['clicks']:.0f}, impressions {p['impressions']:.0f}→{c['impressions']:.0f}")

    pages_of = defaultdict(list)
    for r in d['query_page']:
        pages_of[r['keys'][0]].append((short(r['keys'][1]), r['impressions'], r['position']))
    nonbrand = [r for r in d['query'] if not brand.search(r['keys'][0])]
    buying = [r for r in nonbrand if buy.search(r['keys'][0])]
    print(f"\n== Requêtes d'achat hors marque : {len(buying)} requêtes, "
          f"{sum(r['impressions'] for r in buying):.0f} imp sur {sum(r['impressions'] for r in nonbrand):.0f} imp hors marque")
    for r in sorted(buying, key=lambda r: -r['impressions'])[:40]:
        pg = ', '.join(f"{p}({pos:.0f})" for p, _, pos in sorted(pages_of[r['keys'][0]], key=lambda x: -x[1])[:2])
        print(f"  {r['keys'][0][:50]:50} {line(r)} → {pg}")

    print('\n== Proches de la page 1 (position 7 à 25, 8 impressions ou plus)')
    near = [r for r in d['query_page'] if 7 <= r['position'] <= 25 and r['impressions'] >= 8]
    for r in sorted(near, key=lambda r: -r['impressions'])[:35]:
        print(f"  {r['keys'][0][:48]:48} {short(r['keys'][1])[:42]:42} {line(r)}")

    # CTR plancher selon la position (seuils repris de Illyism/seo-skills, skill google-search-console).
    # Sous le plancher : titre ou description à revoir, SAUF si un aperçu IA ou des annonces occupent le haut
    # de la page de résultats (la regarder avant de réécrire).
    floors = ((1.5, .14), (2.5, .07), (3.5, .045), (5.5, .025), (8, .012))
    print(f"\n== CTR anormalement bas (position 8 ou mieux, {a.min} impressions ou plus)")
    for r in sorted(d['query_page'], key=lambda r: -r['impressions']):
        if r['impressions'] < a.min or r['position'] > 8:
            continue
        floor = next(f for pmax, f in floors if r['position'] <= pmax)
        if r['ctr'] < floor:
            print(f"  {r['keys'][0][:48]:48} {short(r['keys'][1])[:42]:42} {line(r)} CTR {r['ctr']*100:.1f} % < {floor*100:.1f} %")

    if d.get('query_prev'):
        before = {r['keys'][0]: r['impressions'] for r in d['query_prev']}
        print(f"\n== Requêtes émergentes hors marque (nouvelles, ou x3, {a.min} impressions ou plus)")
        for r in sorted(nonbrand, key=lambda r: -r['impressions']):
            b = before.get(r['keys'][0], 0)
            if r['impressions'] >= a.min and r['impressions'] >= 3 * b:
                print(f"  {r['keys'][0][:50]:50} {line(r)}  (avant : {b:.0f} imp)")

    # Cannibalisation : au moins deux pages prennent chacune 15 % des impressions de la requête ou plus.
    # Ignorée si une page tient déjà la position 2,5 ou mieux.
    print(f"\n== Cannibalisation (plusieurs pages à 15 % des impressions ou plus, {a.min} impressions ou plus)")
    for q, pages in sorted(pages_of.items(), key=lambda kv: -sum(i for _, i, _ in kv[1])):
        tot = sum(i for _, i, _ in pages)
        shared = [x for x in pages if x[1] >= .15 * tot]
        if tot >= a.min and len(shared) > 1 and min(pos for _, _, pos in pages) > 2.5:
            print(f"  {q[:48]:48} " + ' | '.join(f"{p} ({i:.0f} imp, pos {pos:.0f})" for p, i, pos in sorted(shared, key=lambda x: -x[1])[:3]))

    if a.groups:
        print('\n== Groupes de requêtes')
        for name, rx in json.load(open(a.groups, encoding='utf-8')).items():
            rows = [r for r in nonbrand if re.search(rx, r['keys'][0], re.I)]
            imp = sum(r['impressions'] for r in rows)
            pos = sum(r['position'] * r['impressions'] for r in rows) / imp if imp else 0
            print(f"  {name:30} {len(rows):3} requêtes {imp:6.0f} imp {sum(r['clicks'] for r in rows):3.0f} clics position moyenne {pos:5.1f}")


def cmd_longtail(a):
    end = date.fromisoformat(a.end) if a.end else date.today() - timedelta(days=2)
    start = date.fromisoformat(a.start) if a.start else end - timedelta(days=90)
    rows = query(service(), a.site, start, end, ['query', 'page'], r'^(\S+\s){4,}\S+$')
    rows.sort(key=lambda r: -r['impressions'])
    print(f"{len(rows)} couples requête/page de 5 mots ou plus, {sum(r['impressions'] for r in rows):.0f} impressions")
    for r in rows[:a.top]:
        print(f"  {r['impressions']:5.0f} imp {r['clicks']:2.0f} cl pos {r['position']:5.1f}  {r['keys'][0][:70]:70} → {short(r['keys'][1])}")


def cmd_inspect(a):
    svc = service()
    for url in a.urls:
        try:
            st = svc.urlInspection().index().inspect(body={'inspectionUrl': url, 'siteUrl': a.site}).execute()['inspectionResult']['indexStatusResult']
            print(f"  {short(url)[:55]:55} {st.get('coverageState', '?'):40} dernier crawl {st.get('lastCrawlTime', '-')[:10]}")
        except Exception as e:  # quota, URL hors propriété…
            print(f"  {url} ERREUR {str(e)[:90]}")


def read_bing(path):
    """Export CSV de Bing Webmaster Tools (Performances de recherche, filtré sur la page).
    Colonnes reconnues par leur nom (anglais ou français) : requête/mot-clé, impressions, clics, position."""
    import csv
    text = open(path, encoding='utf-8-sig').read()
    dialect = csv.Sniffer().sniff(text.splitlines()[0], delimiters=',;\t')
    rows = list(csv.reader(text.splitlines(), dialect))
    head = [h.strip().lower() for h in rows[0]]

    def col(*names):
        return next((i for i, h in enumerate(head) if any(n in h for n in names)), None)

    qi, ii, ci, pi = col('query', 'keyword', 'requ', 'mot'), col('impression'), col('click', 'clic'), col('position')
    if qi is None or ii is None:
        sys.exit(f"Colonnes non reconnues dans {path} : {rows[0]}")

    def num(v):
        v = (v or '').replace(' ', '').replace(' ', '').replace('%', '').replace(',', '.')
        try:
            return float(v)
        except ValueError:
            return 0.0

    out = {}
    for r in rows[1:]:
        if len(r) > qi and r[qi].strip():
            out[r[qi].strip().lower()] = {'impressions': num(r[ii]), 'clicks': num(r[ci]) if ci is not None else 0,
                                          'position': num(r[pi]) if pi is not None else 0}
    return out


def cmd_page(a):
    import csv
    end = date.fromisoformat(a.end) if a.end else date.today() - timedelta(days=2)
    start = date.fromisoformat(a.start) if a.start else end - timedelta(days=90)
    gsc = {r['keys'][0].lower(): r for r in query(service(), a.site, start, end, ['query'], page=a.url)}
    bing = read_bing(a.bing) if a.bing else {}
    merged = []
    for q in set(gsc) | set(bing):
        g, b = gsc.get(q), bing.get(q)
        merged.append({
            'requete': q, 'source': 'les deux' if g and b else ('GSC' if g else 'Bing'),
            'gsc_impressions': g['impressions'] if g else 0, 'gsc_clics': g['clicks'] if g else 0,
            'gsc_position': round(g['position'], 1) if g else '',
            'bing_impressions': b['impressions'] if b else 0, 'bing_clics': b['clicks'] if b else 0,
            'bing_position': round(b['position'], 1) if b else '',
        })
    merged.sort(key=lambda r: -(r['gsc_impressions'] + r['bing_impressions']))
    with open(a.out, 'w', encoding='utf-8-sig', newline='') as f:  # « ; » : s'ouvre tel quel dans Excel en français
        w = csv.DictWriter(f, fieldnames=list(merged[0]) if merged else ['requete'], delimiter=';')
        w.writeheader()
        w.writerows(merged)
    print(f"{a.url} : {len(gsc)} requêtes GSC ({start} → {end}), {len(bing)} requêtes Bing → {a.out}")
    for r in merged[:40]:
        print(f"  {r['requete'][:55]:55} [{r['source']}] Google {r['gsc_impressions']:5.0f} imp pos {r['gsc_position'] or '-':>5}"
              + (f" | Bing {r['bing_impressions']:5.0f} imp pos {r['bing_position'] or '-':>5}" if bing else ''))


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = p.add_subparsers(dest='cmd', required=True)
sub.add_parser('sites').set_defaults(f=cmd_sites)
s = sub.add_parser('pull'); s.add_argument('site'); s.add_argument('out'); s.add_argument('--end'); s.set_defaults(f=cmd_pull)
s = sub.add_parser('analyze'); s.add_argument('data'); s.add_argument('--brand', required=True); s.add_argument('--groups'); s.add_argument('--min', type=int, default=30); s.set_defaults(f=cmd_analyze)
s = sub.add_parser('longtail'); s.add_argument('site'); s.add_argument('--start'); s.add_argument('--end'); s.add_argument('--top', type=int, default=40); s.set_defaults(f=cmd_longtail)
s = sub.add_parser('inspect'); s.add_argument('site'); s.add_argument('urls', nargs='+'); s.set_defaults(f=cmd_inspect)
s = sub.add_parser('page'); s.add_argument('site'); s.add_argument('url'); s.add_argument('out'); s.add_argument('--bing')
s.add_argument('--start'); s.add_argument('--end'); s.set_defaults(f=cmd_page)
a = p.parse_args()
a.f(a)
