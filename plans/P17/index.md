# Plan P17 — App patient : « Mes motivations » guidé et « Je dépasse mes craintes »   (rédigé par Opus)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-15
Parallèle : oui

## Objectif d'ensemble
Faire entrer dans l'app patient les deux modules décidés le 2026-12-15
(`docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`), dans l'ordre que la
décision impose : la preuve et les textes relus d'abord, la maquette ensuite, le code enfin. À la
fin de ce plan, ce qui n'est pas vrai aujourd'hui :
- « Mes motivations » conduit en trois temps (explorer par domaines, préciser avec ses mots, garder
  l'essentiel) et donne une carte « Mes raisons » ; à l'envie, on voit ses raisons **en entier**, plus
  une seule. L'écran actuel reste pour modifier ; les deux échelles ne changent pas ;
- « Je dépasse mes craintes » existe : on coche ou on écrit ses craintes, chacune ouvre « ce qu'on
  sait », « ce qui aide » (renvoi vers un outil ou un dossier) et une ligne à soi, facultative ;
- les deux modules sont des premiers pas proposés d'office et passables (pas de craintes pour « J'ai
  arrêté »), et s'ouvrent pour tous depuis Outils ;
- ce que la personne avait déjà noté dans Mes motivations est retrouvé tel quel ; les craintes
  s'effacent et se sauvegardent depuis Mes données comme le reste ; la consultation ne change pas.

