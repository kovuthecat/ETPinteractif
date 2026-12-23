# STATUS.md

Photo à l'instant T : ce qui marche, ce qui casse. Mis à jour en fin de session.
Plafond : 80 lignes (appliqué par hook). Historique détaillé : `git log` + `docs/decisions/`.

> **Frontières** — STATUS : état actuel · `TASKS.md` : backlog + tâches · `plans/` : plan d'une
> tâche active · `VALIDATION.md` : jugement humain (N2) en attente.
>
> **Dernière mise à jour :** 2026-12-23

## Phase actuelle

Consolidation multi-thèmes (3 thèmes : tabac, diabète, cardio) — enrichissement du contenu
pédagogique (garde-manger, repas-types) et correctifs issus des audits/revues de production. App patient : plan P7 clos le 2026-12-11 (écrans refaits puis L3 « Tenir » codé : objectif, envie, défis, point du jour, victoires, accueil composé) ; plan P8 clos le 2026-12-12 (maquette du compagnon : trois familles, cinq stades, écrans, page publiée, validée) ; plan P9 clos le 2026-12-12 (7/7 : choix de la maquette appliqués, six compagnons en aplats, huit détails par famille, un mouvement par famille — l'être vivant respire, la plante ondule depuis le pied de sa tige, la forme pulse —, page republiée au même lien) ; plan P10 clos le 2026-12-12 (4/4 : le compagnon codé dans l'app — choix parmi six sur Aujourd'hui avec « Plus tard », en tête et dans Mon parcours, change de forme aux niveaux 1 à 5 puis reçoit un détail choisi à chaque niveau jusqu'au 13, sans rien perdre au changement de compagnon ; tout sur l'appareil). Plan P11 clos le 2026-12-13 (16/16 : « 4D » sans durée d'envie, en consultation aussi ; outils refaits sur maquette ; lot L4 « Apprendre » — quatre dossiers illustrés avec quiz dans Comprendre, « dossier lu » gardé sur l'appareil, dossiers mis en avant selon les réponses). **Non validé médicalement** : les 16 questions de quiz n'ont jamais été relues par Thibault ; trois contenus du dossier 3 sont hors de l'app en attente d'arbitrage — `TASKS.md`, section P11. Défauts de la revue des outils soldés le 2026-12-13, hors plan (Respirer compté par « J'ai terminé » à la fin de l'exercice, arrivée au carnet, renvoi des substituts vers leur guide, consigne du Horn, focus et accusés, texte de « Tout effacer ») ; reste D13 (images) ; D7 et D25 réglés par P16. Reste aussi le N2 (`docs/patient/VALIDATION.md`, blocs du 2026-12-13, P11 et P10) et le contrôle hors ligne sur téléphone. Plan P12 clos le 2026-12-13 (18/18, revues à 0 bloquant) : les neuf retours de l'essai « premier lancement » — présentation à la première ouverture puis « comment débuter », « Noter une cigarette » et « Mon carnet de suivi » sur deux écrans à part, outils en favoris, fiches et protocole des substituts illustrés, douze animations reprises, trois dossiers neufs dans Comprendre (sept en tout), défi « Choisir ma date d'arrêt » qui suit la date. Passe d'ensemble jouée à 375 et 360 px, trois correctifs prouvés par test seulement, à rejouer après la fusion ; jugements à rendre : `docs/patient/VALIDATION.md`, bloc P12 ; consultation inchangée. Plan P14 clos le 2026-12-13 (4/4, revues à 0 bloquant) : les vingt-quatre compagnons redessinés dans l'app patient (quatre familles, dessins générés depuis la maquette, mouvement par famille, grille de choix rangée par famille) ; contrôle à l'écran à faire à la main (`TASKS.md` → `docs/backlog-revues.md`, section P14), jugements à rendre dans `docs/patient/VALIDATION.md`. Plan P15 clos le 2026-12-14 (13/13, revues à 0 bloquant) : outil « Regarder » dans l’app patient, hors consultation — choix parmi cinq animations (la vague, le ciel qui se dégage, le lever du jour, les ronds dans l’eau, les pierres), son muet à l’ouverture et retenu sur l’appareil, barre de séquence, phrases sourcées ; logo et nom « En chemin » (icône de l’app, consultation inchangée). Images des cartes « Regarder » et « Jouer » dessinées le 2026-12-14 (sources `design/illustrations/`, PNG dans `public/illustrations/tabac/`) ; N1 partiel (reste le raccourci « envie » et le hors ligne) ; jugements au téléphone dans `docs/patient/VALIDATION.md`, bloc P15 ; backlog dans `docs/backlog-revues.md`, section P15. Plan P13 clos le 2026-12-14 (10/10, revues à 0 bloquant) : outil « Jouer » dans l’app patient, hors consultation (`reserveApp`) — quatre jeux sans score ni chrono (Dessin en miroir, Relier d’un trait, Tuiles à pivoter, Emboîter), toujours faisables, une seule étiquette absente (arbitrage 1d) ; textes validés en G1 par les recommandations du doc, **non relus ligne à ligne par Thibault** ; aucun geste joué sur un vrai téléphone ; backlog dans `docs/backlog-revues.md`, section P13, jugements dans `docs/patient/VALIDATION.md`, bloc « Jouer ». Plan P16 clos le 2026-12-15 (9/9, revues à 0 bloquant) : refonte de l'enveloppe de l'app patient, contenu médical inchangé — barre du bas à cinq cases avec « Envie » au centre (un toucher lance l'exercice : premier favori parmi les sept outils lancés d'office, sinon Respirer), Aujourd'hui en chemin de pierres avec une seule carte, Outils en sept phrases puis « Maintenant » / « Pour la prochaine fois », outil ouvert en plein écran, Respirer à deux rythmes par bouton de bascule (sans bulle d'intérêt, rythme retenu sur l'appareil), Mon parcours en chemin de pierres avec réglages derrière une roue, mode sombre qui suit le téléphone ; consultation inchangée. N1 à 360 × 640 non joué (S1, S7, S8), mots « à revalider » et jugements à rendre : `docs/patient/VALIDATION.md` ; backlog : `docs/backlog-revues.md`, section P16. Plan P17 clos le 2026-12-15 (8/8 sessions, revues à 0 bloquant) : « Mes motivations » en parcours guidé (trois temps, carte « Mes raisons » à l'envie, trois raisons au plus) et module « Je dépasse mes craintes » (huit craintes sourcées), branchés dans l'app patient ; premiers pas à cinq (quatre pour « J'ai arrêté ») ; consultation inchangée. N1 à 360 × 640 non joué, mots « à revalider » et jugements au téléphone : `docs/patient/VALIDATION.md`, bloc P17 ; backlog : `docs/backlog-revues.md`, section P17. Reste à trancher : les lecteurs de raisons lisent encore les raisons brutes. Plan P18 clos le 2026-12-18 (8/8, revues à 0 bloquant, dont un bloquant de S6 corrigé en cours de plan) : corrections de la revue critique de l'app patient — 4e réponse d'objectif « Je n'y suis pas encore » (question tous les quatorze jours), Aujourd'hui qui montre un seul pas, Mon parcours aux titres exacts et « Mon carnet » partout, « Qu'est-ce qui se passe ? » en un toucher, cinq textes d'outils atténués et un seul rythme de respiration, fin d'envie avec noter la cigarette, carnet à sept moments, intérieur des outils (Bouger guidé, tirelire réelle, SI…ALORS, forme rapide des substituts), « Suivant » de Mes motivations visible, numéro 3114 dit « idées noires » partout ; consultation inchangée sauf cinq textes d'outils. N1 non joué (aucune session n'a eu de navigateur sur sa copie), textes « à revalider » et jugements au téléphone : `docs/patient/VALIDATION.md`, blocs P18 ; backlog : `docs/backlog-revues.md`, section P18. Plan P19 clos le 2026-12-19 (3/3, revues à 0 bloquant) : outil « Mes pensées-pièges » dans l'app patient, hors consultation — neuf pensées en quatre groupes, une réponse à chacune (proposée ou écrite), récapitulatif en cartes et lecture « Mes réponses » ; branché dans Outils, juste après « Mes plans SI… ALORS… », et en pleine envie (« Mes réponses » après « Mes raisons », dès qu'une réponse est gardée) ; tout sur l'appareil ; consultation inchangée. N1 partiel (parcours joué à 375 px par S3 ; « Tout effacer » par test seulement) ; jugements au téléphone : `docs/patient/VALIDATION.md`, bloc P19 ; backlog : `docs/backlog-revues.md`, section P19. Plan P20 clos le 2026-12-19 (6/6, revues à 0 bloquant) : les illustrations validées intégrées dans l'app patient — 94 images hors ligne (précachées), pictos des 18 outils et 6 produits, carrousel des 15 étapes de substituts, scènes des fiches et bandeaux de présentation, 32 écrans de dossier en images avec « 39 89 » en surimpression, 13 schémas retouchés au trait d'encre ; les dessins remplacés retirés du code ; consultation inchangée. N1 partiel (parcours à 375 px fait par S6 ; hors ligne non vu au navigateur, service worker bloqué dans le navigateur in-app ; carrousels au doigt à constater) ; jugements au téléphone : `docs/patient/VALIDATION.md`, bloc P20 ; backlog : `docs/backlog-revues.md`, section P20. Plan P21 clos le 2026-12-20 (4/4, revues à 0 bloquant) : noter une pensée-piège sur le moment — « Noter une pensée-piège » en pleine envie, fenêtre sans quitter l'exercice, repère « N pensée(s) à préparer » en tête de « Mes pensées-pièges » qui ouvre les pensées sans réponse, pensée saisie dans le carnet et copiée vers l'outil, échelle d'envie relibellée ; N1 joué au navigateur à 360 px (S2, S3, S4) ; jugements au téléphone : `docs/patient/VALIDATION.md`, bloc P21 ; backlog : `docs/backlog-revues.md`, section P21. Hors plan, 2026-12-22 : audit de l'app patient rendu dans la conversation (non versé au dépôt) et un correctif — sur un téléphone de moins de 720 px de haut, « Démarrer l'exercice » de Respirer est visible dès qu'on touche « Envie » (N1 joué à 360 × 640 ; jugements : `docs/patient/VALIDATION.md`, bloc du 2026-12-22). Plan P22 clos le 2026-12-22 (10/10, revues à 0 bloquant) : corrections de l'audit dans l'app patient — présentation en trois écrans, substituts reformulés avec rappel du soignant après trois hausses, « D'après : … » et page « Sources », questionnaires en mots sans score, « Envie » qui lance Respirer sans bouton de départ, Aujourd'hui avec une carte « Ensuite », six noms changés et Mon parcours en trois rubriques, trois bulles d'explication ; cinq fiches neuves relues et validées par Thibault le 2026-12-22 (G1), devenues six, codées le même jour (treize fiches dans « Situations courantes », les six nouvelles sans image). Décision : `docs/decisions/2026-12-22-app-patient-corrections-audit.md` ; jugements au téléphone : `docs/patient/VALIDATION.md`, bloc P22 (et bloc du 2026-12-22 pour le correctif antérieur) ; backlog : `docs/backlog-revues.md`, section P22. Plan P23 en cours (corrections avant la présentation à la CPTS) : S1 faite le 2026-12-23 — « Ajuster mon patch » s'arrête à deux patchs, le 3114 en tête des signes d'urgence, « Très mal » reformulé, méthadone et ropinirole cités, « Les cinq formes » avec la vapoteuse à part ; S2 faite le même jour — « Qui est derrière l'app » en tête d'« À propos », page « Sources » avec titre, date et site par dossier et fiche, complémentaire santé solidaire dans la fiche des substituts ; S3 faite le même jour — la première phrase de la présentation accueille aussi qui hésite, « Ce numéro reste… », « Plus tard » contouré ; S5 faite le même jour — pendant une envie, la forme rapide, « Voir le geste » et « Mes plans » au-dessus de l'exercice, « Fermer » en fin d'exercice, « Bouger » sans durée promise ; S6 faite le même jour — une cigarette se note « avec de l'alcool » ou « autre chose » (avec ses mots), « SI… ALORS… » propose « je bois de l'alcool » ; suivi des sessions : `plans/P23/index.md`. Suite prévue : cadrer L5 « Diffuser ».

## Ce qui fonctionne

- **Thème tabac** : 10/10 modules opérationnels (Composantes, Nicotine, Substituts, Nicotine≠toxique,
  Soulagement, Stratégies & outils, Motivation, Plan d'arrêt, Bénéfices de l'arrêt, Idées reçues).
  14/14 outils interactifs de la boîte à outils câblés (consultation + app patient). Livret A4
  illustré, fiches à emporter (5). Illustrations : couverture complète (48 PNG, dont les 6 vrai/faux
  du 2026-08-06).
- **Thème diabète** : 10 modules (dont Insuline basale/rapide en système d'expérimentation,
  Alimentation avec défi Proportion à 3 frontières). Garde-manger : 33 aliments illustrés (21 neufs
  déposés 2026-08-06). Module Suivi/Traitements : résiduel de débordement zéro-scroll à 1024×768,
  connu, non bloquant.
- **Thème cardio** : 12/12 modules câblés (pilote M1-M3 validé, fan-out M4-M12 aligné). Module Alerte
  (M10) et garde-manger (M8) : illustrations complètes depuis le 2026-08-06 (plus de placeholder).
  Familles (M8, onglet Familles) : 10 repères avec icône Lucide distincte chacun (G-familles tranchée
  2026-08-06, remplace la flamme unique). Gate contenu G1 validée (jamais de chiffre LDL/tension à
  l'écran, aspirine jamais mentionnée, alcool = repères SPF qualitatifs).
- **Socle partagé** : moteur multi-thèmes agnostique (aucun id de thème en dur), `SelectionContext`
  (mémoire de session, zéro persistance côté consultation), fiches à emporter génériques, mécanisme
  « repas-types » partagé cardio/diabète (5 presets), garde-manger enrichi (2 thèmes).
- **Plan `recette-outils-2026-08` clos (8/8)** : fiche tabac auto-rattachée au contenu perso, analyse
  Manger croisée, synthèse du carnet patient, app patient en tuile + détail, 3 minuteurs pausables.
- Gate systématique : `npx tsc -b --noEmit` ✓ · `npm run build` ✓ · `npm test` ✓ **1698/1698**, aucune dépendance runtime ajoutée depuis le scaffold initial.

## Ce qui casse / n'est pas testé

- **Plan P4 clos (2026-12-10, 4/4)** : lot L2 « Agir » de l'app patient (protocole de modulation dans Comprendre, écran « Ajuster mon patch » sans chiffre ni persistance, compagnon scripté sur Aujourd'hui avec 7 fiches, « À propos »). Textes relus par Thibault ; consultation figée par test ; sources de deux affirmations à sourcer (`TASKS.md`). Nom provisoire de l'app : « Sans filtre » (2026-12-10).
- **Plans P2 et P3 clos (2026-12-09, 8/8)** : socle de l'app patient (magasin versionné, `/patient/` hors-ligne, « Mes données », QR) puis lot L1 (motivations, tests CDS-12 / Horn / Q-MAT, « Mon profil », « Pour vous »). N1 joué au navigateur le 2026-12-10 (Aujourd'hui, Mes outils, « Pour vous », Mes motivations, Mon profil, Q-MAT, 375 et 320 px) ; N2 en attente (`docs/patient/VALIDATION.md`).
- **Plan P1 clos (2026-10-08, 9/9)** : corrections de la revue d'usage 2026-10-06 (clavier, dialogs à
  focus confiné, titres, onglets, 320 px, contraste). Bloquant levé le 2026-12-10 (bulle de légende Nicotine : bouton « Fermer ») ; reste le backlog dans `TASKS.md`,
  courbes en plan B (T-C1), annonces non écoutées avec un vrai lecteur d'écran.

