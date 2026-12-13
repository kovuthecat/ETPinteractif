# Essai « premier lancement » — remarques de Thibault (2026-12-13)

Séance d'essai de l'app patient telle qu'un patient la voit à sa première ouverture (serveur de
dev, stockage vide, 375 × 812). Remarques notées au fil de l'eau, avec ce que l'app et le dépôt en
disent ; **rien n'est corrigé pendant la séance**. Tri en fin de séance : à corriger, à
`TASKS.md`, à trancher, ou jugement N2 pour `docs/patient/VALIDATION.md`.

## Tri (fin de séance)

Neuf remarques, aucune ne relève du jugement N2 seul : toutes demandent un travail. Regroupées en
six lignes de `TASKS.md` (section « Essai premier lancement ») :

| Groupe | Remarques | Nature | Suite |
|---|---|---|---|
| Bug du défi « date d'arrêt » | R7 | correctif court | une session, sans maquette |
| Ouverture et premiers pas | R1, R2 | fonction nouvelle | cadrage de L5 « Diffuser » |
| Mon parcours réorganisé | R8, R9 | ergonomie, structure | maquette, puis plan |
| Outils en favoris | R6 | petite fonction | maquette courte ; peut rejoindre le plan de Mon parcours |
| Visuel | R3, R5 | animations, dessins | session dédiée (R3 demandée) |
| Comprendre enrichi | R4 | contenu médical | recherche de preuve, puis G1 |

