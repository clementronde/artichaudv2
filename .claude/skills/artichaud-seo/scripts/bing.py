"""Bing Webmaster Tools pour la routine SEO Artichaud : lecture seule, sauf la commande submit.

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
  weekly <site> <url>                       impressions et clics d'une page par semaine (dater une chute)
  url <site> <url> [<url> ...]              dernière exploration par Bingbot, code HTTP, découverte
  crawl <site> [--days 90]                  exploration du site par jour (explorées, erreurs, robots, index)
  issues <site>                             URL en erreur pour Bingbot
  sitemaps <site>                           sitemaps déclarés à Bing (état, dernière lecture, nombre d'URL)
  quota <site>                              URL encore soumissibles aujourd'hui et ce mois-ci
  submit <site> <url> [<url> ...]           soumet des URL à Bing (SubmitUrlBatch). Action réelle :
                                            seulement avec l'accord explicite de l'utilisateur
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


def call(method, body=None, **params):
    # GET avec paramètres, ou POST JSON si body est donné (soumission d'URL)
    params['apikey'] = key()
    url = API + method + '?' + urllib.parse.urlencode(params)
    headers = {'Accept': 'application/json', 'User-Agent': 'artichaud-seo/1.0'}
    data = None
    if body is not None:
        data = json.dumps(body).encode('utf-8')
        headers['Content-Type'] = 'application/json; charset=utf-8'
    req = urllib.request.Request(url, data=data, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode('utf-8')).get('d')
    except urllib.error.HTTPError as e:  # le message ne contient pas la clé
        sys.exit(f"{method} : HTTP {e.code} {e.read().decode('utf-8', 'replace')[:300]}")


def when(v):
    # Dates au format « /Date(1316156400000-0700)/ »
    # (une date négative = « jamais », par ex. URL jamais explorée)
    m = re.search(r'\((-?\d+)', v or '')
    if not m or int(m.group(1)) <= 0:
        return None
    return datetime.fromtimestamp(int(m.group(1)) / 1000, tz=timezone.utc)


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


def cmd_weekly(a):
    # Impressions et clics d'une page semaine par semaine (pour dater une chute)
    weeks = defaultdict(lambda: [0, 0, 0.0])
    for r in call('GetPageQueryStats', siteUrl=a.site, page=a.url) or []:
        d = when(r.get('Date'))
        if d:
            monday = (d - timedelta(days=d.weekday())).date()
            imp = r.get('Impressions', 0) or 0
            weeks[monday][0] += imp
            weeks[monday][1] += r.get('Clicks', 0) or 0
            weeks[monday][2] += (r.get('AvgImpressionPosition', 0) or 0) * imp
    for wk in sorted(weeks):
        imp, cl, pw = weeks[wk]
        print(f"  semaine du {wk}  {imp:5} imp {cl:3} cl  position moyenne {pw / imp if imp else 0:5.1f}")


def cmd_sitemaps(a):
    # Sitemaps déclarés à Bing : état, dernière lecture, nombre d'URL
    for f in call('GetFeeds', siteUrl=a.site) or []:
        last = when(f.get('LastCrawled'))
        print(f"  {f.get('Url')}  état {f.get('Status')}  lu le {last.date() if last else '-'}  URL {f.get('UrlCount')}")


def cmd_issues(a):
    # URL en erreur pour Bingbot (code HTTP, problème, liens entrants)
    for i in call('GetCrawlIssues', siteUrl=a.site) or []:
        print(f"  {i.get('HttpCode')}  {i.get('Url')}  problème {i.get('Issues')}  liens entrants {i.get('InLinks')}")


def cmd_url(a):
    # Dernière exploration par Bingbot, code HTTP, date de découverte
    for url in a.urls:
        i = call('GetUrlInfo', siteUrl=a.site, url=url) or {}
        last, disc = when(i.get('LastCrawledDate')), when(i.get('DiscoveryDate'))
        print(f"  {url}\n    HTTP {i.get('HttpStatus')}  exploré le {last.date() if last else '-'}  "
              f"découvert le {disc.date() if disc else '-'}  taille {i.get('DocumentSize')}  liens entrants {i.get('AnchorCount')}")


def cmd_quota(a):
    q = call('GetUrlSubmissionQuota', siteUrl=a.site) or {}
    print(f"  URL soumissibles : {q.get('DailyQuota')} aujourd'hui, {q.get('MonthlyQuota')} ce mois-ci")


def cmd_submit(a):
    # Action réelle sur le compte Bing : seulement avec l'accord explicite de l'utilisateur
    call('SubmitUrlBatch', body={'siteUrl': a.site, 'urlList': a.urls})
    print(f"  {len(a.urls)} URL soumises à Bing :")
    for u in a.urls:
        print(f"    {u}")


def cmd_crawl(a):
    # Exploration du site par jour : pages explorées, erreurs, bloquées par robots.txt, pages dans l'index
    rows = sorted(call('GetCrawlStats', siteUrl=a.site) or [], key=lambda r: when(r.get('Date')) or datetime.min.replace(tzinfo=timezone.utc))
    since = datetime.now(timezone.utc) - timedelta(days=a.days)
    for r in rows:
        d = when(r.get('Date'))
        if d and d >= since:
            print(f"  {d.date()}  explorées {r.get('CrawledPages', 0):4}  erreurs {r.get('CrawlErrors', 0):3}  "
                  f"4xx {r.get('Code4xx', 0):3}  5xx {r.get('Code5xx', 0):3}  robots {r.get('BlockedByRobotsTxt', 0):3}  "
                  f"index {r.get('InIndex', 0):4}")


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = p.add_subparsers(dest='cmd', required=True)
s = sub.add_parser('weekly'); s.add_argument('site'); s.add_argument('url'); s.set_defaults(f=cmd_weekly)
s = sub.add_parser('url'); s.add_argument('site'); s.add_argument('urls', nargs='+'); s.set_defaults(f=cmd_url)
s = sub.add_parser('crawl'); s.add_argument('site'); s.add_argument('--days', type=int, default=90); s.set_defaults(f=cmd_crawl)
s = sub.add_parser('issues'); s.add_argument('site'); s.set_defaults(f=cmd_issues)
s = sub.add_parser('sitemaps'); s.add_argument('site'); s.set_defaults(f=cmd_sitemaps)
s = sub.add_parser('quota'); s.add_argument('site'); s.set_defaults(f=cmd_quota)
s = sub.add_parser('submit'); s.add_argument('site'); s.add_argument('urls', nargs='+'); s.set_defaults(f=cmd_submit)
sub.add_parser('sites').set_defaults(f=cmd_sites)
s = sub.add_parser('queries'); s.add_argument('site'); s.add_argument('--days', type=int, default=90)
s.add_argument('--top', type=int, default=40); s.set_defaults(f=cmd_queries)
s = sub.add_parser('page'); s.add_argument('site'); s.add_argument('url'); s.add_argument('out')
s.add_argument('--days', type=int, default=90); s.set_defaults(f=cmd_page)
a = p.parse_args()
a.f(a)
