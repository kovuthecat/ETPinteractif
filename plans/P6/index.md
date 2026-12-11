# Plan P6 — L3 « Tenir » : décisions intégrées, preuves et maquette des huit ajouts   (rédigé par Fable)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-11
Parallèle : oui

## Objectif d'ensemble
Finir de préparer le lot L3 de l'app patient, toujours sans code. P5 a livré le doc d'autorité et la
maquette des trois objectifs ; tes réponses (13 arbitrages G1, variante A sur les cinq planches) sont
rendues, et la décision du 2026-12-11 ajoute huit mécaniques reprises de Kwit, un outil à approfondir
et deux outils candidats. À la fin de ce plan, ce qui n'est pas vrai aujourd'hui :
- `docs/patient/L3-tenir.md` se lit sans écart entre ses sections et tes réponses : il dit ce qui est
  validé, plus ce qui était recommandé ;
- chaque texte médical nouveau a sa source déposée dans le dépôt (deux rapports OpenEvidence, un
  relevé de pages publiques), y compris les points que le premier doc laissait « à chercher » ;
- un complément, `docs/patient/L3-tenir-ajouts.md`, dit phrase par phrase ce que les huit ajouts
  peuvent afficher, et te pose ses arbitrages ;
- une maquette montre les écrans jamais dessinés : l'accueil que la personne compose, l'envie mesurée
  avant et après, les victoires par familles, les niveaux et points, le point du jour.

Tes réponses à l'arrêt de la vague 2 (relecture G1 du complément, choix de maquette, barème des
niveaux) sont l'entrée du plan suivant, qui portera le code de L3. Ce plan-ci ne touche pas à `src/`.

**Risques du plan** :
- (comportemental, déclaré) L'application Interface-OE doit être lancée et connectée à OpenEvidence au
  moment de la vague 1. Réfuté si le CLI rend le code 3 (défi anti-robot) ou 4 (injoignable) : S3
  s'arrête sans réessayer, dépose le prompt, et tu colles les deux rapports à la main.
- (comportemental, déclaré) On suppose que des chiffres « écologie » rapportables à une cigarette ou à
  un paquet existent dans des sources publiques (OMS, organismes français). Réfuté si S2 ne trouve
  que des totaux mondiaux : la famille « écologie » se dessine alors sans chiffre, et l'arbitrage te
  revient dans le complément.
- (comportemental, déclaré) Complément et maquette sont écrits en même temps (vague 2) : un texte de la
  maquette peut différer du doc. Même règle qu'en P5 : la maquette décide la forme, le doc les mots.
- (comportemental, déclaré) Niveaux, points et point du jour n'ont pas de preuve d'effet sur l'arrêt
  (décision du 2026-12-11). Réfuté pour un ajout donné si le rapport signale un risque documenté :
  le complément l'écrit en tête, sans retirer l'ajout ; c'est toi qui dégèles.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Réponses G1 et choix de maquette intégrés au doc | Opus | high | — | — | `docs/patient/L3-tenir.md` `docs/patient/BRIEF.md` | [x] 2026-12-11 |
| [S2](S2.md) | T1 | Sources publiques : jalons, écologie, pages à rouvrir | Sonnet | high | — | — | `docs/evidence-tabac/2026-12-11-sources-documentaires-L3-ajouts.md` | [x] 2026-12-11 |
| [S3](S3.md) | T1-T2 | Deux requêtes OpenEvidence | Sonnet | medium | — | — | `docs/evidence-tabac/2026-12-11-prompt-openevidence-app-patient-L3-ajouts.md` `docs/evidence-tabac/2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q1.md` `docs/evidence-tabac/2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q2.md` | [x] 2026-12-11 |
| [S4](S4.md) | T1 | Complément au doc d'autorité : les huit ajouts | Opus | high | — | S1, S2, S3 | `docs/patient/L3-tenir-ajouts.md` `docs/patient/L3-tenir.md` | [x] 2026-12-11 |
| [S5](S5.md) | T1 | Maquette des écrans nouveaux | Opus | high | — | S1 | `design/maquettes/L3-tenir-ajouts.html` `docs/patient/BRIEF.md` | [x] 2026-12-11 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 · S3 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : le complément ne peut s'écrire ni sur un doc qui contredit encore tes réponses, ni sans ses sources ; les trois se préparent en même temps parce qu'aucune n'attend l'autre.
  - **S1** — Le doc d'autorité de L3 dit désormais ce que tu as tranché : le renvoi vers un professionnel pour les trois objectifs, les économies en euros aussi pour qui diminue, le défi « prévenir l'entourage » marqué sans source. Le brief note tes cinq choix de maquette (variante A). Tu le verras en relisant le doc : plus aucune section ne propose autre chose que ta réponse.
  - **S2** — Un fichier de sources lues sur le web, avec adresse et date : le texte exact des dix jalons chez Tabac Info Service, les chiffres « écologie » et d'où ils viennent, les pages qui n'avaient été lues qu'en extrait. Ce qui n'a pas été trouvé y est écrit tel quel.
  - **S3** — Deux rapports OpenEvidence bruts déposés à côté de leur prompt : l'un sur les contenus nouveaux (surfer sur l'envie, auto-compassion après un écart, point du jour, points et niveaux, suivi par un professionnel), l'autre sur les questions restées ouvertes (délai de l'AVC, médicaments et diminution, entourage, tabac à rouler). Deux requêtes sur ton compte, l'une après l'autre.
- **Vague 2 — validation-humaine · validée** : S4 (après S1, S2, S3) · S5 (après S1).
  *Pourquoi maintenant* : ce sont les deux documents que tu relis ; les produire ensemble te donne un seul arrêt, textes et écrans sous les yeux, avant que le plan du code ne s'écrive.
  - **S4** — Un complément que tu relis en clinicien : pour chacun des huit ajouts, pour « Surfer sur l'envie » et pour les deux outils candidats, ce que disent les sources, les phrases proposées, ce qui ne s'affiche jamais (série de jours, points perdus, jour « manqué », promesse d'arrêt). Il se termine par ses arbitrages numérotés, dont le barème des niveaux et le sort des deux outils candidats.
  - **S5** — Une page de maquette publiée, six planches à variantes : l'accueil dont la personne choisit les indicateurs, l'envie mesurée avant et après avec ses propres raisons, Mon parcours en victoires par familles, les niveaux et points, le point du jour, « Surfer sur l'envie » enrichi. Tu coches, tu annotes, tu copies tes choix.
- **Vague 3 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
