# Plan P15 — App patient : l'outil « Regarder », le logo et le nom « En chemin »   (rédigé par Fable)

Workflow : v0.70.0
Preuve N0 : requise
Remédiation Opus : 1
Clos : 2026-12-14
Parallèle : oui

## Objectif d'ensemble
Appliquer `docs/decisions/2026-12-14-app-patient-regarder-logo-nom.md` (qui complète
`docs/decisions/2026-12-13-app-patient-mini-jeux-envie.md`). À la fin de ce plan, ce qui n'est pas
vrai aujourd'hui :
- l'app patient s'appelle « En chemin », écrit en italique à empattements, et son icône est la pousse
  sur trois pierres — sur l'écran d'accueil du téléphone comme dans l'onglet ; la consultation garde
  son icône actuelle (ton choix du 2026-12-14) ;
- une carte « Regarder » est proposée dans Mes outils et dans le raccourci « envie » ; elle ouvre le
  choix entre cinq animations : la vague, le ciel qui se dégage, le lever du jour, les ronds dans
  l'eau, les pierres ;
- chaque animation est muette à l'ouverture ; un bouton allume le son, et ce choix est retenu sur le
  téléphone ; une barre discrète montre où en est la séquence, des phrases courtes s'affichent, et on
  peut quitter à tout moment ;
- aucune phrase ne dit combien dure une envie ; « Retour » sans avoir regardé ne compte pas ; le
  curseur d'envie avant et après, l'envie traversée et les points restent ceux du parcours « envie » ;
- l'outil n'apparaît nulle part dans la consultation ; son texte et toutes ses phrases sont sourcés et
  relus par toi.

Tu es arrêté une fois, à la vague 2 : relire le texte de l'outil et les phrases, choisir sur la
planche du logo et sur la maquette de l'outil. Le code s'enchaîne ensuite, et ce qui se juge au
téléphone (sons au haut-parleur, animations à 360 px, icône en petit) se consigne en fin de plan.
Hors de ce plan : vérifier que « En chemin » est libre (INPI, magasins d'applications — à toi, avant
la diffusion), le lot L5, l'icône de la consultation.

**Risques du plan** :
- (lisible, déclaré) La carte « Regarder » s'appuie sur deux pièces du plan P13 (« Jouer »), pas
  encore commencé : le moyen de réserver un outil à l'app (P13/S3) et le bouton « Démarrer » d'un
  outil sans entrée au registre partagé (P13/S6, tâche 1). Réfuté si S8 démarre avant : elle le
  constate en premier geste et s'arrête sans rien écrire ; lancer P13 jusqu'à sa vague 4, puis
  reprendre. Les vagues 1 à 4 de ce plan n'attendent pas P13.
- (comportemental, déclaré) S2 pose deux requêtes OpenEvidence sur ton compte (accord du 2026-12-14)
  et doit tourner **sur ton ordinateur**, Interface-OE lancé et connecté. Réfuté si le CLI rend le
  code 3 ou 4, ou si la session tourne dans le cloud : elle dépose le prompt et s'arrête, tu colles
  les rapports à la main.
