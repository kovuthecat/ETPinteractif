# Plan P11 — App patient : le « 4D » corrigé, les outils refaits, quatre dossiers animés avec quiz, les suggestions étendues   (rédigé par Fable)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-13
Parallèle : oui

## Objectif d'ensemble
Amener l'app patient à l'état « complète avant L5 », en un seul fil
(`docs/decisions/2026-12-12-app-patient-plan-unique-fin-l3-ergonomie-l4.md`). À la fin de ce plan, ce
qui n'est pas vrai aujourd'hui :
- l'outil « 4D » ne promet plus qu'une envie dure « 3 à 5 minutes » ni qu'elle « redescend
  toujours », dans l'app comme en consultation ;
- les écrans d'outils de l'app ont la forme que tu auras choisie sur maquette, d'après une revue de
  leurs défauts faite au navigateur ; la consultation, elle, ne change pas d'aspect ;
- Comprendre propose quatre dossiers animés, chacun suivi d'un quiz : pourquoi c'est si dur, nicotine
  et fumée, risques et bénéfices, faux pas et rechute. Leurs textes sont sourcés et relus par toi ;
- selon les réponses de la personne, l'app met en avant des dossiers et des fiches, plus seulement des
  outils. Tout reste lisible par tout le monde, et l'app ne dit jamais pourquoi elle propose.

Tu es arrêté deux fois : pour relire les textes (vague 2), puis pour choisir sur deux maquettes
(vague 4). Ensuite le code s'enchaîne sans arrêt, et ton jugement à l'écran se consigne en fin de plan.
Hors de ce plan : L5, la recette sur téléphone, l'outil de consultation (sauf le texte du « 4D »).

**Risques du plan** :
- (comportemental, déclaré) L'application Interface-OE doit être lancée et connectée pendant la
  vague 1 (quatre requêtes accordées le 2026-12-12, une par dossier). Réfuté si le CLI rend le code 3
  ou 4 : S1 s'arrête sans réessayer, dépose le prompt, et tu colles les rapports manquants à la main.
- (comportemental, déclaré) On suppose que la preuve soutient « une saturation continue des
  récepteurs aide à lutter contre les mécanismes de l'addiction ». Réfuté si le rapport ne l'étaye
  pas ou la nuance : le dossier 2 ne dit que ce qui est soutenu, et la formulation te revient à la
  relecture (vague 2).
- (comportemental, déclaré, assumé par la décision) Les quatre textes sont écrits avant la forme.
  Réfuté si, à la vague 4, aucune variante de maquette ne te convient avec ces textes : S8 note la
  reprise des textes à faire, et les sessions de dossiers l'attendent.
- (comportemental, déclaré) On suppose que les écrans d'outils se refont sans changer l'aspect de la
  consultation, qui partage leurs composants. Réfuté si un choix de maquette demande de restructurer
  un composant partagé au point que son rendu en consultation change : S9 ou S11 s'arrête avec le
  composant et les deux issues.
- (comportemental, déclaré) Chaque session tourne dans une copie du dépôt, et le navigateur intégré
  montre le dépôt principal, pas la copie (constat de P7). Les sessions de code vérifient donc par
  des tests de rendu, et les contrôles à l'écran sont tous joués par S16, une fois tout réuni. Réfuté
  si S16 trouve un défaut qu'un test aurait dû voir : il le corrige s'il est petit, sinon il le liste.
- (écart à la décision, déclaré) La décision demande de revérifier le compagnon et les écrans de P7
  « dans la même session » que la refonte des outils. Ce plan le remplace par une preuve mécanique
  dans S9 et S11 (aucune ligne de style commune modifiée) et par un contrôle à l'écran, écran par
  écran, dans S16.
- (comportemental, déclaré) Ce que le quiz retient n'est décidé qu'à la vague 4. Réfuté si ton choix
  demande de toucher aux points et aux victoires : S8 l'écrit, et S10 en devient propriétaire.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Quatre requêtes OpenEvidence, une par dossier | Sonnet | medium | — | — | `docs/evidence-tabac/2026-12-12-prompt-openevidence-app-patient-L4.md` `docs/evidence-tabac/2026-12-12-rapport-openevidence-app-patient-L4-q1.md` `docs/evidence-tabac/2026-12-12-rapport-openevidence-app-patient-L4-q2.md` `docs/evidence-tabac/2026-12-12-rapport-openevidence-app-patient-L4-q3.md` `docs/evidence-tabac/2026-12-12-rapport-openevidence-app-patient-L4-q4.md` | [x] 2026-12-12 |
