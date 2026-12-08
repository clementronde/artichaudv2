"""Bing Webmaster Tools en lecture seule, pour la routine SEO Artichaud.

Clé API : Bing Webmaster Tools → Paramètres → Accès API → Clé API. Une clé par utilisateur, valable pour tous ses
sites. Ne jamais la coller dans le chat ni dans un dépôt : la ranger dans
  %USERPROFILE%\\.config\\bing-webmaster\\api_key.txt   (ou la variable d'environnement BING_WEBMASTER_API_KEY)
Le script ne l'affiche jamais.

API JSON (https://ssl.bing.com/webmaster/api.svc/json/<Méthode>). Les anciennes API SOAP et POX sont retirées
depuis le 31/08/2026 ; la clé et les méthodes JSON restent les mêmes.

Commandes (Python 3 sans dépendance : python -I -X utf8 bing.py …) :
  sites                                     sites du compte et état de vérification
  queries <site> [--days 90] [--top 40]     requêtes du site (agrégées sur la période)
  page <site> <url> <sortie.csv> [--days 90]
                                            requêtes d'une page ; le CSV se fusionne avec Search Console :
                                            gsc.py page <site GSC> <url> sortie.csv --bing <sortie.csv>
<site> s'écrit comme dans Bing Webmaster Tools : https://exemple.fr/

Le rapport AI Performance (citations dans Copilot) n'a pas d'API connue à ce jour : le lire dans l'interface.
"""
import argparse, csv, json, os, re, sys, urllib.parse, urllib.request
from collections import defaultdict
from datetime import datetime, timedelta, timezone

API = 'https://ssl.bing.com/webmaster/api.svc/json/'


def key():
    k = os.environ.get('BING_WEBMASTER_API_KEY')
    path = os.path.join(os.path.expanduser('~'), '.config', 'bing-webmaster', 'api_key.txt')
    if not k and os.path.exists(path):
        k = open(path, encoding='utf-8-sig').read().strip()
    if not k:
        sys.exit(f"Clé API introuvable : la ranger dans {path} (voir l'aide du script).")
    return k


def call(method, **params):
    params['apikey'] = key()
    url = API + method + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'Accept': 'application/json', 'User-Agent': 'artichaud-seo/1.0'})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode('utf-8')).get('d')
    except urllib.error.HTTPError as e:  # le message ne contient pas la clé
        sys.exit(f"{method} : HTTP {e.code} {e.read().decode('utf-8', 'replace')[:300]}")


def when(v):
    # Dates au format « /Date(1316156400000-0700)/ »
    m = re.search(r'\((-?\d+)', v or '')
    return datetime.fromtimestamp(int(m.group(1)) / 1000, tz=timezone.utc) if m else None


def aggregate(rows, days):
    since = datetime.now(timezone.utc) - timedelta(days=days)
    agg = defaultdict(lambda: {'impressions': 0, 'clics': 0, 'pos_x_imp': 0.0})
    for r in rows or []:
        d = when(r.get('Date'))
        if d and d < since:
            continue
        a = agg[r['Query'].strip().lower()]
        imp = r.get('Impressions', 0) or 0
        a['impressions'] += imp
        a['clics'] += r.get('Clicks', 0) or 0
        a['pos_x_imp'] += (r.get('AvgImpressionPosition', 0) or 0) * imp
    out = []
    for q, a in agg.items():
        pos = a['pos_x_imp'] / a['impressions'] if a['impressions'] else 0
        out.append({'requete': q, 'impressions': a['impressions'], 'clics': a['clics'], 'position': round(pos, 1)})
    return sorted(out, key=lambda r: -r['impressions'])


def cmd_sites(a):
    for s in call('GetUserSites') or []:
        print(s.get('Url'), 'vérifié' if s.get('IsVerified') else 'NON vérifié')


def cmd_queries(a):
    rows = aggregate(call('GetQueryStats', siteUrl=a.site), a.days)
    print(f"{len(rows)} requêtes Bing sur {a.days} jours, {sum(r['impressions'] for r in rows)} impressions")
    for r in rows[:a.top]:
        print(f"  {r['requete'][:60]:60} {r['impressions']:6} imp {r['clics']:4} cl pos {r['position']:5}")


def cmd_page(a):
    rows = aggregate(call('GetPageQueryStats', siteUrl=a.site, page=a.url), a.days)
    with open(a.out, 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, fieldnames=['requete', 'impressions', 'clics', 'position'], delimiter=';')
        w.writeheader()
        w.writerows(rows)
    print(f"{a.url} : {len(rows)} requêtes Bing sur {a.days} jours → {a.out}")
    for r in rows[:30]:
        print(f"  {r['requete'][:60]:60} {r['impressions']:6} imp {r['clics']:4} cl pos {r['position']:5}")


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = p.add_subparsers(dest='cmd', required=True)
sub.add_parser('sites').set_defaults(f=cmd_sites)
s = sub.add_parser('queries'); s.add_argument('site'); s.add_argument('--days', type=int, default=90)
s.add_argument('--top', type=int, default=40); s.set_defaults(f=cmd_queries)
s = sub.add_parser('page'); s.add_argument('site'); s.add_argument('url'); s.add_argument('out')
s.add_argument('--days', type=int, default=90); s.set_defaults(f=cmd_page)
a = p.parse_args()
a.f(a)
