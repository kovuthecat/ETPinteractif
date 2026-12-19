"""Planche des 13 schémas vectoriels des dossiers : l'actuel (rendu du code) à côté du retouché.

Usage : python -I build.py <actuels.json>
  actuels.json : rendu statique des composants (extraire.mjs, état final de chaque dessin).
Écrit index.html à côté de ce script. Le retouché est écrit ici en SVG ; une fois validé, il sera
reporté dans src/patient/dossiers/illustrations/*.tsx (mêmes mouvements, même aria-label).
"""
import html
import json
import sys
from pathlib import Path

ICI = Path(__file__).parent
CSS_APP = (ICI / "../../../src/patient/dossiers/illustrations/illustrations.module.css").resolve()

# --- Style retouché : celui des images validées (trait d'encre brun, aplats doux, fond crème) ---------
ENCRE = "#2b1f17"
FOND = "#fbf4ea"
P = dict(
    vert="#a9cf6e", vertC="#d6e9b6", vertF="#5b9461",
    ambre="#f2b84b", ambreC="#fbdda0",
    corail="#ee9b7e", corailC="#f8cdbd",
    gris="#bdb6ae", grisC="#e2ddd6", grisF="#6f6760",
    bleu="#4b87bf", bleuC="#bfdcf0",
    peau="#f6c79c", chemin="#f3d8a8", papier="#fffaf1",
    flamme="#ec7a2f", flammeInt="#f8d66b", flammeDouce="#eda15a",
)
TEXTE = "#6b5a4e"


def svg(label, corps):
    return (f'<svg viewBox="0 0 320 196" role="img" aria-label="{html.escape(label)}" '
            f'style="background:{FOND}" xmlns="http://www.w3.org/2000/svg">'
            f'<g stroke="{ENCRE}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">{corps}</g></svg>')


def mot(x, y, t):
    return (f'<text x="{x}" y="{y}" stroke="none" fill="{TEXTE}" '
            f'style="font:600 13px Work Sans,system-ui,sans-serif">{t}</text>')


def flamme(x, y, s=1.0, douce=False):
    """La flamme d'envie de l'app, même forme ; elle gagne le trait d'encre de la série."""
    c = P["flammeDouce"] if douce else P["flamme"]
    return (f'<g transform="translate({x} {y}) scale({s})" stroke-width="{2.0 / s:.2f}">'
            f'<path fill="{c}" d="M0 -18 C5 -12 8 -7 7 -2 C6 2 -6 2 -7 -2 C-8 -7 -4 -10 0 -18 Z"/>'
            f'<path fill="{P["flammeInt"]}" stroke="none" d="M0 -10 C3 -7 4 -4 3 -1 C2 1 -2 1 -3 -1 C-4 -4 -2 -6 0 -10 Z"/></g>')


def cigarette(x, y, l=70, h=10, barree=False):
    """Cigarette grise, sans braise : jamais valorisée. Filtre à gauche."""
    f = round(l * 0.28)
    s = (f'<rect x="{x}" y="{y}" width="{l}" height="{h}" rx="3" fill="{P["grisC"]}"/>'
         f'<rect x="{x}" y="{y}" width="{f}" height="{h}" rx="3" fill="{P["gris"]}"/>')
    if barree:
        s += f'<line x1="{x + l * 0.2}" y1="{y + h + 12}" x2="{x + l * 0.8}" y2="{y - 12}" stroke-width="2.2"/>'
    return s


def pas(x, y, couleur, sens=1):
    """Une empreinte de pas, orientée vers la droite."""
    return (f'<g transform="translate({x} {y})"><ellipse cx="{5 * sens}" cy="0" rx="9.5" ry="7" fill="{couleur}"/>'
            f'<ellipse cx="{-10 * sens}" cy="0" rx="5.5" ry="5.5" fill="{couleur}"/></g>')


