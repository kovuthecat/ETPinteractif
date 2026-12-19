"""Découpe une planche de pictogrammes (grille) en fichiers séparés.

Usage : python -I decouper.py <planche.png> <colonnes> <lignes> <nom1,nom2,...> <dossier_sortie>

Le générateur ne respecte pas une grille au pixel près : un dessin déborde souvent de sa case
théorique. On coupe donc dans les VIDES réels : les lignes, puis dans chaque ligne les colonnes, aux
plus larges bandes sans encre (pixels qui s'écartent du fond crème). Chaque dessin est ensuite remis
au carré avec une marge et écrit en PNG 512 px (archive) et en WebP 256 px (64-72 px affichés).
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops

planche, cols, rows, noms, sortie = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4].split(","), Path(sys.argv[5])
sortie.mkdir(parents=True, exist_ok=True)
im = Image.open(planche).convert("RGB")
W, H = im.size
fond = im.getpixel((4, 4))
assert len(noms) == cols * rows, "un nom par case"
encre = ImageChops.difference(im, Image.new("RGB", im.size, fond)).convert("L").point(lambda v: 255 if v > 28 else 0)
px = encre.load()


def coupes(profil, n):
    """Les n-1 milieux des plus larges vides (profil à 0), hors bords, dans l'ordre."""
    vides, debut = [], None
    for i, v in enumerate(profil + [1]):
        if v == 0 and debut is None:
            debut = i
        elif v != 0 and debut is not None:
            if debut > 0 and i < len(profil):
                vides.append((i - debut, (debut + i) // 2))
            debut = None
    return sorted(m for _, m in sorted(vides, reverse=True)[: n - 1])


def profil_lignes(x0, x1, y0, y1):
    return [sum(1 for x in range(x0, x1, 2) if px[x, y]) for y in range(y0, y1)]


def profil_colonnes(x0, x1, y0, y1):
    return [sum(1 for y in range(y0, y1, 2) if px[x, y]) for x in range(x0, x1)]


ys = [0, *coupes(profil_lignes(0, W, 0, H), rows), H]
k = 0
for r in range(rows):
    y0, y1 = ys[r], ys[r + 1]
    xs = [0, *coupes(profil_colonnes(0, W, y0, y1), cols), W]
    for c in range(cols):
        case = im.crop((xs[c], y0, xs[c + 1], y1))
        box = encre.crop((xs[c], y0, xs[c + 1], y1)).getbbox() or (0, 0, *case.size)
        bx0, by0, bx1, by1 = box
        cote = int(max(bx1 - bx0, by1 - by0) * 1.16)
        cx, cy = (bx0 + bx1) // 2, (by0 + by1) // 2
        # La case est d'abord entourée de fond : un recadrage qui déborde reste crème, jamais noir.
        large = Image.new("RGB", (case.width + 2 * cote, case.height + 2 * cote), fond)
        large.paste(case, (cote, cote))
        carre = large.crop((cx + cote - cote // 2, cy + cote - cote // 2, cx + cote - cote // 2 + cote, cy + cote - cote // 2 + cote))
        nom = noms[k]
        k += 1
        carre.resize((512, 512), Image.LANCZOS).save(sortie / f"{nom}.png", optimize=True)
        carre.resize((256, 256), Image.LANCZOS).save(sortie / f"{nom}.webp", "WEBP", quality=86, method=6)
        print(nom, (xs[c], y0, xs[c + 1], y1), box)

# Planche de contrôle : tous les dessins découpés, côte à côte, à 128 px.
pl = Image.new("RGB", (128 * cols, 128 * rows), fond)
for i, nom in enumerate(noms):
    pl.paste(Image.open(sortie / f"{nom}.png").resize((128, 128)), ((i % cols) * 128, (i // cols) * 128))
pl.save(sortie / f"_controle-{Path(planche).stem}.png")
