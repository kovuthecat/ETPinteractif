# Plan P12 — App patient : les neuf retours de l'essai « premier lancement », avant L5   (rédigé par Fable)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-13
Parallèle : oui

## Objectif d'ensemble
Faire entrer dans l'app patient les neuf remarques de l'essai du 2026-12-13, en un seul fil
(`docs/decisions/2026-12-13-app-patient-retours-essai-premier-lancement.md`). À la fin de ce plan, ce
qui n'est pas vrai aujourd'hui :
- à la première ouverture, une présentation de l'app, vue une fois en entier ; puis, à chaque choix
  d'objectif, un petit parcours « comment débuter » écrit pour cet objectif ;
- « Noter une cigarette » et « Mon carnet de suivi » sont deux écrans à part, et Mon parcours est
  plus court ; le bouton d'Aujourd'hui ouvre directement la saisie ;
- des outils se marquent en favoris et se retrouvent dans Mes outils, sous « Agir face à
  une situation » ;
- les animations que tu auras désignées sont reprises, les sept fiches et les six sections de « Bien
  utiliser mes substituts » sont illustrées ;
- Comprendre compte jusqu'à trois dossiers de plus, choisis par toi sur un inventaire de Tabac Info
  Service, sourcés et relus par toi ;
- le défi « Choisir ma date d'arrêt » n'est plus proposé quand la date est choisie.

Tu es arrêté deux fois. À la vague 2 : relire les textes d'ouverture, choisir sur deux maquettes,
choisir les sujets de Comprendre et le nombre de requêtes OpenEvidence. À la vague 4 : relire les
textes des dossiers neufs. Le reste s'enchaîne, et ton jugement à l'écran se consigne en fin de plan.
Hors de ce plan : L5, la recette sur téléphone, l'outil de consultation.

**Risques du plan** :
- (comportemental, déclaré) L'application Interface-OE doit être lancée et connectée aux vagues 1
  et 3 (une requête accordée le 2026-12-13 pour « comment débuter » ; celles des dossiers neufs
  s'accordent à l'arrêt de la vague 2). Réfuté si le CLI rend le code 3 ou 4 : la session s'arrête
  sans réessayer, dépose le prompt, et tu colles le rapport à la main.
- (comportemental, déclaré, assumé par la décision) Les textes d'ouverture s'écrivent pendant que la
  maquette se dessine, avec des textes provisoires. Réfuté si, à l'arrêt de la vague 2, les textes
  relus ne tiennent pas dans la forme choisie : S7 l'écrit, et S14 attend la reprise.
- (comportemental, déclaré) On suppose que tu retiens au moins un sujet neuf pour Comprendre et que
  tu accordes ses requêtes. Réfuté si tu n'en retiens aucun : S8, S13, S16 et S17 se déclarent sans
  objet et le plan continue ; un seul sujet : S17 est sans objet.
- (comportemental, déclaré) Si tu choisis des images (PNG) pour illustrer les fiches, c'est toi qui
  les fournis : Claude ne dessine que du SVG. Réfuté si les images ne sont pas déposées avant la
  vague 4 : S11 et S12 dessinent en SVG, et le disent.
- (comportemental, déclaré) Le « 4D » et « Respirer » sont partagés avec la consultation, gelée. On
  suppose que leurs animations se reprennent côté app sans changer la consultation. Réfuté si une
  reprise demande de modifier une règle existante d'un fichier partagé : S15 s'arrête avec
  l'animation et les deux issues.
- (comportemental, déclaré) Chaque session tourne dans une copie du dépôt, que le navigateur intégré
  ne montre pas (constat de P7). Les sessions de code prouvent par des tests de rendu ; les contrôles
  à l'écran sont tous joués par S18, qui corrige ce qui est petit et liste le reste.
- (écart à la décision, déclaré) La décision veut la liste des animations à reprendre « donnée en
  ouverture de leur session ». Ce plan la recueille plus tôt : la maquette de S5 montre chaque
  animation avec une case, et tu coches à l'arrêt de la vague 2.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1 | Le défi « Choisir ma date d'arrêt » suit la date choisie | Sonnet | medium | — | — | `src/patient/defis/` `src/patient/espaces/MonParcours.tsx` | [x] 2026-12-13 |