- (comportemental, isolé) Une boucle enregistrée peut « cliquer » à chaque tour (les fichiers mp3
  portent un silence d'encodage). Isolé : le lecteur enchaîne deux lectures en fondu au lieu de
  boucler le fichier. Réfuté à ton écoute au téléphone : correctif dans le seul lecteur.
- (comportemental, déclaré) Sur iPhone, on suppose que le son retenu « allumé » démarre au moment où
  l'on touche une animation, et qu'il se tait quand le téléphone est en silencieux — ce second point
  est voulu (pas de son inattendu en public). Réfuté à ton essai : consigné en fin de plan.
- (comportemental, déclaré) Cinq boucles de 45 à 60 s en mono doivent tenir sous 1,5 Mo au total et
  rester agréables. Le poids est gardé par un test ; l'agrément se juge à l'écoute. Si les sources
  d'origine sont injoignables, S4 fabrique les boucles depuis les extraits des maquettes et le dit.
- (comportemental, déclaré) Les animations sont peintes en `<canvas>` (surface où le code peint image
  par image), comme les maquettes ; on suppose qu'elles restent fluides à 360 px. Réfuté à la passe
  de S13 ou à ton essai : une animation jugée ratée se retire par son drapeau, sans toucher aux autres.
- (comportemental, déclaré) Chaque session tourne dans une copie du dépôt, sans navigateur : les
  sessions prouvent par des tests de logique (aucun test ne joue un vrai écran dans ce dépôt) ; les
  contrôles à l'écran sont rendus en liste par S13.
- (écart à la décision, déclaré) « Le logo et le nom passent en premier » : ils sont la première
  session de code (vague 4), mais après l'arrêt, puisque l'icône redessinée attend ton choix.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1 | Planche du logo redessiné et du nom « En chemin » | Opus | high | — | — | `design/maquettes/logo-patient.html` `docs/patient/animations-envie.md` | [x] 2026-12-14 |
| [S2](S2.md) | T1-T2 | Preuve du texte de « Regarder » : deux requêtes OpenEvidence, sources françaises | Sonnet | medium | — | — | `docs/evidence-tabac/2026-12-14-prompt-openevidence-app-patient-regarder.md` `docs/evidence-tabac/2026-12-14-rapport-openevidence-app-patient-regarder-q1.md` `docs/evidence-tabac/2026-12-14-rapport-openevidence-app-patient-regarder-q2.md` `docs/evidence-tabac/2026-12-14-sources-documentaires-regarder.md` | [x] 2026-12-14 |
| [S3](S3.md) | T1 | Maquette de l'outil « Regarder » : choix, son, séquence, fin, mouvement réduit | Opus | high | — | — | `design/maquettes/regarder.html` `docs/patient/BRIEF.md` | [x] 2026-12-14 |
| [S4](S4.md) | T1-T2 | Les cinq boucles sonores : fabrication, licences, poids gardé par un test | Sonnet | high | — | — | `public/patient/sons/` `docs/patient/sons-regarder.md` `vite/poidsSons.test.ts` | [x] 2026-12-14 |
| [S5](S5.md) | T1 | Doc d'autorité de l'outil « Regarder » et de ses phrases | Opus | high | — | S2, S3, S4 | `docs/patient/L3-regarder.md` | [x] 2026-12-14 |
| [S6](S6.md) | T1 | Réponses de l'arrêt intégrées aux docs | Opus | high | — | S1, S3, S5 | `docs/patient/L3-regarder.md` `docs/patient/BRIEF.md` `docs/patient/animations-envie.md` | [x] 2026-12-14 |
| [S7](S7.md) | T1-T2 | L'app devient « En chemin » : icône, favicon propre, nom | Sonnet | high | — | S6 | `public/patient/icons/` `patient/index.html` `vite/pwaPatient.ts` `vite/pwaPatient.test.ts` `src/patient/identite.ts` `src/patient/ouverture/` `src/patient/navigation.test.ts` `docs/patient/premier-lancement.md` | [x] 2026-12-14 |
| [S8](S8.md) | T1-T3 | L'outil « Regarder », son cadre commun avec le son, et « la vague » | Opus | high | — | S4, S6, S7 | `src/content/tabac/outils.ts` `src/content/tabac/outilsReserves.test.ts` `src/features/tabac/boite-a-outils/outils-interactifs/exclusionConsultation.test.tsx` `src/patient/situations/` `src/patient/regarder/` `src/patient/compagnon/aPropos.ts` `src/patient/tests/moteur.test.ts` `vite/pwaPatient.ts` `vite/pwaPatient.test.ts` | [x] 2026-12-14 |
| [S9](S9.md) | T1 | L'animation « le ciel qui se dégage » | Opus | high | — | S8 | `src/patient/regarder/ciel/` | [x] 2026-12-14 |
| [S10](S10.md) | T1 | L'animation « le lever du jour » | Opus | high | — | S8 | `src/patient/regarder/jour/` | [x] 2026-12-14 |
| [S11](S11.md) | T1 | L'animation « les ronds dans l'eau » | Sonnet | high | — | S8 | `src/patient/regarder/ronds/` | [x] 2026-12-14 |
| [S12](S12.md) | T1 | L'animation « les pierres » | Opus | high | — | S8 | `src/patient/regarder/pierres/` | [x] 2026-12-14 |
| [S13](S13.md) | T1-T2 | Passe d'ensemble, brief et jugements consignés | Sonnet | high | — | S9, S10, S11, S12 | `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` `PROJECT_MAP.md` `src/patient/regarder/` | [x] 2026-12-14 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 · S3 · S4 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : ce sont les quatre choses que tu dois voir, lire ou pouvoir écouter avant qu'une ligne de code soit écrite ; aucune n'attend le plan « Jouer ».
  - **S1** — Une planche publiée, avec cases à cocher : l'icône de la pousse sur les pierres redessinée proprement, montrée à toutes ses tailles (jusqu'à 20 px, où la pousse devient un point), le nom « En chemin » en italique à empattements à côté d'elle, et la phrase d'accueil qui remplace « Bienvenue dans Sans filtre ».
  - **S2** — Deux rapports OpenEvidence bruts (deux requêtes sur ton compte, depuis ton ordinateur) et un relevé de ce que la HAS et Tabac Info Service disent de la détente et de l'attention portée ailleurs face à l'envie. Aucun texte d'outil encore : seulement la matière sur laquelle il s'appuiera.
  - **S3** — Une maquette publiée, avec cases à cocher : la carte « Regarder », l'écran de choix des cinq animations, le bouton du son, la barre, la place des phrases, ce qui se passe à la fin de la séquence (pendant une envie, et hors envie), la version « mouvement réduit », et quelle boucle sonore va avec quelle animation. Les phrases y sont provisoires et marquées comme telles.
  - **S4** — Cinq fichiers sonores prêts pour l'app (vagues, pluie, vent, ruisseau, oiseaux), plus longs que ceux des maquettes, avec un document qui dit d'où vient chacun, sa licence, son auteur et son poids. Un test refuse désormais que l'ensemble dépasse 1,5 Mo. Rien ne s'entend encore dans l'app.
