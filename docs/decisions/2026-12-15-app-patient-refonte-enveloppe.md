## 2026-12-15 — App patient : refonte de l'enveloppe (barre, accueil, envie, outils, parcours, sombre)

Brief : `docs/patient/BRIEF.md`, trois paragraphes datés du 2026-12-15 (maquette « l'actuel et la
proposition », bandeau d'Aujourd'hui, deuxième tour) — ils font foi pour le détail des planches.
Règles : inchangées. Plan : `plans/P16/index.md`.

Tranché par Thibault le 2026-12-15, sur la maquette `design/maquettes/patient-canevas.html` (huit
planches « bonnes pour le plan ») et `design/maquettes/bandeau-accueil.html` (piste A).

### Ce que ça change

Seule l'enveloppe de l'app patient change : comment on y circule, ce que montre chaque écran
d'entrée, et dans quel ordre. Le contenu médical, les textes validés, les règles qui décident d'une
carte et les données déjà enregistrées restent ceux d'aujourd'hui. Ce que la personne verra, planche
par planche (le détail est dans le BRIEF, pas ici) :

1. **Aujourd'hui** s'ouvre sur un dessin fixe (trois pierres et la pousse de l'icône), la date et le
   nom, puis **une seule carte** — celle du moment —, « Noter une cigarette », et une ligne
   « Ensuite » qui déplie le reste.
2. **La barre du bas** a cinq cases : Aujourd'hui · Comprendre · **Envie** (au centre, en bleu) ·
   Outils · Parcours.
3. **L'envie** : un toucher lance un exercice — le premier favori parmi les outils qui agissent tout
   de suite, sinon Respirer ; la mesure « avant » devient une échelle facultative sur l'écran.
4. **Outils** s'ouvre sur sept phrases à la première personne, avec une icône chacune.
5. **L'écran d'une situation** montre « Maintenant » d'abord, « Pour la prochaine fois » ensuite.
6. **Un outil ouvert** prend tout l'écran, sans barre du bas ; « J'ai terminé » discret, puis plein.
7. **Mon parcours** est un chemin de pierres, les réglages derrière une roue, le compagnon en
   figure principale, points et niveaux repliés.
8. **Clair et sombre**, tous deux dérivés de l'esthétique actuelle ; en sombre, les dessins gardent
   leurs couleurs sur un cartouche clair et l'ambre ne change pas.

Revers assumés : la victoire, le point du jour et la question se voient moins sur l'accueil (un
toucher de plus, sous « Ensuite ») ; Mon profil et Mes données sont à un toucher de plus (derrière la
roue) ; entre la première et la troisième vague du plan, « Envie » ouvre encore l'ancien écran
d'envie (état de passage voulu).

### Quatre décisions antérieures défaites

Sans cette trace, la prochaine relecture prendrait ces changements pour des régressions.

| Ancienne règle | Nouvelle règle | Raison |
| --- | --- | --- |
| Le compagnon choisi se tient **en tête d'Aujourd'hui, sous les deux gestes** (P10, `plans/P10/index.md` l. 11 ; `2026-12-12-app-patient-compagnon-choix-de-la-maquette.md`) | Il quitte l'accueil et **vit dans Mon parcours**, où il est la figure principale. `CompagnonEnTete` n'est plus monté sur Aujourd'hui (le fichier reste : P16/S4 décide s'il sert à Mon parcours). | Une carte à la fois sur l'accueil : le compagnon en tête en faisait une de plus, toujours présente. Mon parcours, qui dit le chemin parcouru, est sa place naturelle. |
| **Points et niveaux visibles d'office** (`2026-12-11-app-patient-idees-transposees-de-kwit.md`, ajout 6) | **Repliés par défaut** dans Mon parcours, dépliés d'un toucher. Le réglage « Afficher mes points et niveaux » et sa donnée sont inchangés. | Le compagnon porte désormais la progression ; les chiffres restent à un toucher pour qui y tient. Rien n'est perdu ni recalculé. |
| **L'ordre de Mon parcours** réglé au plan P12 (pile de cartes, réglages en tête) | **Le chemin de pierres** : la pierre claire dit le prochain pas, les pierres vertes ce qui est fait ; réglages derrière une roue. | Lire où l'on en est d'un coup d'œil ; le même dessin ouvre Aujourd'hui et Mon parcours. |
| **Le cadre commun des outils sous la barre d'onglets** (P11/S9) | **Plein écran** : la barre du bas se retire quand un outil est ouvert ; on sort par « ‹ ». | Pendant une envie, rien ne doit distraire de l'exercice ; la barre reste à un geste. |

