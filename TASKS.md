# TASKS.md

Index du **backlog** : ce qu'il reste à faire. Plafond : 60 lignes (appliqué par hook).
Historique des tâches faites : `git log` + `plans/<chantier>/index.md` (statut d'un plan clos).

> **Frontières** — TASKS : le *quoi* qui reste · `plans/P<n>/index.md` : l'*avancement* des tâches
> planifiées · `STATUS.md` : l'état actuel · `VALIDATION.md` : jugement humain (N2) en attente.

## Convention
**Non planifiée** : `- [ ] T-ID — titre · modèle: X, effort: Y`.
**Entrée dans un plan** (statut dans l'`index.md` du plan, pas ici) : `- T-ID — titre · → plans/<chantier>/S<k>.md`.
Modèles/efforts : `WORKFLOW.md` §2-3. `env: Desktop` si la tâche exige le navigateur in-app (N1).

## Revues des plans P1 à P12 — backlog déplacé (toujours à faire) → `docs/backlog-revues.md`
- P11 et P12 (clos 2026-12-13) : défauts restants de la revue des outils, **contenus à trancher et textes à relire par Thibault**, contrôles de source, écrans à rejouer après fusion dans `main`, `/purge-contexte` dû sur `PROJECT_MAP.md`
- P4 et P5 : numéro d'aide 3114 à décider, textes de présentation à trancher, maquette L3, N1 non fait, mineurs
- P6 à P10 : mineurs (P7 : aussi N1 non joués et textes « à revalider ») — aussi `docs/patient/VALIDATION.md`
- P1 à P3 : 12 tâches (focus visible, doublons, stockage patient, textes des tests, mineurs)

## Backlog — contenu à fournir par Thibault (non bloquant)
- [ ] Références de sources par module dans `registry.ts` (HAS / Tabac Info Service) — vérifié 2026-08-06 : diabète 10/10 complet, **tabac 3/10** (manque addiction, nicotine, nicotine-toxique, soulagement, substituts, plan-arret, motivation), **cardio 0/12** · modèle: Sonnet, effort: low
- [ ] `InfoHover` (2e niveau de lecture tabac) : composant prêt (déjà câblé en diabète/cardio), câblage tabac dès que Thibault valide tout ou partie des 3 entrées de `docs/BRIEF_TABAC.md` §3.5 + leurs sources exactes · modèle: Sonnet, effort: medium

## Backlog — courbes (plan B, après P1)
- [ ] T-C1 — Recalibrer les courbes nicotine/tension et glycémie selon le propos arrêté (yo-yo en Manque, pas de Surdosage du fumeur, titration nette, ajouts nets, basale hors cible, bande 180 mg/dL, activité) + écarts texte/courbe insulines #c-4-58 #c-4-59 #c-4-63 à 65 → cadré : `docs/decisions/2026-10-08-suites-revues-usage-et-courbes.md` · `/nouveau-plan` après le plan T-U · modèle: Opus, effort: high

## Plans P13 à P16 — clos, relus à 0 bloquant ; backlog et N1 à faire → `docs/backlog-revues.md` (une section par plan)
- P13 — outil « Jouer », quatre mini-jeux (clos 2026-12-14 · `plans/P13/index.md`) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc « Jouer »
- P14 — vingt-quatre compagnons redessinés (clos 2026-12-13 · `plans/P14/index.md`)
- P15 — outil « Regarder », logo et nom « En chemin » (clos 2026-12-14 · `plans/P15/index.md`) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc P15
- P16 — refonte de l'enveloppe de l'app patient (clos 2026-12-15 · `plans/P16/index.md`) ; jugements au téléphone → `docs/patient/VALIDATION.md`

## Plan P17 — « Mes motivations » guidé et « Je dépasse mes craintes » (clos 2026-12-15 · `plans/P17/index.md`)
- Relu, 0 bloquant ; backlog et N1 à faire → `docs/backlog-revues.md` (section P17) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc « P17 »

## Plan P18 — corrections de la revue critique de l’app patient (clos 2026-12-18 · `plans/P18/index.md`)
- Relu, 0 bloquant (celui de S6 levé par un correctif) ; backlog et N1 à faire → `docs/backlog-revues.md` (section P18) ; jugements au téléphone → `docs/patient/VALIDATION.md`, blocs P18

## Plan P19 — l'outil « Mes pensées-pièges » de l'app patient (clos 2026-12-19 · `plans/P19/index.md`)
- Relu, 0 bloquant ; backlog et N1 à faire → `docs/backlog-revues.md` (section P19) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc P19

## Plan P20 — les illustrations validées dans l'app patient (clos 2026-12-19 · `plans/P20/index.md`)
- Clos 2026-12-19 (6/6 sessions, revues à 0 bloquant) · backlog et N1 à faire → `docs/backlog-revues.md` (section P20) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc P20

## Plan P21 — noter une pensée-piège sur le moment, échelle d'envie relibellée (clos 2026-12-20 · `plans/P21/index.md`)
- Clos 2026-12-20 (4/4 sessions, revues à 0 bloquant) · backlog → `docs/backlog-revues.md` (section P21) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc P21

## Plan P22 — corrections de l'audit du 2026-12-22, textes cliniques et écrans (clos 2026-12-22 · `plans/P22/index.md`)
- Clos 2026-12-22 (10/10 sessions, revues à 0 bloquant) · backlog → `docs/backlog-revues.md` (section P22) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc P22

## Plan P23 — app patient, corrections avant la présentation à la CPTS (ouvert 2026-12-23 · `plans/P23/index.md`)
- S1/T1 — Le réglage du patch s'arrête à un patch de plus · → plans/P23/S1.md
- S1/T2 — Textes de sécurité et mots de tous les jours · → plans/P23/S1.md
- S1/T3 — « Les cinq formes », et la vapoteuse à part · → plans/P23/S1.md
- S2/T1 — « Qui est derrière l'app » · → plans/P23/S2.md
- S2/T2 — La page « Sources » donne le titre complet, la date et le site · → plans/P23/S2.md
- S2/T3 — La complémentaire santé solidaire dans « Obtenir des substituts » · → plans/P23/S2.md
- S3/T1 — Première phrase, « Ce numéro reste… », « Plus tard » contouré · → plans/P23/S3.md
- S4/T1 — Dossiers : « Faire le quiz », et le conseil réservé aux substituts · → plans/P23/S4.md
- S4/T2 — « Passer » dans Mes motivations mène à la suite · → plans/P23/S4.md
- S4/T3 — Le questionnaire de dépendance compte les cigarettes roulées · → plans/P23/S4.md
- S5/T1 — La forme rapide et mes plans en tête de l'exercice · → plans/P23/S5.md
- S5/T2 — « Fermer » en fin d'exercice, « Bouger » au plus juste · → plans/P23/S5.md
- S6/T1 — Deux pastilles, un texte libre, un moment de plus · → plans/P23/S6.md
- S7/T1 — « 20 minutes » : « baissent » · → plans/P23/S7.md
- S7/T2 — « En cours » pendant 72 heures · → plans/P23/S7.md
- S8/T1 — Une page imprimable, à une adresse à part · → plans/P23/S8.md
- S9/T1 — Le jour de l'arrêt passe devant, puis « Mon premier jour » · → plans/P23/S9.md
- S9/T2 — « Plus tard » : un accueil qui ne demande rien · → plans/P23/S9.md
- S9/T3 — Un premier pas se coche quand il est fait · → plans/P23/S9.md
- S10/T1 — Un message visible, avec une suite à faire · → plans/P23/S10.md
- S11/T1 — Les règles et ce qui se garde · → plans/P23/S11.md
- S11/T2 — La carte de l'accueil et le lien de Mon parcours · → plans/P23/S11.md
- S12/T1 — Passe d'ensemble · → plans/P23/S12.md
- S12/T2 — Documents à jour, jugements listés · → plans/P23/S12.md

## Backlog (Phases suivantes — non cadré)
- Plans P8 à P10 (compagnon), P11 (« 4D », outils refaits, L4, suggestions) et P12 (retours de l'essai « premier lancement ») clos → `plans/P11/index.md`, `plans/P12/index.md` ; suite : lot L5 « diffuser » (non cadré)
- [ ] Thème diabète : finaliser le cadrage des modules 5-8 (`docs/diabete/`) avant transmission à Claude Design.
- [ ] Occurrences résiduelles du mot « craving » hors périmètre (`registry.ts`, `NicotineModule.tsx`, `PlanArretModule.tsx`) — signalées, non bloquantes.