- **Vague 2 — validation-humaine · validée** : S5 (après S2, S3, S4).
  *Pourquoi maintenant* : c'est le seul arrêt du plan ; ta relecture du texte et tes choix sur les deux planches de la vague 1 s'y rendent ensemble, avant tout code.
  - **S5** — Un document que tu relis en clinicien : tous les mots de l'outil (carte, principe, niveau de preuve affiché, écran de choix, bouton du son), les phrases de chacune des cinq animations, et la mention des auteurs des sons — chacun avec sa source, et les formulations écartées (dont toutes celles qui disaient que l'envie « est passée »). Il se termine par ses arbitrages numérotés et par la liste de ce que tu rends à cet arrêt.
- **Vague 3** : S6 (après S1, S3, S5).
  *Pourquoi maintenant* : le code lit tes choix dans le dépôt, pas dans une conversation.
  - **S6** — Les documents disent ce que tu as tranché : texte et phrases validés mot pour mot, forme retenue écran par écran, icône et phrase d'accueil choisies. Tu le verras en les relisant : plus aucune option en suspens.
- **Vague 4** : S7 (après S6).
  *Pourquoi maintenant* : le nom et l'icône n'attendent pas le plan « Jouer » ; ils passent donc avant tout le reste du code, et libèrent un fichier de réglage du mode hors-ligne que la session suivante modifie aussi.
  - **S7** — L'app s'appelle « En chemin » partout où « Sans filtre » était écrit (onglet, installation, écran d'accueil), avec sa nouvelle icône sur l'écran d'accueil du téléphone et dans l'onglet. La consultation garde son icône actuelle.
- **Vague 5** : S8 (après S4, S6, S7 — et après la vague 4 du plan P13).
  *Pourquoi maintenant* : les quatre autres animations se posent dans le cadre que cette session construit ; le faire avec une vraie animation évite un cadre qu'aucune n'a éprouvé.
  - **S8** — Une carte « Regarder » apparaît dans Mes outils et en pleine envie ; « Démarrer » ouvre l'écran de choix, où « la vague » se regarde : muette d'abord, le bouton allume le son des vagues, la barre avance, les phrases passent. Le choix « son allumé » est retenu, et « Tout effacer » l'oublie. Les auteurs des sons sont cités dans « À propos ». Les quatre autres animations n'y figurent pas encore ; la consultation ne montre rien.
- **Vague 6** : S9 · S10 · S11 · S12 (après S8, un dossier par animation).
  *Pourquoi maintenant* : chaque animation vit dans son dossier et s'annonce elle-même à l'écran de choix ; elles s'écrivent donc en même temps sans se gêner.
  - **S9** — « Le ciel qui se dégage » apparaît à l'écran de choix : une averse, des nuages qui s'écartent, une prairie, un arc-en-ciel ; rien qui évoque la fumée.
  - **S10** — « Le lever du jour » apparaît à l'écran de choix : la nuit, les étoiles et les lucioles, puis la lumière qui monte.
  - **S11** — « Les ronds dans l'eau » apparaît à l'écran de choix : des ronds naissent seuls à la surface, et d'autres là où l'on pose le doigt, avec une note de carillon si le son est allumé.
  - **S12** — « Les pierres » apparaît à l'écran de choix : des pierres se posent en équilibre l'une sur l'autre, seules ou au toucher.
- **Vague 7** : S13 (après S9, S10, S11, S12).
  *Pourquoi maintenant* : c'est le premier moment où les cinq animations et leurs sons sont réunis.
  - **S13** — L'outil et ses cinq animations contrôlés de bout en bout par les tests et par une relecture du code ; les petits défauts sont corrigés, les autres listés ; le brief décrit l'app telle qu'elle est ; ce qu'il te reste à juger au téléphone (chaque son au haut-parleur, chaque animation à 360 px, le ciel, l'icône en petit) est dans `docs/patient/VALIDATION.md`, avec la liste des écrans à dérouler à la main.
- **Vague 8 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
