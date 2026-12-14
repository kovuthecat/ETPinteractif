## 2026-12-13 — App patient : vingt-quatre compagnons redessinés, quatre familles, détails propres à chacun

Brief : inchangé — le brief de l'app patient, `docs/patient/BRIEF.md`, a sa ligne de lien vers la maquette mise à jour dans le même commit ; le reste garde sa rédaction.
Règles : inchangées
Amende `2026-12-12-app-patient-compagnon-choix-de-la-maquette.md` sur ses choix 1 à 4 (style, taille, nombre de compagnons, catalogue de détails). Ses choix 5 à 9 (carte de choix, place sur Aujourd'hui, annonce sobre, chiffres masqués, changer ne fait rien perdre) et tous les garde-fous de `2026-12-12-app-patient-compagnon-qui-evolue.md` restent entiers.

Tranché par Thibault le 2026-12-13 sur `design/maquettes/compagnon-v2.html` (https://claude.ai/artifact/MMjjXHVqGhsYEZWLb5Mj8Y) : « Je prends tout ». Rien n'est encore dans l'app : le câblage fait l'objet d'un plan à part.

### Décision

Ce que la personne verra de différent dans l'app, une fois câblé :

1. **Vingt-quatre compagnons au lieu de six**, six par famille. Êtres vivants : petit être, oiseau, renard, papillon, grenouille, hérisson. Plantes : pousse fleurie, arbre, cactus, lotus, bambou, fougère. Formes abstraites : rosace, constellation, cristal, cairn, arc-en-ciel, mosaïque. Les six compagnons d'aujourd'hui gardent leur place (les « pétales » deviennent la rosace) : qui a déjà choisi retrouve le sien, redessiné.
2. **Une quatrième famille, les lieux** : phare, moulin, pont, île, montagne, voilier.
3. **Dessins plus aboutis** : toujours des aplats sans contour ni dégradé, mais chaque teinte reçoit une ombre et un reflet, et chaque compagnon a sa propre palette.
4. **Les premiers stades peuvent être petits** (une graine, un œuf, une première pierre) : le compagnon grandit à l'écran. Le choix « même taille » du 2026-12-12 est abandonné.
5. **Huit détails par compagnon, et non plus par famille** : trois accessoires propres à lui, portés et dessinés pour sa forme ; deux couleurs propres à lui ; trois décors communs à sa famille, peints derrière lui.
6. **Un mouvement passif propre à chaque compagnon** (la queue du renard remue, les ailes du moulin tournent, les étoiles scintillent), coupé quand l'appareil demande moins de mouvement.

Les listes exactes (accessoires, couleurs, décors, mouvements) font foi dans la source : `design/maquettes/compagnon-v2-dessins.cjs` (`SERIES`, `COULEURS`, `DECORS`, `MOUVEMENTS`).

### Contexte

Retour de Thibault sur les dessins du plan P10 : trop peu de choix, plantes « particulièrement mal faites », surtout à leurs premiers stades. La maquette a été reprise en cinq tours le 2026-12-13.

### Alternatives envisagées

- Garder la même taille à tous les stades : écarté, c'est ce qui rendait les premiers stades des plantes illisibles.
- Accessoires communs à la famille, posés au même endroit : écarté, ils tombaient mal sur la moitié des formes.
- Une cabane et un château parmi les lieux, un escargot parmi les vivants : retirés à la demande, remplacés par le voilier et le hérisson.

### Raison du choix

Le compagnon n'a de valeur que si la personne le trouve beau et le sent sien : un vrai choix, et des détails qui lui vont.

### Conséquences

- Le catalogue passe de 6 à 24 identifiants et de 24 à 144 accessoires et couleurs dessinés ; le fichier des dessins grossit d'autant (poids du bundle patient à mesurer au câblage).
- Les détails déjà choisis par une personne (numéros 1 à 8) désignent désormais d'autres dessins : à traiter au câblage, sans rien lui faire perdre.
- Restent à juger à l'écran (N2), car la maquette n'a été contrôlée que par rendu d'image et jamais dans un navigateur : vitesse et ampleur des mouvements ; couleurs calculées inégales (grenouille, hérisson) ; décors communs mal assortis à certains dessins (barrière et lotus, nuages et arc-en-ciel) ; lisibilité des accessoires du papillon ; rendu chargé quand tous les détails sont cumulés.

### Impact IA

Source visuelle unique : `design/maquettes/compagnon-v2-dessins.cjs` (fonctions pures, stade → SVG). Le câblage la porte dans `src/patient/monCompagnon/` sans ajouter de dépendance ; les garde-fous du compagnon (rien au hasard, jamais de régression ni d'état triste, aucun nom évoquant arrêt ou santé, aucun texte prêté au compagnon, ni fumée ni flamme dans les dessins) valent pour les vingt-quatre.
