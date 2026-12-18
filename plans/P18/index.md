# Plan P18 — App patient : corrections de la revue critique du 18 décembre   (rédigé par Opus)

Workflow : v0.71.0
Preuve N0 : requise
Clos : 2026-12-18
Parallèle : oui

## Objectif d'ensemble
Corriger l'app patient selon la revue du 2026-12-18 et les choix cochés sur la maquette
(`docs/decisions/2026-12-18-app-patient-corrections-revue.md`). À la fin de ce plan, ce qui n'est pas
vrai aujourd'hui :
- « Où en êtes-vous ? » a une 4e réponse, « Je n'y suis pas encore », qui donne un écran sans date ni
  défi, trois pas pour réfléchir, et une question qui revient d'elle-même tous les quatorze jours ;
- au premier jour, Aujourd'hui montre le compte à rebours puis **un seul** prochain pas ; Mon parcours
  ne range plus sous « Ce que j'ai fait » ce qui n'est pas fait ; le carnet porte un seul nom ;
- en pleine envie, « Qu'est-ce qui se passe ? » ouvre les outils d'un seul toucher, avec des mots de
  patient ; l'outil fait pour la situation vient en tête ; on revient à son exercice ; après une
  cigarette, l'app propose de la noter ;
- chaque outil a ses retouches cochées ; « J'ai terminé » ne compte que si l'on a fait quelque chose ;
  un seul rythme de respiration ; cinq textes médicaux disent moins qu'avant ;
- la consultation ne change pas, sauf ces cinq textes partagés.

Aucun arrêt n'est prévu : ce qui se juge à l'œil (lisibilité au téléphone, ton des libellés neufs)
est listé dans `docs/patient/VALIDATION.md` à la fin.

**Risques du plan** :
- (lisible, déclaré) Ajouter une 4e valeur d'objectif fait refuser la compilation partout où une table
  est indexée par objectif ; les branches écrites « si c'est X, sinon défaut » ne cassent pas et
  passent en revue une à une (S1). Réfuté si un écran traite encore « Je n'y suis pas encore » comme
  un arrêt préparé : correctif dans la session qui le trouve, signalé.
- (comportemental, déclaré) Les sessions tournent sans navigateur garanti : les preuves sont des tests
  de logique et de rendu en texte ; ce qui se voit (débordement à 360 px) se juge sur ton téléphone,
  liste en S8.
- (lisible, déclaré) Le bundle patient n'importe qu'une liste figée de fichiers de `src/features/`
  (`src/patient/grapheImports.test.ts`) : une retouche d'outil partagé qui ajoute un import la fait
  grandir ; la session met la liste à jour et le signale.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | 4e réponse d'objectif, présentation, numéro 3114 | Opus | high | — | — | `src/patient/` `src/content/tabac/dossiers/` `docs/patient/premier-lancement.md` | [x] 2026-12-18 |
| [S2](S2.md) | T1-T2 | Aujourd'hui au premier jour et Mon parcours | Opus | high | — | S1 | `src/patient/espaces/` `src/patient/ouverture/CartePremiersPas.tsx` `src/patient/ouverture/premiersPas.ts` `src/patient/ouverture/premiersPas.test.ts` `src/patient/ouverture/etat.ts` `src/patient/ouverture/etat.test.ts` `src/patient/progression/` `src/patient/defis/` `src/patient/compagnon/regles.ts` `src/patient/compagnon/regles.test.ts` `src/patient/objectif/RepereAccueil.tsx` `src/patient/objectif/ReperePrepare.tsx` `src/patient/objectif/textes.ts` `src/patient/objectif/textes.test.ts` `src/patient/carnet/PatientCarnet.tsx` `src/patient/carnet/rendu.test.tsx` | [x] 2026-12-18 |
| [S3](S3.md) | T1-T3 | « Qu'est-ce qui se passe ? » en un toucher, rangement, retour à l'exercice | Opus | high | — | S1 | `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` `src/patient/situations/phrases.ts` `src/patient/situations/phrases.test.ts` `src/patient/situations/libellesPatient.ts` `src/patient/situations/renduOutils.test.tsx` `src/patient/outils/` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/envie/EcranEnvie.tsx` `src/patient/envie/rendu.test.ts` | [x] 2026-12-18 |
| [S4](S4.md) | T1-T3 | Textes atténués, un seul rythme de respiration, 4D, « J'ai terminé » | Opus | high | — | S3 | `src/content/tabac/outils.ts` `src/content/tabac/outils.test.ts` `src/components/RespirationGuidee.tsx` `src/components/RespirationGuidee.test.tsx` `src/patient/respirer/` `src/features/tabac/boite-a-outils/VagueCraving.tsx` `src/features/tabac/boite-a-outils/VagueCraving.module.css` `src/features/tabac/boite-a-outils/outils-interactifs/PlansSiAlors.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/renduConsultation.test.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/__snapshots__/renduConsultation.test.tsx.snap` `src/patient/situations/CadreOutil.tsx` `src/patient/situations/CadreOutil.module.css` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/respiration.test.tsx` `src/patient/situations/renduOutils.test.tsx` `src/patient/grapheImports.test.ts` `docs/patient/L3-tenir.md` | [x] 2026-12-18 |
| [S5](S5.md) | T1-T2 | Fin d'envie après une cigarette, carnet à sept moments | Sonnet | high | — | S4 | `src/patient/envie/` `src/patient/carnet/` `src/patient/lib/carnetSynthese.ts` `src/patient/lib/carnetSynthese.test.ts` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/situations/PatientSituations.tsx` | [x] 2026-12-18 |
| [S6](S6.md) | T1-T3 | L'intérieur des outils | Sonnet | high | — | S4 | `src/features/tabac/boite-a-outils/outils-interactifs/MinuteurGuide.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/MinuteurGuide.module.css` `src/features/tabac/boite-a-outils/outils-interactifs/data/minuteurs.ts` `src/features/tabac/boite-a-outils/outils-interactifs/data/checklists.ts` `src/features/tabac/boite-a-outils/outils-interactifs/OutilChecklist.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/OutilChecklist.module.css` `src/features/tabac/boite-a-outils/outils-interactifs/PlansSiAlors.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/PlansSiAlors.module.css` `src/features/tabac/boite-a-outils/outils-interactifs/Tirelire.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/tirelireCalcul.ts` `src/features/tabac/boite-a-outils/outils-interactifs/tirelireCalcul.test.ts` `src/features/tabac/boite-a-outils/outils-interactifs/GabaritJournal.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/GabaritJournal.module.css` `src/features/tabac/boite-a-outils/outils-interactifs/renduConsultation.test.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/__snapshots__/renduConsultation.test.tsx.snap` `src/patient/jouer/` `src/patient/substituts/` `src/patient/objectif/objectif.ts` `src/patient/objectif/objectif.test.ts` `src/patient/grapheImports.test.ts` | [x] 2026-12-18 |
| [S7](S7.md) | T1-T2 | Petits correctifs : Mes motivations, Je dépasse mes craintes | Sonnet | medium | — | S1 | `src/patient/motivations/` `src/patient/craintes/` | [x] 2026-12-18 |
| [S8](S8.md) | T1-T2 | Passe d'ensemble, documents à jour, jugements consignés | Sonnet | high | — | S2, S5, S6, S7 | `src/patient/` `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` `docs/patient/premier-lancement.md` `PROJECT_MAP.md` | [x] 2026-12-18 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 (aucune dépendance).
  *Pourquoi maintenant* : la 4e réponse change une donnée que presque tous les écrans lisent ;
  Aujourd'hui, Mon parcours et les outils se retouchent ensuite sur la forme définitive.
  - **S1** — « Où en êtes-vous ? » propose « Je n'y suis pas encore » en premier, « Plus tard » devient
    un lien. Cette réponse donne un repère sans date, trois pas pour réfléchir, et la question revient
    tous les quatorze jours. La présentation ne parle plus de boutons disparus ; le 3114 dit partout
    « idées noires ».
