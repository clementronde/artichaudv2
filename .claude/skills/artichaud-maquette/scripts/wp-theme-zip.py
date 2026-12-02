#!/usr/bin/env python3
"""Zip d'un thème WordPress : pour le téléverser chez l'hébergeur (Apparence → Thèmes → Ajouter → Téléverser) et pour
WordPress Playground (étape installTheme, ressource « url » vers raw.githubusercontent.com).

    python3 -I wp-theme-zip.py <dossier-du-thème> <sortie.zip>

Le zip contient un seul dossier, au nom du thème. Dates fixes : le même thème donne le même zip (pas de faux
changement dans Git). À refaire à chaque modification du thème si le zip est commité.

Pourquoi un zip pour Playground : l'étape git:directory télécharge le dépôt dans le navigateur ; un dépôt de plusieurs
centaines de Mo (images d'autres projets) fait planter Playground au chargement.
"""
import os
import sys
import zipfile

if len(sys.argv) != 3:
    sys.exit(__doc__)
src, out = os.path.abspath(sys.argv[1]), sys.argv[2]
name = os.path.basename(src.rstrip("/"))
files = sorted(os.path.join(d, f) for d, _, fs in os.walk(src) for f in fs if not f.startswith("."))
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for f in files:
        info = zipfile.ZipInfo(name + "/" + os.path.relpath(f, src), date_time=(2026, 1, 1, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o644 << 16
        with open(f, "rb") as fh:
            z.writestr(info, fh.read())
print(f"{len(files)} fichiers, {os.path.getsize(out) / 1e6:.1f} Mo → {out}")
