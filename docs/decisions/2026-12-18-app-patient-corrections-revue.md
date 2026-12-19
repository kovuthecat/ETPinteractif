# 2026-12-18 — App patient : corrections de la revue critique du 18 décembre

Brief : inchangé — le brief de l'app patient, `docs/patient/BRIEF.md`, a été mis à jour par P18/S8 (commit 1924993)
Règles : inchangées

## Contexte

Revue critique de l'app patient (bundle `patient`, `/patient/`) menée le 2026-12-18 au navigateur
in-app, à 375 × 812, en partant d'un appareil vide : présentation, question d'objectif, Aujourd'hui et
Mon parcours au premier jour, parcours « Qu'est-ce qui se passe ? », chacun des dix-sept outils. Les
corrections retenues ont été tranchées sur maquette, case par case.

- Maquette : https://claude.ai/artifact/NKhfRmaszNB84KLnHzhk3y — source
  `design/maquettes/corrections-revue.html` (onze planches).
- Plan d'exécution : `plans/P18/index.md`.

## Décisions préalables (questions du 2026-12-18, avant maquette)

1. Sessions parallèles activées.
2. Textes médicaux qui disaient trop : **atténués directement** dans ce plan (dire moins, jamais
   autre chose ; aucun chiffre nouveau), à relire ensuite.
3. Rangement des outils et sept phrases (contenu validé en P16/P17) : ne changent que par ce qui est
   coché sur la maquette.
4. Une 4e réponse à « Où en êtes-vous ? » entre dans ce plan ; le format de donnée de l'objectif
   change (accepté).

## Maquette — retour (choix collés le 2026-12-18)

Toutes les recommandations retenues, sauf la planche 10 « Bouger » (gardée telle quelle, c'était la
recommandation) et une remarque en planche 11.

1. **Présentation et objectif** : quatre réponses ; la nouvelle **en premier** : « Je n'y suis pas
   encore » / « Je me pose des questions sur mon tabac, sans avoir décidé. » ; « Plus tard » devient
   un lien discret. Écran 2 de la présentation : « Au centre de la barre du bas, « Envie » lance tout
   de suite un exercice. « Autre chose ? » en propose d'autres, ou vous laisse dire ce qui se passe. »
   Écran 4 : « Vous pouvez tout effacer quand vous voulez : dans Mon parcours, touchez la roue, puis
   « Mes données ». »
2. **« Je n'y suis pas encore »** : repère sans date ni chiffre (« Prenez le temps qu'il faut. Rien ne
   presse ici. » + « Changer de réponse »), trois premiers pas de réflexion sous le titre « Pour
   commencer à y voir clair » : « Ce qui compte pour moi » (→ Mes motivations), « Ce qui m'inquiète »
   (→ Je dépasse mes craintes), « Comprendre ma dépendance » (→ Pourquoi c'est si dur) — textes de la
   planche 2. Aucun défi. La carte « Où en êtes-vous aujourd'hui ? » revient d'elle-même **une fois
   tous les quatorze jours**, discrète, sous la carte du moment. « Noter une cigarette » reste sur
   Aujourd'hui, en bas. Mon parcours montre le même repère à la place du compte à rebours.
3. **Aujourd'hui au premier jour** : compte à rebours (ou repère de l'objectif) **en tête** ; carte
   « Mon prochain pas » avec **un seul pas**, le premier non fait, son rang (« 2 sur 5 ») et « Voir
   tous mes premiers pas » qui déplie la liste (pas faits cochés) ; le bandeau sur l'accompagnement
   disparaît (le pas « Prévoir mes aides » dit la même chose). « Ranger dans Mon parcours » devient
   « Ne plus afficher ici » ; « Choisir mes repères › » quitte Aujourd'hui pour Mon parcours, sous
   « Ce que je veux voir en ouvrant l'app ». Le choix du compagnon n'est proposé **qu'après un premier
   geste** (outil terminé, envie traversée ou premier pas fait).
4. **Mon parcours** : chemin aux titres exacts — « Fait » (objectif posé), « Prochain pas » (carnet),
   « À essayer » (défi), « Ce que j'ai fait » (seulement ce qui est fait ; vide : « Vos victoires
   viendront ici : envies traversées, outils essayés, jours tenus. »). Niveau et compagnon après le
   premier point. Le bouton « J'ai laissé passer une envie » devient « J'ai tenu face à une envie, sans
   l'app », dans « Ce que j'ai fait ». Le 3114 : **« Si vous avez des idées noires »** partout.