def eclat(x, y, c=None):
    """Les trois petits traits verts des images (« c'est bien »)."""
    c = c or P["vert"]
    return (f'<g stroke="{c}" stroke-width="3"><line x1="{x}" y1="{y}" x2="{x + 6}" y2="{y - 8}"/>'
            f'<line x1="{x + 9}" y1="{y + 3}" x2="{x + 18}" y2="{y - 2}"/>'
            f'<line x1="{x + 9}" y1="{y + 11}" x2="{x + 19}" y2="{y + 11}"/></g>')


def vapoteuse(x, y, h=74):
    """La vapoteuse du picto produit : corps bleu, fenêtre ambre, embout sombre."""
    return (f'<rect x="{x - 10}" y="{y}" width="20" height="{h}" rx="8" fill="{P["bleu"]}"/>'
            f'<rect x="{x - 5.5}" y="{y + 10}" width="11" height="{h * 0.3:.0f}" rx="3.5" fill="{P["ambreC"]}"/>'
            f'<circle cx="{x}" cy="{y + h * 0.66:.0f}" r="4" fill="{P["bleuC"]}"/>'
            f'<rect x="{x - 6}" y="{y - 13}" width="12" height="14" rx="4" fill="{ENCRE}"/>')


def nuage(cercles, fill, trait=True):
    """Des cercles fondus en un seul nuage : contour d'encre dessous, aplat par-dessus."""
    dessous = "".join(f'<circle cx="{x}" cy="{y}" r="{r + 1.2}" fill="{ENCRE}" stroke="none"/>' for x, y, r in cercles)
    dessus = "".join(f'<circle cx="{x}" cy="{y}" r="{r - 1.2}" fill="{fill}" stroke="none"/>' for x, y, r in cercles)
    return (dessous if trait else "") + dessus


def points(liste, c, r=2.2):
    return "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="none"/>' for x, y in liste)


SOL = lambda y=172, x0=16, x1=304: f'<line x1="{x0}" y1="{y}" x2="{x1}" y2="{y}"/>'

# --- Les 13 dessins ---------------------------------------------------------------------------------


def a5():
    tirets = f'stroke="{TEXTE}" stroke-dasharray="1 7" stroke-width="2.6" fill="none"'
    return (
        f'<path {tirets} d="M92 50 C150 50 170 88 200 91"/>'
        f'<path {tirets} d="M92 96 L200 96"/>'
        f'<path {tirets} d="M92 148 C150 148 190 150 236 150"/>'
        # tasse
        f'<path fill="{P["corailC"]}" d="M50 36 h32 v20 a10 10 0 0 1 -10 10 h-12 a10 10 0 0 1 -10 -10 Z"/>'
        f'<path fill="none" d="M82 41 h4 a6 6 0 0 1 0 12 h-4"/>'
        # verre à pied
        f'<path fill="#c98a98" d="M54 82 h24 c0 12 -5 18 -12 18 c-7 0 -12 -6 -12 -18 Z"/>'
        f'<line x1="66" y1="100" x2="66" y2="112"/><line x1="58" y1="113" x2="74" y2="113"/>'
        # horloge de pause
        f'<circle cx="66" cy="148" r="16" fill="{P["papier"]}"/><path fill="none" d="M66 139 V148 L73 152"/>'
        # cigarette (grise, sans braise)
        + cigarette(204, 86, 80, 11) +
        # verre d'eau, mis en avant
        f'<path fill="{P["papier"]}" d="M240 128 h34 l-4 40 h-26 Z"/>'
        f'<path fill="{P["bleuC"]}" d="M242 142 h30 l-2.6 26 h-24.8 Z"/>'
        + eclat(282, 128)
    )


def a6():
    dents = "M24 168 L24 142 C40 128 60 100 76 72 L80 142 C96 128 112 100 126 72 L130 142 C146 128 162 100 176 72 L180 142"
    calme = "C200 132 214 112 236 114 C258 116 276 140 300 146 L300 168"
    return (
        f'<path fill="{P["corailC"]}" stroke="none" d="{dents} L180 168 Z"/>'
        f'<path fill="{P["vertC"]}" stroke="none" d="M180 168 L180 142 {calme} Z"/>'
        f'<path fill="none" d="{dents} {calme}"/>'
        + SOL(168, 20, 304)
        + cigarette(66, 178, 26, 7) + cigarette(116, 178, 26, 7) + cigarette(166, 178, 26, 7)
    )


