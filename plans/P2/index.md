# Plan P2 — L0 : socle de l'app patient sevrage   (rédigé par Opus)

Workflow : v0.69.1
Preuve N0 : requise
Clos : 2026-12-09
Parallèle : oui

## Objectif d'ensemble
Donner à l'app patient le socle sur lequel les lots L1 à L5 se poseront (décision
`docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`, lot L0 et son
amendement). À la fin, ce qui n'est pas vrai aujourd'hui :
- l'app s'installe sur un téléphone et s'ouvre sans réseau ;
- elle est rangée en quatre espaces (Aujourd'hui · Comprendre · Mes outils · Mon parcours) ;
- le patient peut sauvegarder ses données dans un fichier, les restaurer, les effacer ;
- elle a une vraie adresse de test (`etp-interactif.vercel.app/patient/`), un QR qui y mène, et son
  propre brief.

Aucun contenu médical nouveau dans ce lot.

**Risques du plan** :
- (comportemental, déclaré) L'app s'ouvre en mode avion après une première visite, sur Android
  (Chrome) et sur iPhone (Safari). Aucun test automatique ne peut le prouver ici. Réfuté si l'essai
  sur téléphone de Thibault (protocole écrit dans S3) échoue.
- (comportemental, déclaré) Sur iPhone, l'app ajoutée à l'écran d'accueil pourrait ne pas voir les
  données saisies dans l'onglet Safari (stockages séparés). Si l'essai le confirme, la sauvegarde
  puis restauration par fichier (S1, S2) devient le passage prévu, et le brief le dira.
- (comportemental, déclaré) Le téléchargement du fichier de sauvegarde pourrait ne pas fonctionner
  depuis l'app installée sur iPhone. Réfuté ou confirmé par le même essai (S2).

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T2 | Magasin de données versionné | Sonnet | medium | — | — | `src/patient/lib/storage.ts` `src/patient/lib/storage.test.ts` `src/patient/lib/donnees.ts` `src/patient/lib/donnees.test.ts` | [x] 2026-12-09 |
| [S2](S2.md) | T1-T2 | Navigation à quatre espaces et « Mes données » | Sonnet | high | — | S1, S3 | `src/patient/PatientApp.tsx` `src/patient/PatientApp.module.css` `src/patient/Home.tsx` `src/patient/Home.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/espaces/` `src/patient/carnet/PatientCarnet.tsx` `src/patient/situations/PatientSituations.tsx` `src/patient/substituts/PatientSubstituts.tsx` | [x] 2026-12-09 |
| [S3](S3.md) | T1-T2 | App installable et hors-ligne | Sonnet | high | — | — | `patient.html` `patient/index.html` `vite.config.ts` `tsconfig.node.json` `vite/` `src/patient/main.tsx` `src/patient/identite.ts` `src/patient/pwa/` `public/patient/` | [x] 2026-12-09 |
| [S4](S4.md) | T1-T2 | Adresse de test, QR réel et brief | Sonnet | medium | — | S3 | `src/content/patientAppUrl.ts` `public/qr/patient.png` `scripts/generer-qr-patient.mjs` `package.json` `package-lock.json` `docs/patient/BRIEF.md` `PROJECT_MAP.md` `PROJECT_BRIEF.md` | [x] 2026-12-09 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 · S3 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : les écrans de S2 s'appuient sur le magasin de S1, et l'adresse que S4 met dans le QR n'existe qu'une fois l'app déplacée par S3. Les deux n'ont aucun fichier en commun : les lancer ensemble fait gagner une session d'horloge.
  - **S1** — Les données du patient (carnet, outils) portent désormais un numéro de version, ce qui permettra aux lots suivants de les faire évoluer sans rien perdre. Une sauvegarde complète peut être produite et relue ; une restauration ratée laisse les données d'avant intactes. Rien de visible à l'écran : tu le verras aux tests verts.
  - **S3** — L'app patient s'ouvre à l'adresse `/patient/`, propose « Ajouter à l'écran d'accueil » avec son icône, et se rouvre sans réseau après une première visite. Une nouvelle version s'applique au lancement suivant. La consultation n'est pas touchée.
- **Vague 2** : S2 (après S1 et S3) · S4 (après S3).
  *Pourquoi maintenant* : S2 branche ses écrans sur le magasin et le nom d'app posés en vague 1 ; S4 a besoin de l'adresse `/patient/`. Fichiers disjoints, lancées ensemble.
  - **S2** — Une barre de quatre onglets reste en bas de l'écran : Aujourd'hui (raccourcis « j'ai une envie », « noter une cigarette »), Comprendre (les substituts), Mes outils (les situations et leurs outils), Mon parcours (le carnet et « Mes données »). Dans « Mes données », trois boutons : enregistrer une sauvegarde, restaurer une sauvegarde, tout effacer.
  - **S4** — Le QR des fiches et du livret mène enfin à une vraie adresse : scanne-le, tu arrives sur l'app de test. Une commande régénère l'image si l'adresse change. L'app patient a son brief dans `docs/patient/`.
- **Vague 3 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
