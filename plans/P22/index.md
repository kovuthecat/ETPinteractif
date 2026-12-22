# Plan P22 — App patient : les corrections de l'audit du 22 décembre (textes cliniques et écrans)   (rédigé par Opus)

Workflow : v0.72.0
Preuve N0 : requise
Clos : 2026-12-22
Parallèle : oui

## Objectif d'ensemble
Mettre dans l'app patient ce que la décision du 2026-12-22 a tranché sur maquette
(`docs/decisions/2026-12-22-app-patient-corrections-audit.md`). À la fin de ce plan, ce qui n'est pas
vrai aujourd'hui :
- toucher « Envie » lance la respiration sans autre geste ;
- la première ouverture tient en trois écrans, et trois bulles vues une fois expliquent le reste ;
- Aujourd'hui montre une seule carte « Ensuite » ; la question « pour mieux vous connaître » n'est
  posée que là ; Mon parcours tient en trois rubriques ; six noms sont changés et la barre dit « Accueil » ;
- l'app ne dit plus « ni dose ni avis médical » ni « sans danger » ; elle cite l'existence des
  médicaments sur ordonnance, nuance la vapoteuse et l'humeur, et prévient après trois hausses de patch ;
- les questionnaires rendent leur résultat en mots, et chaque dossier et fiche cite ses sources ;
- cinq fiches neuves existent en document à relire, pas encore dans l'app.

La consultation ne change pas. Les données restent sur l'appareil. Aucun arrêt n'est prévu : ce qui
se juge à l'œil ou se relit est listé à la fin dans `docs/patient/VALIDATION.md`.

**Risques du plan** :
- (lisible, déclaré) Deux composants servent aussi à la consultation (la respiration guidée, le patch
  à ajuster). S2 et S5 leur ajoutent un réglage que seule l'app active. Réfuté si l'instantané de la
  consultation (`renduConsultation.test.tsx`) change : la session corrige son code, jamais l'instantané.
- (comportemental, déclaré) Le départ automatique ne gêne pas la fenêtre « Noter une pensée-piège » ni
  le retour à l'exercice après « Dire ce qui se passe ». Réfuté si, au navigateur (S5, puis S9),
  l'exercice repart de zéro au retour : S5 le corrige dans sa zone.
- (lisible, déclaré) Des textes validés peuvent heurter le contrôle automatique des textes
  (`controleTextes.ts` : « votre dose », « cigarettes par jour »). Réfuté si un test de contrôle
  échoue : la session applique la variante écrite dans sa fiche, jamais un assouplissement de la règle.
- (comportemental, déclaré) Les phrases neuves non relues (bulles, restitutions des questionnaires,
  fiches) sont justes cliniquement. Réfuté par ta relecture : elles sont listées une à une pour toi.
- (lisible, déclaré) Les sources de chaque dossier figurent dans les documents de l'app. Réfuté si un
  dossier n'en a pas : S3 n'affiche pas de ligne pour lui et le nomme, sans rien inventer.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | La présentation en trois écrans, l'accueil et l'aide reformulés | Sonnet | high | — | — | `src/patient/ouverture/Presentation.tsx` `src/patient/ouverture/textes.ts` `src/patient/ouverture/rendu.test.tsx` `src/patient/ouverture/ouverture.module.css` `src/patient/objectif/ChoixObjectif.tsx` `src/patient/objectif/ChoixObjectif.module.css` `src/patient/passeEnsembleP18.test.ts` `docs/patient/premier-lancement.md` | [x] 2026-12-22 |
