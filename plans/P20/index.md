# Plan P20 — App patient : les illustrations validées, dans l'app   (rédigé par Opus)

Workflow : v0.72.0
Preuve N0 : requise
Clos : 2026-12-20
Parallèle : oui

## Objectif d'ensemble
Mettre dans l'app patient toutes les illustrations validées le 2026-12-19
(`docs/decisions/2026-12-19-app-patient-integration-illustrations.md`). À la fin de ce plan, ce qui
n'est pas vrai aujourd'hui :
- les outils, les substituts, les fiches, le protocole, la présentation et les dossiers montrent les
  nouvelles images, qui apparaissent en fondu et restent là sans réseau ;
- la fiche de chaque substitut fait défiler une image par étape, avec sa légende ;
- les 13 schémas restés en dessin portent le trait d'encre des images, avec les mêmes mouvements, et
  la flamme d'envie est cernée partout ;
- la consultation ne change pas.

Aucun arrêt n'est prévu. Ce qui se juge à l'œil est listé à la fin dans `docs/patient/VALIDATION.md` :
l'harmonie des hauteurs d'image, la netteté au téléphone, les légendes, l'anatomie de deux images.

**Risques du plan** :
- (lisible, déclaré) Les dossiers changent dans deux sessions parallèles : S4 branche les images,
  S5 redessine les schémas. Pour que l'une ne casse pas l'autre, S4 n'efface aucun dessin. Sa table
  d'images passe en dernier dans le registre, donc l'image l'emporte. Le ménage des dessins remplacés
  attend S6. Réfuté si un test de S4 ou de S5 ne passe qu'avec le registre final : la session le
  signale, et ce test passe à S6.
- (comportemental, déclaré) Les images de dossiers font 3:2, les dessins 320 × 196. D'un écran à
  l'autre d'un même dossier, la hauteur peut sauter. S6 le mesure au navigateur. Au-delà d'un saut
  de 10 % de la hauteur du cadre, S6 fixe une hauteur commune au cadre.
- (médical, déclaré) L'anatomie de `reb-d1` et de `nef-b1` reste à relire par Thibault : c'est un
  point N2, consigné, qui n'arrête pas le plan.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Les fichiers d'images, leur composant, le hors-ligne | Sonnet | high | — | — | `public/patient/illustrations/` `src/patient/images/` `vite/pwaPatient.ts` `vite/pwaPatient.test.ts` `vite/poidsIllustrations.test.ts` | [x] 2026-12-19 |
| [S5](S5.md) | T1-T2 | Les 13 schémas retouchés au trait d'encre | Opus | high | — | — | `src/patient/dossiers/illustrations/pourquoiSiDur.tsx` `src/patient/dossiers/illustrations/nicotineEtFumee.tsx` `src/patient/dossiers/illustrations/fauxPasEtRechute.tsx` `src/patient/dossiers/illustrations/priseDePoids.tsx` `src/patient/dossiers/illustrations/vapoteuse.tsx` `src/patient/dossiers/illustrations/illustrations.module.css` `src/patient/dossiers/rendu.test.tsx` | [x] 2026-12-19 |
| [S2](S2.md) | T1-T2 | Pictos des outils et des produits, étapes des substituts en carrousel | Sonnet | high | — | S1 | `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` `src/patient/situations/renduOutils.test.tsx` `src/patient/substituts/PatientSubstituts.tsx` `src/patient/substituts/PatientSubstituts.module.css` `src/patient/substituts/EtapesSubstitut.tsx` `src/patient/substituts/etapesSubstitut.ts` `src/patient/substituts/etapesSubstitut.test.tsx` | [x] 2026-12-19 |
| [S3](S3.md) | T1-T2 | Scènes des fiches et du protocole, bandeaux de présentation | Sonnet | high | — | S1 | `src/patient/illustrations/` `src/patient/ouverture/Presentation.tsx` `src/patient/ouverture/ouverture.module.css` `src/patient/ouverture/rendu.test.tsx` | [x] 2026-12-19 |
| [S4](S4.md) | T1 | Images des dossiers | Sonnet | high | — | S1 | `src/patient/dossiers/illustrations/index.tsx` `src/patient/dossiers/illustrations/images.tsx` `src/patient/dossiers/illustrations/images.module.css` `src/patient/dossiers/rendu.test.tsx` | [x] 2026-12-19 |
| [S6](S6.md) | T1-T3 | Ménage, parcours complet au navigateur, documents à jour | Sonnet | high | — | S2, S3, S4, S5 | `src/patient/` `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` `docs/backlog-revues.md` `PROJECT_MAP.md` | [x] 2026-12-19 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S5 (aucune dépendance).
  *Pourquoi maintenant* : les trois branchements de la vague 2 ont besoin des fichiers et du
  composant de S1. S5 ne dépend de rien et touche d'autres fichiers : il avance en même temps.
  - **S1** — Les 94 images sont dans l'app, prêtes au téléchargement hors ligne, avec un composant
    qui les fait apparaître en fondu et n'affiche rien si une image manque. Rien ne change encore à
    l'écran.
  - **S5** — Dans les dossiers, les 13 schémas qui restent en dessin prennent le trait d'encre des
    images, sans perdre leurs mouvements. La flamme d'envie est cernée partout où elle apparaît.
- **Vague 2** : S2 · S3 · S4 (après S1).
  *Pourquoi maintenant* : les images et leur composant existent. Chaque famille se branche à son
  endroit, dans des fichiers distincts.
  - **S2** — Les cartes d'outils et la liste des substituts montrent les nouveaux pictos. La fiche
    d'un substitut fait défiler ses étapes, une image et une légende par étape.
  - **S3** — Les fiches, le protocole et les écrans de présentation montrent les nouvelles scènes à
    la place des anciens dessins.
  - **S4** — Les écrans de dossier montrent les 26 images (32 dessins remplacés), avec le « 39 89 »
    lisible sur les trois téléphones.
- **Vague 3** : S6 (après S2, S3, S4, S5).
  *Pourquoi maintenant* : premier moment où tout est en place. Les dessins remplacés peuvent partir,
  et l'app se parcourt d'un bout à l'autre.
  - **S6** — Les anciens dessins remplacés disparaissent du code. Toute l'app est parcourue au
    navigateur, y compris sans réseau. Ce qu'il te reste à juger au téléphone est dans
    `docs/patient/VALIDATION.md`.
- **Vague 4 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