Effet sur le travail du jour : R8 et R9 remplacent l'arrivée « au carnet » posée pour D29 ;
elle reste en place jusque-là (elle n'empêche rien).

## R1 — Prévoir un parcours d'ouverture qui présente l'app

**Remarque** : prévoir un parcours d'ouverture qui présente l'app.

**Ce qu'on voit aujourd'hui** (Aujourd'hui, stockage vide) : aucune présentation. Dans l'ordre :
« Mon accompagnement / Sans filtre », les deux gestes (« J'ai une envie de fumer », « Noter une
cigarette »), la carte « Où en êtes-vous ? » (trois objectifs + « Plus tard »), « Le point du
jour » et « Une question pour mieux vous connaître » repliés, la barre des quatre onglets. Rien ne
dit ce qu'est l'app, à quoi servent les quatre espaces, ni que les données restent sur le
téléphone.

**Ce qui existe déjà et pourrait être repris** :
- « À propos » (`src/patient/compagnon/aPropos.ts`, replié en bas de Mon parcours) : ce que l'app
  est, ce qu'elle ne démontre pas, « rien ne quitte votre téléphone », numéros d'aide. Textes
  marqués « à revalider », contrôlés par `controleTextes.ts` (jamais « traitement », jamais
  « supprime l'envie de fumer », aucune promesse de résultat).
- La question de l'objectif est déjà posée sur l'accueil (carte « Où en êtes-vous ? ») : un
  parcours d'ouverture pourrait la porter, ou la laisser où elle est.
- Le choix du compagnon (carte sur Aujourd'hui, « Plus tard » possible, P10) : même question.

**Repères techniques** :
- Détecter une première ouverture : `initialiserDonnees()` (`src/patient/lib/donnees.ts`) écrit
  `etp.patient.version` dès le premier lancement ; l'absence de cette clé avant l'appel signale un
  appareil neuf **ou** des données effacées par « Tout effacer » (le parcours reviendrait alors —
  à décider si c'est voulu). Un drapeau dédié (« présentation vue ») sous le préfixe `etp.` serait
  exporté, restauré et effacé avec le reste (`storage.ts`).
- Navigation : `src/patient/navigation.ts` (états d'historique) ; un parcours plein écran existe
  déjà pour les dossiers (`pleinEcran`, barre des onglets masquée, `PatientApp.tsx`).
- Décision antérieure : « où et quand l'objectif est demandé — à la première ouverture ou au fil
  de l'eau » était une question ouverte du cadrage L3
  (`docs/decisions/2026-12-10-app-patient-objectif-declare-et-cadrage-l3.md`, OPEN n° 3) ; l'app
  la pose aujourd'hui sur l'accueil, avec « Plus tard » (la décision qui l'a tranchée n'a pas été
  relue pendant la séance).

**Nature** : fonction nouvelle (écrans, textes à valider, maquette à départager) — à cadrer, pas
un correctif. Candidat naturel du lot L5 « Diffuser » (remise de l'app à un patient sans soignant
à côté).

## R2 — Un petit parcours « comment débuter », selon l'objectif choisi

**Remarque** : également un petit parcours « comment débuter » en fonction de l'objectif choisi.
Une fois l'objectif choisi, le patient n'a « plus rien à faire ».

**Ce qui se passe aujourd'hui** (lu dans le code, pour ne pas toucher l'onglet d'essai) :
- Après le choix, Aujourd'hui affiche une fois la confirmation (`ConfirmationObjectif`,
  `src/patient/objectif/ChoixObjectif.tsx`) : seulement la phrase de renvoi vers un professionnel
  (`RENVOI_ARRET` ou `RENVOI_DIMINUE`, `src/patient/objectif/textes.ts`). Aucune première action
  proposée ; la phrase ne revient pas au rechargement.
- Puis l'accueil montre les repères de l'objectif (après « Choisir mes repères »), « Le point du
  jour » et la question, repliés. Rien qui dise « commencez par ceci ».
- **Les premiers pas existent déjà, mais ailleurs** : les défis par objectif
  (`src/patient/defis/registreDefis.ts`) — « je prépare » : choisir ma date d'arrêt, une semaine
  d'observation, mes plans si… alors, les substituts, place nette, prévenir un proche ; « je
  diminue » : un moment sans tabac, une journée entière, un substitut, plus à l'intérieur, plus
  dans la voiture ; « j'ai arrêté » : ses propres défis. Ils s'affichent **un à la fois, dans Mon
  parcours** (`Defis.tsx`, sous le repère), pas sur Aujourd'hui où la personne vient de répondre.
  Chacun mène déjà à son outil ou à son écran de Comprendre.

**Repères pour la suite** :
- Le parcours pourrait s'appuyer sur ces défis (même liste, mêmes liens, textes déjà validés en
  G1) plutôt que d'en écrire d'autres ; ou en être une version courte (« vos trois premiers
  pas »).
- Lien avec R1 : le parcours d'ouverture présente l'app, celui-ci enchaîne sur l'objectif. Les
  deux pourraient n'en faire qu'un (présentation → objectif → premiers pas) ou rester séparés,
  l'objectif pouvant être choisi plus tard (« Plus tard » existe).
- La carte « Où en êtes-vous ? » propose « Plus tard » : le parcours « comment débuter »
  viendrait alors au moment du choix, quel qu'il soit.

**Nature** : fonction nouvelle, à cadrer avec R1 (même lot L5, ou juste avant).

## R3 — Certaines animations sont à améliorer (session dédiée)

**Remarque** : certaines animations sont à améliorer ; on fera une session dédiée.

**Lesquelles** : non précisé pendant la séance — à lister en ouverture de la session dédiée.
Inventaire des animations de l'app patient, pour la préparer :
- **Illustrations des dossiers** (`src/patient/dossiers/illustrations/illustrations.module.css`) :
  l'essentiel des animations — familles `nefB` (22 `@keyframes`), `psdA` (20), `rebD` (13), `fprF`
  (11) et `fprApp` (6), soit une par dossier, plus `voile` et `exclus`.
- **Compagnon** (`src/patient/monCompagnon/dessins/dessins.module.css`) : `vivantRespire`,
  `vivantBalance`, `planteOndule`, `abstraitPulse` (un mouvement par famille, plan P9).
- **« 4D »** (`src/features/tabac/boite-a-outils/VagueCraving.module.css`, `etp-breathe-outil`),
  partagé avec la consultation.
- **Respirer** (`src/components/RespirationGuidee.tsx`) : pas de `@keyframes`, le cercle grossit
  et rétrécit par une transition CSS calée sur la durée de chaque phase.

**Nature** : session dédiée (demandée). À voir alors : quelles animations, quel défaut (rythme,
fluidité, sens), respect de « réduire les animations » du téléphone (`prefers-reduced-motion`).

## R4 — S'inspirer des dossiers de Tabac Info Service pour enrichir Comprendre

**Remarque** : on peut s'inspirer des dossiers de Tabac Info Service pour enrichir le module
Comprendre.

**Ce qui existe** : quatre dossiers dans Comprendre (`src/content/tabac/dossiers/`) —
« Pourquoi c'est si dur », « Nicotine et fumée », « Ce que l'arrêt répare », « Faux pas et
rechute » — plus les guides des substituts et du protocole, et les fiches du compagnon.
Tabac Info Service est déjà l'une des deux sources d'autorité du projet (invariant n° 5 de
`CLAUDE.md`, avec la HAS) ; plusieurs citations TIS restent à revérifier au navigateur (`TASKS.md`,
« Contrôles de source restants »).

**Repères pour la suite** :
- Circuit à suivre pour tout contenu médical neuf : skill `recherche-preuve-etp` (cadrage par
  item, preuve déposée dans `docs/<theme>/`, doc d'autorité, gate G1 relue par Thibault).
- « S'inspirer » : reprendre les sujets et les faits sourcés, pas les textes — les pages de TIS
  sont protégées par le droit d'auteur ; reformuler et citer la source.
- Première étape possible : inventaire des dossiers de TIS, comparé aux quatre dossiers et aux
  fiches existants, pour repérer les sujets absents (ex. prise de poids, sommeil, entourage,
  vapotage, grossesse — **à vérifier sur le site**, liste non relue).

**Nature** : enrichissement de contenu (lot L4 « Apprendre » prolongé), à cadrer ; passe par la
recherche de preuve et la gate G1.

## R5 — Les fiches n'ont pour la plupart pas d'illustration

**Remarque** : les fiches ne comportent pour la plupart pas d'illustration.

**Ce que dit le code** :
- **Les fiches du compagnon** (Comprendre → « Les fiches », et proposées par la carte
  d'Aujourd'hui) : **aucune des sept** n'a d'illustration — ni dans la liste (une ligne de titre
  et un chevron, `PatientSubstituts.tsx`, branche `liste === 'fiches'`), ni sur l'écran de la
  fiche (`src/patient/compagnon/Fiche.tsx` : titre, corps, renvois ; aucun champ image dans
  `fiches.ts`). Les sept : envies du matin, envies de fin de journée, envies liées à un moment
  précis, sommeil perturbé, écart après l'arrêt, faire le point avec un soignant, confiance qui
  manque.
- **« Bien utiliser mes substituts »** (six sections du protocole : associer, observer, ajuster,
  dans le temps, limites, idées fausses ; `src/patient/substituts/Protocole.tsx`) : pas
  d'illustration non plus.
- **Ce qui en a** : les fiches des formes de substituts (« Mes substituts » : visuel produit et
  schéma, `public/illustrations/tabac/produit-*.png` et `substitut-*.png`), les quatre dossiers
  (dessins SVG animés, `src/patient/dossiers/illustrations/`), les outils (vignettes PNG).
- « Pour la plupart » : si une fiche illustrée a été vue pendant l'essai, c'est sans doute une
  forme de substitut — à confirmer avec Thibault.

**Repères pour la suite** : deux styles coexistent — PNG (substituts, outils) et SVG dessinés en
aplats doux (dossiers, choix de la planche 2-B de L4). Une fiche illustrée demande un champ
d'illustration dans `fiches.ts` et son rendu dans `Fiche.tsx` (et la liste, si vignette), plus
les dessins eux-mêmes : à faire avec R3 (même savoir-faire SVG) ou à part.

**Nature** : contenu visuel neuf (dessins + petit câblage) ; à cadrer (style, une image par fiche
ou par section), maquette avant de dessiner.

## R6 — Outils en favoris

**Remarque** : créer la possibilité d'ajouter des outils en favori. Ils apparaissent en dessous de
« Agir face à une situation », au-dessus de « Quelle situation vous donne le plus envie de
fumer ? ».

**La racine de Mes outils aujourd'hui** (`src/patient/situations/PatientSituations.tsx`, fin du
composant), de haut en bas : accusé « C'est noté » s'il y a lieu · en mode envie, l'en-tête (une
raison + le curseur) · « Pour vous » (outils liés aux réponses ; replié en une ligne en mode
envie) · « Mes motivations » (hors mode envie) · titre **« Agir face à une situation »** ·
**« Quelle situation vous donne le plus envie de fumer ? »** · les situations par famille · la
question du test de Horn. Les favoris s'inséreraient entre le titre et la phrase.

**Repères pour la suite** :
- **Où marquer un favori** : à décider — sur la carte d'un outil (écran d'une situation), dans la
  barre de l'outil ouvert (à côté de « Retour » et du titre), ou les deux. La barre est fixe et
  déjà pleine à 360 px (texte « Retour » + titre long).
- **Stockage** : une clé neuve sous le préfixe `etp.` (ex. `etp.patient.favoris`, liste
  d'identifiants d'outils) est exportée, restaurée et effacée avec le reste sans code en plus
  (`src/patient/lib/storage.ts`, `donnees.ts`). Repli si le stockage est indisponible (invariant
  n° 1 de `CLAUDE.md`).
- **Ouverture** : un favori ouvrirait l'outil directement, comme « Pour vous » (`ouvrirOutil`,
  outil sans situation choisie : « Retour » ramène à la racine).
- **Mode envie** : la revue a déjà mesuré que les situations tombent sous le pli quand « Pour
  vous » est ouvert (D6, corrigé en repliant « Pour vous »). Des favoris au-dessus des situations
  les repousseraient de nouveau ; en pleine envie, ils sont peut-être justement le plus court
  chemin vers l'outil qui marche pour la personne. À trancher : favoris dépliés, repliés comme
  « Pour vous », ou mis en tête à la place des situations.
- **Doublon possible** avec « Pour vous » (un outil à la fois favori et mis en avant) : le montrer
  une fois ou deux.
- Progression : marquer un favori ne compte pas comme un outil essayé (seul « J'ai terminé »
  compte, `parcours.ts`).

**Nature** : fonction nouvelle, petite ; une maquette courte (où l'étoile, où la liste, mode envie)
puis une session de code.

## R7 — Date d'arrêt choisie, mais le défi proposé reste « Choisir ma date d'arrêt » (bug)

**Remarque** : j'ai choisi une date d'arrêt mais le défi suggéré reste « choisir la date
d'arrêt ».

**Constaté dans l'onglet d'essai** (lecture seule du stockage) : `etp.patient.objectif` =
`{ objectif: "prepare", datePrevue: "2026-12-14", choisiLe: "2026-12-13", … }` — la date est
bien enregistrée ; aucune clé `etp.patient.defis` (aucun défi choisi ni fait).

**Cause** (`src/patient/defis/registreDefis.ts`) : `ordreDePropositions(objectif, etat)` classe
les défis de l'objectif « pas encore faits d'abord, dans l'ordre de la liste », d'après le seul
état des défis. Il ne lit pas l'objectif : `prepare-date` (« Choisir ma date d'arrêt. », premier
de la liste « je prépare », `lien: null`) reste donc proposé en tête alors que `datePrevue` est
renseignée. Le défi n'a par ailleurs aucun lien : pour le « faire », il faut toucher « Je l'ai
fait » alors que la date se choisit dans « Mon objectif ».

**Correctif possible** (petit, à faire) : quand `datePrevue` est renseignée, ne plus proposer
`prepare-date` (ou le compter comme fait, sans geste ni point, à décider : le compter ferait
gagner des points pour un geste déjà fait ailleurs) ; et lui donner un lien vers « Mon objectif »
(`ouvrirMonObjectif(nav, 'prepare')`) pour la personne qui n'a pas encore de date. Test à ajouter
dans `registreDefis.test.ts`. Si la date est ensuite retirée (« je ne sais pas encore »,
`datePrevue: null`), le défi redevient proposable.

**Nature** : bug, correctif court (une session, sans maquette).

## R8 — Noter une cigarette sur un écran à part

**Remarque** : « Noter une cigarette » renvoie vers Mon parcours. Quand on veut noter une
cigarette, la page s'allonge. Noter les cigarettes sur un écran différent.

**Aujourd'hui** :
- « Noter une cigarette » (Aujourd'hui) ouvre la racine de Mon parcours, calée sur le titre du
  carnet depuis le correctif D29 de ce matin (`ouvrirCarnet`, `src/patient/navigation.ts`) ; on
  arrive au milieu d'un long écran (objectif, repère, défi, niveau, envies, repères à épingler,
  puis le carnet).
- Il faut encore toucher « Noter une cigarette » (bouton du carnet) : le formulaire (date et
  heure, contexte, ressenti, « Ajouter » / « Annuler ») **s'ouvre dans la page**, au-dessus de
  l'historique (`src/patient/carnet/PatientCarnet.tsx`, état `ouvert`) — d'où la page qui
  s'allonge. Le même formulaire sert à « Modifier » une entrée.
- Après la saisie, pour qui a arrêté : la phrase sur l'écart et le lien vers la fiche
  (`phraseApresEcartDue`), affichés sous le carnet.

**Repères pour la suite** :
- Un sous-écran « Noter une cigarette » de Mon parcours, empilé dans l'historique comme
  « Mes données » ou « Mon profil » (`navigation.ts`, `SousEcran`) : « précédent » ramène d'où
  l'on vient (Aujourd'hui ou le carnet). Aujourd'hui l'ouvrirait directement : un geste de moins.