### Réponses de Thibault du 2026-12-15

**(a) Rangement des seize outils.**

- « Maintenant » (dix) : Respirer pour redescendre · Laisser passer la vague — les 4D · Bouger
  10 minutes · Surfer sur l'envie · Occuper les mains et la bouche · Regarder · Jouer · La liste
  anti-ennui · Ma phrase de refus · Traiter le manque — les substituts.
- **Lancés d'office par « Envie » : les sept premiers seulement** (jusqu'à Jouer). Un favori parmi
  les trois autres n'est jamais lancé d'office.
- « Pour la prochaine fois » (six) : Mes plans SI… ALORS… · Faire place nette · Casser la routine ·
  Une semaine d'observation · Se récompenser — la tirelire · Si j'ai un écart — le plan de secours.

**(b) Les sept phrases des situations et leurs regroupements** : validés (G1), avec une retouche —
« Je suis tendu ou stressé » devient « Je stresse, je suis à cran ».

**(c) Respirer** : un bouton fait passer de 5 s / 5 s à 4-7-8 ; une bulle d'info par rythme (texte de
`docs/patient/L3-respirer.md`, à valider) ; Respirer s'ouvre sur le dernier rythme choisi, 5 s / 5 s
la première fois. **Le défaut D25 est clos par ce choix.**

**(d) Deux précisions** : le « premier favori » est **le plus anciennement marqué** ; après une
envie, **on revient d'où l'on vient** (l'envie s'empile sur l'écran courant, elle ne change pas
d'onglet).

### L'ordre de la carte du moment (Aujourd'hui)

Une décision de ce plan, distincte de l'ordre d'affichage d'avant (où l'annonce passait avant
l'objectif). Chaque carte garde sa propre règle d'affichage ; seul le rang est décidé ici :

1. « Où en êtes-vous ? », tant qu'elle est due ;
2. « Pour bien commencer » ;
3. la carte de suivi de l'objectif (jour choisi, question de la semaine, rappel de l'arrêt) ;
4. « Choisir un compagnon » ;
5. l'annonce (un nouveau niveau, sinon une victoire) ;
6. le point du jour ;
7. « À lire aujourd'hui » ;
8. la question pour mieux vous connaître.

La première qui a quelque chose à montrer est la carte ; les suivantes qui ont quelque chose à
montrer se rangent sous « Ensuite », dans le même ordre. La carte est **choisie à l'ouverture de
l'écran** et ne change pas pendant la visite (répondre au point du jour ou choisir un détail ne la
fait pas sauter) ; elle se recalcule à la visite suivante. Seule exception : quand « Où en
êtes-vous ? » reçoit sa réponse, la phrase de renvoi prend sa place.

### Ce qui ne change pas

- Le contenu médical et les textes validés : aucune phrase existante n'est réécrite. Les mots
  nouveaux (« Envie », « Outils », « Parcours », « Ensuite », « Maintenant »…) sont posés marqués
  « à revalider » et listés à chaque arrêt du plan.
- Les clés de stockage : aucune n'est renommée, migrée ni supprimée ; une seule s'ajoute (le rythme
  de Respirer). Favoris, objectif, progression et compagnon se retrouvent tels quels.
- La consultation : identique à aujourd'hui.

### Impact IA

Les sessions de P16 lisent ce fichier et le BRIEF ; une relecture qui verrait le compagnon absent de
l'accueil, des points repliés, un Mon parcours réordonné ou un outil sans barre du bas doit s'y
reporter avant de parler de régression.
