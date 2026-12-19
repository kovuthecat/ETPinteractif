"""Copies fixes (animations coupées) des SVG v2 + originaux à côté, pour l'atelier de relecture."""
import shutil
from pathlib import Path
from PIL import Image
ICI = Path(__file__).parent
PUB = ICI.parents[3] / "public" / "illustrations" / "tabac"
(ICI / "_fixe").mkdir(exist_ok=True)
for svg in ICI.glob("substitut-*.svg"):
    t = svg.read_text(encoding="utf-8").replace("</svg>", "<style>*{animation:none!important}</style></svg>")
    (ICI / "_fixe" / svg.name).write_text(t, encoding="utf-8")
    png = PUB / (svg.stem + ".png")
    im = Image.open(png).convert("RGBA"); bg = Image.new("RGBA", im.size, (251, 244, 234, 255)); bg.alpha_composite(im)
    bg.convert("RGB").save(ICI / "_fixe" / (svg.stem + ".jpg"), quality=90)
