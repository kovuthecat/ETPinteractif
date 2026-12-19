"""Assemble la planche de comparaison PNG -> SVG (design/maquettes/illustrations-svg/index.html).

Lancer depuis la racine du dépôt :  python design/maquettes/illustrations-svg/build.py
- relit les SVG (svg/<theme>/<id>.svg) et les notes (notes-*.tsv) ;
- refait les vignettes JPEG des originaux dans orig/ (dossier ignoré par git : il se régénère) ;
- écrit index.html, qui charge orig/... par chemin relatif (publié tel quel en artifact multi-fichiers).
"""
import html
import json
import re
from pathlib import Path

from PIL import Image

ICI = Path(__file__).resolve().parent
RACINE = ICI.parents[2]
PUB = RACINE / "public" / "illustrations"

# (thème, titre de famille, préfixe ou liste d'ids, mention)
FAMILLES = [
    ("tabac", "Substituts : la technique de prise", "substitut-", ""),
    ("tabac", "Substituts : le produit", "produit-", ""),
    ("tabac", "Outils contre l'envie", "outil-", ""),
    ("tabac", "Idées reçues (vrai ou faux)", "vf-", ""),
    ("tabac", "Bénéfices de l'arrêt", ["silhouette-corps", "benef-"], ""),
    ("diabete", "Mécanisme : pancréas, cellule, clé, sucre",
     ["pancreas", "cell-closed", "cell-open", "cell-rusty", "key", "sugar"], ""),
    ("diabete", "Artère", ["artere-saine", "plaque"], "artere-saine sert aussi au thème cardio"),
    ("diabete", "Corps et organes", ["silhouette", "organe-", "pied-"], ""),
    ("diabete", "Hypoglycémie : les signes", "signe-", ""),
    ("diabete", "Hypoglycémie : le resucrage", "resucrage-", ""),
    ("diabete", "Activité physique", "activite-", "images partagées : diabète et cardio"),
    ("diabete", "Aliments", "aliment-", "images partagées : diabète et cardio"),
    ("cardio", "Infarctus : les signes", "infarctus-", ""),
    ("cardio", "AVC : le test VITE", "vite-", ""),
    ("cardio", "Tension et tabac", ["automesure-", "tabac-artere-"], ""),
]

# Recommandation par défaut (pré-cochée) ; surchargée image par image après relecture visuelle.
RECO_DEFAUT = "svg"
RECO = json.loads((ICI / "reco.json").read_text(encoding="utf-8")) if (ICI / "reco.json").exists() else {}


def ids_de(theme, regle):
    noms = sorted(p.stem for p in (PUB / theme).glob("*.png"))
    regles = regle if isinstance(regle, list) else [regle]
    vus = []
    for r in regles:
        for n in noms:
            if (n == r or (r.endswith("-") and n.startswith(r))) and n not in vus:
                vus.append(n)
    return vus


def notes():
    d = {}
    for f in sorted(ICI.glob("notes-*.tsv")):
        for ligne in f.read_text(encoding="utf-8").splitlines():
            parts = ligne.split("\t")
            if len(parts) >= 3:
                d[parts[0].strip()] = (parts[1].strip(), parts[2].strip())
    return d


def vignette(theme, nom):
    src = PUB / theme / f"{nom}.png"
    dst = ICI / "orig" / theme / f"{nom}.jpg"
    dst.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(src).convert("RGBA")
    fond = Image.new("RGBA", im.size, (251, 244, 234, 255))
    fond.alpha_composite(im)
    im = fond.convert("RGB")
    im.thumbnail((720, 720) if im.width > 600 else (320, 320))
    im.save(dst, "JPEG", quality=84, optimize=True)
    return f"orig/{theme}/{nom}.jpg", src.stat().st_size


def svg_inline(theme, nom):
    f = ICI / "svg" / theme / f"{nom}.svg"
    if not f.exists():
        return None, 0
    t = f.read_text(encoding="utf-8")
    t = re.sub(r"<\?xml[^>]*\?>\s*", "", t)
    return t.strip(), len(t.encode("utf-8"))


def ko(n):
    return f"{n / 1024:.0f} Ko" if n >= 1024 else f"{n} o"


