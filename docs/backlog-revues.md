# Backlog des revues de plans clos (P1 à P3)

Déplacé depuis `TASKS.md` le 2026-12-11 (plafond de lignes). Ces tâches restent **à faire** : rien
n'est tranché ni abandonné. Même convention que `TASKS.md` ; une ligne faite se supprime ici.

## Revue du plan P3 (clos 2026-12-09) — 0 bloquant, backlog versé
- [ ] Message d'aide des tests : liste des prescripteurs et remboursement à sourcer · modèle: Sonnet, effort: low
- [ ] `reponses.ts` : remonter l'échec d'écriture (l'accusé « c'est noté » s'affiche même sans stockage) ; « Pour vous » non rafraîchi avant la visite suivante · modèle: Sonnet, effort: medium
- [ ] Mineurs : `Question.tsx` `Nombre` vidé non propagé ; `SOUVENT_OU_TOUJOURS` non relié à `banque.ts` ; liste `cds/horn/qmat` dupliquée (`MonProfil`, `navigation`) ; `MesMotivations` clé `key={i}` et raison libre égale à une graine ; `QuestionRepartie.valider` ignore `ok: false` · modèle: Sonnet, effort: low

## Revue du plan P2 (clos 2026-12-09) — 0 bloquant, backlog versé
- [ ] `donnees.ts` : après un échec d'écriture rétabli, `notifierChangementDonnees()` n'est pas appelé ; `exporterDonnees` rend une sauvegarde vide si le stockage est indisponible, indiscernable d'un carnet vide · modèle: Sonnet, effort: medium
- [ ] `storage.ts` : `effacerDonneesPatient` appelle `localStorage.removeItem` direct (pas `supprimerBrut`) ; alias `surEffacementDonnees` à retirer après migration de `usePatientStore` · modèle: Sonnet, effort: low
- [ ] `PatientCarnet.tsx:68` : abonnement `surChangementDonnees` inopérant tant que le carnet est démonté pendant « Mes données » ; `MesDonnees.tsx` sans test (N1 seul) · modèle: Sonnet, effort: low
- [ ] `vite/pwaPatient.ts` (`controlerPrecache`) et `scripts/generer-qr-patient.mjs` extraient par regex (page d'entrée, adresse) : fragile si la forme change · modèle: Sonnet, effort: low
- [ ] `package-lock.json` a perdu les champs `libc` (régénération avec un autre npm) : à régénérer avec le npm de l'équipe · modèle: Sonnet, effort: low

## Revue du plan P1 (clos 2026-10-08) — backlog versé (bloquant levé le 2026-12-10)
- [ ] Focus visible : `outline: none` sans remplacement subsiste (cardio Traitements, Soulagement, Cholesterol, Manger…) et écrase le `:focus-visible` global · modèle: Sonnet, effort: low
- [ ] Doublons à factoriser : curseurs clavier nicotine/soulagement et assiettes diabète/cardio, panneau d'effet des deux Traitements, `NIVEAU_LABELS` · modèle: Sonnet, effort: medium
- [ ] Notes mineures : titre vide Motivation hors bouton OK ; récapitulatif Plan d'arrêt dupliqué du livret ; `--color-text-soft` = `--color-text-faint` ; focus après effacement patient ; regex « cf. titration » ; `.texte-saisi` inutilisée ; « Fait » du Suivi conservé après changement de fréquence · modèle: Sonnet, effort: low

## Revue du plan P7 (clos 2026-12-11) — mineurs versés
- [ ] Aujourd'hui : `aria-controls` de `QuestionRepartie` vers un id absent quand la ligne est repliée ; deux boutons au gabarit dupliqué ; carte d'annonce (`Annonce.tsx`) à classe `annonce` posée deux fois (marge possiblement doublée, à voir au N1) · modèle: Sonnet, effort: low
- [ ] `PatientSituations.tsx` accumule l'état du mode envie (extraire un hook) et câble `PlanSecours` en cas particulier (prop de contexte via le registre) ; curseur sans valeur d'`EnteteEnvie` fragile pour les lecteurs d'écran · modèle: Sonnet, effort: medium
- [ ] Libellés : `PlanSecours.tsx:11` (commentaire « raisons d'arrêter ») et `PlanArretModule.tsx:31` (consultation) non alignés sur « Mes raisons » · modèle: Sonnet, effort: low
- [ ] `PatientCarnet.tsx` : état muet quand la synthèse est nulle avec des entrées (à confirmer au N1) ; bloc `{ouvert && (` non ré-indenté · modèle: Sonnet, effort: low
- [ ] `PatientSubstituts.tsx` : `enLettres` et le tableau `entrees` pour de simples sous-titres (libellés fixes plus simples) · modèle: Sonnet, effort: low
- [ ] Données abîmées : `changerObjectif` sans `dateArret` (S6), id de phrase `p${ecrites}` en collision (S7), `ZONES_PAR_ECHEANCE` cassé par une échéance renommée (S5, throw explicite) · modèle: Sonnet, effort: low
- [ ] `useSourcesIndicateurs` relit défis et motivations à chaque rendu sans abonnement ; `enEuros` (`victoires.ts`) peut afficher « 12,00 € » pour 12,996 ; `CarteEnvies`/`DeclarerDepot` à sortir de `MesVictoires.tsx` ; `veille()` de `RepereDiminue` à mutualiser · modèle: Sonnet, effort: low

## Revue du plan P10 (clos 2026-12-12) — 0 bloquant, mineurs déplacés de TASKS.md le 2026-12-13
- [ ] `src/patient/monCompagnon/dessins/details.tsx:184` : `PASTILLES` recopie en dur les valeurs oklch des classes `teinte*` de `dessins.module.css`, sans test qui les rapproche ; risque de dérive si une teinte change · modèle: Sonnet, effort: low
- [ ] `src/patient/progression/CarteNiveau.tsx` : deux chemins (points affichés / masqués) répètent l'enchaînement réglage + ligne de choix, factorisable ; `EcranCompagnon.tsx` : `PHRASE_CHANGER` porte un `// à revalider (Thibault)` · modèle: Sonnet, effort: low

## Revue du plan P8 (clos 2026-12-12) — 0 bloquant, mineurs déplacés de TASKS.md le 2026-12-13
- [ ] Planche 5-A : la légende « La carte, à la place de la carte de suivi (niveau 1) » est inexacte, la carte de suivi reste au-dessus (`design/maquettes/compagnon.html:1008`) · modèle: Haiku, effort: low
- [ ] Maquette : le bloc « duo + carte de suivi + barre d'onglets » est recopié à la main une quarantaine de fois (planches 5 à 9) — à factoriser seulement si la maquette doit encore changer · modèle: Haiku, effort: low
- [ ] Planche 7 (cigarette notée) : l'ordre « carte de niveau puis saisie » est une proposition de mise en page, à confirmer au plan du code · modèle: Sonnet, effort: low
- [ ] Collision de nom : `src/patient/compagnon/` désigne déjà la carte « À lire aujourd'hui », à trancher au plan du code · modèle: Sonnet, effort: low
- [ ] N1 non joué sur la page publiée : l'in-app n'a affiché que la connexion, contrôle fait sur la source locale · env: Desktop · modèle: Haiku, effort: low
- [ ] Lien d'Artifact noté dans `docs/patient/BRIEF.md` non vérifié par la revue (aucun accès) · modèle: Haiku, effort: low

## Revue du plan P6 (clos 2026-12-11) — mineurs déplacés de TASKS.md le 2026-12-13
- [ ] `docs/patient/L3-tenir.md` l. 228-236 : l'exemple d'économies fixe « par mois » alors que la ligne suivante renvoie le mode de calcul au plan du code ; retour à la ligne l. 232-233 décousu · modèle: Sonnet, effort: low
- [ ] `docs/evidence-tabac/2026-12-11-sources-documentaires-L3-ajouts.md` l. 1b : le verdict « identique » de la ligne 1 an ne porte que sur l'infarctus ; un verdict par phrase serait plus net · modèle: Sonnet, effort: low
- [ ] Q2 OpenEvidence (`docs/evidence-tabac/2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q2.md`) ne répond pas aux sous-questions 3 (entourage), 4 (tabac à rouler), 5 (SFT et HAS sous substituts) ; la 2 n'a qu'une synthèse. Requête complémentaire à décider, ou ne pas citer ces points · modèle: Sonnet, effort: low

## Revue du plan P9 (clos 2026-12-12) — mineurs déplacés de TASKS.md le 2026-12-13
- [ ] `docs/patient/BRIEF.md` l. 146 : la ligne du lien de la maquette du compagnon s'allonge à chaque republication (S1-S7 et liste des animations) et ne porte plus de date de version distincte (« republiée le 2026-12-12 » trois fois de suite) ; à resserrer, avec la date et l'heure de la dernière version · modèle: Sonnet, effort: low
- [ ] `design/maquettes/compagnon.html` l. 268-274 : le commentaire d'en-tête du bloc des animations a une ligne plus longue que les autres après réécriture ; cosmétique · modèle: Sonnet, effort: low

## Revue du plan P11 (clos 2026-12-13) — mineurs versés
- [ ] `VagueCraving.tsx:~265` : « L'exercice dure 3 minutes. » en dur alors que `DUREE_EXERCICE` existe ; `:~150` et `MinuteurGuide.tsx:59` : `useEffect` à dépendances vides qui lisent `formeApp` / `departDirect` (fragile si la prop devient dynamique) · modèle: Sonnet, effort: low
- [ ] `outils-interactifs/` : la prop `formeApp` multiplie les branches dans six composants partagés (dette de lisibilité) ; `MesMotivations.tsx:~118` : une raison libre ne se modifie pas, seulement se retire, sans confirmation (choix D45 de la maquette) · modèle: Sonnet, effort: medium
- [ ] `src/patient/dossiers/etat.ts:50` : un dossier retiré du registre puis rétabli perd sa date de lecture ; `useDossiersLus.ts` sans test propre · modèle: Sonnet, effort: low
- [ ] `controleDossiers.ts` : la règle « étiquette sur la personne » est une regex unique très longue, à scinder en interdits nommés · modèle: Sonnet, effort: low
- [ ] `src/patient/tests/moteur.ts` : `fichesMisesEnAvant` et le champ `fiches` des règles sont vides partout (à confirmer ou retirer) ; `PatientSubstituts.tsx` : `lireConfianceEtCarnet` duplique `Compagnon.lirePropositions` · modèle: Sonnet, effort: low
- [ ] Tests fragiles : `rendu.test.tsx` lit le CSS par `process.getBuiltinModule` avec un cast ; les tests des correctifs CSS/scroll de S16 lisent la source par regex (la forme, pas le rendu) ; `PatientSituations.module.css:703` : sélecteur `[aria-label$='(saisie libre)']` couplé au libellé de `PlansSiAlors.tsx` · modèle: Sonnet, effort: low
- [ ] `docs/patient/L4-apprendre.md` : justification de Sug-7 / Sug-8 (« reste proposée en premier ») contredit les règles d'application ; ligne de statut l. 10 trop longue ; le dossier 3 n'est proposé par aucune règle (choix posé, à confirmer) ; écrans des dossiers 3 et 4 relus par sondage seulement à la revue de S4 · modèle: Sonnet, effort: low
- [ ] `docs/patient/revue-outils-2026-12.md` : la numérotation saute D21 et D33 ; deux minuteurs (Bouger, Surfer) non attendus jusqu'au terme ; `sources-documentaires-L4.md:14` : l'ancrage F14 contredit F16, F23 et F9, ne pas s'en servir avant de rouvrir la page · modèle: Sonnet, effort: low
- [ ] Maquettes : `outils-patient.html:1349`, script de copie sans garde sur `textarea.rem` ; publication en Artifact des deux maquettes non vérifiée par les revues ; prompt OpenEvidence L4, cadre répété en tête de chaque requête (voulu) · modèle: Haiku, effort: low
- [ ] `plans/P11/index.md` : libellés aux anciens titres (« Risques et bénéfices », « Faux pas et rechute ») ; les titres retenus sont « Ce que l'arrêt répare » et « Un écart, et après ? » (sans effet, plan clos)

## Revue du plan P12 (clos 2026-12-13) — mineurs versés
- [ ] `PatientApp.tsx:84-91` : l'accusé de l'écran d'arrivée se fixe par identité d'objet (`a.arrivee === nav`), fragile si un futur `setNav` rejoue un état identique ; trois mécanismes parallèles pour la présentation (`presentationOuverte`, `fermerAuRetour`, `sortie`), à factoriser si une quatrième sortie apparaît · modèle: Sonnet, effort: low
- [ ] `carnet/rendu.test.tsx` : rendus statiques seulement, ni l'état « refusée » de Noter (`NOTE_NON_GARDEE`) ni le basculement de l'accusé au retour ; `objectif/reperes.test.ts` : même assertion d'ordre posée à deux endroits ; `NoterCigarette.tsx` : date et heure figées au montage (comme l'ancien formulaire) · modèle: Sonnet, effort: low
- [ ] `favoris.ts:96` : `favorisCourants()` reparse le disque à chaque appel sans mémoire ; `PatientSituations.tsx:613` : `blocFavoris` mis en forme sur 5 lignes pour une · modèle: Sonnet, effort: low
- [x] ~~`illustrations/index.tsx` : `VUE_ECRAN` et le composant recopient en partie le registre `dossiers/illustrations` (palette), à factoriser à la troisième famille de dessins ; `illustrations.module.css` : cycle d'animation et points d'appui (`transform-box`) répétés ; `rendu.test.tsx` : les cas « sans dessin » mutent `FICHES` par cast · modèle: Sonnet, effort: low~~ — **fermé par P20** pour `VUE_ECRAN`, la palette recopiée et le cycle d'animation (les scènes sont des images, `src/patient/illustrations/` n'a plus ni dessin ni `@keyframes`). Reste : `illustrations/rendu.test.tsx` mute `FICHES` par cast pour ses cas « sans image » · modèle: Sonnet, effort: low
- [ ] `ouverture/etat.ts` duplique le modèle de `useObjectif` (mémoire + abonnés + lecture tolérante), un petit magasin générique suffirait ; `useProgression.ts:86` : la relecture à l'abonnement force un rendu de plus, le test garde l'ordre dans la source (`?raw`), pas le comportement · modèle: Sonnet, effort: low
- [ ] `ouverture.module.css:15` : rembourrage de 32 px parce que `<main>` en réserve déjà 64, couplage entre deux feuilles (si la présentation sort de `<main>`, l'écran 5 perd sa réserve) ; `VagueCraving.tsx` : `MotDeLaPhase` alterne par `setInterval` indépendant de l'animation CSS, dérive possible sur longue durée · modèle: Sonnet, effort: low
- [ ] Documents : `design/maquettes/animations-illustrations.html` (2710 lignes) relue par sondage, le comptage des animations contre l'inventaire n'a pas été refait · modèle: Sonnet, effort: low


<!-- Déplacé de TASKS.md le 2026-12-13 (/purge-contexte) : blocs intégraux, toujours à faire -->

## Revue du plan P11 (clos 2026-12-13) — 0 bloquant de revue, backlog versé
- Défauts de la revue des outils soldés le 2026-12-13 (D24, D29, D39, D42, D43, D44, reste de D28, texte de « Tout effacer ») ; textes neufs à relire : `docs/patient/VALIDATION.md`
- [ ] Défauts restants de la revue des outils (`docs/patient/revue-outils-2026-12.md`) : D13, images d'outils allégées (nouveaux fichiers sous `public/illustrations/tabac/`, 512 px pour 36–64 px affichés) ; boutons de rythme de Respirer affichés « 4-7-8 » avant « Cohérence cardiaque » (clé `'478'` triée en tête par `Object.keys`) : clos pour l'app par la bascule de P16/S6 (un seul bouton), **reste ouvert pour la feuille de la consultation** (`RespirationGuidee.tsx`, sélecteur à deux boutons) · modèle: Sonnet, effort: low
- [ ] **À trancher par Thibault, contenus hors de l'app en attendant** : écran « Sur 100 personnes » du dossier 3 (forme du chiffre) ; écran sur la diminution et question 3.3 du même dossier, refusés par la règle `cigarettes par jour` de `controleTextes.ts` — (a) resserrer la règle, (b) réécrire les phrases, (c) s'en passer  · modèle: Opus, effort: medium
- [x] **D7 et D25 réglés par le plan P16** (2026-12-15) : l'ordre des outils d'une situation (D7, « Maintenant » puis « Pour la prochaine fois », P16/S5) et le rythme par défaut de Respirer (D25, bascule et dernier rythme retenu, P16/S6) ; décision `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`
- [ ] **À relire par Thibault** : les 16 questions de quiz (jamais relues en G1), B3 2e phrase, le mot « Dossier », `IDEES_FAUSSES` n° 5 à l'écran ; à l'écran aussi, trois correctifs de S16 prouvés par test seulement (champ de Routine, saisie à 16 px, « Question suivante ») et six écrans de dossier qui débordent à 360 × 640 · env: Desktop · détail : `docs/patient/VALIDATION.md` et `docs/patient/L4-apprendre.md` « En attente »
- [ ] Surfaces voisines qui donnent encore une durée à l'envie (décision G1 n° 10, sans session porteuse) : `src/features/tabac/idees-recues/data.ts:190`, `src/patient/compagnon/fiches.ts:54`, `docs/BRIEF_TABAC.md` l. 87/128/199, `Badge.tsx:9` · modèle: Sonnet, effort: low
- [ ] Contrôles de source restants : « nicotinémie relativement constante » sur le PDF de la HAS ; citations françaises à revérifier au navigateur (Tabac Info Service F14, F26, F29, F44/F48 — lues via un outil qui résume) ; refrain du thème (G1 n° 9), à traiter à part · modèle: Sonnet, effort: medium
- Mineurs de code et de documents de P11 (S1 à S16) → `docs/backlog-revues.md`

## Revue du plan P16 (clos 2026-12-15) — 0 bloquant (S1 à S9), backlog versé · jugements à rendre au téléphone : `docs/patient/VALIDATION.md`

- [ ] **Texte de présentation faux** (`src/patient/ouverture/textes.ts:46-49`, écran 2 `GESTE_ENVIE` / `ECRAN2_ENVIE`) : dit « Sur Aujourd'hui, « J'ai une envie de fumer » ouvre Mes outils », alors que c'est la case « Envie » de la barre. Texte validé par Thibault, donc à réécrire sur sa décision (aussi `VALIDATION.md:62`) · modèle: Sonnet, effort: low
- [ ] **Trois restes illisibles en sombre**, hors zone de S8 : `src/components/TitrationPatch.module.css`, `PlanSecours.module.css` (blanc sur `--color-confort` / `--color-toxique` éclaircis, coche blanche) et le titre « Détendre » de `VagueCraving.tsx` (3,75:1) · modèle: Sonnet, effort: low
- [ ] **N1 non joué** (navigateur in-app, 360 × 640) pour S1, S7 et S8 : barre à cinq cases, écran de l'envie, bascule de rythme de Respirer en cours d'exercice (prouvée par test seulement), sombre ; N2 du sombre : `--color-text-faint` égal à `--color-text-soft` (un seul niveau de texte atténué) · env: Desktop · modèle: Sonnet, effort: low
- [ ] **Mots « à revalider (Thibault)** » : « Maintenant », « Pour la prochaine fois », « Qu'est-ce qui se passe ? », « Retour », « Ensuite », « Autre chose ? », libellés de bascule « Passer en 4-7-8 » / « Passer en 5 s / 5 s » (`RespirationGuidee.tsx:44`)
- [ ] Code mort : `src/patient/monCompagnon/CompagnonEnTete.tsx` n'est plus monté nulle part ; `onBack` reste dans l'interface de `PatientSituations` sans être lu ; props `enTete` / `pied` de `CadreOutil.tsx` vides · modèle: Sonnet, effort: low
- [ ] Mineurs : `Aujourdhui.tsx` répète la condition d'affichage de trois cartes (`switch carte()` en plus de `aMontrer`) ; `BarreOnglets.tsx` dit encore « quatre espaces » dans un commentaire ; `MonParcours.tsx` / `Reglages.tsx` codent en dur `ROUE_LIBELLE` et deux libellés ; `PatientSituations.tsx` duplique les branches `bouger` / `surfer` ; `sombre.css:96-106` règles globales non scopées (tenues seulement par le test de parcours d'imports) · modèle: Sonnet, effort: low

## Revue du plan P17 (S1 à S8, 2026-12-15) — 0 bloquant, backlog versé · jugements à rendre au téléphone : `docs/patient/VALIDATION.md`, bloc « P17 »

Relevé par la passe d'ensemble de S8 (`plans/P17/S8.md`, bilan) ; les revues de S1 à S7 (`plans/P17/S<k>.revue.md`) y sont reprises.

- [ ] **Les lecteurs de raisons ne lisent pas la carte** — `EnteteEnvie.tsx:70` (« Dire ce qui se passe »), `progression/useSourcesIndicateurs.ts:23` (repère « Une de mes raisons »), `PatientSituations.tsx:405` et `:716` (plan de secours) lisent `raisons` telles quelles : ni les raisons mises en avant ni les mots de la personne (`precisions`). Voulu par la décision (« lecteurs inchangés »), mais une personne qui a écrit « Rester à table avec mes petits-enfants » voit encore « Mes proches » à ces endroits. **À trancher par Thibault** (lire `motsDe`, ou la première raison mise en avant) · modèle: Opus, effort: low
- [ ] **N1 non joué** (navigateur in-app, 360 × 640) pour S5, S6 et S7 : parcours des motivations, carte « Mes raisons » (à l'envie et dans Outils), « Je dépasse mes craintes », carte « Pour bien commencer » à quatre et cinq pas, entrées côte à côte de la racine d'Outils ; aucune session n'a eu de navigateur · env: Desktop · modèle: Sonnet, effort: low
- [ ] **Retour d'un renvoi** : revenir d'un outil ou d'un dossier ouvert depuis une crainte rouvre « Je dépasse mes craintes » à l'introduction ou à la liste, pas sur la crainte quittée (étapes internes, `PatientApp.tsx:297-305`) ; les étapes de `ParcoursMotivations` restent internes aussi. Voulu (le texte tapé d'une crainte écrite ne doit pas aller dans `history.state`) ; à juger au téléphone, sinon ranger la clé de la crainte seule dans l'historique · modèle: Sonnet, effort: low
- [x] ~~**Illustration absente** : `public/illustrations/tabac/outil-mes-raisons.png` n'existe pas, la carte d'outil « Mes raisons » tombe sur son repli sans image · modèle: Sonnet, effort: low~~ — **fermé par P20** : `public/patient/illustrations/outils/outil-mes-raisons.webp` existe, la carte « Mes raisons » a son image.
- [ ] **Mots à revalider** (`// à revalider (Thibault)`) : « Retour », « Ajouter », deux noms de champ pour lecteur d'écran (`motivations/textes.ts`) ; « Continuer », « Mes craintes », « Choisir d'autres craintes », texte de liste vide, « Retirer cette crainte » (`craintes/textes.ts`) ; accroche, principe, proposition et consigne de « Mes raisons » (`outils.ts`) ; « Ce qu'on sait, ce qui aide. » ; « Mes données » → « Tout effacer » dit maintenant « craintes »
- [ ] **Code, mineurs de S5 à S7** :
  - `motivations/motivations.ts` (`renommer`) : si le nouveau texte a déjà une précision stockée (raison décochée plus tôt), celle de l'ancienne est supprimée sans fusion ; cas rare (S5)
  - `motivations/ParcoursMotivations.tsx` (`retoucher`) : retoucher une suggestion vers le texte d'une raison déjà cochée n'écrit rien, mais le champ affiche la frappe jusqu'au démontage (S5)
  - `motivations/ParcoursMotivations.tsx` : au retour de la vue « Modifier », une trame est rendue avec l'ancien état avant la relecture (`useEffect`) ; clignotement possible de la carte (S5)
  - `craintes/ecrans.tsx:~150` : « Aucune de ces craintes » et « Je préfère passer » appellent la même action `onSortir` (deux textes validés, un seul geste) ; à fusionner si l'UX n'en veut qu'un (S6)
  - `craintes/JeDepasseMesCraintes.tsx:~170` : le cas « clé orpheline » duplique le JSX de l'écran `liste` (S6)
  - `situations/PatientSituations.tsx:~889` : la variable et la classe `entreeMotivations` portent maintenant les deux entrées ; un nom « modules » serait plus juste (S7)
  - `outils/tempsOutils.ts`, `exerciceEnvie.ts` : « Mes raisons » est le seul outil lançable d'office sans fin définie (pas dans `signaleSaFin`) ; la pastille « J'ai terminé » reste discrète pendant l'envie (S7)
  - Lancement des tests : vitest réécrit deux `.snap` (`TitrationPatch`, `renduConsultation`) en fins de ligne CRLF ; à restaurer avant de committer (vu en S6, S7 et S8)
- [ ] **Documents d'autorité** : `docs/patient/craintes.md` et `docs/patient/motivations-guidees.md` gardent l'en-tête « Texte proposé — en attente de la relecture de Thibault (G1) » alors que la G1 est passée (2026-12-15, vague 2) ; à remplacer par la date de validation. Dans `craintes.md`, à reformuler (relevés de S2, sans effet sur les textes validés) : l. 58-59 « Aucun chiffre » → « aucun chiffre ajouté par ce module » (la fiche 5 dit « environ une sur six », le renvoi de la fiche 1 s'intitule « Bouger 10 minutes ») ; fiche 8 (l. 324, 331-332) « vient le plus souvent peu à peu » n'est pas dans le rapport et le « 80 % » va plutôt à l'inverse ; fiche 7 (l. 296-299) « aident davantage que les reproches » est causal alors que le rapport dit « s'associent à » et que renforcer le soutien du conjoint n'a pas d'effet démontré ; lignes de la fiche 7 (demandes précises, plan « si… alors… » pour la pause), du café (l. 430-434 : `L2-agir.md` §B documente la caféine) et de la ligne fixe (l. 397-398 : version tronquée de « Après un écart ou une reprise, ») sans source ou sans mention ; « plusieurs semaines » pour la crainte « plaisir » (le rapport dit « au-delà de quelques semaines ») · modèle: Sonnet, effort: low
- [ ] **Savoir si ça sert** : l'app ne collecte rien ; on ne le saura que par les retours des patients et des collègues de la CPTS (décision du 2026-12-15, « OPEN » n° 5) — à noter à la diffusion, pas une tâche de code
- [x] Réglé en S8 : une raison libre nommée comme une propriété d'objet (« constructor », « toString ») lisait une fonction héritée dans `renommer` et `preciser` (le défaut de `precisionDe` avait été corrigé en S5 ; `in` remplacé par `Object.hasOwn`, test ajouté) ; « Tout effacer » ne nommait pas les craintes.

## Revue du plan P12 (clos 2026-12-13) — 0 bloquant de revue, backlog versé · essai d'origine : `docs/patient/essai-premier-lancement-2026-12-13.md`
- [ ] **À rejouer à l'écran après la fusion dans `main`** (trois correctifs de S18 prouvés par test seulement) : présentation, écran 5 à 360 × 640 sans défilement ; Mon parcours après le défi de la date (« 5 points » tout de suite) ; puis le doublon de réserve du lecteur de dossier (`.ecranLecture` 96 px + 64 px de `<main>`, 3 à 4 px de défilement inutile, piste : 32 px) · env: Desktop · modèle: Sonnet, effort: low
- [ ] Dossiers neufs : cible de lien « outil » (A3 et A6 de « Et le poids ? », C5 de « Hypnose… » vers « Surfer sur l'envie » : type, lecteur, `PatientApp.tsx`) ; règles « Pour vous » / « À lire aujourd'hui » des trois dossiers, à écrire et relire en G1 ; relevé de `mangerbouger.fr` (§E 1 de `L4-apprendre-suite.md`, accord de Thibault) qui lèverait les deux « preuve à compléter » · modèle: Opus, effort: medium
- [ ] Sources non relevées au navigateur : citations TIS/Santé.fr de `docs/evidence-tabac/2026-12-13-sources-documentaires-premiers-pas.md` et `…-comprendre-suite.md` (textes HAS en PDF et Santé publique France non relevés), à revérifier avant reprise mot pour mot · modèle: Sonnet, effort: medium
- [ ] Documents à aligner : `docs/patient/premier-lancement.md` (« En attente » n° 1 et 2, sans la réponse reçue) ; `docs/patient/L4-apprendre.md` (ligne de B4, « salves rapides ») · modèle: Sonnet, effort: low
- [ ] Défauts listés à l'écran, non corrigés : liens d'appel de l'écran 5 de la présentation et d'« À propos » à 24 px (seuil 44) ; « Mon parcours » sur deux lignes dans la barre d'onglets à 360 px ; case « Afficher mes points et niveaux » à 22 px · modèle: Sonnet, effort: low
- [ ] `/purge-contexte` dû : `PROJECT_MAP.md` à 220 lignes pour 200
- Mineurs de code et de documents de P12 (S9 à S18) → `docs/backlog-revues.md`

## Revue du plan P5 (clos 2026-12-11) — 0 bloquant, backlog versé
- [ ] Maquette L3 : CSS et script de copie dupliqués depuis `L3-tenir.html` (`design/maquettes/L3-tenir-etats.html`) ; police Google Fonts (réseau), à ne pas reprendre dans l'app · modèle: Sonnet, effort: low
- [ ] N1 non fait : rendu de l'Artifact de la maquette à 360 px et contrôle console (navigateur in-app bloqué sur la connexion claude.ai) · env: Desktop · modèle: Sonnet, effort: low

## Revue du plan P4 (clos 2026-12-10) — 0 bloquant, backlog versé
- [ ] Décider du numéro d'aide « idées suicidaires » (3114) et du centre antipoison, absents des sources (la phrase d'`IDEES_FAUSSES` n° 5 est remplacée par le texte validé de L4, plan P11) · modèle: Sonnet, effort: low
- [ ] Textes de présentation à trancher (bilan `plans/P4/S4.md`) : mot « traitement » (fiche « faire le point »), exergue d'Aujourd'hui et intro de Comprendre qui supposent un soignant présent · modèle: Sonnet, effort: low
- [ ] Mineurs : `TitrationPatch.tsx` boutons jour/nuit dupliqués (`pasDemi`) ; `labels.revenir` non surchargé côté patient ; gabarit bouton + chevron répété (`Compagnon.tsx`, `PatientSubstituts.tsx`) ; `Fiche.tsx` liste vide si renvois inconnus ; `lireCarnet.ts` `dateHeure` non parsable non testé ; types nommés pour `SITUATIONS_RENVOI` / `SIGNES_URGENCE` · modèle: Sonnet, effort: low

## Revue du plan P14 (clos 2026-12-13) — 0 bloquant, backlog versé
- [ ] `monCompagnon.module.css` : classes `.noms` / `.noms span` sans usage depuis que la grille est rangée par famille (S3) · modèle: Sonnet, effort: low
- [ ] `dessins/generes.test.tsx` : l'en-tête de commentaire parle d'une lecture « sans node:fs », alors que la feuille CSS passe par `process.getBuiltinModule` (amendement de S1) · modèle: Sonnet, effort: low
- [ ] `ChoixCompagnon.tsx` : le titre de chaque famille est un `<span>` ; un titre sémantique serait plus propre (le groupe reste annoncé par `role="group"`) · modèle: Sonnet, effort: low
- [ ] Famille « Lieux » : libellé et contenu à revalider par Thibault (marqué `// à revalider` dans le code) · modèle: —, effort: —
- [ ] N1 non fait : contrôle à la main de `/patient/` à 360 px puis 768 px (carte de choix à quatre groupes, en-tête d'Aujourd'hui, « Changer de compagnon », consoles) ; checklist dans `plans/P14/S3.md` · env: Desktop

## Revue du plan P15 (clos 2026-12-14) — 0 bloquant, backlog versé · jugements à rendre au téléphone : `docs/patient/VALIDATION.md`, bloc P15

- [x] Image de la carte « Regarder » absente (et celle de « Jouer ») : dessinées le 2026-12-14, à juger à l’œil — `design/illustrations/outil-regarder.svg` et `outil-jouer.svg`, PNG 512 × 512 dans `public/illustrations/tabac/`
- [ ] **Mon parcours** : la mention des auteurs des sons s'affiche avant les numéros d'aide (`MonParcours.tsx`) · modèle: Sonnet, effort: low
- [ ] **N1 non joué** (navigateur in-app, 360 px) : raccourci « envie » vers « Regarder », fin de séquence en envie, mouvement réduit, comportement hors ligne · env: Desktop · modèle: Sonnet, effort: low
- [ ] **À trancher** : le message « Le son est allumé : vous l'aviez choisi. » n'est pas affiché par défaut (point ouvert de l'arbitrage S5) · modèle: —, effort: —
- [ ] **Relecture G1 à soumettre à ton œil** : « Rien à faire. » (jour-1, `docs/patient/L3-regarder.md:297`) peut se lire « sans espoir » ; renvoi « Q2 §3 tableau [25-29] » à resserrer (`L3-regarder.md:166`) ; « Forme arrêtée » (une seule boucle) à confirmer au téléphone · modèle: —, effort: —
- [ ] **À toi avant diffusion** : « En chemin » libre à l'INPI et dans les magasins d'applications (hors plan P15) · modèle: —, effort: —
- [ ] **Code, mineurs de S7 à S13** :
  - `vite/pwaPatient.ts:31` : espace manquant après `=` (S7)
  - `vite/poidsSons.test.ts` : ne vérifie pas les cinq noms attendus, un fichier manquant passerait (S4)
  - `regarder/lecteurSon.ts:~175` : `v.sources` ne se vide pas pendant une voix ; à purger si la séquence s'allonge (S8)
  - `regarder/Regarder.tsx:~75` : deux chemins de naissance du lecteur, dont un sans geste utilisateur ; acceptable, commenté (S8)
  - `regarder/ciel/Ciel.tsx:~150` : branche morte en mouvement réduit (`entree()` évalué pour rien) (S9)
  - `regarder/jour/Jour.tsx:194` : `son.nappe` appelé à chaque rendu, couplé au cadre de 250 ms (S10)
  - `regarder/ronds/Ronds.tsx:~175` : pas de limite de cadence au toucher, une note par appui ; à surveiller au téléphone, plafonnement éventuel côté `lecteurSon` (S11)
  - `regarder/ronds/modele.ts` : cumul flottant de `PAS_S`, sans effet visible (S11)
  - `regarder/contrat.test.ts:~143` : `sansCommentaires` masquerait la suite d'une ligne si une chaîne contient `//` (S13)
- [ ] **Non relus** (données, ou hors périmètre code) : `docs/evidence-tabac/*regarder*` (S2) ; `design/maquettes/regarder.html` ligne à ligne (S3) ; `public/patient/sons/*.mp3` et `docs/patient/sons-regarder.md` durées et débits (S4, S8) ; `public/patient/icons/*`, `SourceSerif4-latin-italic.woff2` (S7)

## Revue du plan P13 (clos 2026-12-14) — 0 bloquant, backlog versé · jugements à rendre au téléphone : `docs/patient/VALIDATION.md`, bloc « Jouer »

- [ ] **À toi : relecture G1 réelle** — les textes de « Jouer » (`docs/patient/L3-jouer.md`) ont été validés par « les recommandations du doc », sans relecture ligne à ligne de ta part ; à relire avant diffusion. Même chose pour les cinq arbitrages (1d, 2a, 3a, 4a, 5a) et pour les choix de maquette : consignés dans `plans/P13/reponses-arret-vague2.md`
- [ ] **À revérifier au navigateur** : Tabac Info Service cite des jeux (mini-jeu de son appli, sudoku, puzzles), ce qui réfute l'attendu « aucune source française ne parle de jeu » ; pages lues par un outil qui résume (C7) ; le PDF HAS 2014 n'a pas été relu pour ce mot-clé (`docs/evidence-tabac/2026-12-13-sources-documentaires-jouer.md`)
- [ ] **Écart doc / fiche (S8)** : `L3-jouer.md` (« Forme arrêtée ») parle de « boucles fermées », alors que « Tuiles à pivoter » génère un arbre couvrant, sans boucle ; le brief et `VALIDATION.md` disent « réseau de bandes relié ». À aligner dans le doc · modèle: Sonnet, effort: low
- [ ] **Au téléphone** : aucun geste joué sur un vrai appareil (toucher émulé) ; non démontré : page immobile sous un vrai doigt, fluidité du tracé à 360 px, filtre de clic au clavier d'Emboîter (`detail === 0`) · env: Desktop ou téléphone
- [ ] **Écran de choix** : défile de 13 px pour rien (la place du pied est comptée deux fois dans le cadre commun, même cause qu'en P12) (S10) · modèle: Sonnet, effort: low
- [ ] **« Pour vous »** non joué après l'ajout de « Jouer » (demande des réponses de profil) (S10)
- [ ] **Doc** : `L3-jouer.md:392-394` affirme « dix-huit questions » et « chaque réponse est la variante que la maquette recommandait », non vérifié contre la maquette ; `L3-jouer.md:655-668` garde la liste d'origine à côté de « Forme arrêtée » (doublon de lecture) (S5)
- [ ] **Code, mineurs de S2 à S10** :
  - `design/maquettes/jouer.html:998`, `:1318` : script de montage monolithique ; `texte()` de copie lit les cases par `name`, une question sans radio serait absente sans signal (S2, maquette jetable)
  - `jouer/miroir/Miroir.tsx` : `VignetteMiroir` et `APERCU` dans le composant du jeu (S6)
  - `jouer/geste.ts` : `proprietesGeste` / `gestionnairesGeste` recouvrent `useGeste` (S6)
  - `jouer/relier/Relier.tsx:124` : vignette en dur, copie de la maquette, à garder synchronisée (S7)
  - `jouer/tuiles/Tuiles.tsx` : `VignetteTuiles` régénère le motif à chaque rendu ; `tuiles.module.css` : règle reduced-motion redondante (S8)
  - `jouer/emboiter/regles.ts:150` : `aUnePlace` duplique la boucle de `placesDe` (S9)
  - `jouer/rendu.test.tsx:324` : test du repère lit la feuille de style par regex et dépend de `process.getBuiltinModule` ; fragile si le CSS est réécrit (S10)
- [ ] **Non relus** (données) : `docs/evidence-tabac/*jouer*` (S1, rapports OpenEvidence bruts) ; `docs/patient/L3-jouer.md` (S4, la relecture clinique est le N2 humain)

## Revue du plan P18 (S1 à S8, clos 2026-12-18) — 0 bloquant (celui de S6 levé par un correctif), backlog versé · jugements à rendre au téléphone : `docs/patient/VALIDATION.md`, blocs P18

Relevé des revues de S1 à S8 (`plans/P18/S<k>.revue.md`), reprises ici avant leur suppression. S3 : revue à 0 bloquant sans backlog.

- [ ] **N1 non joué** (navigateur in-app, 360 × 640) pour S1 à S8 : aucune session n'a eu de navigateur sur sa copie isolée (la preview sert le dépôt principal). À rejouer sur `main` : 4e réponse « Je n'y suis pas encore », Aujourd'hui et Mon parcours au premier jour, « Qu'est-ce qui se passe ? » en un toucher, fin d'envie et carnet à sept moments, intérieur des outils (Bouger, Surfer, SI…ALORS, Tirelire, jeux), « Suivant » de Mes motivations au-dessus de la barre · env: Desktop · modèle: Sonnet, effort: low
- [ ] **Mon parcours** (S2) :
  - `espaces/MonParcours.tsx:331-346` : sans objectif mais avec des points, « À venir » est lisible deux fois (pierre du carnet et pierre du compagnon) ; le plan veut qu'il ne paraisse qu'une fois ; aucun test ne couvre ce cas
  - `espaces/MonParcours.tsx:57-75` : `etatPierres` prend la première pierre non faite comme « Prochain pas » ; avec « je n'y suis pas encore », la pierre « À essayer » le reste à vie (cet objectif n'a aucun défi) ; si le compagnon est masqué, aucune pierre visible n'est « ici »
- [ ] **Textes vus par S8 et non corrigés** (à trancher par Thibault, aussi dans `docs/patient/VALIDATION.md`) : `outils.ts`, substituts, « fait disparaître les signes de manque » ; `outils.ts`, `outil-faux-pas.consigneFiche`, « je jette le paquet » ; consultation, `idees-recues/data.ts`, « jeter le paquet » ; bulle de Respirer, « Choisissez le rythme qui vous convient. » (dépend de `L3-respirer.md`, verrouillée par un test)
- [ ] **Code, mineurs de S1 à S8** :
  - S1 `espaces/Aujourdhui.tsx` : `noterRevueMontree` écrit `revueLe` à chaque montage où `moment.revue` est vrai, donc le délai de quatorze jours repart dès l'affichage (voulu, documenté) ; `objectif/ChoixObjectif.tsx` : `aUneQuestionDeSuite` est testée à trois endroits, un prédicat partagé suffirait
  - S2 `espaces/Aujourdhui.tsx:88-100` : `PhraseApresChoix` recopie `ConfirmationObjectif` à une ligne près ; `ouverture/CartePremiersPas.tsx:60` : `useSourcesPas` relit les sources une seule fois au montage (coche périmée si l'écran de destination s'ouvrait sans démonter la carte) ; des commentaires citent encore « Pour bien commencer » (`Aujourdhui.tsx:46,48`, `ouverture/etat.ts:171`, `ouverture/premiersPas.ts:66`)
  - S4 `situations/CadreOutil.tsx:~95` : setState pendant le rendu pour réinitialiser `geste` (une `key` ferait pareil) ; `VagueCraving.tsx` : deux régimes de minuteur, `timeLeft` et `formatClock` ne servent plus qu'à la consultation
  - S5 `PatientApp.tsx:162` : `sortirDeLEnvieVers` passe par un `useRef` consommé dans `popstate`, correct mais implicite ; un test de comportement vaudrait mieux que le `toMatch` sur le source ; `lib/carnetSynthese.ts` (`MOMENTS`) et `situations/phrases.ts` dupliquent les sept identifiants (un test les rapproche)
  - S6 `substituts/PatientSubstituts.tsx:67,249` : la prop `enEnvie` n'est passée par aucun appelant de l'app (vivante seulement en test) et la ligne « forme rapide » existe en double (guide et carte) ; à supprimer, ou à câbler si la navigation vers Comprendre garde un jour le mode envie ; `situations/renduOutils.test.tsx:92-95` : le mock de `useMemo` ignore les dépendances (fragile si un test rejoue un rendu) ; `jouer/CadrePartie.tsx:17-21` : commentaire de tête de ~140 caractères à reformater ; `Tirelire.tsx:353` : condition redondante
  - S7 `craintes/textes.ts` : COMMENCER et PLUS_TARD restent exportés (utilisés ailleurs par dossiers/QuizDossier) ; à vérifier côté craintes
  - S8 `passeEnsembleP18.test.ts` : pour les objectifs autres que « réflexion », l'étape Aujourd'hui / Mon parcours ne vérifie que la longueur du texte (> 100), assertion faible
  - Lancement des tests : vitest réécrit deux `.snap` en fins de ligne CRLF ; à restaurer avant de committer ; un incident a bloqué le push d'orchestration à trois reprises : `docs/workflow/incidents/2026-12-18-arbre-sale-bloque-push.md`
- [x] Réglé pendant le plan : le câblage de la tirelire, de la ligne « forme rapide » des substituts et du mot de Surfer manquait dans l'écran réel (bloquant de la revue de S6) ; corrigé et relu à 0 bloquant (`e56f6c4`, repère `Plan: P18/S6/T3`).

## Revue du plan P20 (clos 2026-12-19) — 0 bloquant, backlog versé · jugements à rendre au téléphone : `docs/patient/VALIDATION.md`, bloc P20

Relevé des revues de S1 à S5 (`plans/P20/S<k>.revue.md`) et du parcours de S6. Aucun bloquant.

- [ ] **`ImagePatient`** (`src/patient/images/ImagePatient.tsx:35`) : l'état `absente` n'est pas remis à zéro si `nom` ou `famille` changent sur une même instance (l'image suivante resterait masquée). Aucun appelant ne le provoque aujourd'hui (chaque écran de dossier est un composant distinct, le carrousel monte une image par étape) ; à traiter par une `key` chez l'appelant ou un reset · modèle: Sonnet, effort: low
- [ ] **Tests d'images** : `ImagePatient.test.tsx` est en rendu statique (ni fondu ni repli `onError` exercés ; le repli a été joué à la main au navigateur par S6) ; les règles de `dossiers/rendu.test.tsx` « aucun chiffre / mot interdit / cigarette » portent sur le texte rendu, donc vides pour les 32 écrans-images (tester les `alt` serait plus parlant) ; `ouverture/rendu.test.tsx:624` dépend d'un nom de classe CSS ; le test de la flamme des 13 dessins lit la source CSS, il ne prouve pas le rendu · modèle: Sonnet, effort: medium
- [ ] **« 39 89 »** (`dossiers/illustrations/images.tsx`) : si le fichier d'image manque, `ImagePatient` ne rend rien mais le `<span>` du numéro reste, en position absolue dans un conteneur sans hauteur : il flotterait sur le texte. Cas limite (fichiers précachés) ; `onAbsente` pourrait masquer la surimpression · modèle: Sonnet, effort: low
- [ ] **Garde clinique des substituts** : le test « aucun dessin ne suggère une dose » de `substituts/Protocole.test.ts` a été retiré (sans objet pour une image) ; la garde (pas de patchs alignés qui suggèrent une posologie) repose désormais sur le seul N2 humain · modèle: Sonnet, effort: low
- [ ] **N1 non joué faute d'outil** (S6, navigateur in-app) : le service worker ne s'enregistre pas dans ce navigateur (`register` échoue sur la récupération du script, serveur de prévisualisation pourtant en 200), donc le hors-ligne n'a pas été vu ; la preuve est la liste de précache du `sw.js` construit (94 images, six familles). « Réduire les animations » n'est pas émulable : vérifié dans les règles chargées de la feuille. Les mouvements des 13 dessins retouchés n'ont pas été regardés jouer · env: Desktop · modèle: Sonnet, effort: low

## Revue du plan P19 (S1 à S3, clos 2026-12-19) — 0 bloquant, backlog versé · jugements à rendre au téléphone : `docs/patient/VALIDATION.md`, bloc P19

Relevé des revues de S1 à S3 (`plans/P19/S<k>.revue.md`), reprises ici avant leur suppression. Aucun bloquant.

- [ ] **N1 partiel** : le parcours a été joué à 375 px par S3, sur sa copie de travail ; « Tout effacer » n'est vérifié que par test (`src/patient/passeEnsembleP19.test.ts`), la prévisualisation servait le dépôt principal. S1 et S2 n'ont pas eu de navigateur. À rejouer sur `main` à 360 × 640 · env: Desktop · modèle: Sonnet, effort: low
- [ ] **Textes à trancher avant publication** (aussi dans `docs/patient/VALIDATION.md`, bloc P19) : `src/content/tabac/outils.ts`, le principe, la proposition et la consigne de la fiche de `outil-pensees-pieges`, marqués « à revalider (Thibault) ».
- [ ] **Code, mineurs de S1 à S3** :
  - `src/patient/pensees/pensees.ts:57` : `listeDeTextes` dédoublonne avant le `trim()` appliqué à `libres` ; deux pensées écrites qui ne diffèrent que par des espaces de bord donneraient deux entrées de même clé. Inoffensif en usage normal (`ajouterPenseeLibre` fait déjà le `trim`).
  - `src/patient/pensees/ecrans.tsx:271` : la clé de carte `pensee\nreponse` entrerait en collision si une pensée écrite avait exactement le texte d'une pensée de la liste, avec la même réponse. Cas très marginal.
  - `src/patient/pensees/MesPenseesPieges.tsx:~157` : « Modifier » et « Ajouter une pensée » font la même action (`choisir`) ; à distinguer ou à fusionner si le téléphone le justifie (jugement dans `docs/patient/VALIDATION.md`, bloc P19).
  - `src/patient/pensees/ecrans.tsx:~188` : choisir une réponse proposée vide le champ libre (`value={choisie ? '' : reponse}`), si bien que taper ensuite remplace la proposition. Cohérent avec « une seule réponse » ; à confirmer au téléphone (jugement dans `docs/patient/VALIDATION.md`, bloc P19).
  - `src/patient/situations/PatientSituations.tsx:~156` : `OUTIL_PENSEES_PIEGES` est défini dans `exerciceEnvie.ts`, puis ré-exporté ici ; `OUTIL_MES_RAISONS` est dupliqué (constante privée dans `exerciceEnvie.ts`, et ici). Une source unique suffirait.
  - `src/patient/outils/exerciceEnvie.ts` : la pastille « Mes réponses » porte l'id de l'outil (`outil-pensees-pieges`) ; le couplage id / libellé est implicite, à garder en tête si l'on ajoute un autre point d'entrée en lecture.
  - `src/patient/passeEnsembleP19.test.ts:281` : la regex du texte « Tout effacer » est couplée à l'apostrophe droite du JSX ; fragile si le texte passe en typographique (dette mineure).

## Plan P22 (S1 à S10, 2026-12-22) — 0 bloquant de revue, backlog versé · jugements et textes à relire : `docs/patient/VALIDATION.md`, bloc « P22 »

Relevé des bilans, des revues (`plans/P22/S<k>.revue.md`) et de la passe d'ensemble de S9. Aucun bloquant.

- [ ] **Vus par la passe de S9, non corrigés** : à 320 px, sur « Ajuster mon patch », « + ½ » passe à la ligne (`src/components/TitrationPatch`, partagé) ; la bulle de Mon parcours coupe avant le deux-points (« effacer / : la roue », espace ordinaire au lieu d'insécable, `ouverture/bulles.ts`) ; la bienvenue défile à 320 × 640 (681 px, « Suivant » reste visible) ; dans les questionnaires, la légende de la première question chevauche le bord haut de sa carte · modèle: Sonnet, effort: low
- [ ] **N1 non joué** : « réduire les animations » (non émulable), vrai téléphone, carte « Choisir un compagnon » en tête d'Aujourd'hui avec la bulle encore ouverte · env: Desktop ou téléphone · modèle: Sonnet, effort: low
- [ ] **Sans source dans le dépôt** : fiches `fiche-situations` et `fiche-confiance` (donc sans ligne « D'après ») ; phrases ajoutées sur les médicaments et le vapotage (décision seule) ; délais d'effet du module 3 de la consultation, contredits par L2-Q3 ; six fiches du 2026-12-22 : quatre formules sur l'avis de Thibault (geste du spray, « à tout moment », vapoteuse moins nocive pendant la grossesse, « le tabac du joint compte aussi »). `fiche-envies-soir` garde « monte, culmine puis retombe d'elle-même » · modèle: Sonnet, effort: medium
- [ ] **Documents** : `docs/patient/premier-lancement.md` (« En trois lignes », « En attente », §F, §G.1) décrit encore la présentation à six écrans ; `L3-tenir-ajouts.md` §O porte l'ancienne phrase de « Très mal » ; `fiches-a-relire-2026-12.md` : la fiche 4 et l'arbitrage 1 omettent la source `2026-12-13-sources-documentaires-comprendre-suite.md:42`, et la durée d'une pastille (l. 119) est à rapprocher de `contenu-modules-tabac.md:148` (2 à 3 min) ; des blocs anciens de `VALIDATION.md` (P12, P16, P18) demandent de juger des écrans que P22 a remplacés · modèle: Sonnet, effort: low
- [ ] **Textes à arbitrer** : écrans B3 et C5 des dossiers à cinq phrases (règle : trois au plus) ; `dominantesHorn` peut citer une dimension à 4 sur 15 (seuil clinique) ; la phrase « rien ne ressort » est approximative quand les réponses au CDS diffèrent mais restent toutes basses ; les « HAS, 2014 » des fiches (page « Sources ») sont déduites du tableau §I de `L2-agir.md`, qui ne nomme aucune fiche · modèle: Opus, effort: low
- [ ] **Restes de code** : images `p-espaces.webp` et `p-tel.webp` (et leurs lignes d'`images/adresse.ts`) sans usage ; `profil/MessageAide.tsx`, commentaire « sans référence » périmé ; `navigation.ts`, commentaire « au-delà des cinq écrans » ; `defis/Defis.tsx`, commentaire « sous la pierre « À essayer » » ; `substituts/titrationPatient.ts`, `Geste[]` pourrait être un compteur ; `Protocole.tsx`, style en ligne sur le rappel ; remise à zéro de `seanceRespirer` répartie entre `ouvrirOutil`, `sortir` et `onChanger` ; banc d'essai des clics recopié dans `Protocole.test.ts`, `renduOutils.test.tsx` et `passeEnsembleP22.test.ts` (troisième copie : à factoriser) · modèle: Sonnet, effort: low
- [ ] **Comportements relevés en revue** : une carte « Voir le reste » remontée en tête se remonte et perd la saisie en cours (`Aujourdhui.tsx`) ; le point du jour perd l'aide dans un cas rare de stockage refusé (`PointDuJour.tsx`) ; l'état d'une carte repliée est perdu au retour d'un sous-écran ; « Compris » retire le bouton qui a le focus sans le replacer ; une bulle montée avec son `role="status"` peut ne pas être annoncée ; `bulles.test.ts` ne teste pas le câblage du clic ; le détail de compagnon à choisir est caché dans la carte repliée, sans signal sur son titre (`MonParcours.tsx`) ; le cas « 7 » de `passeEnsembleP22.test.ts` dépend du balisage des cartes repliées · modèle: Sonnet, effort: low

## Plan P23 (S1 à S12, 2026-12-23) — 0 bloquant de revue, backlog versé · jugements : `docs/patient/VALIDATION.md`, bloc « P23 »

Relevé des bilans, des revues (`plans/P23/S<k>.revue.md`) et de la passe d'ensemble de S12. Aucun bloquant.

- [ ] **Vus par la passe de S12, non corrigés** : la date du jour choisie sur la carte « Je prépare un arrêt » de l'accueil ne fait apparaître « J'arrête aujourd'hui » qu'à l'arrivée suivante sur l'accueil (carte du moment figée à l'arrivée, `espaces/Aujourdhui.tsx`) ; à 360 px, le « ? » de « Quelle nouvelle date choisissez-vous ? » passe seul à la ligne (espace insécable manquant) ; à 320 × 568 à l'envie, « Pause » et « Arrêter » sont sous le pli et le titre est tronqué (à 360 × 640, tout est visible) · modèle: Sonnet, effort: low
- [ ] **Envie et « Bouger »** : à 360 × 640, « Pause » passe sous le pied de page ; marge négative et sélecteur interne dans la règle pour écran court (`situations/PatientSituations.module.css`) ; `FenetreGeste` (`situations/AidesEnvie.tsx`) recopie la fenêtre des pensées ; un test de `renduOutils` cherche une chaîne dans le source · modèle: Sonnet, effort: low
- [ ] **Vapoteuse et « Les cinq formes »** : le geste de la vapoteuse n'a plus d'écran (`substituts/PatientSubstituts.tsx`, jugement au bloc P23) ; « ‹ Comprendre » depuis son dossier ramène au sommaire et non aux cinq formes (`PatientApp.tsx`) ; « Les cinq formes » écrit en dur en deux endroits de `PatientSubstituts.tsx` ; dans le bloc du patch d'un enfant, « 15 » n'est pas un lien d'appel (`content/tabac/modulation.ts`) ; style en ligne recopié (`substituts/Protocole.tsx`, `STYLE_NUMERO`) · modèle: Sonnet, effort: low
- [ ] **Sources** : « Tableau de garanties C2S » affiché comme un titre alors que l'intitulé exact n'est pas relevé ; « Dosage patch » et l'entretien sur l'avis SFT sont des extraits, à ouvrir avant la relecture médicale ; date et année en double (`sources/sources.ts`) ; `sources.test.ts` vérifie titre et site, pas la date ; les titres anglais de `PageSources.tsx` n'ont pas `lang="en"` · modèle: Sonnet, effort: low
- [ ] **Textes à arbitrer** : « À propos » dit encore « pour qui veut arrêter de fumer ou fumer moins » (`compagnon/aPropos.ts`) alors que le premier écran accueille aussi qui hésite ; `docs/patient/L3-tenir-ajouts.md` §R dit encore « Inchangé » pour le repère des 20 minutes · modèle: Sonnet, effort: low
- [ ] **Reprise et cigarette notée** : `objectif/Reprise.tsx` reçoit `modifier` et non `ecrire` (un refus d'écriture ne se dit pas) ; « Envie » → « Pas cette fois » → noter, depuis l'écran « Noter », ramène au premier écran « Noter » vide sans accusé, risque de noter deux fois (`PatientApp.tsx`, antérieur à P23) ; `carnet/FormulaireCigarette.tsx`, champ « autre chose » sans longueur maximale · modèle: Sonnet, effort: low
- [ ] **Restes de code** : `espaces/carteDuMoment.ts` : `premierGesteFait` ignore les pas faits quand l'objectif est nul, et `joursDEcart` recopie `dernierEcartNote` ; `ouverture/etat.ts`, préfixe `etp.tabac.` recopié ; `espaces/renduAujourdhui.test.tsx`, DOM écrit à la main, à factoriser au second usage ; `carnet/outilDuMoment.ts`, littéraux `'alcool'` / `'outil-si-alors'` ; `objectif/Frise.tsx`, ternaire imbriqué ; `ouverture/rendu.test.tsx`, assertion redondante · modèle: Sonnet, effort: low
- [ ] **Passe P23, revue de S12** : le banc de clics, `elements`, `lu`, le faux `localStorage` et le rendu de l'app de `passeEnsembleP23.test.ts` recopient ceux de `passeEnsembleP22.test.ts`, à sortir dans un module de test commun ; le cas « donnée d'avant P23 » ne joue ni effet ni clic et ne vérifie pas `depart` ni `journeesSansTabac` à l'écran ; le point 10 dit « app seule » sans assertion sur la consultation · modèle: Sonnet, effort: low
- [ ] **Titre de question du questionnaire** : il dépasse davantage de son cadre depuis S4 (même défaut que la légende notée à P22), feuille de style hors de la zone de la session · modèle: Sonnet, effort: low

## Revue du plan P21 (clos 2026-12-20) — 0 bloquant, backlog versé · jugements à rendre au téléphone : `docs/patient/VALIDATION.md`, bloc P21

Relevé des revues de S1 à S4 (`plans/P21/S<k>.revue.md`). Aucun bloquant. Le N1 de S2, S3 et S4 a été joué au navigateur à 360 × 640 ; les jugements restants sont au téléphone.

- [ ] **Découpe de la question d'envie** (`src/patient/envie/EcranEnvie.tsx:34`) : `decouperQuestion` (regex) reconstruit à chaque rendu une coupure que la constante `QUESTION_ECHELLE` pourrait porter directement, avec le suffixe séparé ; dette mineure · modèle: Sonnet, effort: low
- [ ] **Styles des gestes discrets** (`src/patient/envie/envie.module.css`) : `.penseeNotee` et `.noterPensee` dupliquent en partie des styles existants ; à factoriser au troisième usage · modèle: Sonnet, effort: low
- [ ] **Effet de bord dans `modifierEtCopier`** (`src/patient/carnet/entreesCarnet.ts`) : la fonction écrit dans l'outil et renvoie des entrées ; acceptable depuis un gestionnaire d'événement, fragile si elle est un jour appelée dans un updater React · modèle: Sonnet, effort: low
- [ ] **Banc d'essai de la passe P21** (`src/patient/passeEnsembleP21.test.ts:49-110`) : mock de React, `monter` et `elements` reprennent le principe d'`envie/rendu.test.ts` ; à factoriser dans un utilitaire de test partagé si un troisième fichier en a besoin · modèle: Sonnet, effort: low
