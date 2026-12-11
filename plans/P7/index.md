# Plan P7 — App patient : écrans existants refaits, puis L3 « Tenir » en code   (rédigé par Fable)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-11
Parallèle : oui

## Objectif d'ensemble
Faire passer dans l'app patient ce que tu as décidé sur maquette et dans les deux docs d'autorité de
L3. À la fin de ce plan, ce qui n'est pas vrai aujourd'hui :
- les écrans existants ont la forme choisie le 2026-12-10 : sur Aujourd'hui, deux gestes côte à côte
  et une question de test repliée ; Comprendre s'ouvre sur un sommaire ; Mon parcours montre d'abord
  la tendance ;
- l'app demande à la personne où elle en est — « je prépare un arrêt », « je diminue », « j'ai
  arrêté » — et Mon parcours change en conséquence : une durée et la frise des jalons pour qui a
  arrêté ; deux chiffres et des journées sans tabac pour qui diminue, sans jalon ni bénéfice santé ;
  une date pour qui prépare. Changer d'objectif n'efface rien ;
- une envie se traverse avec ses propres raisons sous les yeux, se mesure avant et après, et compte ;
  les gestes de la personne s'accumulent en victoires, en points et en niveaux qui ne baissent
  jamais ; un point du jour facultatif existe ; l'accueil montre les repères qu'elle a choisis ;
- les textes qui supposaient l'arrêt, « Surfer sur l'envie » et cinq jalons non étayés sont corrigés
  une fois, pour l'app et pour la consultation.

Ce plan ne code pas ce que débloque un passage de niveau du compagnon (non cadré), ni l'outil « 4D ».

**Risques du plan** :
- (comportemental, déclaré) On suppose que les textes partagés avec la consultation se réécrivent
  sans casser d'autre test que ceux qui figent ces phrases. Réfuté si S4 trouve un rendu de la
  consultation figé qui change au-delà du tableau validé : S4 s'arrête avec le test et la ligne.
- (comportemental, déclaré) On suppose qu'Aujourd'hui tient sur un écran de 360 px avec trois
  repères, une annonce, une carte de suivi, le point du jour, le compagnon et la question. Réfuté si,
  à la vague 7, les deux gestes sortent de l'écran : le choix (moins de repères, cartes repliées) te
  revient, sur capture.
- (comportemental, déclaré) Les numéros d'aide ne s'écrivent dans l'app que lus sur une page
  officielle. Réfuté pour un numéro si sa page est injoignable pendant S5 : il est omis de l'app, et
  c'est dit au bilan.
- (comportemental, déclaré) Pour 5 ans et 10 à 15 ans, aucune source ne donne une réponse unique. S5
  écrit une proposition prudente et une alternative ; tant que tu n'as pas choisi (arrêt de la
  vague 4), la frise affiche la proposition, marquée à revalider.
- (comportemental, déclaré) Les sessions d'une même vague écrivent chacune dans
  `docs/patient/VALIDATION.md` en fin de tâche. Réfuté si deux sessions s'y écrasent : la seconde
  refait sa fin de tâche, rien n'est perdu côté code.

