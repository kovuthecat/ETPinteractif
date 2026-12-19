"""Construit v2/index.html : page de jugement des six substituts redessinés (original / v2 / v1).

Lancer depuis n'importe où : python design/maquettes/illustrations-svg/v2/comparer.py
Les originaux sont embarqués en JPEG (base64) pour que la page tienne en un seul fichier.
Les SVG v2 reprennent le préfixe de la v1 (x-tabac-substitut-...) : il est renommé ici en
v2-tabac-substitut-... pour que les deux versions cohabitent dans la même page.
"""
import base64
import html
import io
from pathlib import Path

from PIL import Image

ICI = Path(__file__).resolve().parent
RACINE = ICI.parents[3]
PNG = RACINE / 'public' / 'illustrations' / 'tabac'
V1 = ICI.parent / 'svg' / 'tabac'

FICHES = [
    ('patch', 'Patch', "Le poser le matin, sur une peau propre, et changer d'emplacement chaque jour.",
     "Tête ajoutée sur la vue de dos (absente de l'original) pour qu'on lise « le même bras, le lendemain »."),
    ('gomme', 'Gomme', "Mâcher lentement 5–6 fois, puis la garder contre la joue environ 2 minutes, et recommencer.",
     ''),
    ('spray', 'Spray buccal', "Viser l'intérieur de la joue, jamais le fond de la gorge.",
     ''),
    ('pastille', 'Pastille', "La laisser fondre sous la langue ou contre la joue en la déplaçant ; ne pas la croquer.",
     "Le panneau du milieu montre la bouche en coupe (langue, pastille dessous) : l'original laissait ce point ambigu."),
    ('sublingual', 'Comprimé sublingual', "Sous la langue, le laisser fondre : ni croquer, ni avaler.",
     "Le verre barré vient de l'original ; le texte de l'app dit « ne pas avaler », pas « ne pas boire ». À trancher."),
    ('vapoteuse', 'Vapoteuse', "Des bouffées lentes et longues, étalées sur quelques minutes.",
     ''),
]


def jpeg64(chemin: Path) -> str:
    im = Image.open(chemin).convert('RGBA')
    fond = Image.new('RGB', im.size, (251, 244, 234))
    fond.paste(im, mask=im.split()[3])
    if fond.width > 900:
        fond = fond.resize((900, round(fond.height * 900 / fond.width)), Image.LANCZOS)
    tampon = io.BytesIO()
    fond.save(tampon, 'JPEG', quality=84, optimize=True)
    return base64.b64encode(tampon.getvalue()).decode()


def svg(chemin: Path, renomme: bool) -> str:
    t = chemin.read_text(encoding='utf-8')
    if renomme:
        t = t.replace('x-tabac-substitut-', 'v2-tabac-substitut-')
    return t[t.index('<svg'):]


cartes = []
for cle, nom, message, note in FICHES:
    png = PNG / f'substitut-{cle}.png'
    v1 = V1 / f'substitut-{cle}.svg'
    v2 = ICI / f'substitut-{cle}.svg'
    poids = f"{png.stat().st_size / 1024:.0f} Ko → {v2.stat().st_size / 1024:.0f} Ko"
    nid = f'c-{cle}'
    note_html = f'<p class="note">{html.escape(note)}</p>' if note else ''
    cartes.append(f'''
<article class="carte" data-cle="{cle}" data-nom="{html.escape(nom)}" id="{cle}">
  <header><h2>{html.escape(nom)}</h2><span class="poids">{poids}</span></header>
  <p class="msg">{html.escape(message)}</p>
  <div class="duo">
    <figure><div class="cadre"><img alt="Original PNG : {html.escape(nom)}" src="data:image/jpeg;base64,{jpeg64(png)}"></div><figcaption>Original (PNG de l'app)</figcaption></figure>
    <figure class="neuf"><div class="cadre svgc">{svg(v2, True)}</div><figcaption><b>Nouvelle version</b> : trait d'encre, animée</figcaption></figure>
  </div>
  {note_html}
  <details><summary>Revoir la première version (aplats, jugée trop grossière)</summary><div class="cadre svgc v1">{svg(v1, False)}</div></details>
  <fieldset><legend>Choix pour {html.escape(nom)}</legend>
    <label><input type="radio" name="{nid}" value="adopter" checked> Adopter la nouvelle version <em>(recommandé)</em></label>
    <label><input type="radio" name="{nid}" value="retoucher"> À retoucher</label>
    <label><input type="radio" name="{nid}" value="png"> Garder le PNG</label>
  </fieldset>
  <label class="rem" for="r-{cle}">Ce qui ne va pas, ce qui manque (facultatif)<input class="r" id="r-{cle}" type="text"></label>
</article>''')

gabarit = (ICI / 'gabarit-comparer.html').read_text(encoding='utf-8')
(ICI / 'index.html').write_text(gabarit.replace('{{CARTES}}', ''.join(cartes)), encoding='utf-8')
print(f"index.html : {len(cartes)} cartes, {(ICI / 'index.html').stat().st_size / 1024:.0f} Ko")