| [S2](S2.md) | T1-T2 | Substituts : « trop de nicotine », la découpe, la butée après trois hausses | Opus | high | — | — | `src/content/tabac/modulation.ts` `src/content/tabac/modulation.test.ts` `src/patient/substituts/Protocole.tsx` `src/patient/substituts/Protocole.test.ts` `src/patient/substituts/titrationPatient.ts` `src/components/TitrationPatch.tsx` `src/components/TitrationPatch.test.ts` `docs/patient/L2-agir.md` | [x] 2026-12-22 |
| [S3](S3.md) | T1-T2 | Dossiers et fiches : vapoteuse, médicaments, humeur, sources citées | Sonnet | high | — | — | `src/content/tabac/dossiers/` `src/patient/dossiers/` `src/patient/pointDuJour/` `src/patient/compagnon/fiches.ts` `src/patient/compagnon/Fiche.tsx` `src/patient/compagnon/aPropos.ts` `src/patient/compagnon/Compagnon.test.ts` `src/patient/compagnon/regles.test.ts` `src/patient/espaces/Reglages.tsx` `src/patient/sources/` `docs/patient/L4-apprendre.md` `docs/patient/L4-apprendre-suite.md` | [x] 2026-12-22 |
| [S4](S4.md) | T1-T2 | Questionnaires : résultats en mots, question 0–100 réécrite | Opus | high | — | — | `src/patient/tests/` `src/patient/profil/` `docs/patient/L1-se-comprendre.md` `docs/patient/L1-banque-items.md` `docs/patient/droits-questionnaires.md` | [x] 2026-12-22 |
| [S5](S5.md) | T1 | « Envie » lance la respiration sans autre geste | Opus | high | — | — | `src/components/RespirationGuidee.tsx` `src/components/RespirationGuidee.test.tsx` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/renduOutils.test.tsx` `src/patient/situations/respiration.test.tsx` `src/patient/respirer/textes.test.ts` `docs/patient/L3-respirer.md` | [x] 2026-12-22 |
| [S6](S6.md) | T1 | Cinq fiches neuves, en document à relire | Opus | high | — | — | `docs/patient/fiches-a-relire-2026-12.md` `docs/evidence-tabac/2026-12-22-prompt-openevidence-app-patient-fiches.md` | [x] 2026-12-22 |
| [S7](S7.md) | T1-T2 | Aujourd'hui : une carte « Ensuite », la question à un seul endroit | Opus | high | — | S5 | `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/espaces/carteDuMoment.ts` `src/patient/espaces/carteDuMoment.test.ts` `src/patient/espaces/renduAujourdhui.test.tsx` `src/patient/questions/` `src/patient/motivations/MesMotivations.tsx` `src/patient/situations/PatientSituations.tsx` `src/patient/substituts/PatientSubstituts.tsx` `src/patient/compagnon/Compagnon.tsx` `src/patient/situations/renduOutils.test.tsx` `src/patient/motivations/rendu.test.tsx` `src/patient/substituts/renduSuggestions.test.tsx` | [x] 2026-12-22 |
| [S8](S8.md) | T1-T2 | Les noms, la barre du bas, Mon parcours en trois rubriques | Opus | high | — | S1, S2, S3, S4, S7 | `src/patient/` | [x] 2026-12-22 |
| [S9](S9.md) | T1-T2 | Passe d'ensemble au navigateur, documents à jour, relectures listées | Sonnet | high | — | S6, S10 | `src/patient/passeEnsembleP22.test.ts` `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` `docs/backlog-revues.md` `PROJECT_MAP.md` | [x] 2026-12-22 |
| [S10](S10.md) | T1 | Trois bulles d'explication, vues une fois | Opus | high | — | S8 | `src/patient/ouverture/Bulle.tsx` `src/patient/ouverture/bulles.ts` `src/patient/ouverture/bulles.test.ts` `src/patient/ouverture/etat.ts` `src/patient/ouverture/etat.test.ts` `src/patient/ouverture/ouverture.module.css` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/MonParcours.tsx` `src/patient/substituts/PatientSubstituts.tsx` | [x] 2026-12-22 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S2 · S3 · S4 · S5 · S6 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : ces six lots ne se touchent pas ; les faire d'abord laisse les écrans
  communs (Aujourd'hui, Mon parcours, la barre) à des sessions qui passent seules, sans fusion risquée.
  - **S1** — À la première ouverture, trois écrans au lieu de six. Le premier dit « Elle ne fixe pas
    la dose : elle vous aide à l'ajuster, avec votre soignant. » ; le dernier cite les médicaments sur
    ordonnance et ne montre plus le 3114. Au choix de la date, « Je ne sais pas encore » est à côté
    de « Valider ».
  - **S2** — Dans les substituts, « sans danger » a disparu et une phrase dit que la plupart des
    patchs se découpent. Sur « Ajuster mon patch », après trois hausses de suite, une ligne invite à
    en parler à un soignant.
  - **S3** — Le dossier vapoteuse dit qu'on vapote souvent longtemps ; « Ce qui a fait ses preuves »
    cite les médicaments ; la réponse à « Très mal » dit que l'humeur s'améliore ensuite. Chaque
    dossier et fiche finit par « D'après : … », et « À propos » ouvre une page « Sources ».
  - **S4** — Les deux tests rendent des phrases au lieu de scores (« ce qui pèse le plus pour vous »).
    La question 0–100 est réécrite et son curseur n'a plus de valeur posée d'avance.
  - **S5** — Toucher « Envie » : le cercle respire déjà, « Pause » est à portée, plus de bouton
    « Démarrer l'exercice ». Depuis Outils, Respirer garde son bouton de départ.
  - **S6** — Un document à relire en clinicien, `docs/patient/fiches-a-relire-2026-12.md` : le texte
    proposé des cinq fiches, ses sources, et ce qui n'a pas de source. Rien ne change dans l'app.
- **Vague 2** : S7 (après S5).
  *Pourquoi maintenant* : S7 retire la question de l'écran des outils, que S5 vient de modifier ;
  l'une après l'autre, elles ne se marchent pas dessus.
  - **S7** — Sur Aujourd'hui, sous la carte principale, une seule carte « Ensuite » et « Voir le
    reste ». « Une question pour mieux vous connaître » n'apparaît plus ailleurs que là.
- **Vague 3** : S8 (après S1, S2, S3, S4, S7).
  *Pourquoi maintenant* : renommer touche presque tous les écrans et leurs tests ; passer en dernier,
  seule, évite de renommer un écran qu'une autre session est en train de réécrire.
  - **S8** — Les six noms sont changés partout, la barre dit « Accueil » en plus gros, et Mon
    parcours tient en trois rubriques, défi et compagnon repliés dessous.
- **Vague 4** : S10 (après S8).
  *Pourquoi maintenant* : les bulles se posent sur Aujourd'hui, Comprendre et Mon parcours, que S7 et
  S8 viennent de réarranger ; posées avant, elles auraient été déplacées deux fois.
  - **S10** — À la première arrivée sur Aujourd'hui, Comprendre et Mon parcours, une bulle explique
    l'essentiel ; « Compris » la ferme pour de bon. Qui a déjà ouvert l'app n'en voit aucune.
- **Vague 5** : S9 (après S6, S10).
  *Pourquoi maintenant* : premier moment où tout est en place pour être parcouru d'un bout à l'autre.
  - **S9** — L'app est parcourue au navigateur à la taille d'un petit téléphone, de la première
    ouverture à l'envie. Ce qu'il te reste à relire et à juger est dans `docs/patient/VALIDATION.md`,
    bloc P22.
- **Vague 6 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de commits
  de code à rattraper : chaque session a commité les siens.
