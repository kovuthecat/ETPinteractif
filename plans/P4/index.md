# Plan P4 — L2 : « Agir » dans l'app patient sevrage   (rédigé par Opus)

Workflow : v0.69.1
Preuve N0 : requise
Clos : 2026-12-10
Parallèle : oui

## Objectif d'ensemble
Livrer le lot L2 de la feuille de route (décision
`docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`), tel qu'arbitré en
gate G1 dans `docs/patient/L2-agir.md` (§H ; le §I corrige les sections qui le précèdent). À la fin, ce
qui n'est pas vrai aujourd'hui :
- dans Comprendre, la personne trouve pourquoi associer deux formes de substitut, comment reconnaître
  un manque ou un excès de nicotine, comment ajuster son patch par quart ou demi-patch dans un sens ou
  dans l'autre, ce qui se passe dans la durée, et quand demander conseil ;
- sur Aujourd'hui, un compagnon fait remonter quelques fiches et outils, les mêmes pour tous ceux qui
  les reçoivent ; toutes les fiches restent accessibles à tous dans Comprendre ;
- l'app dit elle-même ce qu'elle est : de l'information et de l'éducation, sans essai à son appui.

Jamais une dose : aucun chiffre en mg, ni dose de départ, ni dose cible, ni plafond. Aucun constat sur
la personne ou son traitement, que l'app ne connaît pas. Aucune marque. Le module 3 de la consultation,
le livret et les écrans de L1 ne changent pas.

**Risques du plan** :
- (comportemental, déclaré) Les textes viennent de formulations OpenEvidence corrigées par les sources
  françaises ; aucun n'a été lu par un patient. Réfuté si la relecture de Thibault à l'écran, en fin de
  vague 3, trouve un texte faux ou hors de ses arbitrages : ils vivent dans deux fichiers de contenu,
  corrigeables sans toucher aux écrans.
- (comportemental, déclaré) Le carnet enregistre des cigarettes sans savoir si la personne a arrêté :
  aucune date d'arrêt n'existe avant L3. Les règles du compagnon ne lisent donc du carnet que l'heure
  des saisies, et les fiches sur l'écart ne sont jamais déclenchées par lui. Réfuté si la relecture du
  tableau « règle → fiche » (S4) trouve un couple faux avant ou après l'arrêt.
- (comportemental, déclaré) L'ajustement par quart ou demi-patch est contraire aux notices (découpe
  hors AMM), assumé par Thibault (`L2-agir.md` §H n° 1). Rien ne le réfute dans le plan : c'est une
  décision, rappelée ici pour qu'elle ne soit pas « corrigée » en route.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1 | Contenu du protocole et du mémo | Sonnet | high | — | — | `src/content/tabac/modulation.ts` `src/content/tabac/modulation.test.ts` `src/content/tabac/controleTextes.ts` | [x] 2026-12-09 |
| [S2](S2.md) | T1-T2 | Compagnon : lecture du carnet, fiches et règles | Sonnet | high | — | — | `src/patient/compagnon/` `src/patient/carnet/lireCarnet.ts` `src/patient/carnet/lireCarnet.test.ts` `src/patient/carnet/PatientCarnet.tsx` | [x] 2026-12-09 |
| [S3](S3.md) | T1-T2 | Le protocole dans Comprendre, écran « ajuster » | Sonnet | high | — | S1 | `src/patient/substituts/` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/grapheImports.test.ts` `src/components/TitrationPatch.tsx` `src/components/TitrationPatch.module.css` `src/components/TitrationPatch.test.ts` | [x] 2026-12-09 |
| [S4](S4.md) | T1-T2 | Le compagnon à l'écran, « À propos », brief | Sonnet | high | — | S2, S3 | `src/patient/compagnon/` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` `src/patient/substituts/PatientSubstituts.tsx` `src/patient/substituts/PatientSubstituts.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `docs/patient/BRIEF.md` `PROJECT_MAP.md` | [x] 2026-12-09 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : les écrans des vagues suivantes ne contiennent aucun texte médical ni aucune règle ; ils affichent ce que ces deux sessions écrivent. Poser le contenu et les règles d'abord permet de les tester sans écran, et de les corriger ensuite sans y toucher.
  - **S1** — Tous les textes du protocole existent dans un seul fichier : associer deux formes, signes de manque et d'excès (listes de la HAS), ajuster par quart ou demi-patch, la durée, quand demander conseil, idées fausses. Rien de visible à l'écran encore : tu le verras aux tests verts, dont un qui échoue si un texte contient une dose, une marque ou une phrase sur « votre » traitement.
  - **S2** — Les fiches du compagnon et ses règles existent, sans écran. Une règle ne lit du carnet que l'heure des cigarettes notées ; elle fait remonter une fiche générique, jamais une phrase sur la personne. Un carnet abîmé ou vide ne fait rien planter.
- **Vague 2** : S3 (après S1).
  *Pourquoi maintenant* : le compagnon de la vague 3 renvoie vers les écrans du protocole ; ils doivent exister, avec leur place dans la navigation, avant qu'une fiche puisse y mener.
  - **S3** — Comprendre s'ouvre sur les substituts et six nouvelles entrées. « Ajuster mon patch » montre un patch entier, sans chiffre, avec quatre boutons : + ¼, + ½, − ¼, − ½ ; cocher « l'envie persiste » ou « signes d'excès » dit dans quel sens aller. L'app ne retient rien de ce réglage. La consultation garde exactement son écran actuel.
- **Vague 3 — validation-humaine · validée** : S4 (après S2 et S3).
  *Pourquoi maintenant* : c'est la dernière pièce, et la seule qui dépende des deux autres. L'arrêt sert ta relecture : tous les textes du lot se lisent à l'écran, et le tableau « règle → fiche » se relit ligne à ligne.
  - **S4** — Sur Aujourd'hui, une carte propose au plus trois fiches ou outils ; elle n'apparaît pas s'il n'y a rien à proposer. Chaque fiche s'ouvre, et mène à un outil ou à un écran du protocole. Comprendre liste toutes les fiches, pour tout le monde. Mon parcours gagne un « À propos » qui dit que l'app informe, ne traite pas, et n'a pas fait l'objet d'un essai.
- **Vague 4 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
