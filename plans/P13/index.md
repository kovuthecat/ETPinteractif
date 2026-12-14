# Plan P13 — App patient : l'outil « Jouer », quatre mini-jeux pour traverser l'envie   (rédigé par Fable)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-14
Parallèle : oui

## Objectif d'ensemble
Donner à l'app patient son quinzième outil, « Jouer »
(`docs/decisions/2026-12-13-app-patient-mini-jeux-envie.md`, qui complète
`docs/decisions/2026-12-12-app-patient-version-de-test-cpts.md`). À la fin de ce plan, ce qui n'est
pas vrai aujourd'hui :
- une carte « Jouer » est proposée dans Mes outils, sous toutes les situations et dans le raccourci
  « envie » ; elle ouvre le choix entre quatre jeux sans mots : Dessin en miroir, Relier d'un trait,
  Tuiles à pivoter, Emboîter ;
- chaque jeu se joue d'une main, sans son, sans défaite ni score, et se quitte à tout moment ; trois
  minutes sont proposées, jamais imposées ;
- le curseur d'envie avant et après, l'envie traversée et les points restent ceux du parcours
  « envie » ; « Retour » sans avoir joué ne compte pas ; rien de neuf n'est gardé sur le téléphone ;
- l'outil n'apparaît nulle part dans la consultation ;
- son texte est sourcé et relu par toi.

Tu es arrêté une fois, à la vague 2 : relire le texte de l'outil et choisir sur la maquette. Le code
s'enchaîne ensuite, et ton jugement « agréable au téléphone », jeu par jeu, se consigne en fin de
plan. Hors de ce plan : L5, la recette sur un vrai téléphone, tout autre changement de la consultation.

**Risques du plan** :
- (comportemental, déclaré) L'application Interface-OE doit être lancée et connectée pendant la
  vague 1 (deux requêtes accordées le 2026-12-13). Réfuté si le CLI rend le code 3 ou 4 : S1 s'arrête
  sans réessayer, dépose le prompt, et tu colles les rapports à la main.
- (comportemental, déclaré) On suppose que tracer et glisser au doigt restent fluides à 360 px, sans
  que la page défile sous le doigt. Réfuté à la passe d'écran de S10 ou à ton essai : un petit défaut
  se corrige en S10 ; un jeu jugé raté se retire par son drapeau, sans toucher aux trois autres.
- (comportemental, isolé par des tests) Les grilles de « Relier » et de « Tuiles » sont produites par
  un générateur, toujours solubles et en un temps borné. Réfuté si un test de S7 ou S8 trouve une
  grille insoluble ou lente : la session corrige le générateur, ou se replie sur des grilles écrites
  à la main et le dit.
- (comportemental, déclaré) Chaque session tourne dans une copie du dépôt, que le navigateur intégré
  ne montre pas (constat de P7). Les sessions de code prouvent par des tests ; les contrôles à
  l'écran sont tous joués par S10, qui corrige ce qui est petit et liste le reste.
- (comportemental, déclaré) Le texte de l'outil s'écrit pendant que la maquette se dessine, avec des
  textes provisoires. Réfuté si, à l'arrêt de la vague 2, le texte relu ne tient pas dans la forme
  choisie : S5 l'écrit, et S6 attend la reprise.
- (écart à la décision, déclaré) La décision range « Emboîter » en dernier. Ce plan le place dans la
  dernière vague de jeux, en même temps que « Relier » et « Tuiles » : les trois ne se touchent pas.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Preuve du texte de « Jouer » : deux requêtes OpenEvidence, sources françaises | Sonnet | medium | — | — | `docs/evidence-tabac/2026-12-13-prompt-openevidence-app-patient-jouer.md` `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-jouer-q1.md` `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-jouer-q2.md` `docs/evidence-tabac/2026-12-13-sources-documentaires-jouer.md` | [x] 2026-12-14 |