def carte(theme, nom, nts):
    cle = f"{theme}/{nom}"
    jpg, poids_png = vignette(theme, nom)
    svg, poids_svg = svg_inline(theme, nom)
    mode, note = nts.get(cle, ("fixe" if svg else "absent", ""))
    reco = RECO.get(cle, RECO_DEFAUT if svg else "png")
    large = " large" if nom.startswith("substitut-") else ""
    uid = re.sub(r"[^a-z0-9]", "-", cle)
    choix = [("svg", "Adopter le SVG"), ("png", "Garder le PNG"), ("retravailler", "SVG à retravailler")]
    radios = "".join(
        f'<label><input type="radio" name="c-{uid}" id="c-{uid}-{v}" value="{v}"'
        f'{" checked" if v == reco else ""}>{l}{" <em>(recommandé)</em>" if v == reco else ""}</label>'
        for v, l in choix
    )
    badge = '<span class="badge anim">animé</span>' if mode == "anime" else '<span class="badge">fixe</span>'
    corps_svg = svg if svg else '<p class="vide">SVG non livré</p>'
    return f"""<article class="carte{large}" data-cle="{html.escape(cle)}" data-reco="{reco}">
  <header><h3>{html.escape(nom)}</h3>{badge}</header>
  <div class="duo">
    <figure><div class="cadre"><img src="{jpg}" alt="Original {html.escape(nom)}" loading="lazy"></div><figcaption>PNG · {ko(poids_png)}</figcaption></figure>
    <figure><div class="cadre svgc">{corps_svg}</div><figcaption>SVG · {ko(poids_svg) if svg else "—"}</figcaption></figure>
  </div>
  {f'<p class="note">{html.escape(note)}</p>' if note else ''}
  <fieldset><legend>Mon choix pour {html.escape(nom)}</legend>{radios}</fieldset>
  <label class="rem" for="r-{uid}">Remarque<input type="text" id="r-{uid}" class="r"></label>
</article>"""


def main():
    nts = notes()
    sections, nav, total, animes, png_tot, svg_tot = [], [], 0, 0, 0, 0
    for i, (theme, titre, regle, mention) in enumerate(FAMILLES):
        ids = ids_de(theme, regle)
        sid = f"f{i}"
        cartes = []
        for nom in ids:
            cartes.append(carte(theme, nom, nts))
            total += 1
            png_tot += (PUB / theme / f"{nom}.png").stat().st_size
            svg_tot += svg_inline(theme, nom)[1]
            if nts.get(f"{theme}/{nom}", ("",))[0] == "anime":
                animes += 1
        nom_theme = {"tabac": "Tabac", "diabete": "Diabète", "cardio": "Cardio"}[theme]
        nav.append(f'<a href="#{sid}">{nom_theme} · {html.escape(titre)} <span>{len(ids)}</span></a>')
        sections.append(
            f'<section class="famille" id="{sid}" data-titre="{html.escape(nom_theme + " · " + titre)}">'
            f'<div class="tete"><h2>{nom_theme} · {html.escape(titre)}</h2>'
            f'{f"<p>{html.escape(mention)}</p>" if mention else ""}'
            f'<div class="tous"><span>Toute la famille :</span>'
            f'<button type="button" data-tous="svg">SVG</button><button type="button" data-tous="png">PNG</button>'
            f'<button type="button" data-tous="reco">Recommandation</button></div></div>'
            f'<div class="grille">{"".join(cartes)}</div></section>'
        )
    gabarit = (ICI / "gabarit.html").read_text(encoding="utf-8")
    page = (gabarit.replace("{{NAV}}", "".join(nav))
            .replace("{{SECTIONS}}", "\n".join(sections))
            .replace("{{TOTAL}}", str(total))
            .replace("{{ANIMES}}", str(animes))
            .replace("{{PNG_TOT}}", f"{png_tot / 1048576:.1f} Mo")
            .replace("{{SVG_TOT}}", f"{svg_tot / 1048576:.2f} Mo"))
    (ICI / "index.html").write_text(page, encoding="utf-8")
    print(f"{total} images, {animes} animées, PNG {png_tot/1048576:.1f} Mo -> SVG {svg_tot/1048576:.2f} Mo")


if __name__ == "__main__":
    main()