| [S2](S2.md) | T1 | Sources publiques françaises des quatre dossiers | Sonnet | high | — | — | `docs/evidence-tabac/2026-12-12-sources-documentaires-L4.md` | [x] 2026-12-12 |
| [S3](S3.md) | T1 | Revue des écrans d'outils au navigateur | Sonnet | high | — | — | `docs/patient/revue-outils-2026-12.md` | [x] 2026-12-12 |
| [S4](S4.md) | T1-T3 | Doc d'autorité de L4 : dossiers, quiz, « 4D », suggestions | Opus | high | — | S1, S2 | `docs/patient/L4-apprendre.md` | [x] 2026-12-12 |
| [S5](S5.md) | T1 | Réponses de relecture intégrées au doc | Opus | high | — | S4 | `docs/patient/L4-apprendre.md` `docs/patient/BRIEF.md` | [x] 2026-12-12 |
| [S6](S6.md) | T1 | Maquette d'un dossier, de son quiz et des suggestions | Opus | high | — | S5 | `design/maquettes/L4-dossiers.html` `docs/patient/L4-apprendre.md` | [x] 2026-12-12 |
| [S7](S7.md) | T1 | Maquette des écrans d'outils refaits | Opus | high | — | S3, S5 | `design/maquettes/outils-patient.html` `docs/patient/BRIEF.md` | [x] 2026-12-12 |
| [S8](S8.md) | T1 | Choix de maquette intégrés | Opus | high | — | S6, S7 | `docs/patient/L4-apprendre.md` `docs/patient/BRIEF.md` | [x] 2026-12-12 |
| [S9](S9.md) | T1-T3 | Outils : filet de sécurité, « 4D » corrigé, habillage commun | Opus | high | — | S8 | `src/content/tabac/outils.ts` `src/content/tabac/outils.test.ts` `src/features/tabac/boite-a-outils/` `src/patient/situations/` `src/patient/envie/` `docs/contenu-modules-tabac.md` | [x] 2026-12-12 |
| [S10](S10.md) | T1-T2 | Dossiers : forme du contenu, quiz, ce que l'app retient | Sonnet | high | — | S8 | `src/content/tabac/dossiers/` `src/patient/dossiers/` `src/patient/progression/` `src/patient/lib/donnees.test.ts` | [x] 2026-12-12 |
| [S11](S11.md) | T1-T2 | Les autres outils refaits | Sonnet | high | — | S9 | `src/features/tabac/boite-a-outils/` `src/patient/situations/` `src/patient/envie/` `src/patient/motivations/` | [x] 2026-12-12 |
| [S12](S12.md) | T1-T2 | Lire un dossier et son quiz ; le dossier 1 | Opus | high | — | S10 | `src/patient/dossiers/` `src/content/tabac/dossiers/` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/substituts/PatientSubstituts.tsx` `src/patient/substituts/PatientSubstituts.module.css` | [x] 2026-12-12 |
| [S13](S13.md) | T1-T2 | Dossiers 2 et 3 | Opus | high | — | S12 | `src/content/tabac/dossiers/` `src/content/tabac/modulation.ts` `src/content/tabac/modulation.test.ts` `src/patient/dossiers/` | [x] 2026-12-12 |
| [S14](S14.md) | T1-T2 | Dossier 4, et l'exercice des valeurs s'il est gardé | Sonnet | high | — | S13 | `src/content/tabac/dossiers/` `src/patient/dossiers/` | [x] 2026-12-12 |
| [S15](S15.md) | T1-T2 | Suggestions étendues aux dossiers et aux fiches | Opus | high | — | S11, S14 | `src/patient/tests/` `src/patient/compagnon/` `src/patient/substituts/PatientSubstituts.tsx` `src/patient/substituts/PatientSubstituts.module.css` `src/patient/substituts/renduSuggestions.test.tsx` `src/patient/profil/` `src/patient/PatientApp.tsx` | [x] 2026-12-12 |
| [S16](S16.md) | T1-T2 | Passe d'ensemble à l'écran, brief et jugements consignés | Sonnet | high | — | S15 | `docs/patient/BRIEF.md` `docs/patient/VALIDATION.md` `PROJECT_MAP.md` `src/patient/` | [x] 2026-12-12 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 · S3 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : les textes ne peuvent s'écrire sans leurs sources, ni la maquette des outils sans la liste de leurs défauts ; aucune des trois n'attend l'autre, ni toi.
  - **S1** — Quatre rapports OpenEvidence bruts déposés à côté de leur prompt, un par dossier ; le deuxième porte ta demande sur la saturation continue des récepteurs, et la phrase « une forme continue + une forme ponctuelle apaise la dépendance » restée sans source. Quatre requêtes sur ton compte, l'une après l'autre.
  - **S2** — Un fichier de sources lues sur le web, avec adresse et date : ce que la HAS, Tabac Info Service et Santé publique France disent des quatre sujets, mot pour mot. Ce qui n'a pas été trouvé y est écrit tel quel.
  - **S3** — Une liste des défauts des écrans d'outils de l'app, relevés au navigateur à la taille d'un téléphone, outil par outil : ce qui casse, ce qui gêne, ce qui se lit mal. Elle rattrape au passage les contrôles à l'écran restés en retard sur ces écrans.
- **Vague 2 — validation-humaine · validée** : S4 (après S1, S2).
  *Pourquoi maintenant* : c'est ta relecture clinique qui autorise tout le reste ; la maquette puis le code reprennent ces mots.
  - **S4** — Un document que tu relis en clinicien : les quatre dossiers écran par écran, leurs quiz, le texte corrigé du « 4D », et quelle réponse fait proposer quel dossier ou quelle fiche. Il se termine par ses arbitrages numérotés, dont la formulation sur la saturation des récepteurs, l'exercice des valeurs (le garder ou le reporter), et la place des dossiers parmi les trois propositions de la carte « À lire aujourd'hui ».
- **Vague 3** : S5 (après S4).
  *Pourquoi maintenant* : sans ça, les maquettes seraient dessinées sur des textes que tu viens de corriger.
  - **S5** — Le doc d'autorité dit ce que tu as tranché, plus ce qui était proposé : tu le verras en le relisant, aucune section ne contredit plus tes réponses.
- **Vague 4 — validation-humaine · validée** : S6 · S7 (après S5 ; S7 aussi après S3).
  *Pourquoi maintenant* : les deux maquettes ensemble te donnent un seul arrêt, avant que le code ne fige une forme.
  - **S6** — Une maquette publiée, avec cases à cocher : à quoi ressemble un dossier (ses écrans animés, son quiz, sa fin), où il se range dans Comprendre, et où apparaissent les suggestions. Elle te demande aussi ce que le quiz retient : rien, « dossier lu », ou des points pour le compagnon.
  - **S7** — Une maquette publiée des écrans d'outils refaits, dont le « 4D », chaque planche répondant à des défauts nommés de la revue. Tu coches, tu annotes, tu copies tes choix.
- **Vague 5** : S8 (après S6, S7).
  *Pourquoi maintenant* : le code lit tes choix dans le dépôt, pas dans une conversation.
  - **S8** — Le brief et le doc d'autorité portent tes choix de maquette, écrits de façon à pouvoir être codés tels quels, dont ce que l'app retient d'un quiz.
- **Vague 6** : S9 · S10 (après S8 ; fichiers disjoints).
  *Pourquoi maintenant* : les écrans de la vague 7 se posent sur un habillage d'outils arrêté et sur une forme de dossier arrêtée ; les deux se préparent sans se voir.
  - **S9** — L'outil « 4D » ne donne plus de durée à l'envie, à l'écran comme sur la fiche imprimée, en consultation aussi ; dans l'app, il prend sa nouvelle forme, avec le cadre commun des outils (en-tête, boutons, sorties). Un test compare désormais chaque outil à son aspect en consultation, pour qu'il n'y bouge pas.
  - **S10** — L'app sait ce qu'est un dossier et corriger un quiz ; rien ne change encore à l'écran. On le constate aux tests, qui refusent aussi tout texte de dossier donnant une dose, un pronostic ou une catégorie de personne.
- **Vague 7** : S11 (après S9) · S12 (après S10).
  *Pourquoi maintenant* : les dossiers 2 à 4 ont besoin d'un lecteur qui marche, et les suggestions d'écrans d'outils qui ne bougent plus.
  - **S11** — Les autres outils (minuteurs, listes à cocher, plans « si… alors », journal, phrase de refus, plan de secours, tirelire, Mes motivations) prennent la forme choisie sur maquette.
  - **S12** — Dans Comprendre, une entrée « Dossiers » ouvre le premier dossier, « Pourquoi c'est si dur » : on le parcourt écran par écran, les illustrations bougent, et un quiz le termine.
- **Vague 8** : S13 (après S12).
  *Pourquoi maintenant* : le lecteur a été éprouvé sur un dossier ; les suivants n'ajoutent que du contenu.
  - **S13** — Deux dossiers de plus dans Comprendre : « Nicotine et fumée », avec ce que tu as validé sur la saturation des récepteurs, et « Risques et bénéfices ».
- **Vague 9** : S14 (après S13).
  *Pourquoi maintenant* : il écrit dans la même liste de dossiers que S13, donc après elle.
  - **S14** — Le quatrième dossier, « Faux pas et rechute », et l'exercice des valeurs devant le dossier sur les risques si tu l'as gardé.
- **Vague 10** : S15 (après S11, S14).
  *Pourquoi maintenant* : on ne peut proposer que des dossiers qui existent.
  - **S15** — Selon les réponses de la personne, Comprendre met en avant des dossiers et des fiches, et la carte « À lire aujourd'hui » peut proposer un dossier, à la place que tu as décidée. Rien n'est retiré ni verrouillé, et aucune phrase ne dit pourquoi.
- **Vague 11** : S16 (après S15).
  *Pourquoi maintenant* : c'est le premier moment où tout est réuni au même endroit et visible à l'écran.
  - **S16** — Tous les écrans du plan, plus le compagnon et les écrans refaits en P7, contrôlés à la taille d'un téléphone ; le brief décrit l'app telle qu'elle est ; la liste de ce qu'il te reste à juger à l'écran est dans `docs/patient/VALIDATION.md`.
- **Vague 12 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
