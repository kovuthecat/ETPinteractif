# Plan P23 — App patient : corrections avant la présentation à la CPTS   (rédigé par Opus)

Workflow : v0.72.1
Preuve N0 : requise
Clos : 2026-12-23
Parallèle : oui

## Objectif d'ensemble
Mettre dans l'app patient « En chemin » la partie « Avant la séance » de la décision du 2026-12-23
(`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`), avec les phrases relues le même jour
(`docs/patient/textes-p23.md`). À la fin, ce qui n'est pas vrai aujourd'hui :
- le réglage du patch s'arrête à un patch de plus et renvoie au soignant ;
- toute mention d'idées suicidaires mène au 3114, et « Très mal » n'accuse plus le seul manque ;
- « Envie » rappelle la gomme et montre mes plans ; le jour de l'arrêt a son écran ; une cigarette notée
  reçoit une réponse visible ; « J'ai repris » existe ;
- l'app dit qui l'a écrite et où retrouver ses sources ; les soignants ont une page A4.

La consigne de nuit et le maximum des formes orales ne changent pas (points 3 et 7). La consultation ne
change que pour le repère « 20 minutes ». Les données restent sur l'appareil.

**Risques du plan** :
- (lisible, déclaré) Le patch à ajuster et « SI… ALORS… » servent aussi à la consultation. Réfuté si l'un de
  ses deux instantanés change : la session corrige son code, jamais l'instantané.
- (lisible, déclaré) Trois données neuves (jour de l'arrêt, texte libre d'une cigarette, arrêt précédent)
  s'ajoutent sans toucher aux anciennes. Réfuté si un aller-retour écrire, relire, modifier en perd une, ou si
  une donnée d'avant s'ouvre mal : S6, S9, S11 et S12 le testent.
- (comportemental, déclaré) Avec la phrase sur la gomme et mes plans, le cercle de respiration reste visible à
  l'arrivée sur un petit téléphone. Réfuté par la mesure à 360 × 640 (S5) : les plans se replient.
- (comportemental, déclaré) Le message après une cigarette est vu sans défiler. Réfuté si, en partant du bas de
  l'accueil, il arrive hors de la fenêtre (S10).
- (comportemental, déclaré) La page soignants tient sur une feuille sans couper un texte. Réfuté par la hauteur
  mesurée en largeur A4 (S8) : la mise en page se resserre.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T3 | Patch plafonné, textes de sécurité, vapoteuse à part | Opus | high | — | — | `src/components/TitrationPatch.tsx` `src/components/TitrationPatch.test.ts` `src/patient/substituts/titrationPatient.ts` `src/patient/substituts/Protocole.tsx` `src/patient/substituts/Protocole.test.ts` `docs/patient/L2-agir.md` `src/content/tabac/modulation.ts` `src/content/tabac/modulation.test.ts` `src/patient/substituts/PatientSubstituts.tsx` `src/patient/pointDuJour/etatPointDuJour.ts` `src/patient/pointDuJour/etatPointDuJour.test.ts` `src/patient/passeEnsembleP22.test.ts` `docs/patient/L3-tenir-ajouts.md` `src/patient/substituts/PatientSubstituts.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/substituts/renduSuggestions.test.tsx` `src/patient/substituts/etapesSubstitut.test.tsx` `src/patient/dossiers/rendu.test.tsx` | [x] 2026-12-23 |
