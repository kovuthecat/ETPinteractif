## 2026-12-12 — App patient : un compagnon choisi, qui grandit avec les niveaux

Brief : inchangé — le brief de l'app patient, `docs/patient/BRIEF.md`, est mis à jour dans le même commit
Règles : inchangées

Complète `2026-12-11-app-patient-idees-transposees-de-kwit.md` (niveaux et points) sans rien y
défaire : le barème, les seuils, « jamais un point retiré » et le réglage « Afficher mes points et
niveaux » restent entiers. Tranché par Thibault le 2026-12-12, en cinq questions posées par Claude.

### Ce que ça change

Aujourd'hui, un passage de niveau ne change qu'un numéro (« Niveau 4 »), et le mot « compagnon »
ne désigne qu'une carte de lectures proposées (« À lire aujourd'hui »). Après cette décision :

1. **La personne choisit un compagnon**, parmi trois familles : un **être vivant**, une **plante**,
   une **forme abstraite**. C'est une image, présente sur Aujourd'hui et dans Mon parcours.
2. **Le compagnon n'a pas de voix à lui.** Il apparaît à côté de ce que l'app dit déjà : la carte
   « À lire aujourd'hui », les annonces de victoire et de niveau, la phrase après un écart. Aucun
   texte nouveau ne lui est prêté, donc aucun contenu nouveau à sourcer ni à relire en G1.
3. **Niveaux 1 à 5 : il grandit.** Un dessin par stade, pour chacune des trois familles.
4. **Après le niveau 5 : un détail choisi par niveau.** À chaque passage, la personne choisit un
   détail parmi deux ou trois (couleur, accessoire, décor). C'est ce qui répond au « sans limite de
   niveau » déjà décidé.
5. **Changer de compagnon ne fait rien perdre.** Le nouveau apparaît au stade déjà atteint ; les
   détails choisis pour l'ancien sont gardés et reviennent si la personne y revient.

6. **Sa croissance est une métaphore du chemin parcouru dans le sevrage**, pas de l'état du
   sevrage. Elle figure ce que la personne a construit par ses gestes (envies traversées, outils
   apprivoisés, défis), et l'imagerie peut évoquer le sevrage : des racines qui s'ancrent, quelque
   chose qui se déploie, une forme qui se dénoue. Elle n'affirme rien sur « où en est l'arrêt » :
   elle reste vraie pour les trois objectifs et après un écart. Précisé par Thibault le 2026-12-12.

**Ce que ça ne change pas** : aucun outil, aucune fiche, aucun contenu n'est verrouillé derrière un
niveau. Le déblocage ne porte que sur l'apparence du compagnon.

### Pourquoi

Le besoin nommé par Thibault n'est ni « des niveaux moins froids » ni « une raison de revenir »,
mais **une présence qui accompagne**, à laquelle la personne s'attache. Les niveaux sont le moyen
de la faire vivre, pas le but. D'où deux conséquences :

- **le choix** (famille, puis détails) compte autant que l'évolution : on s'attache à ce qu'on a
  choisi et composé ;
- **le niveau suit la personne**, porté par le compagnon du moment. La formule du brief, « les
  niveaux sont ceux du compagnon, pas de la personne », se lit désormais ainsi : c'est le compagnon
  qui *montre* le niveau, mais changer de compagnon ne remet rien à zéro. Un compteur par compagnon
  aurait fait de tout changement une perte visible, ce que les garde-fous interdisent.

### Garde-fous repris, sans exception pour le compagnon

Ceux de `docs/patient/L3-tenir-ajouts.md` (§0 et §M) s'appliquent tels quels :

- rien n'est tiré au hasard : un détail se **choisit**, il ne se gagne pas dans un coffre ;
- le compagnon ne régresse jamais, ne « s'affaiblit » pas, ne « souffre » pas d'une cigarette notée,
  d'une absence ou d'un changement d'objectif ; aucun état triste ou malade ;
- aucun stade ni détail ne porte un nom qui évoque l'arrêt, la santé ou un statut ;
- aucun stade ne promet l'arrêt ni ne s'affiche comme la preuve d'un progrès de santé.

### Propositions de Claude, à confirmer sur maquette (non tranchées par Thibault)

- **Le choix du compagnon est proposé, jamais imposé** : « Plus tard » possible, et une app sans
  compagnon reste complète (comme l'objectif, proposé sans être exigé).
- **Masquer points et niveaux ne masque pas le compagnon** : les chiffres disparaissent, l'image
  reste au stade atteint. Pour une personne que le décompte met mal à l'aise (constat E du rapport),
  un compagnon sans chiffre est la forme la plus douce de la mécanique.
- **Quand tous les détails dessinés sont choisis**, le niveau continue de monter en numéro, sans
  rien débloquer : le dire tel quel plutôt que recycler des détails.

### Options écartées

- **Stades seulement** : après le dernier stade dessiné, plus rien ne se passe à l'écran.
- **Détails dès le début, sans stades** : pas d'effet « il a grandi ».
- **Le compagnon a ses propres phrases** : présence plus forte, mais chaque phrase est un texte
  nouveau à relire contre les interdits (aucun constat sur la personne, aucune promesse).
- **Chacun son niveau** et **choix définitif** : l'un fait d'un changement une perte, l'autre laisse
  la personne avec un choix qu'elle regrette.
- **Des stades calqués sur les étapes du sevrage** (préparer, arrêter, tenir) : la croissance
  devrait suivre l'objectif et la date d'arrêt, plus les points ; cela exclut qui diminue, pose la
  question du stade après une rechute et contredit le barème du 2026-12-11.
- **Deux progressions séparées avec un air de famille** (compagnon pour les gestes, frise pour
  l'arrêt) : deux lectures à l'écran, à ne pas confondre.
- **Ne pas le faire** : les niveaux resteraient un numéro nu ; écarté parce que le besoin est la
  présence, que le numéro ne rend pas.

### Ce que ça coûte

- **Des dessins** : 3 familles × 5 stades, plus un catalogue de détails par famille. C'est le gros
  du travail, et il ne peut pas être jugé sans être vu : la suite est une **maquette**.
- **Des données en plus sur le téléphone** : le compagnon choisi et les détails choisis par
  compagnon (magasin local, exporté, restauré et effacé comme le reste ; jamais de réseau).
- **Un nom à clarifier dans le code** : `src/patient/compagnon/` désigne aujourd'hui les règles de
  la carte « À lire aujourd'hui ». Le plan du code dira si le dossier garde ce nom.

### Suite

Chantier à mener, en deux temps : (1) **maquette** des designs, publiée en Artifact, avec les
variantes à départager ; (2) **plan du code**, une fois la maquette choisie.

### Grille de préparation, état final

| Dimension | État | Preuve |
| --- | --- | --- |
| problème concret | READY | besoin nommé par Thibault le 2026-12-12 : une présence qui accompagne |
| résultat visé | READY | les cinq points de « Ce que ça change » |
| vérification | OPEN — décision (Thibault, sur maquette) | l'attachement est un jugement humain (N2) ; aucune mesure possible hors ligne et sans collecte |
| périmètre | OPEN — décision (Thibault, sur maquette) | style des dessins, nombre de compagnons par famille, taille du catalogue de détails, les trois propositions de Claude ci-dessus |
| cohérence | OPEN — recherche (agent, au plan) | place à l'écran sur Aujourd'hui (déjà chargé : gestes, repères, annonce, carte de suivi, point du jour, carte de lectures) ; format des dessins compatible hors ligne (SVG dans le bundle, comme les badges) |
