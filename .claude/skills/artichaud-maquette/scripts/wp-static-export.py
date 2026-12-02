#!/usr/bin/env python3
"""Instantané statique d'un site WordPress local, publiable en Artifact (aperçu sans serveur PHP).

    python3 -I wp-static-export.py <url-du-site> <dossier-apercu> [titre] [nombre-max-de-pages] [/page/,/autre/]

Parcourt le site à partir de l'accueil (pages internes seulement, ni administration, ni API, ni flux),
télécharge les fichiers utilisés (CSS, JS, polices, images et leurs variantes srcset), puis réécrit toutes les
adresses en chemins relatifs. Produit <dossier-apercu>/site/ (une page = <chemin>/index.html) et la page d'entrée
<dossier-apercu>/index.html qui redirige vers site/index.html. Ensuite : preview-files.py, puis publication.
C'est un instantané du rendu public : l'administration WordPress n'y est pas (voir le lien Playground pour ça).
Chaque page reçoit window.artichaudStaticPreview = true : les scripts du thème peuvent ainsi simuler l'envoi
des formulaires (aucun serveur ne répond derrière l'aperçu).
"""
import os
import re
import sys
import urllib.parse
import urllib.request
from html.parser import HTMLParser

if len(sys.argv) < 3:
    sys.exit(__doc__)
BASE = sys.argv[1].rstrip("/")
OUT = os.path.abspath(sys.argv[2])
TITLE = sys.argv[3] if len(sys.argv) > 3 else "Aperçu"
MAX_PAGES = int(sys.argv[4]) if len(sys.argv) > 4 else 40
SITE = os.path.join(OUT, "site")
HOST = urllib.parse.urlsplit(BASE).netloc
SKIP = ("/wp-admin", "/wp-login", "/wp-json", "/feed", "/comments", "/xmlrpc", "/wp-sitemap", "/?", "/author/")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "artichaud-static-export"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read(), r.headers.get_content_type()


def norm(url, ref):
    u = urllib.parse.urljoin(ref, url.strip())
    p = urllib.parse.urlsplit(u)
    if p.netloc != HOST or p.scheme not in ("http", "https"):
        return None
    return p


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.pages, self.assets = set(), set()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href"):
            self.pages.add(a["href"])
        for k in ("src", "data-src", "poster"):
            if a.get(k):
                self.assets.add(a[k])
        for k in ("srcset", "data-srcset", "imagesrcset"):
            if a.get(k):
                self.assets.update(part.strip().split(" ")[0] for part in a[k].split(",") if part.strip())
        if tag == "link" and a.get("href") and (a.get("rel") or "").split()[0:1] and set((a.get("rel") or "").split()) & {"stylesheet", "preload", "icon", "apple-touch-icon", "modulepreload"}:
            self.assets.add(a["href"])


CSS_URL = re.compile(r"url\(\s*['\"]?([^'\")]+)['\"]?\s*\)")
# Pages qu'aucun lien n'atteint (ex. /paiement/, ouverte par un script) : 5e argument, séparées par des virgules
EXTRA = [p if p.endswith("/") else p + "/" for p in (sys.argv[5].split(",") if len(sys.argv) > 5 else []) if p]
pages, assets, queue = {}, set(), ["/"] + EXTRA
while queue and len(pages) < MAX_PAGES:
    path = queue.pop(0)
    if path in pages:
        continue
    try:
        body, ctype = fetch(BASE + path)
    except Exception as e:  # noqa: BLE001
        print("page ignorée", path, e)
        continue
    if ctype != "text/html":
        continue
    html = body.decode("utf-8")
    pages[path] = html
    parser = Links()
    parser.feed(html)
    for href in parser.pages:
        p = norm(href, BASE + path)
        if p and not p.path.startswith(SKIP) and not re.search(r"\.(xml|php|jpg|png|svg|pdf|zip)$", p.path) and not p.query:
            pg = p.path if p.path.endswith("/") else p.path + "/"
            if pg not in pages and pg not in queue:
                queue.append(pg)
    for src in parser.assets | set(CSS_URL.findall(html)):
        p = norm(src, BASE + path)
        if p:
            assets.add(p.path)

