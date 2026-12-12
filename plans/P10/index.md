# Plan P10 — Le compagnon qui grandit avec les niveaux, codé dans l'app patient   (rédigé par Opus)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-12
Parallèle : oui

## Objectif d'ensemble
Faire passer le compagnon de la maquette à l'app patient. À la fin, la personne se voit proposer un
compagnon sur Aujourd'hui (jamais imposé : « Plus tard » le range dans Mon parcours) ; une fois
choisi, il se tient en tête sous les deux gestes et dans Mon parcours, change de forme aux niveaux 1
à 5, puis reçoit un détail qu'elle choisit à chaque niveau suivant. Changer de compagnon ne fait rien
perdre, et masquer ses points laisse le compagnon en place. Tout reste sur le téléphone. Décisions :
`docs/decisions/2026-12-12-app-patient-compagnon-qui-evolue.md` et
`…-compagnon-choix-de-la-maquette.md` (dont les trois précisions tranchées au découpage).

**Risques du plan** :
- (comportemental, déclaré) Les dessins recopiés de la maquette dans le code rendent comme elle
  (formes, teintes, la tige de plante qui ondule seule). Réfuté si, au contrôle à l'écran de S3, un
  compagnon diffère de la maquette ; la reprise est un correctif de dessin, pas un nouveau plan.
- (comportemental, déclaré) Jusqu'à six accessoires et décors posés ensemble restent lisibles ; la
  maquette n'en a jamais montré plus de trois, et certains se recouvrent déjà sur le papier. Réfuté
  au contrôle à l'écran de S3 ; chaque recouvrement est alors consigné pour Thibault, sans bloquer le
  plan (choix du 2026-12-12).
- (collision) Le chantier « ergonomie des outils », mené de front, n'est pas encore planifié ; s'il
  touche le style commun des cartes et boutons, les écrans du compagnon seront à reprendre. Le plan
  qui démarre en second vérifie l'état de l'autre.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1 | Ce que le compagnon retient et ses règles | Sonnet | high | — | — | `src/patient/monCompagnon/catalogue.ts` `src/patient/monCompagnon/etat.ts` `src/patient/monCompagnon/regles.ts` `src/patient/monCompagnon/useCompagnon.ts` `src/patient/monCompagnon/etat.test.ts` `src/patient/monCompagnon/regles.test.ts` | [x] 2026-12-12 |
| [S2](S2.md) | T1 | Les dessins du compagnon, portés de la maquette | Sonnet | high | — | — | `src/patient/monCompagnon/dessins/` | [x] 2026-12-12 |
| [S3](S3.md) | T1 | Choisir son compagnon, en tête d'Aujourd'hui et dans Mon parcours | Opus | high | — | S1, S2 | `src/patient/monCompagnon/` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/espaces/MonParcours.tsx` `src/patient/progression/CarteNiveau.tsx` `src/patient/progression/progression.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` | [x] 2026-12-12 |
| [S4](S4.md) | T1-T2 | Les détails après le niveau 5, l'annonce, la passe d'ensemble | Opus | high | — | S3 | `src/patient/monCompagnon/` `src/patient/progression/Annonce.tsx` `src/patient/progression/CarteNiveau.tsx` `src/patient/progression/progression.module.css` `docs/patient/BRIEF.md` `PROJECT_MAP.md` | [x] 2026-12-12 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 (aucune dépendance).
  *Pourquoi maintenant* : les écrans ne se branchent que sur des règles et des dessins arrêtés ; les
  deux s'écrivent sans se voir, chacun dans ses fichiers, donc en même temps.
  - **S1** — L'app sait retenir quel compagnon est choisi et quels détails lui ont été donnés, et
    calcule ce qu'il faut montrer ou proposer à chaque niveau. Rien ne change encore à l'écran ; on
    le constatera aux tests, qui couvrent le rattrapage, « Plus tard » et le changement de compagnon.
  - **S2** — Les six compagnons, leurs cinq stades, leurs huit détails et leurs mouvements passent de
    la maquette au code de l'app, à l'identique. Rien de visible encore : ils apparaîtront aux écrans
    de la vague 2.
- **Vague 2** : S3 (après S1 et S2).
  *Pourquoi maintenant* : les détails de S4 s'affichent sur le compagnon et dans la carte du niveau
  que cette vague met en place.
  - **S3** — Sur Aujourd'hui, une carte propose de choisir un compagnon parmi six, avec « Plus
    tard » ; une fois choisi, il apparaît en tête sous les deux gestes et respire. Dans Mon parcours,
    il se tient dans la carte du niveau, avec de quoi en changer, et reste visible quand on masque
    ses points.
- **Vague 3** : S4 (après S3).
  *Pourquoi maintenant* : dernier morceau du compagnon, il s'appuie sur l'annonce et la carte du
  niveau déjà branchées ; la passe d'ensemble n'a de sens qu'une fois tout en place.
  - **S4** — Après le niveau 5, la carte « Nouveau niveau » propose de choisir un détail (couleur,
    accessoire, décor), et Mon parcours le propose aussi tant qu'il en reste un à choisir, points
    masqués compris ; quand tout est choisi, l'annonce le dit une fois. Le brief du projet dit que
    le compagnon est codé.
- **Vague 4 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de commits
  de code à rattraper : chaque session a commité les siens.