def b2():
    globules = [(70, 96, True), (130, 112, False), (196, 92, True), (256, 110, False)]
    g = ""
    for x, y, o2 in globules:
        g += (f'<ellipse cx="{x}" cy="{y}" rx="19" ry="17" fill="{P["corail"]}"/>'
              f'<ellipse cx="{x}" cy="{y}" rx="8" ry="7" fill="{P["corailC"]}" stroke="none"/>')
        g += (f'<circle cx="{x + 16}" cy="{y - 14}" r="6" fill="{P["bleuC"]}"/>' if o2 else
              f'<circle cx="{x + 16}" cy="{y - 14}" r="6" fill="{P["grisF"]}"/>')
    return (
        f'<rect x="-4" y="44" width="328" height="108" fill="#fbe5dc" stroke="none"/>'
        f'<path fill="none" d="M-4 44 C80 40 240 48 324 44"/><path fill="none" d="M-4 152 C80 156 240 148 324 152"/>'
        + g + points([(38, 70), (104, 134), (160, 70), (226, 136), (290, 76), (176, 128), (28, 128)], P["grisF"], 2.6)
    )


def b5():
    pics = "".join(f'L{20 + i * 24 + 10} 82 L{20 + i * 24 + 20} 170 ' for i in range(5))
    return (
        mot(20, 32, "Cigarette") + cigarette(96, 22, 34, 8)
        + mot(176, 32, "Substitut") + f'<rect x="250" y="18" width="16" height="16" rx="4" fill="{P["ambreC"]}"/>'
        + f'<path fill="{P["corailC"]}" d="M20 170 {pics} Z"/>' + SOL(170, 16, 146)
        + f'<path fill="{P["vertC"]}" stroke="none" d="M176 170 C204 170 216 136 246 134 L304 133 L304 170 Z"/>'
        + f'<path fill="none" d="M176 170 C204 170 216 136 246 134 L304 133"/>' + SOL(170, 172, 306)
    )


def b6():
    haut = "M18 84 " + "".join(f'C{18 + i * 56 + 20} 74 {18 + i * 56 + 40} 52 {18 + i * 56 + 52} 30 L{18 + i * 56 + 55} 84 ' for i in range(5))
    flammes = "".join(flamme(18 + (i + 1) * 56 - 3, 84, 1.1) for i in range(5))
    bas = "M18 176 C60 176 74 142 108 140 S 230 136 302 136"
    return (
        mot(18, 18, "Cigarette") + cigarette(90, 8, 30, 7)
        + f'<path fill="{P["corailC"]}" stroke="none" d="{haut} L301 84 L18 84 Z"/><path fill="none" d="{haut}"/>'
        + SOL(84, 14, 306) + flammes
        + mot(18, 110, "Patch") + f'<rect x="64" y="99" width="13" height="13" rx="3.5" fill="{P["ambreC"]}"/>'
        + f'<path fill="{P["vertC"]}" stroke="none" d="{bas} L302 178 L18 178 Z"/><path fill="none" d="{bas}"/>'
        + SOL(178, 14, 306) + flamme(150, 138, 0.8, True) + flamme(258, 136, 0.8, True)
    )


def b7():
    ligne = "M16 168 C52 168 62 128 104 126 S 230 122 306 122"
    return (
        mot(16, 30, "Patch") + f'<rect x="62" y="19" width="14" height="14" rx="3.5" fill="{P["ambreC"]}"/>'
        + f'<path fill="{P["vertC"]}" stroke="none" d="{ligne} L306 172 L16 172 Z"/><path fill="none" d="{ligne}"/>'
        + SOL(172, 12, 308)
        + flamme(192, 123, 1.15, True)
        # la pastille, comme le picto produit : un disque crème, sa tranche
        + f'<ellipse cx="232" cy="102" rx="15" ry="6" fill="#e9dfcf"/>'
        + f'<path fill="#e9dfcf" d="M217 96 v6 a15 6 0 0 0 30 0 v-6"/>'
        + f'<ellipse cx="232" cy="96" rx="15" ry="6" fill="{P["papier"]}"/>'
        + eclat(254, 84)
    )