- **Vague 2** : S2 · S3 (après S1, fichiers disjoints).
  *Pourquoi maintenant* : les deux écrans d'accueil et le parcours d'envie ne partagent aucun fichier ;
  les retouches d'outils (S4) passent par l'écran des situations que S3 réorganise.
  - **S2** — Au premier jour, Aujourd'hui montre le compte à rebours, puis un seul pas, « 2 sur 5 »,
    les pas faits cochés quand on déplie. Le bandeau en double disparaît, le compagnon attend un
    premier geste. Mon parcours range « Fait », « Prochain pas », « À essayer », « Ce que j'ai fait »,
    et le carnet porte un seul nom.
  - **S3** — Toucher « Le manque est là » ouvre directement ses outils, avec des pastilles en mots de
    patient pour affiner. L'outil fait pour la situation vient en tête. Outils a « Tous les outils » et
    « Si j'ai un écart ». Pendant une envie, la barre reste cachée et un bouton ramène à l'exercice.
- **Vague 3** : S4 · S7 (après S3 pour S4, après S1 pour S7, fichiers disjoints).
  *Pourquoi maintenant* : S4 change le cadre commun de tous les outils (« J'ai terminé ») et les textes
  partagés ; les retouches d'outils (S6) et la fin d'envie (S5) se posent dessus.
  - **S4** — Cinq textes d'outils disent moins (substituts, SI…ALORS, respiration, plan de secours,
    4D), dans l'app comme en consultation. L'app n'a plus qu'un rythme de respiration. Les 4D ne
    comptent plus à rebours, et chaque D mène à un geste. « J'ai terminé » ne compte un outil que si
    on y a fait quelque chose, et ne cache plus le bas de l'écran.
  - **S7** — Le bouton « Suivant » de Mes motivations n'est plus caché par la barre ; Je dépasse mes
    craintes s'ouvre directement sur la liste ; un seul style de bouton retour dans ces deux modules.
- **Vague 4** : S5 · S6 (après S4, fichiers disjoints).
  *Pourquoi maintenant* : les deux sessions s'appuient sur le cadre d'outil de S4 ; l'une travaille
  l'envie et le carnet, l'autre l'intérieur des outils.
  - **S5** — L'envie se mesure avec les onze cases au début et à la fin. Après « Pas cette fois »,
    « Noter cette cigarette » ouvre le carnet pré-rempli, et le plan de secours est proposé à qui a
    arrêté. Noter une cigarette propose sept moments à toucher, et le carnet dit le plus fréquent.
  - **S6** — Bouger a un exercice guidé assis, Surfer ne repose plus sa question, la liste anti-ennui
    a « Piocher une idée ». Casser la routine gagne la voiture et le téléphone ; le SI de SI…ALORS se
    choisit parmi des moments concrets. La tirelire montre la somme déjà gardée depuis l'arrêt, chaque
    jeu a sa consigne, et les substituts ont une ligne sur la forme rapide.
- **Vague 5** : S8 (après S2, S5, S6, S7).
  *Pourquoi maintenant* : c'est le premier moment où toutes les retouches sont en place.
  - **S8** — L'ensemble est relu par les tests et une lecture du code ; les petits défauts sont corrigés
    et les autres listés. Les documents de l'app décrivent le nouvel état, et ce qu'il te reste à juger
    au téléphone est dans `docs/patient/VALIDATION.md`.
- **Vague 6 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de commits
  de code à rattraper : chaque session a commité les siens.