| [S2](S2.md) | T1 | Inventaire des dossiers de Tabac Info Service face à Comprendre | Sonnet | high | — | — | `docs/patient/comprendre-enrichi.md` | [x] 2026-12-13 |
| [S3](S3.md) | T1-T2 | Preuve des textes d'ouverture et de premiers pas | Sonnet | medium | — | — | `docs/evidence-tabac/2026-12-13-prompt-openevidence-app-patient-premiers-pas.md` `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-premiers-pas.md` `docs/evidence-tabac/2026-12-13-sources-documentaires-premiers-pas.md` | [x] 2026-12-13 |
| [S4](S4.md) | T1 | Maquette : ouverture, premiers pas, Mon parcours allégé, favoris | Opus | high | — | — | `design/maquettes/premier-lancement.html` `docs/patient/BRIEF.md` | [x] 2026-12-13 |
| [S5](S5.md) | T1 | Maquette : animations à reprendre, style des illustrations | Opus | high | — | — | `design/maquettes/animations-illustrations.html` | [x] 2026-12-13 |
| [S6](S6.md) | T1 | Doc d'autorité des textes d'ouverture et de premiers pas | Opus | high | — | S2, S3, S4, S5 | `docs/patient/premier-lancement.md` | [x] 2026-12-13 |
| [S7](S7.md) | T1 | Réponses de l'arrêt intégrées au doc et au brief | Opus | high | — | S2, S4, S5, S6 | `docs/patient/premier-lancement.md` `docs/patient/BRIEF.md` `docs/patient/comprendre-enrichi.md` | [x] 2026-12-13 |
| [S8](S8.md) | T1-T2 | Preuve des dossiers neufs de Comprendre | Sonnet | medium | — | S2, S6 | `docs/evidence-tabac/` | [x] 2026-12-13 |
| [S9](S9.md) | T1-T2 | Noter une cigarette et Mon carnet, deux écrans à part | Opus | high | — | S1, S7 | `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/espaces/` `src/patient/carnet/` `src/patient/objectif/MonObjectif.test.ts` `src/patient/objectif/reperes.test.ts` | [x] 2026-12-13 |
| [S10](S10.md) | T1 | Outils en favoris | Sonnet | high | — | S7 | `src/patient/situations/` `src/patient/favoris/` | [x] 2026-12-13 |
| [S11](S11.md) | T1-T2 | Les sept fiches illustrées | Opus | high | — | S7 | `src/patient/compagnon/` `src/patient/illustrations/` `src/patient/substituts/PatientSubstituts.tsx` `src/patient/substituts/PatientSubstituts.module.css` `public/illustrations/tabac/` | [x] 2026-12-13 |
| [S12](S12.md) | T1 | « Bien utiliser mes substituts » illustré | Sonnet | high | — | S11 | `src/patient/substituts/Protocole.tsx` `src/patient/substituts/Protocole.module.css` `src/patient/substituts/Protocole.test.ts` `src/patient/illustrations/` | [x] 2026-12-13 |
| [S13](S13.md) | T1 | Doc d'autorité des dossiers neufs | Opus | high | — | S7, S8 | `docs/patient/L4-apprendre-suite.md` | [x] 2026-12-13 |
| [S14](S14.md) | T1-T2 | Présentation à la première ouverture, puis « comment débuter » | Opus | high | — | S7, S9 | `src/patient/ouverture/` `src/patient/PatientApp.tsx` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/espaces/` `src/patient/objectif/` | [x] 2026-12-13 |
| [S15](S15.md) | T1 | Animations reprises | Opus | high | — | S7, S10 | `src/patient/dossiers/illustrations/` `src/patient/monCompagnon/dessins/` `src/patient/situations/` `src/features/tabac/boite-a-outils/` `src/components/RespirationGuidee.tsx` | [x] 2026-12-13 |
| [S16](S16.md) | T1-T2 | Réponses de relecture, et le premier dossier neuf | Opus | high | — | S13, S15 | `docs/patient/L4-apprendre-suite.md` `src/content/tabac/dossiers/` `src/patient/dossiers/` | [x] 2026-12-13 |
| [S17](S17.md) | T1 | Les autres dossiers neufs | Sonnet | high | — | S16 | `src/content/tabac/dossiers/` `src/patient/dossiers/` | [x] 2026-12-13 |
| [S18](S18.md) | T1-T2 | Passe d'ensemble à l'écran, brief et jugements consignés | Sonnet | high | — | S12, S14, S17 | `docs/patient/BRIEF.md` `docs/patient/VALIDATION.md` `PROJECT_MAP.md` `src/patient/` | [x] 2026-12-13 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 · S3 · S4 · S5 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : le contenu est le chemin le plus long (preuve, puis ta relecture) et les maquettes décident la forme de presque tout le code ; rien de tout cela n'attend le reste, ni toi.
  - **S1** — Dans Mon parcours, une fois la date d'arrêt choisie, le défi « Choisir ma date d'arrêt » n'est plus proposé ; si tu l'avais pris, il est compté comme fait, avec ses points. Sans date, il mène désormais à « Mon objectif ».
  - **S2** — Un document qui liste les dossiers de Tabac Info Service, avec adresse et date de lecture, face à ce que Comprendre contient déjà ; il propose au plus trois sujets neufs et, pour chacun, la requête OpenEvidence qu'il demanderait. Tu y choisis à l'arrêt de la vague 2.
  - **S3** — Un rapport OpenEvidence brut (une requête sur ton compte) et un relevé de sources publiques françaises sur les premiers pas utiles selon l'objectif : préparer un arrêt, diminuer, avoir arrêté.
  - **S4** — Une maquette publiée, avec cases à cocher : la présentation de l'app, « comment débuter », Mon parcours allégé avec ses écrans « Noter » et « Carnet », les favoris dans Mes outils. Les textes d'ouverture y sont provisoires et marqués comme tels.
  - **S5** — Une maquette publiée où chaque animation de l'app tourne à côté d'une case « à reprendre » et d'un champ pour dire ce qui gêne, et où deux styles d'illustration sont montrés sur une vraie fiche. C'est là que tu donnes ta liste d'animations.
- **Vague 2 — validation-humaine · validée** : S6 (après S2, S3, S4, S5).
  *Pourquoi maintenant* : c'est le seul arrêt où tout ce qui dépend de toi se décide d'un coup — tes réponses aux deux maquettes et à l'inventaire de la vague 1 s'y donnent aussi.
  - **S6** — Un document que tu relis en clinicien : le texte de chaque écran de la présentation, et, pour chacun des trois objectifs, les premiers pas proposés avec leur source. Il se termine par ses arbitrages numérotés et par la liste de tout ce que tu as à rendre à cet arrêt (maquettes, sujets, requêtes, images si tu choisis des images).
- **Vague 3** : S7 (après S2, S4, S5, S6) · S8 (après S2, S6).
  *Pourquoi maintenant* : le code lit tes choix dans le dépôt, pas dans une conversation ; et la preuve des dossiers neufs ne peut partir qu'une fois les sujets choisis.
  - **S7** — Le brief et les documents disent ce que tu as tranché : textes validés, forme retenue écran par écran, liste des animations à reprendre, style des illustrations, sujets neufs retenus. Tu le verras en les relisant : plus aucune option en suspens.
  - **S8** — Pour chaque sujet neuf retenu, un rapport OpenEvidence brut (dans la limite de ton accord) et les passages de Tabac Info Service et de la HAS relevés mot pour mot au navigateur.
- **Vague 4 — validation-humaine · validée** : S9 (après S1, S7) · S10 (après S7) · S11 (après S7) · S13 (après S7, S8).
  *Pourquoi maintenant* : les trois chantiers de code ne se touchent pas et attendaient seulement tes choix ; les textes des dossiers neufs s'écrivent en même temps pour que ta seconde relecture n'attende pas le code.
  - **S9** — « Noter une cigarette » ouvre un écran de saisie à lui, depuis Aujourd'hui comme depuis le carnet ; « Mon carnet de suivi » est un écran à part, résumé par une entrée sur Mon parcours, qui raccourcit d'autant. « Modifier » une entrée se fait sur place, dans le carnet.
  - **S10** — Une étoile marque un outil en favori ; les favoris s'affichent sous « Agir face à une situation », à l'endroit et sous la forme choisis sur maquette, y compris en pleine envie. Ils sont sauvegardés, restaurés et effacés avec le reste.
  - **S11** — Les sept fiches ont chacune leur illustration, sur l'écran de la fiche et dans la liste si tu l'as choisi, dans le style retenu.
  - **S13** — Un document que tu relis en clinicien : les dossiers neufs écran par écran, leurs quiz, leurs sources. Il se termine par ses arbitrages numérotés.
- **Vague 5** : S12 (après S11) · S14 (après S7, S9) · S15 (après S7, S10).
  *Pourquoi maintenant* : chacune reprend des fichiers qu'une session de la vague 4 vient de modifier — les illustrations, la navigation, les écrans d'outils.
  - **S12** — Les six sections de « Bien utiliser mes substituts » ont leur illustration, dans le même style que les fiches.
  - **S14** — À la première ouverture, la présentation s'affiche en entier, sans « Passer », une seule fois ; après chaque choix d'objectif, « comment débuter » propose les premiers pas de cet objectif et reste retrouvable dans Mon parcours.
  - **S15** — Les animations que tu as cochées sont reprises selon tes remarques ; chacune s'arrête quand le téléphone demande de réduire les animations. La consultation ne bouge pas.
- **Vague 6** : S16 (après S13, S15).
  *Pourquoi maintenant* : il lui faut ta relecture de la vague 4, et il dessine dans le fichier d'animations que S15 vient de reprendre.
  - **S16** — Le document des dossiers neufs porte tes réponses, et le premier dossier neuf est dans Comprendre : écrans illustrés et animés, quiz à la fin.
- **Vague 7** : S17 (après S16).
  *Pourquoi maintenant* : il écrit dans la même liste de dossiers que S16, donc après elle.
  - **S17** — Les autres dossiers neufs retenus (un ou deux) sont dans Comprendre, sous la même forme.
- **Vague 8** : S18 (après S12, S14, S17).
  *Pourquoi maintenant* : c'est le premier moment où tout est réuni au même endroit et visible à l'écran.
  - **S18** — Tous les écrans du plan contrôlés à la taille d'un téléphone, stockage vide puis rempli ; les petits défauts trouvés sont corrigés, les autres listés ; le brief décrit l'app telle qu'elle est ; ce qu'il te reste à juger à l'écran est dans `docs/patient/VALIDATION.md`.
- **Vague 9 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