def f1():
    xs = [40, 78, 116, 154, 192, 230, 268]
    return (
        f'<path fill="{P["chemin"]}" d="M26 86 C110 80 210 92 294 84 C312 84 312 116 294 116 C210 124 110 112 26 118 C8 118 8 86 26 86 Z"/>'
        + "".join(pas(x, 95 if i % 2 == 0 else 108, P["gris"] if i == 3 else P["vert"]) for i, x in enumerate(xs))
    )


def f2():
    return (
        f'<rect x="24" y="40" width="124" height="118" rx="16" fill="{P["grisC"]}"/>'
        f'<rect x="172" y="40" width="124" height="118" rx="16" fill="{P["grisC"]}"/>'
        + pas(58, 74, P["vert"]) + pas(104, 68, P["vert"]) + pas(76, 104, P["vert"]) + pas(54, 134, P["vert"])
        + pas(108, 126, P["vert"])
        + cigarette(196, 94, 76, 11, barree=True)
    )


def f6():
    s = ""
    for k, y in enumerate([48, 98, 148]):
        s += (f'<path fill="{P["chemin"]}" d="M32 {y - 12} C80 {y - 17} 130 {y - 6} 172 {y - 12} C186 {y - 12} 186 {y + 12} 172 {y + 12} '
              f'C130 {y + 17} 80 {y + 6} 32 {y + 12} C18 {y + 12} 18 {y - 12} 32 {y - 12} Z"/>')
        s += "".join(pas(52 + i * 46, y + (-3 if i % 2 else 3), P["vert"]) for i in range(3))
    sac = (f'<path fill="#d9b98a" d="M222 112 C206 130 208 176 240 182 C262 186 290 182 294 160 C298 136 282 116 268 112 Z"/>'
           f'<ellipse cx="245" cy="112" rx="26" ry="9" fill="#a8875e"/>')
    galets = "".join(f'<ellipse cx="{x}" cy="{y}" rx="9" ry="6.5" fill="{P["grisC"]}"/>' for x, y in [(232, 108), (250, 104), (262, 110), (244, 112)])
    corde = f'<path fill="none" d="M270 120 C282 124 286 132 280 140"/>'
    return s + sac + galets + corde + eclat(292, 92)


def p1():
    xs = [45, 91, 137, 183, 229, 275]
    cheveux = ["#5a3b28", "#1f1a17", "#e3c07a", "#b8b2ab", "#a5532f", "#2d2420"]
    peaux = ["#f6c79c", "#c98e62", "#f3d2b3", "#e8b48a", "#8d5a3b", "#f0c19a"]
    hauts = [P["vertC"], P["bleuC"], P["ambreC"], P["corailC"], P["grisC"], P["vertC"]]
    fleches = [26, 42, -26, 18, 62, 32]
    s = SOL(176, 14, 306)
    for x, ch, pe, ha, f in zip(xs, cheveux, peaux, hauts, fleches):
        s += f'<path fill="{ha}" d="M{x - 18} 176 C{x - 18} 156 {x + 18} 156 {x + 18} 176 Z"/>'
        s += f'<circle cx="{x}" cy="146" r="11" fill="{pe}"/>'
        s += f'<path fill="{ch}" d="M{x - 11} 145 C{x - 12} 132 {x + 12} 130 {x + 11} 145 C{x + 6} 139 {x - 4} 138 {x - 11} 145 Z"/>'
        y1, y2 = (126, 126 - f) if f > 0 else (126 + f, 126)
        pointe, d = (y2, -1) if f > 0 else (y2, 1)
        s += f'<line x1="{x}" y1="{y1}" x2="{x}" y2="{y2}" stroke="#6f8fb0" stroke-width="5"/>'
        s += f'<path fill="none" stroke="#6f8fb0" stroke-width="5" d="M{x - 7} {pointe - 7 * d} L{x} {pointe} L{x + 7} {pointe - 7 * d}"/>'
    return s


