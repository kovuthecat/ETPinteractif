# Charte de redessin PNG → SVG (proposition, 2026-12-19)

But : proposer, pour chaque illustration PNG de l'app, une version SVG écrite à la main — fixe, ou animée
quand le mouvement porte le message (une technique de prise de substitut, une clé qui ouvre une cellule,
une vague qui monte et redescend, un cœur qui bat…). L'utilisateur choisira image par image.

## Style — « style A » de l'app (src/patient/illustrations/illustrations.module.css)
- Aplats doux, **pas de dégradé, pas de filtre, pas d'ombre portée floue**. Formes peu nombreuses, sûres, courbes.
- Contour général noir : **non**. Un trait d'encre fin (#4c575f, stroke-width 3–5 sur 512, stroke-linecap round)
  est permis pour les détails qu'un aplat ne rend pas : doigts, bouche, yeux, sourcils, nervures, flèches.
- Volume : au plus une teinte plus sombre (ombre) et une plus claire (reflet) par forme, en aplat.
- Fond **transparent** (aucun rect de fond) : la page pose la carte crème. Exception : produit-* (vignettes produit carrées), qui peuvent garder un fond.
- Pas de texte dans le dessin, sauf si l'original en porte un indispensable (le noter).
- Fidélité : **même sujet, même message, même composition générale** que l'original. On simplifie, on n'invente
  pas de contenu médical. En cas de doute sur ce que montre l'original, le noter.

## Palette (hex figés, reprise des jetons de l'app)
fond-crème #fbf4ea · sol #e7e0d7 · encre #4c575f · gris #acb2b7 · peau/cigarette #ecb69f · rose #f3c7cd
flamme #e8721c · flamme-int #f8cf68 · or #e1b75c · eau #7ec9ed · bleu #63a8cf · bleu-foncé #347a9f · nav #236682
vert #afd7af · vert-foncé #5d8f5e · confort #578859 · toxique #b94739 · vigilance #b88513 · texte #271d17
Sémantique de l'app : vert = confort/protecteur, rouge = toxique/danger, ambre = vigilance. Une coche ✓ verte / un
interdit rouge suivent ce code.
Aliments et objets : leurs couleurs naturelles sont permises, en teintes douces cohérentes avec la palette
(ex. rouge pomme #d9553f, orange carotte #e98a3a, jaune banane #f2cf5b, violet aubergine #6e4a7e, brun pain #c98d4f,
mie #f3dfb8, vert feuille #7fae5f, chair saumon #f0937a). Ajouter une teinte : la garder douce, pas fluo.

## Technique
- `viewBox` = dimensions de l'original (512×512 → `0 0 512 512` ; les substitut-* en 900×H). Pas de width/height.
- `xmlns="http://www.w3.org/2000/svg"`, `role="img"` et un `<title>` court en français.
- Coordonnées entières (ou 1 décimale), SVG lisible et indenté, **≤ 7 Ko** par fichier (≤ 12 Ko pour substitut-*).
- **Préfixe obligatoire** : toute classe CSS, tout id (clipPath, mask, symbol), tout nom de @keyframes commence par
  le préfixe `x-<theme>-<id>-` (ex. `x-tabac-vf-vague-`), car tous les SVG seront collés dans une même page.
  Préfère `<use href="#…">` seulement avec des id préfixés.
- Animation : en CSS dans un `<style>` interne au SVG (pas de SMIL, pas de JS).
  * L'**état de base de chaque élément est l'état final** = l'image fixe qui reste lisible si l'animation est coupée.
  * Pour la proposition, l'animation boucle (`infinite`) sur un cycle de 4 à 9 s, avec un temps de pause lisible.
  * Toujours terminer le `<style>` par :
    `@media (prefers-reduced-motion: reduce){ .x-<theme>-<id>-a, .x-<theme>-<id>-a * { animation: none !important; } }`
    et poser la classe `x-<theme>-<id>-a` sur le `<svg>` racine des SVG animés.
  * N'anime que transform et opacity (transform-box: fill-box; transform-origin explicite). Jamais un élément filtré.
- Animer **seulement si le mouvement sert la compréhension** (geste technique, séquence, mécanisme, rythme,
  symptôme qui bouge : tremblement, battement, sueur qui perle). Un aliment, un organe statique : fixe.

## Livrable de chaque lot
1. Un fichier par image : `design/maquettes/illustrations-svg/svg/<theme>/<id>.svg` (id = nom du PNG sans .png).
2. Un fichier `design/maquettes/illustrations-svg/notes-<lot>.tsv`, une ligne par image, 3 colonnes séparées
   par une tabulation : `<theme>/<id>` · `fixe` ou `anime` · une phrase (≤ 160 car.) : ce qui est animé et
   pourquoi, ou ce qui a été simplifié, ou un doute. Pas d'en-tête.
3. Vérifier que chaque fichier se parse : `python -c "import sys,xml.etree.ElementTree as E;[E.parse(f) for f in sys.argv[1:]]" <fichiers>`

## Maquette de choix
Artefact (privé) : https://claude.ai/artifact/61ifWBuiFJ5MCsconisZoq — 167 cartes PNG/SVG, choix par image,
bouton « Copier mes choix ». Régénérer : `python design/maquettes/illustrations-svg/build.py`
(recommandations pré-cochées : `reco.json` ; notes par image : `notes-*.tsv`).

## v2 — trait d'encre (substituts)
La v1 en aplats sans contour rend les personnages grossiers. La v2 (`v2/`) retrace chaque original
au **trait d'encre** : encre #3b2a1f, épaisseur 2,5 environ, bouts ronds, fonds crème, cercles olive
#8a9a5e. Méthode : relever les coordonnées sur l'original quadrillé, puis vérifier en superposition
(`v2/atelier.html`, après `python v2/apercu.py`).
Artefact de jugement (privé) : https://claude.ai/artifact/Ep6efxeQasRXtGLDVRvtDG. Il compare les
six substituts (original, v2 animée, v1). Régénérer : `python design/maquettes/illustrations-svg/v2/comparer.py`.
