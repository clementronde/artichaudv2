"""Découpe la capture d'une page de charte en une image par diapo et en planches de 9 diapos.

    python3 -I planches.py <capture-page.png> <diapos.json> <dossier-de-sortie>

diapos.json : {"bounds": {"x0":…, "y0":…, "x1":…, "y1":…}, "slides": [{"n": 1, "x": 1003, "y": 0, "w": 1920, "h": 1080}, …]}
(bornes de tous les calques de la page et position de chaque cadre de diapo, renvoyées par un use_figma en lecture).
La capture vient de get_screenshot sur la page entière (maxDimension 12000) : l'échelle est déduite de sa largeur.
"""
import json
import sys

from PIL import Image, ImageDraw

Image.MAX_IMAGE_PIXELS = None


def main(src: str, spec: str, out: str) -> None:
    data = json.load(open(spec, encoding="utf-8"))
    b = data["bounds"]
    im = Image.open(src).convert("RGB")
    scale = im.width / (b["x1"] - b["x0"])
    crops = {}
    for s in data["slides"]:
        box = [round((s["x"] - b["x0"]) * scale), round((s["y"] - b["y0"]) * scale),
               round((s["x"] + s["w"] - b["x0"]) * scale), round((s["y"] + s["h"] - b["y0"]) * scale)]
        crops[int(s["n"])] = im.crop(box)
        crops[int(s["n"])].save(f"{out}/s{int(s['n']):02d}.png")
    w, h = 600, 338
    order = sorted(crops)
    for i in range(0, len(order), 9):
        grp = order[i:i + 9]
        sheet = Image.new("RGB", (3 * w + 40, ((len(grp) + 2) // 3) * (h + 30) + 10), "white")
        d = ImageDraw.Draw(sheet)
        for j, n in enumerate(grp):
            cx, cy = 10 + (j % 3) * (w + 10), 10 + (j // 3) * (h + 30)
            sheet.paste(crops[n].resize((w, h)), (cx, cy + 20))
            d.text((cx, cy + 4), f"diapo {n}", fill="black")
        sheet.save(f"{out}/planche{i // 9 + 1}.png")
    print(len(crops), "diapos,", (len(order) + 8) // 9, "planches dans", out)


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])