done = set()
todo = list(assets)
while todo:
    apath = todo.pop()
    if apath in done or not apath or apath.endswith("/"):
        continue
    done.add(apath)
    try:
        body, ctype = fetch(BASE + apath)
    except Exception as e:  # noqa: BLE001
        print("fichier ignoré", apath, e)
        continue
    dest = os.path.join(SITE, apath.lstrip("/"))
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if apath.endswith(".css"):
        css = body.decode("utf-8")
        for ref in CSS_URL.findall(css):
            p = norm(ref, BASE + apath)
            if p and p.path not in done:
                todo.append(p.path)
        # chemins relatifs au fichier CSS
        depth = apath.lstrip("/").count("/")
        prefix = "../" * depth
        css = css.replace(BASE + "/", prefix).replace("url(/", "url(" + prefix)
        body = css.encode("utf-8")
    if apath.endswith(".js"):
        js = body.decode("utf-8")
        # Le publieur refuse le caractère U+FFFD littéral : on l'échappe (identique en JS)
        body = js.replace("�", "\\uFFFD").encode("utf-8")
    open(dest, "wb").write(body)

esc_base = BASE.replace("/", "\\/")
for path, html in pages.items():
    depth = path.strip("/").count("/") + (1 if path.strip("/") else 0)
    prefix = "./" if depth == 0 else "../" * depth

    def page_link(m):
        target = m.group(2)
        frag = ""
        if "#" in target:
            target, frag = target.split("#", 1)
            frag = "#" + frag
        t = target if target.endswith("/") else target + "/"
        if t in pages:
            rel = (prefix + t.lstrip("/") + "index.html").replace("./index.html", "./index.html")
            return f'{m.group(1)}="{rel}{frag}"'
        return m.group(0)

    html = re.sub(r'(href)="' + re.escape(BASE) + r'(/[^"]*)"', lambda m: page_link(m) if not m.group(2).startswith("/wp-") else f'{m.group(1)}="{prefix}{m.group(2).lstrip("/")}"', html)
    html = html.replace(BASE + "/", prefix).replace(esc_base + "\\/", prefix.replace("/", "\\/"))
    html = re.sub(r'((?:src|href|srcset|content)=["\'][^"\']*?)\?ver=[^"\'\s,]*', r"\1", html)
    html = re.sub(r"(wp-content/[^\"'\s,)]+?)\?ver=[^\"'\s,)]*", r"\1", html)
    # Rien de dynamique côté serveur dans l'aperçu : on retire la prélecture spéculative et les liens d'API
    html = re.sub(r'<script type="speculationrules">.*?</script>', "", html, flags=re.S)
    html = re.sub(r'<link rel="(?:https://api\.w\.org/|alternate|EditURI|shortlink|pingback)"[^>]*>\s*', "", html)
    # Repère pour les scripts du thème : pas de serveur derrière l'aperçu (formulaires en mode démonstration)
    html = re.sub(r"(<head[^>]*>)", r"\1<script>window.artichaudStaticPreview=true</script>", html, count=1)
    dest = os.path.join(SITE, path.strip("/"), "index.html")
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    open(dest, "w", encoding="utf-8").write(html)

entry = f"""<title>{TITLE}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
  :root {{ --bg: #111111; --fg: #fafafa; color-scheme: dark; }}
  body {{ background: var(--bg); color: var(--fg); margin: 0; min-height: 100vh; display: grid; place-items: center;
    text-align: center; font: 300 18px/1.5 Georgia, serif;
    padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); }}
  a {{ color: var(--fg); }}
</style>
<main><h1>{TITLE}</h1><p><a href="site/index.html">Ouvrir l’aperçu du site</a></p></main>
<script>location.replace("site/index.html");</script>
"""
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(entry)
size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(SITE) for f in fs)
print(f"{len(pages)} pages, {len(done)} fichiers, {size / 1e6:.1f} Mo → {OUT}")