def p5():
    return (
        f'<rect x="178" y="112" width="10" height="56" rx="3" fill="{P["gris"]}"/>'
        f'<ellipse cx="183" cy="170" rx="30" ry="6" fill="{P["grisC"]}"/>'
        f'<rect x="108" y="104" width="150" height="9" rx="4.5" fill="{P["bleu"]}"/>'
        + cigarette(128, 88, 60, 10, barree=True)
        + f'<ellipse cx="276" cy="174" rx="28" ry="9" fill="{P["papier"]}"/>'
        + f'<ellipse cx="276" cy="172" rx="17" ry="5" fill="{P["grisC"]}" stroke-width="1.6"/>'
        + f'<path fill="{P["vert"]}" stroke-width="1.6" d="M266 171 c3 -7 9 -7 11 -1 c3 -5 8 -4 9 1 Z"/>'
    )


def v2():
    fumee = [(78, 112, 15), (92, 92, 17), (76, 72, 16), (94, 52, 15), (80, 36, 11)]
    volute = [(236, 82, 9), (246, 64, 8), (238, 48, 6.5), (248, 34, 5)]
    return (
        cigarette(48, 162, 70, 11)
        + nuage(fumee, P["gris"])
        + points([(70, 108), (86, 96), (96, 86), (72, 74), (82, 64), (98, 52), (88, 40), (76, 118), (100, 100), (68, 88)], P["grisF"], 2.6)
        + f'<line x1="160" y1="30" x2="160" y2="176" stroke="{TEXTE}" stroke-dasharray="2 8" stroke-width="2"/>'
        + vapoteuse(240, 100, 72)
        + nuage(volute, P["bleuC"])
        + points([(244, 66), (236, 84)], P["grisF"], 2)
        + SOL(176, 20, 300)
    )


def v5():
    bouffee = [(198, 70, 7), (176, 84, 10), (152, 104, 14), (126, 140, 22), (154, 154, 16), (102, 158, 15)]
    return (
        SOL(176, 20, 300)
        + f'<ellipse cx="234" cy="176" rx="20" ry="5" fill="{P["grisC"]}"/>'
        + vapoteuse(234, 86, 86)
        + f'<g opacity="0.8">{nuage(bouffee, P["bleuC"])}</g>'
        + flamme(124, 170, 1.15, True)
    )