5. **Carnet** : sept pastilles facultatives « C'était plutôt… » (le manque, un moment d'habitude, le
   stress, l'ennui, avec d'autres, un plaisir, fatigue/faim — une par phrase de « Qu'est-ce qui se
   passe ? »), texte libre en plus ; le carnet peut alors dire le moment le plus fréquent de la semaine
   et proposer l'outil qui va avec. Noms : « Mon carnet » partout ; « Suivre mes cigarettes jusqu'à la
   date » → « Donner mon chiffre de la semaine » ; défi « Noter chaque cigarette pendant une semaine »
   retiré ; l'outil « Une semaine d'observation » reste et ouvre le carnet.
6. **Fin d'envie quand on a fumé** (« Pas cette fois ») : « + Noter cette cigarette dans mon carnet »
   (pré-rempli : heure, moment s'il a été dit) et, pour « J'ai arrêté » seulement, « Mon plan de
   secours › ». L'envie se mesure avec **les onze cases, au début et à la fin** (le curseur disparaît).
7. **« Qu'est-ce qui se passe ? »** : **un seul toucher** — la phrase ouvre les outils réunis de ses
   situations ; les situations deviennent des pastilles facultatives (« Tout » par défaut). Pendant une
   envie, la barre du bas reste cachée et « Revenir à mon exercice » ramène à l'exercice laissé.
   Libellés **en voix patient, dans l'app seulement** (la consultation garde les siens) : table de la
   planche 7 (« Je m'ennuie · J'ai le moral en baisse », « Je veux me faire plaisir · J'ai besoin d'un
   coup de fouet », « Le café · Après manger · La pause · En voiture · Sur mon téléphone », « L'envie
   est très forte · Je suis irritable · Je suis nerveux », « Je dors mal · J'ai du mal à me concentrer
   · J'ai faim »).
8. **Rangement** (six changements cochés) : en tête de « Maintenant », l'outil propre à la situation
   passe devant les 4D ; moments d'habitude : « Casser la routine » en « Maintenant », présenté
   « Changer un détail, maintenant » ; « Respirer » ajouté au manque et à l'envie irrépressible ;
   « Occuper les mains et la bouche » passe en « Pour la prochaine fois » ; liste « Tous les outils »
   repliée en bas d'Outils, rangée en deux temps ; « Si j'ai un écart » en entrée directe en tête
   d'Outils, à côté de Mes motivations et Je dépasse mes craintes.
9. **Intérieur des outils** (dix changements cochés) : Surfer ne repose plus la question à 30 s
   (« Gardez ce mot en tête : c'est ce qui accompagne l'envie. ») ; Bouger « Je ne peux pas bouger » =
   exercice guidé 5 × (10 s serrer, 10 s relâcher), principe affiché une fois ; 4D : Se détendre lance
   Respirer, Détourner propose Jouer ou Regarder, D'eau « Buvez un grand verre d'eau, lentement. » ;
   anti-ennui : « Piocher une idée », et « Sortir prendre l'air 5 minutes » → « Faire quelques pas là
   où je ne fumais pas » ; SI…ALORS : le SI se choisit parmi des moments concrets, explication
   au-dessus du formulaire ; Casser la routine : rituels « En voiture » et « Sur mon téléphone » ;
   Tirelire : pour « J'ai arrêté », somme déjà économisée depuis la date d'arrêt, « si vous arrêtiez »
   pour qui diminue ; Substituts en pleine envie : « Si un professionnel vous a conseillé une forme
   rapide (gomme, pastille, spray), c'est le moment de la prendre. » (**texte médical nouveau, validé
   par Thibault sur la maquette**) ; Jouer : une ligne de consigne en haut de chaque jeu ; « J'ai
   terminé » ne compte l'outil qu'après un geste dedans.
10. **Textes médicaux atténués** : Substituts, SI…ALORS (texte **et** étiquette « Recommandé par les
    experts en tabacologie »), Respirer, Plan de secours, 4D (courbe sans repère de temps, minuteur qui
    compte le temps passé, fin quand on veut) — textes exacts de la planche 10. **Bouger garde « 20 à
    30 minutes »** (chiffre sourcé).
11. **Petits correctifs** : tous retenus (Suivant de Mes motivations, un seul style de retour « ‹ »,
    marge sous « J'ai terminé », introduction des craintes fondue dans le premier écran, outils qui
    occupent l'écran). **Remarque de Thibault : « un seul style d'outil de respiration ».**

### Lecture de la remarque « un seul style d'outil de respiration »

Comprise comme : **un seul rythme**, la cohérence 5 s / 5 s que l'outil lance déjà ; le 4-7-8
disparaît de l'app (consigne de la fiche, plans SI…ALORS, 4D, textes ; la consultation garde son
sélecteur, voir plus bas). La consigne de la planche 10 devient
donc « Inspirez et expirez lentement, 5 secondes chacun, quelques minutes. », sans « Autre rythme ».
Si un autre écran dessine la respiration autrement (cercle, rythme), il reprend le même exercice.
À corriger par Thibault si la remarque visait autre chose.

## Choix techniques rendus au cadrage du plan

- **4e réponse = une 4e valeur d'objectif** (`OBJECTIFS` passe de trois à quatre), non un « null
  qualifié » : les tables typées par objectif (`Record<Objectif, …>`) refusent alors de compiler tant
  qu'elles n'ont pas la nouvelle entrée — le compilateur fait l'inventaire. Revers : les branches
  écrites en `objectif === 'x' ? … : défaut` ne cassent pas ; elles sont auditées une à une (liste de
  l'enquête du 2026-12-18 dans `plans/P18/S1.md`). Une version ancienne de l'app qui lirait la
  nouvelle valeur la ramène à « pas de réponse » (lecture tolérante existante) : acceptable, rien ne
  quitte l'appareil.
- **« J'ai terminé » après un geste** : le cadre d'outil de l'app (`CadreOutil`) détecte lui-même un
  geste (clic ou saisie sur un élément interactif de l'outil, par délégation d'événements) ; aucun
  outil partagé n'est modifié pour cela, la consultation n'est pas touchée.
- **Libellés patient des situations** : une table propre à l'app (`src/patient/`), indexée par
  identifiant de situation ; le contenu partagé (`src/content/tabac/`) garde ses noms.

### Arbitrages rendus après la critique du plan (2026-12-18)

- **La consultation ne change pas, sauf les textes atténués de `src/content/tabac/outils.ts`** : la
  revue portait sur l'app patient seule (« uniquement dans l'app patient »). Le 4-7-8 disparaît de
  l'app (y compris une valeur `'478'` déjà mémorisée dans `etp.patient.respirer`, relue comme la
  cohérence) ; le sélecteur à deux rythmes reste dans la consultation. Les changements d'intérieur
  d'outils partagés passent par la forme app (`formeApp`) ; l'instantané de la consultation ne
  bouge que pour les textes atténués.