| [S2](S2.md) | T1 | Maquette de l'outil « Jouer » et de ses quatre jeux | Opus | high | — | — | `design/maquettes/jouer.html` `docs/patient/BRIEF.md` | [x] 2026-12-14 |
| [S3](S3.md) | T1 | Un outil peut être réservé à l'app : la consultation l'écarte | Sonnet | high | — | — | `src/content/tabac/outils.ts` `src/content/tabac/outilsReserves.test.ts` `src/features/tabac/boite-a-outils/BoiteAOutilsModule.tsx` `src/features/tabac/plan-arret/livretSections.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/exclusionConsultation.test.tsx` | [x] 2026-12-14 |
| [S4](S4.md) | T1 | Doc d'autorité de l'outil « Jouer » | Opus | high | — | S1, S2 | `docs/patient/L3-jouer.md` | [x] 2026-12-14 |
| [S5](S5.md) | T1 | Réponses de l'arrêt intégrées au doc et au brief | Opus | high | — | S2, S4 | `docs/patient/L3-jouer.md` `docs/patient/BRIEF.md` | [x] 2026-12-14 |
| [S6](S6.md) | T1-T3 | L'outil « Jouer », son cadre commun et « Dessin en miroir » | Opus | high | — | S3, S5 | `src/content/tabac/outils.ts` `src/content/tabac/outilsReserves.test.ts` `src/features/tabac/boite-a-outils/outils-interactifs/exclusionConsultation.test.tsx` `src/patient/situations/` `src/patient/jouer/` `src/patient/tests/moteur.test.ts` | [x] 2026-12-14 |
| [S7](S7.md) | T1-T2 | Le jeu « Relier d'un trait » | Opus | high | — | S6 | `src/patient/jouer/relier/` | [x] 2026-12-14 |
| [S8](S8.md) | T1-T2 | Le jeu « Tuiles à pivoter » | Sonnet | high | — | S6 | `src/patient/jouer/tuiles/` | [x] 2026-12-14 |
| [S9](S9.md) | T1-T2 | Le jeu « Emboîter » | Opus | high | — | S6 | `src/patient/jouer/emboiter/` | [x] 2026-12-14 |
| [S10](S10.md) | T1-T2 | Passe d'ensemble à l'écran, brief et jugements consignés | Sonnet | high | — | S7, S8, S9 | `docs/patient/BRIEF.md` `docs/patient/VALIDATION.md` `PROJECT_MAP.md` `src/patient/` | [x] 2026-12-14 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 · S3 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : la preuve et la maquette sont ce que tu dois juger avant tout code de jeu ; le moyen d'écarter un outil de la consultation n'attend ni l'une ni l'autre, et le premier jeu ne peut pas entrer sans lui.
  - **S1** — Deux rapports OpenEvidence bruts (deux requêtes sur ton compte) et un relevé de ce que la HAS et Tabac Info Service disent de la distraction face à l'envie. Aucun texte d'outil encore : seulement la matière sur laquelle il s'appuiera.
  - **S2** — Une maquette publiée, avec cases à cocher : la carte « Jouer », l'écran de choix, l'allure de chacun des quatre jeux à la taille d'un téléphone, ce que montre la fin d'une partie sans score, la place du repère « trois minutes ». Les textes y sont provisoires et marqués comme tels.
  - **S3** — La consultation sait ignorer un outil marqué « réservé à l'app » : boîte à outils et livret ne le montrent pas. Rien ne change à l'écran, aucun outil n'étant encore marqué ; on le constate aux tests.
- **Vague 2 — validation-humaine · validée** : S4 (après S1, S2).
  *Pourquoi maintenant* : c'est le seul arrêt du plan ; ta relecture du texte et tes choix sur la maquette de la vague 1 s'y rendent ensemble, avant qu'une ligne de jeu soit écrite.
  - **S4** — Un document que tu relis en clinicien : tous les mots de l'outil (carte, principe, proposition, niveau de preuve affiché, écran de choix, fin de partie, repère des trois minutes), chacun avec sa source, et les formulations écartées. Il se termine par ses arbitrages numérotés et par la liste de ce que tu rends à cet arrêt.
- **Vague 3** : S5 (après S2, S4).
  *Pourquoi maintenant* : le code lit tes choix dans le dépôt, pas dans une conversation.
  - **S5** — Le document et le brief disent ce que tu as tranché : texte validé mot pour mot, forme retenue écran par écran. Tu le verras en les relisant : plus aucune option en suspens.
- **Vague 4** : S6 (après S3, S5).
  *Pourquoi maintenant* : les trois autres jeux se posent dans le cadre que cette session construit ; le faire avec le jeu le plus simple évite de dessiner un cadre qu'aucun jeu n'a éprouvé.
  - **S6** — Une carte « Jouer » apparaît dans Mes outils et en pleine envie ; « Démarrer » ouvre l'écran de choix, où « Dessin en miroir » est jouable : on trace au doigt, le trait se répète en symétrie. Les trois autres jeux n'y figurent pas encore. La consultation ne montre toujours rien.
- **Vague 5** : S7 · S8 · S9 (après S6, un dossier par jeu).
  *Pourquoi maintenant* : chaque jeu vit dans son dossier et s'annonce lui-même à l'écran de choix ; ils s'écrivent donc en même temps sans se gêner.
  - **S7** — « Relier d'un trait » apparaît à l'écran de choix : une grille, un chemin à tracer au doigt qui passe par toutes les cases ; une nouvelle grille à chaque partie, toujours faisable.
  - **S8** — « Tuiles à pivoter » apparaît à l'écran de choix : on touche une tuile pour la tourner, jusqu'à ce que le motif se referme ; un nouveau motif à chaque partie, toujours faisable.
  - **S9** — « Emboîter » apparaît à l'écran de choix : on pose des pièces sur une grille, une ligne complète s'efface ; pas de chute, pas de chrono, et il reste toujours une pièce qui rentre.
- **Vague 6** : S10 (après S7, S8, S9).
  *Pourquoi maintenant* : c'est le premier moment où les quatre jeux sont réunis et visibles à l'écran.
  - **S10** — L'outil et ses quatre jeux contrôlés à la taille d'un téléphone, en pleine envie et hors envie ; les petits défauts sont corrigés, les autres listés ; le brief décrit l'app telle qu'elle est ; ce qu'il te reste à juger au téléphone, jeu par jeu, est dans `docs/patient/VALIDATION.md`.
- **Vague 7 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
