## 2026-12-12 — App patient : neuf choix de maquette pour le compagnon, et animations passives

Brief : inchangé — `docs/patient/BRIEF.md` garde sa rédaction ; seule sa ligne de lien vers la maquette sera mise à jour (plan P9, S3).
Règles : inchangées
Complète `2026-12-12-app-patient-compagnon-qui-evolue.md` (la décision de référence : un compagnon choisi parmi trois familles, cinq stades puis un détail par niveau). Rien n'y est défait ; ici, les choix laissés ouverts sur la maquette sont tranchés.

Tranché par Thibault le 2026-12-12, sur les neuf planches de `design/maquettes/compagnon.html`. Choix B sauf indication contraire. Le plan qui applique ces choix à la maquette est `plans/P9/` ; il dépend de P8, dont la validation de la vague 2 reste à donner.

### Ce que ça change

Neuf choix, puis une demande en plus :

1. **Style des dessins : B, aplats doux à deux ou trois teintes.** Des formes pleines, sans contour ni dégradé. Les trois familles gardent le même traitement.
2. **Croissance : B, même taille, forme qui change.** Le compagnon ne grandit pas à l'écran ; ce qui change d'un stade à l'autre, c'est sa forme (une racine qui s'ancre, un feuillage qui se déploie, une forme qui se dénoue).
3. **Compagnons : B, deux par famille, six en tout.** Deux compagnons par famille (être vivant, plante, forme abstraite), au lieu d'un seul : la personne a un vrai choix entre deux.
4. **Catalogue de détails : B, huit par famille.** Huit détails (couleur, accessoire, décor) par famille, parmi lesquels la personne en choisit un à chaque passage de niveau après le niveau 5.
5. **Choix du compagnon : A, une carte sur Aujourd'hui.** La proposition apparaît sous forme de carte. « Plus tard » ne la fait pas disparaître : elle range le choix dans Mon parcours.
6. **Place du compagnon sur Aujourd'hui : B, en tête, sous les deux gestes.** Le compagnon est la première chose visible après les deux gestes principaux.
7. **Moments d'annonce : A, sobre.** Le passage de niveau s'annonce dans la carte d'annonce existante, sans écran nouveau.
8. **Mon parcours : A, chiffres masqués.** Points et niveaux peuvent être masqués ; le compagnon reste visible, au stade atteint.
9. **Tous les détails choisis : A, le niveau monte sans rien débloquer, et l'écran le dit.** Quand il n'y a plus de détail à choisir, le niveau continue de monter en numéro, et l'écran l'annonce tel quel plutôt que recycler des détails.

**Demande en plus : animations passives du compagnon.** Le compagnon respire (une lente variation d'échelle) et oscille (un balancement léger), en permanence et sans rien demander à la personne. Ces animations doivent s'arrêter si la personne a demandé moins de mouvement dans ses réglages du système (`prefers-reduced-motion`).

### Pourquoi

- Les choix B (style, croissance, compagnons, catalogue) donnent du choix sans augmenter la charge : le même traitement pour toutes les familles, des formes qui se reconnaissent d'un stade à l'autre.
- La carte et « Plus tard » (choix 5) gardent la proposition **jamais imposée** : la décision de référence veut qu'une app sans compagnon reste complète.
- Chiffres masqués sans compagnon masqué (choix 8) : pour une personne que le décompte met mal à l'aise, le compagnon sans chiffre reste la forme la plus douce de la mécanique.
- Le niveau qui monte sans rien débloquer (choix 9) dit la vérité : pas de contenu caché, pas de détail recyclé pour faire illusion.
- Les animations passives répondent à la demande d'une présence : un compagnon qui semble vivant, sans texte ni message.

### Ce que ça ne change pas

- Garde-fous de `docs/patient/L3-tenir-ajouts.md` (§0 et §M) : rien n'est tiré au hasard, le compagnon ne régresse jamais, aucun stade ni détail ne porte un nom qui évoque l'arrêt, la santé ou un statut.
- Aucun texte prêté au compagnon : pas de bulle, pas de phrase, pas de « il te dit… ». Aucun contenu nouveau à sourcer.
- Changer de compagnon ne fait rien perdre : le détail choisi pour l'ancien est gardé.
- Aucun code dans `src/` n'est touché par cette décision. Elle se joue sur la maquette ; le plan du code viendra après la validation.

### Ce que ça coûte

- **Des dessins de plus** : six compagnons (deux par famille) et huit détails par famille, soit vingt-quatre détails. Ce n'est pas du texte ; c'est le gros du travail de la maquette, et il ne se juge qu'à l'écran.
- **Des animations à tenir propres** : deux mouvements, qui ne doivent ni gêner la lecture ni tourner en boucle lourde sur un téléphone ancien.
- **Un jugement humain à rendre** : le rendu, la sobriété, et si les deux compagnons d'une même famille se distinguent vraiment. Ce jugement reste en attente, consigné dans `docs/patient/VALIDATION.md`.

### Options écartées

Les variantes non retenues sont celles des planches de la maquette (style A et C, compagnons en plus ou en moins, places alternatives) : Thibault a tranché chacune sur planche, elles ne sont pas reprises ici.

### Suite

- Plan `plans/P9/` : trois sessions, dans l'ordre. S1 (dessins : style, croissance, six compagnons, catalogue de huit détails) ; S2 (écrans et animations passives) ; S3 (republication de la maquette en Artifact, lien dans le brief).
- Le plan dépend de P8 : la validation de la vague 2 de P8 reste à donner par Thibault avant tout lancement.
- Le jugement humain des neuf choix reste à rendre sur la maquette republiée (`docs/patient/VALIDATION.md`), pas dans cette décision.