Tu es arrêté trois fois : pour relire les textes en clinicien (G1), pour trancher sur maquette
(où se tient la carte à l'envie, combien de raisons mises en avant, quatre ou cinq pas lisibles ?),
puis pour juger les écrans codés. Trois requêtes OpenEvidence au plus sont posées sur ton compte
(ton accord du 2026-12-15). Une crainte sans source sérieuse ne s'affiche pas.

Choix rendu au cadrage du plan : une raison décochée puis recochée retrouve ce qu'on en avait écrit ;
elle perd sa mise en avant et ne la reprend pas d'elle-même.

**Risques du plan** :
- (comportemental, déclaré) Le CLI Interface-OE répond (application lancée, routage actif, session
  OE connectée à la main). Réfuté si S1 obtient le code 3 (défi anti-robot) ou 4 (injoignable) :
  S1 s'arrête sans réessayer, les prompts sont au dépôt, et tu colles les réponses à la main aux
  chemins prévus.
- (comportemental, déclaré) Les études ne montrent pas qu'un travail de motivation fait seul aide à
  arrêter (`docs/patient/L1-se-comprendre.md` §E) : les textes se présentent comme une aide à la
  réflexion. Réfuté si S3 trouve une preuve d'effet : le doc le dit, rien d'autre ne change.
- (lisible, déclaré) Les deux modules se codent sans toucher à la navigation (V4), puis se branchent
  en S7 : leurs étapes sont pilotées de l'extérieur. Réfuté si S7 doit réécrire leurs écrans pour
  les brancher : correctif dans S7, signalé.
- (comportemental, déclaré) Les sessions tournent sans navigateur : les preuves sont des tests de
  logique et de rendu en texte ; ce qui se voit (débordement à 360 px, lisibilité de la carte) se
  juge à ton arrêt de la vague 5.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Trois requêtes OpenEvidence : craintes et motivations guidées | Opus | high | — | — | `docs/evidence-tabac/` | [x] 2026-12-15 |
| [S2](S2.md) | T1 | Doc d'autorité « Je dépasse mes craintes » | Opus | high | — | S1 | `docs/patient/craintes.md` | [x] 2026-12-15 |
| [S3](S3.md) | T1 | Doc d'autorité « Mes motivations » guidé, et textes des premiers pas | Opus | high | — | S1 | `docs/patient/motivations-guidees.md` | [x] 2026-12-15 |
| [S4](S4.md) | T1 | Maquette des deux modules, de la carte « Mes raisons » et des premiers pas | Opus | high | — | S2, S3 | `design/maquettes/motivations-craintes.html` `docs/patient/BRIEF.md` | [x] 2026-12-15 |
| [S5](S5.md) | T1-T2 | « Mes motivations » : données enrichies, parcours guidé, carte « Mes raisons » | Opus | high | — | S4 | `src/patient/motivations/` | [x] 2026-12-15 |
| [S6](S6.md) | T1-T2 | « Je dépasse mes craintes » : données et écrans | Sonnet | high | — | S4 | `src/patient/craintes/` | [x] 2026-12-15 |
| [S7](S7.md) | T1-T2 | Branchement : premiers pas, carte à l'envie, entrées dans Outils | Opus | high | — | S5, S6 | `docs/patient/premier-lancement.md` `src/patient/ouverture/premiersPas.ts` `src/patient/ouverture/premiersPas.test.ts` `src/patient/ouverture/CartePremiersPas.tsx` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/MonParcours.tsx` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/envie/` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/renduOutils.test.tsx` `src/patient/outils/tempsOutils.ts` `src/patient/outils/tempsOutils.test.ts` `src/content/tabac/outils.ts` | [x] 2026-12-15 |
| [S8](S8.md) | T1-T2 | Passe d'ensemble, documents à jour, jugements consignés | Sonnet | high | — | S7 | `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` `docs/backlog-revues.md` `PROJECT_MAP.md` `src/patient/` | [x] 2026-12-15 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 (aucune dépendance).
  *Pourquoi maintenant* : les deux documents à relire s'écrivent sur ces réponses, et les requêtes
  ne se posent qu'une à la fois : les regrouper dans une session évite deux appels simultanés sur
  ton compte.
  - **S1** — Trois questions posées à OpenEvidence, une à une : deux sur les craintes (lesquelles
    sont fréquentes, que répondre à chacune), une sur le travail guidé des motivations. Tu verras
    trois prompts et trois rapports bruts dans `docs/evidence-tabac/`. Rien ne change dans l'app.
- **Vague 2 — validation-humaine** : S2 · S3 (après S1, fichiers disjoints) · validée.
  *Pourquoi maintenant* : aucun texte n'entre au code ni même en maquette sans ta relecture
  clinique ; la maquette doit montrer la vraie liste des craintes et les vraies questions.
  - **S2** — Un document à relire en clinicien : la liste des craintes retenues et, pour chacune,
    « ce qu'on sait », « ce qui aide » et l'invite « ce que je ferai », avec sources et formulations
    écartées. Les craintes sans source y sont nommées, et ne s'afficheront pas.
  - **S3** — Un document à relire : les domaines pour explorer, les questions pour préciser, le
    texte de « garder l'essentiel » et de la carte « Mes raisons », plus les deux nouveaux premiers
    pas et les trois phrases d'entrée réécrites (« Trois premiers pas… » devient faux).
- **Vague 3 — validation-humaine** : S4 (après S2, S3) · validée.
  *Pourquoi maintenant* : trois choix t'appartiennent et se tranchent sur image avant tout code —
  où se tient la carte à l'envie, combien de raisons mises en avant, quatre ou cinq pas lisibles.
  - **S4** — Une maquette publiée en Artifact, dans l'esthétique actuelle de l'app : le parcours
    des motivations écran par écran, la carte « Mes raisons » dans ses deux places possibles, le
    module des craintes, la carte « Pour bien commencer » à quatre et cinq pas, le rangement dans
    Outils. Tu coches tes choix dans la page et tu les copies dans la conversation.
- **Vague 4** : S5 · S6 (après S4, fichiers disjoints).
  *Pourquoi maintenant* : les deux modules se construisent chacun dans son dossier ; le
  branchement attend qu'ils existent tous deux, pour ne toucher qu'une fois aux fichiers communs.
  - **S5** — « Mes motivations » s'ouvre sur le parcours en trois temps, puis la carte « Mes
    raisons » ; « Modifier » ramène à l'écran d'aujourd'hui. Ce qui était déjà noté se retrouve.
    La carte existe, mais n'est pas encore montrée à l'envie.
  - **S6** — Le module des craintes existe, testé, mais n'est encore ouvert par aucun écran.
- **Vague 5 — validation-humaine** : S7 (après S5, S6) · validée.
  *Pourquoi maintenant* : c'est le premier moment où les deux modules existent ; tu juges l'ensemble
  sur ton téléphone.
  - **S7** — Les premiers pas passent à cinq (quatre pour « J'ai arrêté ») ; un toucher ouvre le
    module. « Envie » montre toutes tes raisons à l'endroit choisi sur maquette. Outils a deux
    entrées de plus. La consultation ne change pas.
- **Vague 6** : S8 (après S7).
  *Pourquoi maintenant* : c'est le premier moment où les deux modules sont en place partout.
  - **S8** — L'ensemble relu par les tests et une lecture du code, les petits défauts corrigés, les
    autres listés ; les documents de l'app décrivent les deux modules ; ce qu'il te reste à juger au
    téléphone est dans `docs/patient/VALIDATION.md`.
- **Vague 7 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
