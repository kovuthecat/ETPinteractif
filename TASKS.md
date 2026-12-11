# TASKS.md

Index du **backlog** : ce qu'il reste à faire. Plafond : 60 lignes (appliqué par hook).
Historique des tâches faites : `git log` + `plans/<chantier>/index.md` (statut d'un plan clos).

> **Frontières** — TASKS : le *quoi* qui reste · `plans/P<n>/index.md` : l'*avancement* des tâches
> planifiées · `STATUS.md` : l'état actuel · `VALIDATION.md` : jugement humain (N2) en attente.

## Convention
**Non planifiée** : `- [ ] T-ID — titre · modèle: X, effort: Y`.
**Entrée dans un plan** (statut dans l'`index.md` du plan, pas ici) : `- T-ID — titre · → plans/<chantier>/S<k>.md`.
Modèles/efforts : `WORKFLOW.md` §2-3. `env: Desktop` si la tâche exige le navigateur in-app (N1).

## À planifier (arbitré le 2026-12-10)
- [ ] Écrans existants de l'app patient revus selon la maquette (`docs/patient/BRIEF.md`, Feuille de route) : Aujourd'hui, question repliée, sommaire de Comprendre, Mon parcours « tendance d'abord » · `/nouveau-plan` · modèle: Opus, effort: high
- [ ] P7 — code de L3 « Tenir » (app patient) : entrées = `docs/patient/L3-tenir.md`, `docs/patient/L3-tenir-ajouts.md`, choix de maquette dans `docs/patient/BRIEF.md`, réponses de la vague 2 de P6 (G1 du complément, barème des niveaux) · `/nouveau-plan` · modèle: Opus, effort: high

## Revue du plan P5 (clos 2026-12-11) — 0 bloquant, backlog versé
- [ ] Maquette L3 : CSS et script de copie dupliqués depuis `L3-tenir.html` (`design/maquettes/L3-tenir-etats.html`) ; police Google Fonts (réseau), à ne pas reprendre dans l'app · modèle: Sonnet, effort: low
- [ ] N1 non fait : rendu de l'Artifact de la maquette à 360 px et contrôle console (navigateur in-app bloqué sur la connexion claude.ai) · env: Desktop · modèle: Sonnet, effort: low

## Revue du plan P4 (clos 2026-12-10) — 0 bloquant, backlog versé
- [ ] Sourcer « une forme continue + une forme ponctuelle apaise la dépendance » (`IDEES_FAUSSES`, `modulation.ts`) via `/recherche-preuve-etp`, et décider du numéro d'aide « idées suicidaires » (3114) et du centre antipoison, absents des sources · modèle: Sonnet, effort: medium
- [ ] Textes de présentation à trancher (bilan `plans/P4/S4.md`) : mot « traitement » (fiche « faire le point »), exergue d'Aujourd'hui et intro de Comprendre qui supposent un soignant présent · modèle: Sonnet, effort: low
- [ ] Mineurs : `TitrationPatch.tsx` boutons jour/nuit dupliqués (`pasDemi`) ; `labels.revenir` non surchargé côté patient ; gabarit bouton + chevron répété (`Compagnon.tsx`, `PatientSubstituts.tsx`) ; `Fiche.tsx` liste vide si renvois inconnus ; `lireCarnet.ts` `dateHeure` non parsable non testé ; types nommés pour `SITUATIONS_RENVOI` / `SIGNES_URGENCE` · modèle: Sonnet, effort: low

## Revues des plans P1 à P3 — backlog déplacé (toujours à faire)
- 12 tâches issues des revues P1, P2 et P3 (focus visible, doublons, stockage patient, textes des tests, mineurs) → `docs/backlog-revues.md`

## Backlog — contenu à fournir par Thibault (non bloquant)
- [ ] Références de sources par module dans `registry.ts` (HAS / Tabac Info Service) — vérifié 2026-08-06 : diabète 10/10 complet, **tabac 3/10** (manque addiction, nicotine, nicotine-toxique, soulagement, substituts, plan-arret, motivation), **cardio 0/12** · modèle: Sonnet, effort: low
- [ ] `InfoHover` (2e niveau de lecture tabac) : composant prêt (déjà câblé en diabète/cardio), câblage tabac dès que Thibault valide tout ou partie des 3 entrées de `docs/BRIEF_TABAC.md` §3.5 + leurs sources exactes · modèle: Sonnet, effort: medium

## Backlog — courbes (plan B, après P1)
- [ ] T-C1 — Recalibrer les courbes nicotine/tension et glycémie selon le propos arrêté (yo-yo en Manque, pas de Surdosage du fumeur, titration nette, ajouts nets, basale hors cible, bande 180 mg/dL, activité) + écarts texte/courbe insulines #c-4-58 #c-4-59 #c-4-63 à 65 → cadré : `docs/decisions/2026-10-08-suites-revues-usage-et-courbes.md` · `/nouveau-plan` après le plan T-U · modèle: Opus, effort: high

## Revue du plan P6 (clos 2026-12-11) — backlog versé
- [ ] `docs/patient/L3-tenir.md` l. 228-236 : l'exemple d'économies fixe « par mois » alors que la ligne suivante renvoie le mode de calcul au plan du code ; retour à la ligne l. 232-233 décousu · modèle: Sonnet, effort: low
- [ ] `docs/patient/BRIEF.md` (choix n° 1) : la maquette dit « Passer », le doc d'autorité §A point 4 dit « Plus tard » ; libellé à l'écran à trancher au plan du code · modèle: Sonnet, effort: low
- [ ] `docs/patient/L3-tenir.md` l. 286-294 : la fréquence « au plus une fois par mois » est-elle une valeur validée ou un seuil ? À clarifier quand Thibault fixera les seuils · modèle: Opus, effort: medium
- [ ] `docs/evidence-tabac/2026-12-11-sources-documentaires-L3-ajouts.md` l. 1b : le verdict « identique » de la ligne 1 an ne porte que sur l'infarctus ; un verdict par phrase serait plus net · modèle: Sonnet, effort: low
- [ ] Q2 OpenEvidence (`docs/evidence-tabac/2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q2.md`) ne répond pas aux sous-questions 3 (entourage), 4 (tabac à rouler), 5 (SFT et HAS sous substituts) ; la 2 n'a qu'une synthèse. Requête complémentaire à décider, ou ne pas citer ces points · modèle: Sonnet, effort: low

## Backlog (Phases suivantes — non cadré)
- [ ] App patient, compagnon (choix de maquette du 2026-12-11, planche 4) : les niveaux sont ceux du compagnon choisi au début, pas de la personne ; cadrer ce que débloque un passage de niveau (bonus, évolutions du compagnon), puis maquetter ses designs. Sans limite de niveau.
- [ ] Thème diabète : finaliser le cadrage des modules 5-8 (`docs/diabete/`) avant transmission à Claude Design.
- [ ] Occurrences résiduelles du mot « craving » hors périmètre (`registry.ts`, `NicotineModule.tsx`, `PlanArretModule.tsx`) — signalées, non bloquantes.
