# Plan P14 — App patient : les vingt-quatre compagnons redessinés entrent dans l'app   (rédigé par Fable)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-13
Parallèle : oui

## Objectif d'ensemble
Appliquer `docs/decisions/2026-12-13-app-patient-compagnons-redessines.md` (« Je prends tout »). À la
fin de ce plan, ce qui n'est pas vrai aujourd'hui :
- la personne choisit parmi vingt-quatre compagnons rangés en quatre familles (êtres vivants, plantes,
  formes, et la nouvelle famille des lieux), au lieu de six ;
- chaque compagnon a ses cinq stades redessinés (les premiers peuvent être petits), son mouvement
  propre, immobile si le téléphone demande moins de mouvement ;
- après le niveau 5, ses huit détails sont les siens : trois accessoires et deux couleurs propres à
  lui, trois décors de sa famille peints derrière lui ;
- qui avait déjà choisi un compagnon et des détails les retrouve : même compagnon redessiné, mêmes
  numéros, même sorte (couleur, accessoire, décor). Les numéros désignent les nouveaux dessins, dans
  l'ordre de la maquette, sans exception (tranché le 2026-12-13 : la rosace ne garde pas son anneau
  au n° 3).

Les dessins sont portés en **composants React générés** par un script d'outillage depuis la source
de la maquette (tranché le 2026-12-13, option C) : personne n'écrit ni ne retouche ces fichiers à la
main, on relance le script. Tu n'es arrêté nulle part : ton jugement à l'écran se consigne en fin de
plan dans `docs/patient/VALIDATION.md`. Hors de ce plan : tout redessin, l'outil « Jouer » (P13), la
consultation.

**Risques du plan** :
- (comportemental, déclaré) Le poids de l'app patient : 396 Ko aujourd'hui, estimé à environ 850 Ko
  avec les dessins générés. S1 le mesure pour de bon. Réfuté si l'app dépasse 1 000 Ko : S1 s'arrête
  et te repose la question du portage, avant que quoi que ce soit ne soit branché.
- (comportemental, déclaré) Les mouvements n'ont jamais été vus dans un navigateur (tu as signalé une
  fois ne pas les voir). Les tests prouvent que chaque réglage vise bien un élément dessiné, pas
  qu'il se voit. Réfuté à ton essai à l'écran : consigné en N2, correctif dans la feuille des
  mouvements sans toucher aux dessins.
- (comportemental, déclaré) Aucune session ne dispose du navigateur intégré (session cloud) : les
  contrôles d'écran sont rendus en liste à dérouler à la main, les sessions prouvent par des tests.
- (lisible, déclaré) La passe d'écran de P13 (S10) a tout `src/patient/` pour zone, donc aussi le
  dossier du compagnon. Réfuté si elle tourne pendant S2 ou S3 : les lancer l'une après l'autre.
- (écart au workflow, déclaré) Ce plan vit sur la branche `claude/eager-lamport-947kt0`, pas sur
  `main` : rien n'est poussé sur `main` et aucune PR n'est ouverte sans ta demande.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T3 | Le script qui fabrique les dessins, les dessins générés et la feuille des mouvements | Opus | high | — | — | `scripts/generer-compagnons.mjs` `scripts/compagnons/` `src/patient/monCompagnon/dessins/generes/` `src/patient/monCompagnon/dessins/mouvements.module.css` `src/patient/monCompagnon/dessins/generes.test.tsx` `package.json` | [x] 2026-12-13 |
| [S2](S2.md) | T1-T2 | Le catalogue passe à vingt-quatre et le dessin se branche sur les fichiers générés | Opus | high | — | S1 | `src/patient/monCompagnon/catalogue.ts` `src/patient/monCompagnon/regles.ts` `src/patient/monCompagnon/etat.ts` `src/patient/monCompagnon/ChoixCompagnon.tsx` `src/patient/monCompagnon/dessins/` `src/patient/monCompagnon/details.test.ts` `src/patient/monCompagnon/etat.test.ts` `src/patient/monCompagnon/regles.test.ts` `src/patient/monCompagnon/rendu.test.ts` | [x] 2026-12-13 |
| [S3](S3.md) | T1-T2 | Les écrans de choix à vingt-quatre options, rangées par famille | Sonnet | high | — | S2 | `src/patient/monCompagnon/ChoixCompagnon.tsx` `src/patient/monCompagnon/CarteChoixCompagnon.tsx` `src/patient/monCompagnon/EcranCompagnon.tsx` `src/patient/monCompagnon/ChoixDetail.tsx` `src/patient/monCompagnon/CompagnonEnTete.tsx` `src/patient/monCompagnon/monCompagnon.module.css` `src/patient/monCompagnon/rendu.test.ts` | [x] 2026-12-13 |
| [S4](S4.md) | T1 | Brief, carte du projet et jugements à rendre à l'écran | Sonnet | medium | — | S2 | `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` `PROJECT_MAP.md` | [x] 2026-12-13 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 (aucune dépendance).
  *Pourquoi maintenant* : tout le reste dessine avec ce que cette session fabrique, et c'est elle qui mesure le poids réel avant qu'on ne branche quoi que ce soit.
  - **S1** — Rien ne change encore à l'écran. Le dépôt contient un script et, fabriqués par lui, les dessins des vingt-quatre compagnons (cinq stades, trois accessoires, trois palettes chacun), les décors des quatre familles et la feuille des mouvements. Des tests prouvent que ces fichiers sont identiques à la maquette et à jour ; le bilan donne le poids de l'app une fois les dessins comptés.
- **Vague 2** : S2 (après S1).
  *Pourquoi maintenant* : la liste des compagnons est lue par tous les écrans ; elle et le dessin doivent changer dans la même session, sinon l'app ne se construit plus entre les deux.
  - **S2** — L'app montre les nouveaux dessins : ton compagnon actuel est redessiné, bouge à sa façon, ses décors passent derrière lui. Les vingt-quatre sont déjà choisissables, mais dans la grille d'aujourd'hui, à la suite et sans regroupement par famille. Un compagnon et des détails déjà enregistrés se relisent sans perte.
- **Vague 3** : S3 · S4 (après S2, fichiers disjoints : écrans d'un côté, documents de l'autre).
  *Pourquoi maintenant* : la grille ne se range par famille qu'une fois les vingt-quatre présents ; les documents décrivent l'app telle que S2 l'a laissée, sans attendre la mise en forme.
  - **S3** — Les écrans « Choisir un compagnon » (carte d'Aujourd'hui) et « Changer de compagnon » (Mon parcours) montrent quatre groupes titrés de six compagnons, trois par rangée sur un téléphone étroit ; le choix d'un détail et le compagnon en tête d'Aujourd'hui tiennent avec les nouveaux dessins, petits stades compris.
  - **S4** — Le brief et la carte du projet décrivent les vingt-quatre compagnons et le script ; `docs/patient/VALIDATION.md` liste ce qu'il te reste à juger à l'écran (mouvements, couleurs, décors, accessoires, longueur de la carte de choix).
- **Vague 4 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