| [S2](S2.md) | T1-T3 | Qui est derrière l'app, sources retrouvables, faibles revenus | Sonnet | high | — | — | `src/patient/compagnon/aPropos.ts` `src/patient/compagnon/regles.test.ts` `src/patient/espaces/Reglages.tsx` `src/patient/espaces/Reglages.module.css` `src/patient/sources/sources.ts` `src/patient/sources/sources.test.ts` `src/patient/sources/PageSources.tsx` `src/patient/sources/sources.module.css` `src/patient/compagnon/fiches.ts` `src/patient/compagnon/Compagnon.test.ts` `docs/patient/fiches-a-relire-2026-12.md` | [x] 2026-12-23 |
| [S3](S3.md) | T1 | La présentation parle aussi à qui hésite | Sonnet | medium | — | — | `src/patient/ouverture/textes.ts` `src/patient/ouverture/Presentation.tsx` `src/patient/ouverture/rendu.test.tsx` `src/patient/passeEnsembleP18.test.ts` `docs/patient/premier-lancement.md` | [x] 2026-12-23 |
| [S4](S4.md) | T1-T3 | Petits défauts : quiz, conseil hors sujet, « Passer », cigarettes roulées | Sonnet | high | — | S1 | `src/patient/dossiers/` `src/content/tabac/dossiers/` `docs/patient/L4-apprendre.md` `docs/patient/L4-apprendre-suite.md` `src/patient/motivations/ParcoursMotivations.tsx` `src/patient/motivations/CarteMesRaisons.tsx` `src/patient/motivations/rendu.test.tsx` `src/patient/passeEnsembleP17.test.ts` `docs/patient/motivations-guidees.md` `src/patient/profil/PassationTest.tsx` `src/patient/profil/ResultatTest.tsx` `src/patient/profil/ResultatTest.test.ts` `src/patient/tests/moteur.ts` `docs/patient/L1-se-comprendre.md` `docs/patient/droits-questionnaires.md` | [x] 2026-12-23 |
| [S5](S5.md) | T1-T2 | « Envie » : la gomme, le geste et mes plans, tout de suite | Opus | high | — | — | `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` `src/patient/situations/CadreOutil.module.css` `src/patient/situations/renduOutils.test.tsx` `src/patient/envie/rendu.test.ts` `src/patient/situations/CadreOutil.tsx` `src/patient/situations/libellesPatient.ts` | [x] 2026-12-23 |
| [S6](S6.md) | T1 | Noter une cigarette : avec de l'alcool, autre chose | Sonnet | high | — | — | `src/patient/lib/carnetSynthese.ts` `src/patient/lib/carnetSynthese.test.ts` `src/patient/carnet/FormulaireCigarette.tsx` `src/patient/carnet/PatientCarnet.module.css` `src/patient/carnet/PatientCarnet.tsx` `src/patient/carnet/entreesCarnet.ts` `src/patient/carnet/lireCarnet.ts` `src/patient/carnet/lireCarnet.test.ts` `src/patient/carnet/outilDuMoment.ts` `src/patient/carnet/rendu.test.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/PlansSiAlors.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/renduConsultation.test.tsx` | [x] 2026-12-23 |
| [S7](S7.md) | T1-T2 | Des repères du corps exacts, même après une cigarette | Sonnet | high | — | — | `src/content/tabac/jalons.ts` `src/content/tabac/jalons.test.ts` `src/features/tabac/idees-recues/data.ts` `src/patient/objectif/regles.ts` `src/patient/objectif/regles.test.ts` `src/patient/objectif/Frise.tsx` `src/patient/objectif/RepereArrete.tsx` `src/patient/objectif/reperes.module.css` `src/patient/objectif/reperes.test.ts` `src/patient/objectif/textes.ts` `src/patient/objectif/textes.test.ts` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/renduParcours.test.tsx` `docs/patient/L3-tenir.md` | [x] 2026-12-23 |
| [S8](S8.md) | T1 | La page A4 pour les soignants | Sonnet | high | — | — | `public/soignants.html` `src/content/pageSoignants.test.ts` | [x] 2026-12-23 |
| [S9](S9.md) | T1-T3 | L'accueil au bon moment : jour de l'arrêt, « Plus tard », premiers pas | Opus | high | — | S3 | `src/patient/espaces/carteDuMoment.ts` `src/patient/espaces/carteDuMoment.test.ts` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/espaces/renduAujourdhui.test.tsx` `src/patient/jourJ/etatJourJ.ts` `src/patient/jourJ/etatJourJ.test.ts` `src/patient/jourJ/PremierJour.tsx` `src/patient/jourJ/PremierJour.module.css` `src/patient/ouverture/CartePremiersPas.tsx` `src/patient/ouverture/rendu.test.tsx` `src/patient/ouverture/premiersPas.ts` `src/patient/ouverture/premiersPas.test.ts` `src/patient/ouverture/etat.ts` `src/patient/ouverture/etat.test.ts` `src/patient/ouverture/ouverture.module.css` | [x] 2026-12-23 |
| [S10](S10.md) | T1 | Après une cigarette notée : le message et le plan de secours, en haut | Opus | high | — | S2, S5, S6, S7, S9 | `src/patient/carnet/NoterCigarette.tsx` `src/patient/carnet/entreesCarnet.ts` `src/patient/carnet/PatientCarnet.tsx` `src/patient/carnet/PatientCarnet.module.css` `src/patient/carnet/rendu.test.tsx` `src/patient/compagnon/regles.ts` `src/patient/compagnon/regles.test.ts` `src/patient/PatientApp.tsx` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/renduAujourdhui.test.tsx` `src/patient/espaces/renduParcours.test.tsx` `src/patient/envie/rendu.test.ts` `docs/patient/L3-tenir-ajouts.md` | [x] 2026-12-23 |
| [S11](S11.md) | T1-T2 | « J'ai repris » | Opus | high | — | S10 | `src/patient/objectif/objectif.ts` `src/patient/objectif/objectif.test.ts` `src/patient/objectif/regles.ts` `src/patient/objectif/regles.test.ts` `src/patient/objectif/suite.ts` `src/patient/objectif/suite.test.ts` `src/patient/objectif/useObjectif.ts` `docs/patient/L3-tenir.md` `src/patient/objectif/Reprise.tsx` `src/patient/objectif/Reprise.module.css` `src/patient/objectif/reprise.test.tsx` `src/patient/objectif/textes.ts` `src/patient/objectif/textes.test.ts` `src/patient/espaces/carteDuMoment.ts` `src/patient/espaces/carteDuMoment.test.ts` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/renduAujourdhui.test.tsx` `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` `src/patient/espaces/renduParcours.test.tsx` | [x] 2026-12-23 |
| [S12](S12.md) | T1-T2 | Passe d'ensemble au navigateur, documents à jour | Sonnet | high | — | S2, S4, S8, S11 | `src/patient/passeEnsembleP23.test.ts` `docs/patient/VALIDATION.md` `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/backlog-revues.md` `PROJECT_MAP.md` | [x] 2026-12-23 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 · S3 · S5 · S6 · S7 · S8 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : les défauts de sécurité d'abord ; et ces lots laissent l'accueil, que trois lots
  suivants se partagent, à des sessions qui passent l'une après l'autre.
  - **S1** — Sur « Ajuster mon patch », les boutons « + » s'éteignent à deux patchs et l'écran renvoie au
    soignant. « Les limites » donne le 3114, « Très mal » a sa nouvelle réponse, méthadone et ropinirole sont
    cités. Comprendre montre « Les cinq formes », la vapoteuse à part.
  - **S2** — « À propos » commence par « Qui est derrière l'app ». La page « Sources » donne le titre, la date
    et le site de chaque document. La fiche des substituts parle de la complémentaire santé solidaire.
  - **S3** — À la première ouverture, l'app dit « Que vous ayez décidé ou non d'arrêter… », et « Plus tard »
    ressemble à un bouton.
  - **S5** — Toucher « Envie » : l'exercice part toujours seul, avec au-dessus le rappel de la gomme, « Voir le
    geste », et mes plans si j'en ai. « Fermer » apparaît en fin d'exercice.
  - **S6** — En notant une cigarette, on peut toucher « avec de l'alcool » ou « autre chose » et l'écrire avec
    ses mots ; « SI… ALORS… » propose « je bois de l'alcool ».
  - **S7** — Dans Mon parcours, pendant trois jours après une cigarette notée, les premiers repères disent « En
    cours » ; le compteur de jours ne bouge pas. À 20 minutes, tension et pouls « baissent », en consultation aussi.
  - **S8** — Une page A4 à imprimer, à l'adresse `/soignants.html` : la phrase à dire, le QR code, ce que l'app
    fait, ne fait pas, et pour qui.