## Sessions
Toute session écrit aussi ses points de jugement dans `docs/patient/VALIDATION.md` en fin de tâche :
ce fichier partagé n'est pas listé dans les zones (voir le dernier risque ci-dessus).
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Aujourd'hui resserré, question de test repliée | Sonnet | medium | — | — | `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/questions/QuestionRepartie.tsx` `src/patient/questions/QuestionRepartie.module.css` | [x] 2026-12-11 |
| [S2](S2.md) | T1 | Comprendre s'ouvre sur un sommaire | Sonnet | medium | — | — | `src/patient/substituts/PatientSubstituts.tsx` `src/patient/substituts/PatientSubstituts.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` | [x] 2026-12-11 |
| [S3](S3.md) | T1 | Mon parcours : la tendance d'abord | Sonnet | medium | — | — | `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` `src/patient/carnet/PatientCarnet.tsx` `src/patient/carnet/PatientCarnet.module.css` | [x] 2026-12-11 |
| [S4](S4.md) | T1-T2 | Textes validés à la G1 reportés dans le code | Sonnet | high | — | — | `src/content/tabac/outils.ts` `src/content/tabac/modulation.ts` `src/content/tabac/modulation.test.ts` `src/features/tabac/boite-a-outils/outils-interactifs/data/minuteurs.ts` `src/features/tabac/boite-a-outils/outils-interactifs/PlanSecours.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/PhraseRefus.tsx` `src/patient/compagnon/aPropos.ts` `src/patient/compagnon/fiches.ts` `src/patient/espaces/MesDonnees.tsx` `src/patient/motivations/MesMotivations.tsx` `src/patient/situations/PatientSituations.tsx` `docs/contenu-modules-tabac.md` | [x] 2026-12-11 |
| [S5](S5.md) | T1-T3 | Jalons de l'arrêt corrigés et partagés, numéros d'aide vérifiés | Opus | high | — | S4 | `src/content/tabac/jalons.ts` `src/content/tabac/jalons.test.ts` `src/features/tabac/benefices-arret/data.ts` `src/features/tabac/plan-arret/livretSections.tsx` `docs/contenu-modules-tabac.md` `docs/patient/L3-tenir-ajouts.md` `docs/patient/VALIDATION.md` `docs/evidence-tabac/2026-12-11-sources-officielles-numeros-aide.md` | [x] 2026-12-11 |
| [S6](S6.md) | T1-T2 | L'objectif déclaré : données et calculs | Opus | high | — | — | `src/patient/objectif/objectif.ts` `src/patient/objectif/objectif.test.ts` `src/patient/objectif/regles.ts` `src/patient/objectif/regles.test.ts` | [x] 2026-12-11 |
| [S7](S7.md) | T1-T2 | Gestes, points, niveaux et victoires : les règles | Opus | high | — | — | `src/patient/progression/gestes.ts` `src/patient/progression/gestes.test.ts` `src/patient/progression/points.ts` `src/patient/progression/points.test.ts` `src/patient/progression/victoires.ts` `src/patient/progression/victoires.test.ts` | [x] 2026-12-11 |
| [S8](S8.md) | T1-T2 | Choisir et changer son objectif | Opus | high | — | S1, S2, S3, S6 | `src/patient/objectif/` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` | [x] 2026-12-11 |
| [S9](S9.md) | T1-T2 | Mon parcours selon l'objectif | Opus | high | — | S5, S8 | `src/patient/objectif/RepereArrete.tsx` `src/patient/objectif/RepereDiminue.tsx` `src/patient/objectif/ReperePrepare.tsx` `src/patient/objectif/Frise.tsx` `src/patient/objectif/Economies.tsx` `src/patient/objectif/reperes.module.css` `src/patient/objectif/textes.ts` `src/patient/objectif/textes.test.ts` `src/patient/objectif/regles.ts` `src/patient/objectif/regles.test.ts` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` | [x] 2026-12-11 |
| [S10](S10.md) | T1 | Aujourd'hui : la semaine, le jour choisi, le rappel | Sonnet | high | — | S8 | `src/patient/objectif/cartesSuivi.ts` `src/patient/objectif/cartesSuivi.test.ts` `src/patient/objectif/CartesSuivi.tsx` `src/patient/objectif/CartesSuivi.module.css` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` | [x] 2026-12-11 |
| [S11](S11.md) | T1-T2 | Le parcours d'une envie | Opus | high | — | S4, S7, S9, S10 | `src/patient/envie/` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` | [x] 2026-12-11 |
| [S12](S12.md) | T1-T2 | Un défi à la fois ; le compagnon après un écart | Sonnet | high | — | S7, S9 | `src/patient/defis/` `src/patient/espaces/MonParcours.tsx` `src/patient/compagnon/regles.ts` `src/patient/compagnon/regles.test.ts` `src/patient/carnet/PatientCarnet.tsx` `src/patient/carnet/PatientCarnet.module.css` | [x] 2026-12-11 |
| [S13](S13.md) | T1 | Le point du jour | Sonnet | high | — | S5, S7, S10 | `src/patient/pointDuJour/` `src/patient/espaces/Aujourdhui.tsx` | [x] 2026-12-11 |
| [S14](S14.md) | T1-T2 | Mes victoires, mon niveau, ce que j'ai remarqué | Opus | high | — | S11, S12, S13 | `src/patient/progression/` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` `src/patient/compagnon/aPropos.ts` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` | [x] 2026-12-11 |
| [S15](S15.md) | T1-T2 | L'accueil composé, et la passe d'ensemble | Sonnet | high | — | S14 | `src/patient/progression/` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` `docs/patient/VALIDATION.md` `docs/patient/BRIEF.md` | [x] 2026-12-11 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1 — validation-humaine · validée** : S1 · S2 · S3 · S4 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : les cartes de L3 se posent sur Aujourd'hui et Mon parcours ; les coder sur l'ancienne mise en page obligerait à tout déplacer ensuite. Et les textes doivent déjà valoir pour qui diminue quand l'app commencera à poser la question.
  - **S1** — Sur Aujourd'hui, « J'ai une envie de fumer » et « Noter une cigarette » sont côte à côte, et tout l'accueil tient sur un écran de téléphone. Partout dans l'app, la question de test n'est plus qu'une ligne, qui s'ouvre quand on la touche.
  - **S2** — Comprendre s'ouvre sur trois entrées : Mes substituts, Bien utiliser mes substituts, Les fiches. Tu le verras en ouvrant l'onglet : plus de longue page à faire défiler, et le bouton retour ramène au sommaire.
  - **S3** — Mon parcours montre d'abord la tendance des sept derniers jours ; noter une cigarette est un bouton qui ouvre le formulaire. Le carnet lui-même ne change pas.
  - **S4** — Les phrases que tu as validées ligne à ligne remplacent celles qui supposaient l'arrêt (« Mes raisons de changer », « non merci » sans « j'ai arrêté »…), dans l'app et en consultation. « Surfer sur l'envie » perd ses deux affirmations non étayées et gagne ses nouvelles étapes ; le minuteur a cinq invites.
- **Vague 2** : S5 (après S4) · S6 · S7.
  *Pourquoi maintenant* : ce sont les trois fondations que les écrans liront sans rien recalculer ; les poser avant évite que chaque écran invente sa propre règle sur un compteur qui ne doit jamais reculer.
  - **S5** — Les dix jalons de l'arrêt vivent dans un seul fichier, lu par la consultation et bientôt par l'app. Cinq d'entre eux sont réécrits pour ne dire que ce que les sources étayent ; tu en liras l'avant / après dans le doc, et le résultat dans le module « Bénéfices de l'arrêt » de la consultation. Les numéros d'aide (3114, 15, 112, 39 89) sont vérifiés sur leurs pages officielles.
  - **S6** — Rien de visible à l'écran : la mémoire de l'objectif (dates, chiffres, journées sans tabac) et ses règles — quand reposer la question de la semaine, quand rappeler l'arrêt (3 journées, 30 jours de silence), comment compter les euros. Tu le verras à des tests qui passent, dont « changer d'objectif ne perd rien ».
  - **S7** — Rien de visible non plus : le registre des gestes et le calcul des points, des niveaux et des victoires, avec le barème que tu as choisi. Un test rejoue l'exemple de la maquette (86 points, niveau 3) ; un autre vérifie qu'aucune suite de gestes ne fait baisser un point.
- **Vague 3** : S8 (après S1, S2, S3, S6).
  *Pourquoi maintenant* : choisir et changer d'objectif est le point de passage de tout le reste, et cette session prépare seule la navigation pour que les deux suivantes puissent tourner en même temps sans se marcher dessus.
  - **S8** — Sous les deux gestes d'Aujourd'hui, une carte demande « Où en êtes-vous ? ». Une fois la réponse donnée, un repère la remplace. Depuis Mon parcours, un écran « Mon objectif » permet d'en changer, avec une phrase qui dit ce qui est gardé.
- **Vague 4 — validation-humaine · validée** : S9 (après S5, S8) · S10 (après S8).
  *Pourquoi maintenant* : c'est le L3 de base, complet et utilisable ; tu le vois à l'écran, jalons compris, avant que les huit ajouts ne viennent s'y poser.
  - **S9** — Mon parcours change selon l'objectif. Qui a arrêté voit sa durée, la frise des jalons et ses euros non dépensés. Qui diminue voit ses deux chiffres, ses journées sans tabac et ce que dit la recherche, sans jalon. Qui prépare voit sa date. L'app demande le prix du paquet avant d'afficher le moindre euro.
  - **S10** — Aujourd'hui pose, quand c'est le moment, la question de la semaine (« combien par jour, à peu près ? »), la carte du jour choisi pour arrêter, ou le rappel qu'on peut préparer un arrêt. Chacune se passe d'un appui, sans conséquence.
- **Vague 5** : S11 (après S4, S7, S9, S10) · S12 (après S7, S9) · S13 (après S5, S7, S10).
  *Pourquoi maintenant* : ce sont les trois endroits où naissent les gestes ; il faut qu'ils s'enregistrent avant de construire l'écran qui les montre.
  - **S11** — En arrivant par « J'ai une envie de fumer », la personne voit une de ses raisons et un curseur. À la sortie d'un outil : « J'ai terminé », le second curseur (« 6 → 3 »), « vous l'avez laissée passer ? », et une phrase à garder si elle veut. « Surfer sur l'envie » commence par nommer ce qui vient avec l'envie.
  - **S12** — Mon parcours propose un défi à la fois, adossé à un outil existant, que la personne marque « Je l'ai fait ». Pour qui a arrêté seulement, une cigarette notée fait apparaître une phrase et la fiche sur l'écart ; rien ne baisse.
  - **S13** — Sur Aujourd'hui, une ligne « Le point du jour » : deux questions facultatives. La réponse « Très mal » affiche un message fixe et les numéros d'aide vérifiés. Seule la réponse du jour est gardée.
- **Vague 6** : S14 (après S11, S12, S13).
  *Pourquoi maintenant* : les gestes existent et se comptent ; on peut les montrer. Cette session est seule parce qu'elle occupe tout Mon parcours.
  - **S14** — Dans Mon parcours : le niveau et sa jauge, le nombre d'envies traversées, un écran « Mes victoires » rangé en six familles avec leurs badges, les phrases « Ce que j'ai remarqué », de quoi déclarer une somme mise de côté. Les numéros d'aide sont en permanence dans « À propos ».
- **Vague 7 — validation-humaine · validée** : S15 (après S14).
  *Pourquoi maintenant* : l'accueil composé a besoin que tous les repères existent ; et c'est le moment de parcourir l'app entière, une fois tout posé.
  - **S15** — La personne épingle jusqu'à trois repères, qui s'affichent sur Aujourd'hui ; une nouvelle victoire ou un nouveau niveau s'annonce une fois. Puis un parcours complet de l'app pour chaque objectif, à 360 et 320 px, hors ligne compris : son compte rendu te dit ce qui reste à juger.
- **Vague 8 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
