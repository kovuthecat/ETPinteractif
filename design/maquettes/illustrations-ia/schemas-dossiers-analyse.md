# Schémas des dossiers — analyse un par un (2026-12-19)

57 SVG dans `src/patient/dossiers/illustrations/*.tsx` (50 écrans + 7 vignettes de 48 px), textes dans
`src/content/tabac/dossiers/*.ts`. Critère : un générateur d'images invente courbes, chiffres et
repères et ne sait pas écrire ; un schéma dont **la forme est le message** reste en vecteur.

Constats : aucun SVG ne porte de graduation ni de chiffre, sauf « 39 89 » (3 écrans) et les mots
« Cigarette / Substitut / Patch » (4) ; presque tous sont **animés**, et le mouvement porte souvent le
sens — une image générée est fixe.

Verdicts : **IA** refonte par image générée · **RET** garder en vecteur, retoucher le dessin · **TQ** tel quel.
« Hybride » : image sans texte, numéro ou mot superposé en HTML/SVG.

| Dossier | IA | RET | TQ |
|---|---|---|---|
| Pourquoi si dur (`psd`) | a1 nœud qui se desserre · a3 manque (personne fatiguée, croix de pharmacie en vecteur) · a7 chemin à deux rampes (sert 3 pages) | a5 objets reliés à la cigarette · a6 dent de scie entre deux cigarettes | a2 tresse · a4 vagues · vignette |
| Nicotine et fumée (`nef`) | b1 clé vers le cerveau, fumée vers poumons/cœur (anatomie à relire) · b3 boîte rangée haut, enfant · b4 cadenas et clés · b8 escalier descendant, rampe | b2 globules et CO · b5 courbes cigarette/substitut · b6 à-coups contre continu · b7 patch + pastille (pastille illisible) | vignette |
| Risques et bénéfices (`reb`) | d1 buste, organes (déjà jugé à refaire) · d3 même base · d4 trois pictos (souffle, tirelire, air clair) | — | d5 chemin à repères · vignette |
| Faux pas et rechute (`fpr`) | f0 escalier vers une porte · f3 marche ratée, rattrapée · f4 patch sur le bras (« ressemble à un pansement ») · f5 soirée, loupe, carte si/alors en vecteur · f7 téléphone, main tendue (hybride « 39 89 ») | f1 sept pas, un gris · f2 deux plateaux · f6 trois sentiers, galets | vignette |
| Prise de poids (`pdp`) | p0 sentier vers une porte · p3 main vers un verre d'eau · p4 patch, bulle de faim en vecteur · p6 marche, flammes éteintes · p7 cœur calme, petit poids · p8 cabinet, téléphone (hybride « 39 89 ») | p1 six silhouettes et flèches (jamais de corps gros/maigre) · p5 plateau qui bascule | p2 courbe · vignette |
| Vapoteuse (`vap`) | v1 deux personnes, cigarette sans braise · v3 deux chemins, entraide · v4 mégot éteint et vapoteuse · v6 flacon rangé haut, cadenas · v7 escalier, vapoteuse sur la marche | v2 fumée chargée contre volute · v5 flamme d'envie et bouffée | vignette |
| Méthodes alternatives (`alt`) | m1 aiguille, goutte, spirale, loupe (« ? » en vecteur) · m3 oreille, points dorés (aucune étiquette) · m4 flacon hors de portée · m5 chemin à rampes + vague · m6 sentiers qui convergent, étiquette vierge · m7 téléphone, ordonnance (hybride « 39 89 ») | — | m2 pendule · vignette |

**Décompte** : 32 IA (dont 3 hybrides à numéro), 13 RET, 12 TQ. Par familles réutilisables (escalier,
« hors de portée des enfants », chemin à rampes, téléphone, patch sur bras, buste), **une vingtaine
d'images** suffisent.

**À trancher** : la perte d'animation (accepter l'état final, ou des diptyques avant/après) ; la relecture
médicale de l'anatomie générée (`nef-b1`, `reb-d1/d3`). La **flamme d'envie** est un code visuel
récurrent : elle reste en vecteur, superposée, pour rester identique d'un écran à l'autre. Règles des
dossiers à reprendre dans chaque message : aucun rouge d'alerte, rien qui retombe, aucune cigarette
valorisée, aucune aiguille plantée dans un corps, aucun texte dans l'image.