- **Délai de quatorze jours** de la carte « Où en êtes-vous aujourd'hui ? » : il repart de la
  dernière fois où la carte a été montrée ou où une réponse a été donnée ; la date est gardée dans
  l'état de l'objectif et relue par la lecture tolérante.
- **« J'ai terminé » sans geste** ferme l'outil sans le compter (texte de la planche 9) ; en mode
  envie, la fin d'envie suit quand même. Les outils sans geste possible (lecture : Mes raisons,
  substituts ; Regarder, qui a sa propre fin) figurent sur une liste d'exemptions explicite, testée.
- **« Fait » d'un premier pas** : déduit de ce qui est déjà stocké (date d'arrêt choisie, outil
  ouvert ou terminé, raisons écrites, craintes cochées, dossier lu), sans nouvelle clé si possible.
- **Clés** : aucune nouvelle clé hors `etp.patient.` ; les clés existantes des outils partagés
  (`etp.tabac.…`) restent où elles sont, couvertes par la sauvegarde et « Tout effacer ».
- **Textes renommés dans une liste à cocher** (anti-ennui, rituels) : l'ancien texte mémorisé est
  relu comme le nouveau, pour ne pas perdre la coche ni créer de doublon.

## Règles à tenir

- Persistance : données sur l'appareil seulement (`etp.patient.`), jamais de réseau ; toute clé
  nouvelle part dans la sauvegarde et dans « Tout effacer ».
- Aucune dépendance runtime ajoutée.
- Pas de balance décisionnelle (R9) dans les écrans de « Je n'y suis pas encore » : aucun texte ne
  fait lister ce que le tabac apporte.
- Jamais de durée d'envie affichée.
- Les fiches d'outils sont partagées avec la consultation : un texte atténué y change aussi ; ses
  instantanés se régénèrent pour ce seul texte.
