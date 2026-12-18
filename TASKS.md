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

## Plan P13 — outil « Jouer », quatre mini-jeux (clos 2026-12-14 · `plans/P13/index.md`)
- Relu, 0 bloquant ; backlog et N1 à faire → `docs/backlog-revues.md` (section P13) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc « Jouer »

## Plan P14 — vingt-quatre compagnons redessinés (clos 2026-12-13 · `plans/P14/index.md`)
- Relu, 0 bloquant ; backlog et N1 à faire → `docs/backlog-revues.md` (section P14)

## Plan P15 — outil « Regarder », logo et nom « En chemin » (clos 2026-12-14 · `plans/P15/index.md`)
- Relu, 0 bloquant ; backlog et N1 à faire → `docs/backlog-revues.md` (section P15) ; jugements au téléphone → `docs/patient/VALIDATION.md`, bloc P15

## Plan P16 — refonte de l'enveloppe de l'app patient (clos 2026-12-15 · `plans/P16/index.md`)
- Relu, 0 bloquant ; backlog et N1 à faire → `docs/backlog-revues.md` (section P16) ; jugements au téléphone → `docs/patient/VALIDATION.md`

## Plan P17 — « Mes motivations » guidé et « Je dépasse mes craintes » (`plans/P17/index.md`)
- T-P17-01 — Trois prompts OpenEvidence, craintes et motivations guidées · → plans/P17/S1.md
- T-P17-02 — Trois requêtes posées, rapports bruts au dépôt · → plans/P17/S1.md
- T-P17-03 — Doc d'autorité « Je dépasse mes craintes » (G1) · → plans/P17/S2.md
- T-P17-04 — Doc d'autorité « Mes motivations » guidé et premiers pas (G1) · → plans/P17/S3.md
- T-P17-05 — Maquette des deux modules, carte « Mes raisons », premiers pas · → plans/P17/S4.md
- T-P17-06 — Motivations : essentielles et précisions, ancienne forme relue · → plans/P17/S5.md
- T-P17-07 — Motivations en parcours guidé, carte « Mes raisons » · → plans/P17/S5.md
- T-P17-08 — Craintes : contenu validé et données sur l'appareil · → plans/P17/S6.md
- T-P17-09 — Module « Je dépasse mes craintes », écrans · → plans/P17/S6.md
- T-P17-10 — Motivations et craintes parmi les premiers pas · → plans/P17/S7.md
- T-P17-11 — Carte « Mes raisons » à l'envie, entrées dans Outils · → plans/P17/S7.md
- T-P17-12 — Passe d'ensemble · → plans/P17/S8.md
- T-P17-13 — Documents à jour, jugements consignés · → plans/P17/S8.md

## Plan P18 — corrections de la revue critique de l'app patient (`plans/P18/index.md`)
- T-P18-01 — 4e réponse « Je n'y suis pas encore », question tous les quatorze jours · → plans/P18/S1.md
- T-P18-02 — Écrans de « Je n'y suis pas encore », présentation, 3114 · → plans/P18/S1.md
- T-P18-03 — Aujourd'hui : compte à rebours en tête, un pas à la fois · → plans/P18/S2.md
- T-P18-04 — Mon parcours aux titres exacts, un seul nom pour le carnet · → plans/P18/S2.md
- T-P18-05 — « Qu'est-ce qui se passe ? » en un toucher, libellés patient · → plans/P18/S3.md
- T-P18-06 — Rangement retouché, « Tous les outils », « Si j'ai un écart » · → plans/P18/S3.md
- T-P18-07 — Barre cachée pendant l'envie, retour à l'exercice · → plans/P18/S3.md
- T-P18-08 — Cinq textes atténués, un seul rythme de respiration · → plans/P18/S4.md
- T-P18-09 — 4D sans compte à rebours, un geste par D · → plans/P18/S4.md
- T-P18-10 — « J'ai terminé » compté après un geste · → plans/P18/S4.md
- T-P18-11 — Fin d'envie : onze cases, noter la cigarette, plan de secours · → plans/P18/S5.md
- T-P18-12 — Carnet à sept moments · → plans/P18/S5.md
- T-P18-13 — Surfer, Bouger guidé, outils en plein écran · → plans/P18/S6.md
- T-P18-14 — Listes à cocher et SI…ALORS · → plans/P18/S6.md
- T-P18-15 — Tirelire réelle, consignes des jeux, forme rapide des substituts · → plans/P18/S6.md
- T-P18-16 — Mes motivations : « Suivant » visible · → plans/P18/S7.md
- T-P18-17 — Je dépasse mes craintes s'ouvre sur la liste · → plans/P18/S7.md
- T-P18-18 — Passe d'ensemble · → plans/P18/S8.md
- T-P18-19 — Documents à jour, jugements consignés · → plans/P18/S8.md

## Backlog (Phases suivantes — non cadré)
- Plans P8 à P10 (compagnon), P11 (« 4D », outils refaits, L4, suggestions) et P12 (retours de l'essai « premier lancement ») clos → `plans/P11/index.md`, `plans/P12/index.md` ; suite : lot L5 « diffuser » (non cadré)
- [ ] Thème diabète : finaliser le cadrage des modules 5-8 (`docs/diabete/`) avant transmission à Claude Design.
- [ ] Occurrences résiduelles du mot « craving » hors périmètre (`registry.ts`, `NicotineModule.tsx`, `PlanArretModule.tsx`) — signalées, non bloquantes.
