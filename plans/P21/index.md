# Plan P21 — App patient : noter une pensée-piège sur le moment, et une échelle d'envie qui dit ce qu'elle mesure   (rédigé par Opus)

Workflow : v0.72.0
Preuve N0 : requise
Clos : 2026-12-20
Parallèle : oui

## Objectif d'ensemble
Mettre dans l'app patient ce que la décision du 2026-12-20 a tranché
(`docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md`, maquette et G1 le même jour).
À la fin de ce plan, ce qui n'est pas vrai aujourd'hui :
- en pleine envie, sous l'échelle, « Noter une pensée-piège » ouvre une fenêtre par-dessus l'exercice ;
  la pensée écrite part dans « Mes pensées-pièges », et l'exercice n'a pas été quitté ;
- « Noter une cigarette » a un champ facultatif pour la pensée d'avant ; elle reste sur la cigarette
  et une copie part dans l'outil ;
- « Mes pensées-pièges » annonce en tête « 2 pensées à préparer » et y mène, une pensée après l'autre ;
- l'échelle d'envie demande « Votre envie de fumer, en ce moment ? (facultatif) », avec « aucune » et
  « très forte » sous les deux bouts, au début comme à la fin de l'envie.

Rien ne change pour la consultation. Les données restent sur l'appareil. Aucun arrêt n'est prévu ; ce
qui se juge à l'œil est listé à la fin dans `docs/patient/VALIDATION.md`.

**Risques du plan** :
- (comportemental, déclaré) L'exercice continue derrière la fenêtre : la respiration, le minuteur de
  « Surfer sur l'envie » et les animations de « Regarder » ne s'arrêtent pas et ne repartent pas de
  zéro. Réfuté si, au navigateur (S2, puis S4), fenêtre ouverte, l'animation se fige ou l'outil se
  remonte : S2 le corrige dans sa zone, sinon il le décrit pour S4.
- (lisible, corrigé dans le plan) « Regarder » se ferme seul à la fin de sa séquence
  (`PatientSituations.tsx` l. 1030 → `sortir(true)`), ce qui démonterait une fenêtre en cours
  d'écriture. S2 retient cette fin tant que la fenêtre est ouverte (relecture critique du plan).

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Les pensées à préparer, et tous les textes neufs | Sonnet | high | — | — | `src/patient/pensees/` `src/patient/passeEnsembleP19.test.ts` | [x] 2026-12-20 |
| [S2](S2.md) | T1-T2 | En pleine envie : l'échelle relibellée, le bouton et la fenêtre | Opus | high | — | S1 | `src/patient/envie/` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` `src/patient/situations/renduOutils.test.tsx` | [x] 2026-12-20 |
| [S3](S3.md) | T1 | Le champ de la pensée dans le carnet | Sonnet | high | — | S1 | `src/patient/carnet/` `src/patient/lib/carnetSynthese.ts` `src/patient/lib/carnetSynthese.test.ts` | [x] 2026-12-20 |
| [S4](S4.md) | T1-T2 | Passe d'ensemble au navigateur, documents à jour, jugements consignés | Sonnet | high | — | S2, S3 | `src/patient/passeEnsembleP21.test.ts` `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` | [x] 2026-12-20 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 (aucune dépendance).
  *Pourquoi maintenant* : la fenêtre en envie et le champ du carnet écrivent tous deux dans
  « Mes pensées-pièges » et affichent ses textes neufs ; sans S1, chacun réinventerait sa façon
  d'ajouter une pensée.
  - **S1** — Dans « Mes pensées-pièges », une ligne « 2 pensées à préparer » apparaît en tête du
    récapitulatif dès qu'une pensée choisie n'a pas de réponse ; la toucher ouvre ces pensées l'une
    après l'autre. Les textes validés le 20 décembre sont prêts pour les deux sessions suivantes.
- **Vague 2** : S2 · S3 (après S1).
  *Pourquoi maintenant* : l'outil sait recevoir une pensée ; l'envie et le carnet se branchent
  dessus, dans des fichiers distincts, en même temps.
  - **S2** — En pleine envie, l'échelle demande « Votre envie de fumer, en ce moment ? (facultatif) »
    avec « aucune » et « très forte » aux deux bouts (aussi à la fin). Dessous, « Noter une
    pensée-piège » ouvre une fenêtre par-dessus l'exercice ; après « Garder », la ligne « Pensée notée
    dans « Mes pensées-pièges ». » prend la place du bouton.
  - **S3** — « Noter une cigarette » finit par « Une pensée juste avant ? (facultatif) ». La pensée
    s'affiche sur la cigarette (« Pensée — … ») et part dans l'outil ; modifier une cigarette ne
    l'efface pas.
- **Vague 3** : S4 (après S2, S3).
  *Pourquoi maintenant* : premier moment où les trois entrées existent ensemble ; on peut suivre une
  pensée de l'envie ou du carnet jusqu'à sa réponse.
  - **S4** — L'app est parcourue au navigateur, de la pensée notée en envie ou dans le carnet jusqu'à
    sa réponse dans l'outil. Ce qu'il te reste à juger au téléphone est dans
    `docs/patient/VALIDATION.md`, bloc P21.
- **Vague 4 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