DESSINS = [
    ("psd-a5", "Pourquoi c'est dur · Les moments liés à la cigarette", a5,
     "Les objets du quotidien gardent leur pointillé vers la cigarette ; la pause se détourne vers le verre d'eau, souligné des trois traits verts « c'est bien ».",
     "Tasse, verre et horloge dessinés comme les images ; la cigarette est grise, sans braise (jamais valorisée)."),
    ("psd-a6", "Pourquoi c'est dur · La tension en dents de scie", a6,
     "La dent de scie entre deux cigarettes, puis la courbe qui s'aplatit sans elles.",
     "La partie calme passe au vert ; les cigarettes sous chaque chute sont grises. La forme ne change pas."),
    ("nef-b2", "Nicotine et fumée · Le monoxyde de carbone", b2,
     "Des globules portent l'oxygène (bulle claire) ; le monoxyde (bulle grise) prend la place de certains.",
     "Globules au trait, corail doux plutôt que rouge ; parois du vaisseau dessinées à l'encre."),
    ("nef-b5", "Nicotine et fumée · Cigarette contre substitut", b5,
     "Les pics serrés de la cigarette contre la colline lente du substitut.",
     "Une petite cigarette grise et un petit patch à côté des deux mots, pour lire sans lire."),
    ("nef-b6", "Nicotine et fumée · À-coups contre continu", b6,
     "Dents de scie et une flamme à chaque creux ; ligne douce du patch, flammes plus petites et plus rares.",
     "La flamme d'envie garde sa forme et ses couleurs, et gagne le trait d'encre de la série."),
    ("nef-b7", "Nicotine et fumée · Patch et pastille", b7,
     "Sur la ligne douce du patch, une envie surgit ; la pastille arrive et la calme.",
     "La pastille était illisible (un rond bleu) : c'est maintenant le disque crème du picto « Pastille »."),
    ("fpr-f1", "Faux pas · Un pas gris dans la ligne", f1,
     "Une ligne de pas réguliers ; l'un est gris, et la ligne continue après lui.",
     "De vraies empreintes de pas sur un sentier, au lieu d'ovales posés sur une barre."),
    ("fpr-f2", "Faux pas · Deux plateaux", f2,
     "Les pas déjà faits restent allumés ; une cigarette seule, barrée d'un trait fin.",
     "Mêmes empreintes que f1 ; la cigarette grise et barrée."),
    ("fpr-f6", "Faux pas · Trois sentiers, un sac de galets", f6,
     "Trois petits sentiers de même longueur ; au bout, chaque galet rejoint le même sac.",
     "Sac de toile et galets au trait ; trois traits verts au-dessus du sac."),
    ("pdp-p1", "Prise de poids · Six personnes, six évolutions", p1,
     "Six personnes ; la plupart prennent un peu, une beaucoup, une perd. Aucune n'est pareille.",
     "Six personnes différentes (cheveux, peau, haut), toutes de même carrure : jamais un corps gros ou maigre. Toutes les flèches ont la même couleur — aujourd'hui la flèche qui descend est verte, comme si perdre était « bien »."),
    ("pdp-p5", "Prise de poids · Le plateau se redresse", p5,
     "Le carnet de régime s'en va, le plateau se redresse ; une assiette ordinaire à côté.",
     "État final : plateau droit, cigarette grise barrée, une assiette simple avec un peu de vert."),
    ("vap-v2", "Vapoteuse · Fumée contre vapeur", v2,
     "Fumée grise chargée de points sombres contre volute claire presque vide.",
     "La vapoteuse est celle du picto produit ; la fumée et la volute sont des nuages au trait."),
    ("vap-v5", "Vapoteuse · Une bouffée calme l'envie", v5,
     "Une bouffée de vapeur enveloppe la flamme d'envie, qui baisse ; la vapoteuse reste sur son support.",
     "Même vapoteuse que v2 ; la bouffée part de l'embout et enveloppe la flamme, devenue petite et douce."),
]


