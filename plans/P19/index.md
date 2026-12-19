# Plan P19 — App patient : l'outil « Mes pensées-pièges »   (rédigé par Opus)

Workflow : v0.71.0
Preuve N0 : requise
Clos : 2026-12-19
Parallèle : oui

## Objectif d'ensemble
Construire l'outil validé le 2026-12-19 (`docs/decisions/2026-12-19-app-patient-pensees-pieges.md`).
À la fin de ce plan, ce qui n'est pas vrai aujourd'hui :
- dans Outils, « Pour la prochaine fois », juste après « Mes plans “SI… ALORS…” », un outil « Mes
  pensées-pièges » : on coche les pensées qu'on reconnaît, on choisit ou écrit une réponse à chacune,
  et un récapitulatif en cartes garde « Quand je me dis… je peux me répondre… » sur le téléphone ;
- en pleine envie, « Autre chose ? » propose « Mes réponses » juste après « Mes raisons », dès qu'une
  réponse est gardée, et l'ouvre en lecture ;
- la consultation ne change pas.

Aucun arrêt n'est prévu : ce qui se juge à l'œil (longueur de la liste, ton des mots neufs) est listé
dans `docs/patient/VALIDATION.md` à la fin.

**Risques du plan** :
- (lisible, déclaré) Pour être rangé après « Mes plans SI… ALORS… », l'outil entre dans le catalogue
  partagé avec la consultation, marqué « réservé à l'app » comme « Mes raisons » : la consultation le
  filtre. Réfuté si l'instantané de la consultation (`renduConsultation.test.tsx.snap`) change : S2
  corrige le filtre, jamais l'instantané.
- (lisible, déclaré) Plusieurs tests figent le nombre et l'ordre des outils (dix-sept rangés, trois
  réservés, liste « Autre chose ? ») : S2 les met à jour à dessein et le dit ; seule la liste
  « Autre chose ? » de base doit rester identique.
- (comportemental, déclaré) Les sessions tournent sans navigateur garanti : les preuves de S1 et S2
  sont des tests de logique et de rendu en texte ; S3 joue le parcours au navigateur in-app.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Données, textes et écrans de l'outil | Sonnet | high | — | — | `src/patient/pensees/` | [x] 2026-12-19 |
| [S2](S2.md) | T1-T2 | Branchement : catalogue, Outils, « Mes réponses » en envie | Opus | high | — | S1 | `src/content/tabac/outils.ts` `src/content/tabac/outilsReserves.test.ts` `src/content/tabac/outils.test.ts` `src/patient/outils/` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/CadreOutil.tsx` `src/patient/situations/depart.ts` `src/patient/situations/renduOutils.test.tsx` `src/patient/envie/EcranEnvie.tsx` `src/patient/envie/rendu.test.ts` `src/patient/passeEnsembleP17.test.ts` `src/patient/passeEnsembleP18.test.ts` `src/patient/grapheImports.test.ts` | [x] 2026-12-19 |
| [S3](S3.md) | T1-T2 | Passe d'ensemble, documents à jour, jugements consignés | Sonnet | high | — | S2 | `src/patient/` `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` `PROJECT_MAP.md` | [x] 2026-12-19 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 (aucune dépendance).
  *Pourquoi maintenant* : le branchement de S2 a besoin du composant fini et de sa fonction qui dit
  s'il existe au moins une réponse.
  - **S1** — L'outil existe en entier, mais n'est pas encore accessible : la liste des neuf pensées,
    un écran de réponse par pensée, le récapitulatif, la lecture « Mes réponses », les textes du doc
    recopiés mot pour mot, et les réponses gardées sur le téléphone. Des tests le prouvent.
- **Vague 2** : S2 (après S1).
  *Pourquoi maintenant* : l'outil est prêt ; il reste à le rendre visible aux deux endroits validés.
  - **S2** — L'outil apparaît dans Outils, juste après « Mes plans “SI… ALORS…” », avec « Démarrer ».
    En pleine envie, « Mes réponses » apparaît après « Mes raisons » dès qu'une réponse est gardée, et
    ouvre les cartes. La consultation reste identique.
- **Vague 3** : S3 (après S2).
  *Pourquoi maintenant* : premier moment où tout est en place pour être parcouru d'un bout à l'autre.
  - **S3** — Le parcours est joué au navigateur, de Outils jusqu'à l'envie. Les documents de l'app
    décrivent le nouvel outil, et ce qu'il te reste à juger au téléphone est dans
    `docs/patient/VALIDATION.md`.
- **Vague 4 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de commits
  de code à rattraper : chaque session a commité les siens.