- Débordement zéro-scroll persistant, Suivi et Traitements (diabète) à 1024×768 — breakpoints de
  layout à revoir.
- **Validation visuelle/UX humaine** (N2) en retard sur les autres chantiers récents (revue-prod tabac,
  insuline-affinements, refonte-audit diabète/cardio, repas-types) — cf. `VALIDATION.md`. Les
  illustrations du 2026-08-06 (Alerte cardio, garde-manger, vrai/faux tabac) sont validées ; les
  icônes de repères cardio et le plan `recette-outils-2026-08` (fiche auto, analyse croisée,
  synthèse carnet, app patient) sont vérifiés N1 (navigateur) mais pas encore vus à l'écran par
  Thibault en usage réel.
- Illustration `infarctus-atypique-nausees.png` déposée (lot 2026-08-06) mais **orpheline** : la carte
  « nausées isolées » a été retirée du code cardio M10 (**G-M10-nausées**, 2026-07-24) — fichier
  inutilisé, aucune action requise sauf si Thibault souhaite la restaurer.

## Bugs connus

- Occurrences résiduelles du mot « craving » hors périmètre (registry.ts, NicotineModule.tsx,
  PlanArretModule.tsx) — signalées, non bloquantes, non corrigées.
- `InfoHover` (2e niveau de lecture tabac) : composant prêt, non câblé (contenu non encore validé
  par Thibault, `docs/BRIEF_TABAC.md` §3.5).

## Dette technique

- Faible : thème tabac = 10 modules indépendants, logique pure isolée, aucune zone difficile
  identifiée.
- Thème diabète : scaffold modules 5-8 pas encore spécifiés en détail (`docs/diabete/`).
- Toutes les valeurs nutritionnelles/cliniques des contenus récents restent `// à revalider
  (Thibault)` — ordres de grandeur pédagogiques, pas des données validées cliniquement.

## Comment vérifier l'état réel

```bash
npm test
npx tsc -b --noEmit
npm run build
```