- Il remplacerait l'arrivée « au carnet » posée ce matin pour ce bouton (D29) ; « Ouvrir mon
  carnet » du journal garde, lui, l'arrivée au carnet (il s'agit de lire, pas de noter).
- À reprendre sur l'écran neuf : la saisie (date et heure préremplies à maintenant), puis, après
  « Ajouter », un accusé et la phrase de l'écart quand elle est due ; retour au carnet ou à
  Aujourd'hui. « Modifier » : même écran, ou formulaire sur place (à décider).
- Rien ne change au stockage (`etp.patient.carnetConso`, même format).

**Nature** : changement d'ergonomie, moyen (navigation + déplacement du formulaire + tests) ; une
maquette courte de l'écran utile, puis une session.

## R9 — Le carnet de suivi sur un écran à part

**Remarque** : le carnet de suivi doit aussi être sur un écran séparé.

**Aujourd'hui** : le carnet occupe le bas de la racine de Mon parcours. Structurellement, c'est
l'inverse : la racine **est** le composant du carnet (`PatientCarnet`), qui reçoit tout le reste
de Mon parcours en `entete` — accès à Mon profil et Mes données, lien vers Mon objectif, repère de
l'objectif, défi, niveau et compagnon, envies traversées, repères à épingler
(`src/patient/espaces/MonParcours.tsx`). Viennent ensuite le carnet (titre, phrase, mention de
confidentialité, tendances des 7 jours, « Noter une cigarette », historique, « Effacer le
carnet »), puis « Ce que j'ai remarqué » et « À propos ».

