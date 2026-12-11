# Plan P5 — L3 « Tenir » : doc d'autorité et maquette des deux états manquants   (rédigé par Opus)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-11
Parallèle : oui

## Objectif d'ensemble
Préparer le lot L3 de l'app patient sans écrire de code. Le cadrage est clos
(`docs/decisions/2026-12-10-app-patient-l3-tenir-cadrage-clos.md`) : l'app demandera son objectif à la
personne (« je diminue », « je prépare un arrêt », « j'ai arrêté ») et lui montrera des choses
différentes selon sa réponse. À la fin de ce plan, ce qui n'est pas vrai aujourd'hui :
- un doc d'autorité, `docs/patient/L3-tenir.md`, dit phrase par phrase ce que l'app peut afficher dans
  chacun des trois états, d'où ça vient, et ce qu'il te reste à arbitrer ;
- une maquette montre les écrans qui n'avaient pas été dessinés : la carte « Où en êtes-vous ? »,
  Mon parcours pour qui diminue, Mon parcours pour qui prépare un arrêt.

Tes réponses sur ces deux documents (relecture clinique G1, choix de maquette) sont l'entrée du plan
suivant, qui portera le code de L3. Ce plan-ci ne touche ni à `src/`, ni à la consultation.

**Risques du plan** :
- (comportemental, déclaré) Le doc s'appuie sur un seul rapport OpenEvidence, non relu, dont les
  passages sur la HAS et Tabac Info Service ne portent pas de référence. Réfuté si ta relecture G1
  trouve une phrase que les sources françaises contredisent : le doc recoupe ces passages avec
  `docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md` et marque ce qu'il n'a pas pu recouper.
- (comportemental, déclaré) Le contenu de « je prépare un arrêt » n'a pas été tranché en détail : doc et
  maquette partent de la même hypothèse (date prévue, même chiffre hebdomadaire, défis de préparation).
  Réfuté si tu l'écartes à l'arrêt de la vague 1 : les deux documents se corrigent, aucun code n'en dépend.
- (comportemental, déclaré) Doc et maquette sont écrits en même temps : un texte de la maquette peut
  différer du doc. La maquette décide la forme des écrans, le doc décide les mots ; chaque texte de la
  maquette y est signalé comme exemple.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1 | Doc d'autorité de L3 | Opus | high | — | — | `docs/patient/L3-tenir.md` | [x] 2026-12-11 |
| [S2](S2.md) | T1 | Maquette « je diminue », « je prépare », carte de l'objectif | Opus | high | — | — | `design/maquettes/L3-tenir-etats.html` `docs/patient/BRIEF.md` | [x] 2026-12-11 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1 — validation-humaine · validée** : S1 · S2 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : le plan du code ne peut pas s'écrire avant tes deux réponses. Les lancer ensemble te donne un seul arrêt : tu relis les textes avec les écrans sous les yeux.
  - **S1** — Un document que tu relis en clinicien : pour chaque état, ce que disent les sources, les phrases proposées pour l'app, et ce qui ne doit jamais s'afficher (pourcentage, risque chiffré, jalon de santé pour qui diminue). Il se termine par la liste numérotée des arbitrages qu'il te demande, dont le sort des textes partagés avec la consultation qui parlent d'« arrêt ».
  - **S2** — Une page de maquette publiée, avec cinq planches à variantes : la carte « Où en êtes-vous ? », Mon parcours pour qui diminue (deux chiffres et les journées sans tabac), la question de la semaine, Mon parcours pour qui prépare un arrêt, le changement d'objectif. Tu coches, tu annotes, tu copies tes choix.
- **Vague 2 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