- **Vague 2** : S4 (après S1) · S9 (après S3).
  *Pourquoi maintenant* : S4 et S9 reprennent des écrans et des contrôles que S1 et S3 viennent de changer ;
  l'accueil doit être posé avant d'y ajouter la réponse à une cigarette.
  - **S4** — Un dossier propose « Faire le quiz » tant qu'il n'est pas fait ; « Passer » dans Mes motivations
    n'expulse plus ; le questionnaire de dépendance accepte les cigarettes roulées.
  - **S9** — Le jour choisi, « J'arrête aujourd'hui » est en premier ; le toucher affiche « Mon premier jour » et
    quatre gestes à cocher. « Plus tard » mène à un accueil utile. Un premier pas ne se coche plus par une visite.
- **Vague 3** : S10 (après S2, S5, S6, S7, S9).
  *Pourquoi maintenant* : elle touche le carnet, l'accueil et Mon parcours, que ces lots viennent de modifier.
  - **S10** — Après une cigarette notée, le message est en haut de l'écran avec « Ouvrir mon plan de secours » ;
    il est plus court dès la deuxième du jour.
- **Vague 4** : S11 (après S10).
  *Pourquoi maintenant* : « J'ai repris » s'appuie sur ces cigarettes et partage les mêmes écrans.
  - **S11** — Après des cigarettes notées trois jours sur sept, l'accueil demande « Où en êtes-vous ? » ; le lien
    « J'ai repris » est aussi dans Mon parcours. La durée de l'arrêt précédent reste affichée.
- **Vague 5** : S12 (après S2, S4, S8, S11).
  *Pourquoi maintenant* : premier moment où l'app est celle qui sera montrée en séance.
  - **S12** — L'app est parcourue comme un patient qui hésite, un motivé, un qui reprend et un soignant. Ce qu'il
    te reste à confirmer et à juger est en tête de `docs/patient/VALIDATION.md`, bloc P23.
- **Vague 6 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de commits de code à
  rattraper : chaque session a commité les siens.