**Repères pour la suite** :
- Un sous-écran « Mon carnet de suivi » de Mon parcours (comme « Mes victoires », `navigation.ts`),
  avec, sur la racine, une entrée qui le résume (ex. le nombre de cigarettes notées sur 7 jours,
  déjà calculé par `syntheseCarnet`) — à dessiner.
- Il faut sortir l'`entete` de `PatientCarnet` : la racine de Mon parcours redevient un écran à
  elle, le carnet un écran à lui. Les tests de rendu qui passent par l'`entete` seront à reprendre.
- Va avec R8 : écran « Noter » (saisie) et écran « Carnet » (tendances, historique, modifier,
  effacer). « Ouvrir mon carnet » (journal) mènerait à l'écran du carnet ; le repère `carnet`
  ajouté ce matin (D29) deviendrait ce sous-écran — l'arrivée calée sur le titre n'aurait plus
  lieu d'être.
- Les liens qui mènent aujourd'hui « au carnet » : « Noter une cigarette » (Aujourd'hui), « Ouvrir
  mon carnet » (outil « Une semaine d'observation »), la phrase de l'écart (fiche sur l'écart,
  ouverte depuis le carnet).
- Mon parcours y perd de la longueur ; R8 et R9 sont l'occasion de revoir l'ordre de ses blocs.

**Nature** : à cadrer avec R8 (même chantier : « Mon parcours » réorganisé) ; maquette de la
racine allégée et des deux écrans.
