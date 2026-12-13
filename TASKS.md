# TASKS.md

Index du **backlog** : ce qu'il reste à faire. Plafond : 60 lignes (appliqué par hook).
Historique des tâches faites : `git log` + `plans/<chantier>/index.md` (statut d'un plan clos).

> **Frontières** — TASKS : le *quoi* qui reste · `plans/P<n>/index.md` : l'*avancement* des tâches
> planifiées · `STATUS.md` : l'état actuel · `VALIDATION.md` : jugement humain (N2) en attente.

## Convention
**Non planifiée** : `- [ ] T-ID — titre · modèle: X, effort: Y`.
**Entrée dans un plan** (statut dans l'`index.md` du plan, pas ici) : `- T-ID — titre · → plans/<chantier>/S<k>.md`.
Modèles/efforts : `WORKFLOW.md` §2-3. `env: Desktop` si la tâche exige le navigateur in-app (N1).

## Revue du plan P11 (clos 2026-12-13) — 0 bloquant de revue, backlog versé
- Défauts de la revue des outils soldés le 2026-12-13 (D24, D29, D39, D42, D43, D44, reste de D28, texte de « Tout effacer ») ; textes neufs à relire : `docs/patient/VALIDATION.md`
- [ ] Défauts restants de la revue des outils (`docs/patient/revue-outils-2026-12.md`) : D13, images d'outils allégées (nouveaux fichiers sous `public/illustrations/tabac/`, 512 px pour 36–64 px affichés) ; boutons de rythme de Respirer affichés « 4-7-8 » avant « Cohérence cardiaque » (clé `'478'` triée en tête par `Object.keys`, à revoir avec D25) · modèle: Sonnet, effort: low
- [ ] **À trancher par Thibault, contenus hors de l'app en attendant** : écran « Sur 100 personnes » du dossier 3 (forme du chiffre) ; écran sur la diminution et question 3.3 du même dossier, refusés par la règle `cigarettes par jour` de `controleTextes.ts` — (a) resserrer la règle, (b) réécrire les phrases, (c) s'en passer ; rythme par défaut de Respirer, 4-7-8 ou 5 s / 5 s (D25) ; ordre des outils d'une situation, l'outil qui agit tout de suite en tête (D7) · modèle: Opus, effort: medium
- [ ] **À relire par Thibault** : les 16 questions de quiz (jamais relues en G1), B3 2e phrase, le mot « Dossier », `IDEES_FAUSSES` n° 5 à l'écran ; à l'écran aussi, trois correctifs de S16 prouvés par test seulement (champ de Routine, saisie à 16 px, « Question suivante ») et six écrans de dossier qui débordent à 360 × 640 · env: Desktop · détail : `docs/patient/VALIDATION.md` et `docs/patient/L4-apprendre.md` « En attente »
- [ ] Surfaces voisines qui donnent encore une durée à l'envie (décision G1 n° 10, sans session porteuse) : `src/features/tabac/idees-recues/data.ts:190`, `src/patient/compagnon/fiches.ts:54`, `docs/BRIEF_TABAC.md` l. 87/128/199, `Badge.tsx:9` · modèle: Sonnet, effort: low
- [ ] Contrôles de source restants : « nicotinémie relativement constante » sur le PDF de la HAS ; citations françaises à revérifier au navigateur (Tabac Info Service F14, F26, F29, F44/F48 — lues via un outil qui résume) ; refrain du thème (G1 n° 9), à traiter à part · modèle: Sonnet, effort: medium
- Mineurs de code et de documents de P11 (S1 à S16) → `docs/backlog-revues.md`

## Revue du plan P12 (clos 2026-12-13) — 0 bloquant de revue, backlog versé · essai d'origine : `docs/patient/essai-premier-lancement-2026-12-13.md`
- [ ] **À rejouer à l'écran après la fusion dans `main`** (trois correctifs de S18 prouvés par test seulement) : présentation, écran 5 à 360 × 640 sans défilement ; Mon parcours après le défi de la date (« 5 points » tout de suite) ; puis le doublon de réserve du lecteur de dossier (`.ecranLecture` 96 px + 64 px de `<main>`, 3 à 4 px de défilement inutile, piste : 32 px) · env: Desktop · modèle: Sonnet, effort: low
- [ ] Dossiers neufs : cible de lien « outil » (A3 et A6 de « Et le poids ? », C5 de « Hypnose… » vers « Surfer sur l'envie » : type, lecteur, `PatientApp.tsx`) ; règles « Pour vous » / « À lire aujourd'hui » des trois dossiers, à écrire et relire en G1 ; relevé de `mangerbouger.fr` (§E 1 de `L4-apprendre-suite.md`, accord de Thibault) qui lèverait les deux « preuve à compléter » · modèle: Opus, effort: medium
- [ ] Sources non relevées au navigateur : citations TIS/Santé.fr de `docs/evidence-tabac/2026-12-13-sources-documentaires-premiers-pas.md` et `…-comprendre-suite.md` (textes HAS en PDF et Santé publique France non relevés), à revérifier avant reprise mot pour mot · modèle: Sonnet, effort: medium
- [ ] Documents à aligner : `docs/patient/premier-lancement.md` (« En attente » n° 1 et 2, sans la réponse reçue) ; `docs/patient/L4-apprendre.md` (ligne de B4, « salves rapides ») · modèle: Sonnet, effort: low
- [ ] Défauts listés à l'écran, non corrigés : liens d'appel de l'écran 5 de la présentation et d'« À propos » à 24 px (seuil 44) ; « Mon parcours » sur deux lignes dans la barre d'onglets à 360 px ; case « Afficher mes points et niveaux » à 22 px · modèle: Sonnet, effort: low
- [ ] `/purge-contexte` dû : `PROJECT_MAP.md` à 220 lignes pour 200
- [ ] Idée à cadrer (`/cadrer`) : séquences animées sonorisées pour laisser passer l'envie — banc d'écoute son fabriqué / son enregistré `design/maquettes/sons-envie.html` (https://claude.ai/artifact/Qw97Vuv9PfbB5SxGJBoqPP) et planche d'animations `design/maquettes/animations-envie.html` (https://claude.ai/artifact/17eJG9FEaiDJC8Zk67PA9o), choix de Thibault attendus · modèle: Opus, effort: medium
- Mineurs de code et de documents de P12 (S9 à S18) → `docs/backlog-revues.md`

## Revues des plans P6 à P10 — mineurs versés (P7 : aussi N1 non joués et textes « à revalider »)
- → `docs/backlog-revues.md` et `docs/patient/VALIDATION.md`

## Revue du plan P5 (clos 2026-12-11) — 0 bloquant, backlog versé
- [ ] Maquette L3 : CSS et script de copie dupliqués depuis `L3-tenir.html` (`design/maquettes/L3-tenir-etats.html`) ; police Google Fonts (réseau), à ne pas reprendre dans l'app · modèle: Sonnet, effort: low
- [ ] N1 non fait : rendu de l'Artifact de la maquette à 360 px et contrôle console (navigateur in-app bloqué sur la connexion claude.ai) · env: Desktop · modèle: Sonnet, effort: low

## Revue du plan P4 (clos 2026-12-10) — 0 bloquant, backlog versé
- [ ] Décider du numéro d'aide « idées suicidaires » (3114) et du centre antipoison, absents des sources (la phrase d'`IDEES_FAUSSES` n° 5 est remplacée par le texte validé de L4, plan P11) · modèle: Sonnet, effort: low
- [ ] Textes de présentation à trancher (bilan `plans/P4/S4.md`) : mot « traitement » (fiche « faire le point »), exergue d'Aujourd'hui et intro de Comprendre qui supposent un soignant présent · modèle: Sonnet, effort: low
- [ ] Mineurs : `TitrationPatch.tsx` boutons jour/nuit dupliqués (`pasDemi`) ; `labels.revenir` non surchargé côté patient ; gabarit bouton + chevron répété (`Compagnon.tsx`, `PatientSubstituts.tsx`) ; `Fiche.tsx` liste vide si renvois inconnus ; `lireCarnet.ts` `dateHeure` non parsable non testé ; types nommés pour `SITUATIONS_RENVOI` / `SIGNES_URGENCE` · modèle: Sonnet, effort: low

## Revues des plans P1 à P3 — backlog déplacé (toujours à faire)
- 12 tâches issues des revues P1, P2 et P3 (focus visible, doublons, stockage patient, textes des tests, mineurs) → `docs/backlog-revues.md`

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

## Backlog (Phases suivantes — non cadré)
- Plans P8 à P10 (compagnon), P11 (« 4D », outils refaits, L4, suggestions) et P12 (retours de l'essai « premier lancement ») clos → `plans/P11/index.md`, `plans/P12/index.md` ; suite : lot L5 « diffuser » (non cadré)
- [ ] Thème diabète : finaliser le cadrage des modules 5-8 (`docs/diabete/`) avant transmission à Claude Design.
- [ ] Occurrences résiduelles du mot « craving » hors périmètre (`registry.ts`, `NicotineModule.tsx`, `PlanArretModule.tsx`) — signalées, non bloquantes.
