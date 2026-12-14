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

## Idées à cadrer
- [ ] Séquences animées sonorisées pour laisser passer l'envie, et logo de l'app (même plan) — choix de maquette → `docs/patient/animations-envie.md` · `/cadrer` · modèle: Opus, effort: medium

## Backlog — contenu à fournir par Thibault (non bloquant)
- [ ] Références de sources par module dans `registry.ts` (HAS / Tabac Info Service) — vérifié 2026-08-06 : diabète 10/10 complet, **tabac 3/10** (manque addiction, nicotine, nicotine-toxique, soulagement, substituts, plan-arret, motivation), **cardio 0/12** · modèle: Sonnet, effort: low
- [ ] `InfoHover` (2e niveau de lecture tabac) : composant prêt (déjà câblé en diabète/cardio), câblage tabac dès que Thibault valide tout ou partie des 3 entrées de `docs/BRIEF_TABAC.md` §3.5 + leurs sources exactes · modèle: Sonnet, effort: medium

## Backlog — courbes (plan B, après P1)
- [ ] T-C1 — Recalibrer les courbes nicotine/tension et glycémie selon le propos arrêté (yo-yo en Manque, pas de Surdosage du fumeur, titration nette, ajouts nets, basale hors cible, bande 180 mg/dL, activité) + écarts texte/courbe insulines #c-4-58 #c-4-59 #c-4-63 à 65 → cadré : `docs/decisions/2026-10-08-suites-revues-usage-et-courbes.md` · `/nouveau-plan` après le plan T-U · modèle: Opus, effort: high

## Plan P13 — outil « Jouer », quatre mini-jeux (avancement : `plans/P13/index.md`)
- P13/S1/T1 — Prompt et deux requêtes OpenEvidence de l'outil « Jouer » · → plans/P13/S1.md
- P13/S1/T2 — Sources publiques françaises de l'outil « Jouer » · → plans/P13/S1.md
- P13/S2/T1 — Maquette de l'outil « Jouer » et de ses quatre jeux · → plans/P13/S2.md
- P13/S3/T1 — Un outil peut être réservé à l'app : la consultation l'écarte · → plans/P13/S3.md
- P13/S4/T1 — Doc d'autorité de l'outil « Jouer » (relecture G1) · → plans/P13/S4.md
- P13/S5/T1 — Réponses de l'arrêt intégrées au doc et au brief · → plans/P13/S5.md
- P13/S6/T1 — L'outil « Jouer » entre dans l'app, hors consultation · → plans/P13/S6.md
- P13/S6/T2 — Cadre commun des jeux · → plans/P13/S6.md
- P13/S6/T3 — Jeu « Dessin en miroir » · → plans/P13/S6.md
- P13/S7/T1 — Relier d'un trait : générateur et règle de fin · → plans/P13/S7.md
- P13/S7/T2 — Relier d'un trait : le jeu à l'écran · → plans/P13/S7.md
- P13/S8/T1 — Tuiles à pivoter : générateur et règle de fin · → plans/P13/S8.md
- P13/S8/T2 — Tuiles à pivoter : le jeu à l'écran · → plans/P13/S8.md
- P13/S9/T1 — Emboîter : règles, jamais bloqué · → plans/P13/S9.md
- P13/S9/T2 — Emboîter : le jeu à l'écran · → plans/P13/S9.md
- P13/S10/T1 — Passe d'écran de l'outil « Jouer », petits correctifs · → plans/P13/S10.md
- P13/S10/T2 — Brief, jugements à rendre, carte du projet · → plans/P13/S10.md

## Plan P14 — vingt-quatre compagnons redessinés (clos 2026-12-13 · `plans/P14/index.md`)
- Relu, 0 bloquant ; backlog et N1 à faire → `docs/backlog-revues.md` (section P14)

## Plan P15 — outil « Regarder », logo et nom « En chemin » (avancement : `plans/P15/index.md`)
- P15/S1/T1 — Planche du logo redessiné et du nom « En chemin » · → plans/P15/S1.md
- P15/S2/T1 — Prompt et deux requêtes OpenEvidence de l'outil « Regarder » · → plans/P15/S2.md
- P15/S2/T2 — Sources publiques françaises de l'outil « Regarder » · → plans/P15/S2.md
- P15/S3/T1 — Maquette de l'outil « Regarder » · → plans/P15/S3.md
- P15/S4/T1 — Cinq boucles sonores, provenance et licences · → plans/P15/S4.md
- P15/S4/T2 — Test qui plafonne le poids des sons · → plans/P15/S4.md
- P15/S5/T1 — Doc d'autorité de « Regarder » et phrases des cinq animations · → plans/P15/S5.md
- P15/S6/T1 — Réponses de l'arrêt reportées dans les docs · → plans/P15/S6.md
- P15/S7/T1 — Icône « En chemin » : sources SVG, PNG, favicon de l'app · → plans/P15/S7.md
- P15/S7/T2 — Le nom « En chemin », écrit une seule fois · → plans/P15/S7.md
- P15/S8/T1 — L'outil « Regarder » entre dans l'app, hors consultation · → plans/P15/S8.md
- P15/S8/T2 — Cadre commun : séquence, phrases, son · → plans/P15/S8.md
- P15/S8/T3 — Animation « la vague » · → plans/P15/S8.md
- P15/S9/T1 — Animation « le ciel qui se dégage » · → plans/P15/S9.md
- P15/S10/T1 — Animation « le lever du jour » · → plans/P15/S10.md
- P15/S11/T1 — Animation « les ronds dans l'eau » · → plans/P15/S11.md
- P15/S12/T1 — Animation « les pierres » · → plans/P15/S12.md
- P15/S13/T1 — Passe d'ensemble des cinq animations · → plans/P15/S13.md
- P15/S13/T2 — Brief, carte du projet, jugements à rendre au téléphone · → plans/P15/S13.md

## Backlog (Phases suivantes — non cadré)
- Plans P8 à P10 (compagnon), P11 (« 4D », outils refaits, L4, suggestions) et P12 (retours de l'essai « premier lancement ») clos → `plans/P11/index.md`, `plans/P12/index.md` ; suite : lot L5 « diffuser » (non cadré)
- [ ] Thème diabète : finaliser le cadrage des modules 5-8 (`docs/diabete/`) avant transmission à Claude Design.
- [ ] Occurrences résiduelles du mot « craving » hors périmètre (`registry.ts`, `NicotineModule.tsx`, `PlanArretModule.tsx`) — signalées, non bloquantes.
