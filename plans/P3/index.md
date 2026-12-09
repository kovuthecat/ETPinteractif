# Plan P3 — L1 : « Se comprendre » dans l'app patient sevrage   (rédigé par Opus)

Workflow : v0.69.1
Preuve N0 : requise
Clos : 2026-12-09
Parallèle : oui

## Objectif d'ensemble
Livrer le lot L1 de la feuille de route (décision
`docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`), tel que validé en
gate G1 dans `docs/patient/L1-se-comprendre.md`. À la fin, ce qui n'est pas vrai aujourd'hui :
- la personne peut passer en entier trois tests (dépendance CDS-12, test de Horn, motivation Q-MAT), ou
  répondre à leurs questions une à une, au fil de l'app ;
- « Mon profil » lui renvoie ce que ses réponses disent, et met en avant des outils déjà présents,
  sans jamais en cacher ;
- « Mes motivations » lui permet de noter ses raisons d'arrêter et de situer l'importance et sa
  confiance sur deux échelles.

Aucun score hors d'un test passé en entier, aucun palier, aucun pronostic, aucun conseil de dose.
L'exercice des valeurs est reporté à L4.

**Risques du plan** :
- (comportemental, déclaré) Les textes des items ont été relevés par extraction de texte de PDF
  (`docs/patient/L1-banque-items.md`). Un mot peut différer de l'original. Réfuté si la relecture de
  Thibault à l'écran, PDF en regard, trouve un écart.
- (comportemental, déclaré) Les règles « telle réponse → telle observation → tel outil » sont des
  propositions, sauf les trois correspondances du test de Horn. Réfuté si Thibault les juge fausses à
  la relecture de vague 2 : elles vivent dans une seule table, corrigeable sans toucher aux écrans.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Banque d'items, moteur et magasin des réponses | Sonnet | high | — | — | `src/patient/tests/` | [x] 2026-12-09 |
| [S2](S2.md) | T1-T2 | « Mes motivations » et ouverture directe d'un outil | Sonnet | medium | — | — | `src/patient/motivations/` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` | [x] 2026-12-09 |
| [S3](S3.md) | T1-T2 | « Mon profil » et tests passés en entier | Sonnet | high | — | S1, S2 | `src/patient/profil/` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` | [x] 2026-12-09 |
| [S4](S4.md) | T1-T2 | Questions réparties et outils mis en avant | Sonnet | high | — | S1, S2 | `src/patient/questions/` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` `src/patient/substituts/PatientSubstituts.tsx` `src/patient/substituts/PatientSubstituts.module.css` `src/patient/motivations/` `docs/patient/BRIEF.md` `PROJECT_MAP.md` | [x] 2026-12-09 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : les écrans de la vague 2 écrivent tous dans le même magasin de réponses et affichent les questions par le même composant ; sans S1, chacun inventerait les siens. S2 pose dans la navigation ce dont S3 et S4 ont besoin pour ouvrir un outil depuis le profil.
  - **S1** — Les questions des trois tests existent dans l'app, mot pour mot, avec leurs règles : une réponse par question d'où qu'elle vienne, un score seulement pour un test passé en entier. Rien de visible à l'écran encore : tu le verras aux tests verts.
  - **S2** — Dans Mes outils, une entrée « Mes motivations » : on y choisit ou écrit ses raisons d'arrêter, et on règle deux échelles de 0 à 10 (importance, confiance) qui renvoient chacune deux questions de relance. Tout est gardé sur le téléphone.
- **Vague 2 — validation-humaine · validée** : S3 (après S1 et S2) · S4 (après S1 et S2).
  *Pourquoi maintenant* : les deux sessions posent leurs écrans sur le magasin et la navigation de la vague 1, sans fichier commun. L'arrêt sert ta relecture : tous les textes nouveaux se lisent à l'écran, items des tests avec le PDF en regard.
  - **S3** — Dans Mon parcours, « Mon profil » : ce que tes réponses disent, les outils mis en avant, et les trois tests à passer en entier. Le résultat du CDS donne un score daté et une phrase neutre ; celui du Horn, six lignes chiffrées ; celui du Q-MAT, tes réponses une à une, sans total.
  - **S4** — Sur Aujourd'hui, une carte pose une question à la fois, qu'on peut passer. D'autres questions apparaissent là où elles ont du sens (Mes outils, Comprendre, Mes motivations). Dans Mes outils, un bloc « Pour vous » remonte les outils liés à tes réponses ; tous les autres restent là.
- **Vague 3 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