def page(actuels):
    css_app = CSS_APP.read_text(encoding="utf-8")
    racine = (":root{--dessin-surface:#fff;--dessin-text-soft:rgba(40,30,20,.66);--dessin-nav:oklch(48% 0.08 230);"
              "--dessin-nav-soft:oklch(48% 0.08 230 / .12);--radius:16px;--radius-sm:10px;--shadow-1:none;--cartouche-marge:0px}")
    cartes = []
    for id_, titre, f, sens, change in DESSINS:
        label = html.unescape(__import__("re").search(r'aria-label="([^"]+)"', actuels[id_]).group(1))
        cartes.append(f'''
  <article class="carte" aria-label="{html.escape(titre)}">
    <h3>{html.escape(titre)} <span class="id">{id_}</span></h3>
    <p class="sens">{html.escape(sens)}</p>
    <div class="duo">
      <figure><figcaption>Aujourd'hui</figcaption><div class="illustration actuel">{actuels[id_]}</div></figure>
      <figure><figcaption>Retouché</figcaption><div class="retouche">{svg(label, f())}</div></figure>
    </div>
    <p class="change"><b>Ce qui change :</b> {html.escape(change)}</p>
    <fieldset><legend>Verdict</legend>
      <label class="opt"><input type="radio" name="verdict-{id_}" id="verdict-{id_}-adopter" value="Adopter le retouché" checked> Adopter le retouché <span class="reco">recommandé</span></label>
      <label class="opt"><input type="radio" name="verdict-{id_}" id="verdict-{id_}-retoucher" value="Retoucher encore"> Retoucher encore</label>
      <label class="opt"><input type="radio" name="verdict-{id_}" id="verdict-{id_}-garder" value="Garder l'actuel"> Garder l'actuel</label>
    </fieldset>
    <textarea id="remarque-{id_}" aria-label="Remarque : {html.escape(titre)}" placeholder="Quoi changer ?"></textarea>
  </article>''')
    ids = json.dumps([[d[0], d[1]] for d in DESSINS], ensure_ascii=False)
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dossiers : les 13 schémas vectoriels retouchés</title>
<meta name="claude:search" content="Planche de jugement des 13 schémas vectoriels des dossiers de l'app patient (courbes, plateaux, pas, silhouettes) : le dessin actuel à côté du retouché au trait d'encre, dans le style des illustrations validées. Verdict par schéma, recommandation pré-cochée, remarques, bouton de copie.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,600&family=Work+Sans:wght@400;600&display=swap" rel="stylesheet">
<style>
{racine}
{css_app}
:root{{color-scheme:light dark;--bg:light-dark(#f9f3ea,#1d1814);--card:light-dark(#fff,#2a231e);--ink:light-dark(#2a1f19,#f3ebe1);
  --muted:light-dark(#6b5a4e,#bfae9f);--line:light-dark(#e8dccd,#4a3e35);--nav:light-dark(#2f6b85,#8cc3db);--ok:light-dark(#5b9461,#8cc492);
  --shadow:0 2px 10px light-dark(rgba(80,50,20,.10),rgba(0,0,0,.4))}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 'Work Sans',system-ui,sans-serif;overflow-x:clip}}
h1,h2,h3{{font-family:'Source Serif 4',Georgia,serif;font-weight:600;line-height:1.15;margin:0}}
h1{{font-size:clamp(28px,5vw,42px)}}h2{{font-size:26px}}h3{{font-size:19px}}
main{{max-width:1240px;margin:0 auto;padding:28px 16px 64px;display:grid;gap:30px}}
p{{margin:.4em 0 0;max-width:75ch}}
.lead{{color:var(--muted)}}
.reco-box{{background:var(--card);border-left:4px solid var(--nav);border-radius:10px;padding:12px 16px;box-shadow:var(--shadow)}}
.reco-box ul{{margin:.4em 0 0;padding-left:1.2em}}
.cartes{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,540px),1fr));gap:20px}}
.carte{{background:var(--card);border-radius:16px;box-shadow:var(--shadow);padding:16px;display:flex;flex-direction:column;gap:10px}}
.carte .id{{font:500 13px 'Work Sans',sans-serif;color:var(--muted)}}
.sens{{color:var(--muted);font-size:15px;margin:0}}
.duo{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}
.duo figure{{margin:0}}
.duo figcaption{{font-size:12px;color:var(--muted);margin-bottom:4px;font-weight:600}}
.duo svg{{display:block;width:100%;height:auto;border-radius:10px}}
.actuel{{background:#fff;border-radius:10px}}
.change{{font-size:14px;margin:0}}
fieldset{{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px}}
legend{{font-weight:600;margin-bottom:6px;width:100%}}
.opt{{display:flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:10px;padding:8px 10px;cursor:pointer;min-height:44px;font-size:15px}}
.opt:has(input:checked){{border-color:var(--nav);background:light-dark(#eaf2f6,#23343d)}}
.reco{{font-size:12px;color:var(--nav);font-weight:600}}
textarea{{width:100%;min-height:52px;font:16px/1.4 inherit;font-family:inherit;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}}
:focus-visible{{outline:3px solid var(--nav);outline-offset:2px}}
section.global{{background:var(--card);border-radius:16px;box-shadow:var(--shadow);padding:20px;display:grid;gap:16px}}
.note{{font-size:14px;color:var(--muted);margin:0}}
.copy{{display:flex;flex-wrap:wrap;gap:12px;align-items:center}}
.copy button{{min-height:48px;padding:0 22px;border-radius:12px;border:0;background:var(--nav);color:light-dark(#fff,#10202a);font:600 17px 'Work Sans',sans-serif;cursor:pointer}}
.copy output{{font-size:14px;color:var(--ok)}}
pre#out{{white-space:pre-wrap;background:var(--bg);border-radius:10px;padding:12px;font-size:13px;display:none}}
@media(max-width:560px){{.duo{{grid-template-columns:minmax(0,1fr)}}}}
</style>
</head>
<body>
<main>
  <div>
    <h1>Les 13 schémas des dossiers, retouchés</h1>
    <p class="lead">Ces schémas restent dessinés dans le code : leur forme porte le message (une dent de scie, un plateau, une ligne de pas), et une image générée inventerait les courbes. Ils sont seulement redessinés dans le style des images validées, pour ne pas faire deux apps sur une même page de dossier.</p>
  </div>
  <div class="reco-box"><b>Le style retouché, partout le même :</b>
    <ul>
      <li>un trait d'encre brun, comme les images ; fond crème au lieu du blanc ;</li>
      <li>la palette des images : vert pour ce qui aide, corail doux, gris pour la cigarette (jamais de braise) ;</li>
      <li>la <b>flamme d'envie</b> garde sa forme et ses couleurs, et gagne le trait : elle sera cernée sur tous les écrans, pour rester identique ;</li>
      <li>les <b>mouvements ne changent pas</b> : ce que vous voyez est l'image finale, celle qui reste sous « réduire les animations ».</li>
    </ul>
  </div>
  <section class="cartes" aria-label="Les 13 schémas">{"".join(cartes)}
  </section>
  <section class="global" aria-label="Question d'ensemble">
    <h2>Avant de reporter dans l'app</h2>
    <fieldset>
      <legend>Style des schémas</legend>
      <label class="opt"><input type="radio" name="style" id="style-encre" value="Trait d'encre, comme les images" checked> Trait d'encre, comme les images <span class="reco">recommandé</span></label>
      <label class="opt"><input type="radio" name="style" id="style-aplat" value="Garder les aplats sans contour, corriger seulement les défauts"> Garder les aplats sans contour, corriger seulement les défauts</label>
    </fieldset>
    <p class="note">Recommandé parce que les dossiers alternent désormais images et schémas sur les mêmes écrans : un aplat sans contour à côté d'une image cernée se lit comme une autre app. Revers : les 12 schémas gardés « tels quels » (tresse, vagues, pendule, vignettes…) restent en aplat ; si l'écart se voit, ils suivront le même trait dans un second temps.</p>
    <label for="remarque-generale"><b>Remarque générale</b></label>
    <textarea id="remarque-generale" placeholder="Épaisseur du trait, couleurs…"></textarea>
    <div class="copy"><button type="button" id="copier">Copier mes choix</button><output id="copie-ok"></output></div>
    <pre id="out"></pre>
  </section>
</main>
<script>
{{
const DESSINS = {ids};
const val = (n) => document.querySelector(`input[name="${{n}}"]:checked`)?.value ?? '';
const txt = (id) => document.getElementById(id)?.value.trim() ?? '';
function texte() {{
  return [
    'Schémas vectoriels des dossiers (13) :',
    ...DESSINS.map(([id, titre]) => `- ${{id}} ${{titre}} : ${{val(`verdict-${{id}}`)}}${{txt(`remarque-${{id}}`) ? ` — ${{txt(`remarque-${{id}}`)}}` : ''}}`),
    `Style : ${{val('style')}}`,
    ...(txt('remarque-generale') ? [`Remarque générale : ${{txt('remarque-generale')}}`] : []),
  ].join('\\n');
}}
document.getElementById('copier').addEventListener('click', async () => {{
  const t = texte(), out = document.getElementById('out'), ok = document.getElementById('copie-ok');
  try {{ await navigator.clipboard.writeText(t); ok.textContent = 'Copié : collez-le dans la conversation.'; }}
  catch {{ out.textContent = t; out.style.display = 'block'; ok.textContent = 'Copie refusée : sélectionnez le texte ci-dessous.'; }}
}});
addEventListener('claude:export', (e) => e.detail.setRows('.cartes', DESSINS.map(([id, titre]) => ({{ Schéma: `${{id}} — ${{titre}}`, Verdict: val(`verdict-${{id}}`), Remarque: txt(`remarque-${{id}}`) }}))));
}}
</script>
</body>
</html>
'''


if __name__ == "__main__":
    actuels = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    (ICI / "index.html").write_text(page(actuels), encoding="utf-8")
    print("index.html écrit")
