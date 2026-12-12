# Revue au navigateur des écrans d'outils — app patient (2026-12-12)

**Décompte** : 43 défauts (D1 à D45, D21 et D33 non attribués) — 1 bloquant, 24 gênants, 18 mineurs. Le bloquant : la Respiration ne peut jamais être comptée comme terminée (D24).
**Méthode** : jouée au navigateur in-app (serveur `etp-dev`, `/patient/`), 360 × 740 puis 412 × 915 ; mesures relevées par lecture de la page (tailles, positions, contrastes calculés sRGB depuis les valeurs oklch, contours de focus). Aucun fichier sous `src/` touché ; la copie de travail ne diffère pas de `main` sous `src/` (`git diff main -- src/` vide au premier geste). **Liste à départager par la maquette S7 : la revue relève et propose, elle ne choisit pas.**
**Forme d'un défaut** : écran · geste joué · constat · mesure · critère · gravité · piste (une ligne, non tranchée). Gravités : `bloquant` (une action prévue est impossible), `gênant` (on y arrive mais en trébuchant, ou avec un risque réel), `mineur`.

## 1. Ce qui a été joué, et ce qui ne l'a pas été

Joué à 360 px (hauteur 740) sauf mention :

- **La racine de Mes outils** (liste des 20 situations, bloc « Pour vous » — obtenu en écrivant trois réponses du test Horn dans le stockage, la question posée en bas de l'écran ne lui menant pas —, « Mes motivations », curseur d'envie) ; **l'écran d'une situation** (Envie irrépressible, Stress, Café-clope, En société, Plaisir / récompense, Ennui) ; **« Mes motivations »** ; **le parcours d'une envie** deux fois depuis le raccourci d'Aujourd'hui (curseur avant, outil, curseur après, question, « Ce que j'ai remarqué », « Garder » / « Pas maintenant »).
- **Les quatorze outils de `OUTILS`**, chacun ouvert et mené jusqu'à « J'ai terminé » (compté dans `etp.patient.progression`, vérifié) sauf mention :

| # | Outil | Joué |
| --- | --- | --- |
| 1 | Laisser passer la vague — les 4D | joué jusqu'à la fin du minuteur (« La vague est passée. »), fiche « Ma carte anti-envie » ouverte et fermée, « J'ai terminé » |
| 2 | Mes plans « SI… ALORS… » | joué (un plan ajouté et retiré de la vue), « J'ai terminé » |
| 3 | Bouger 10 minutes | démarré, pause, arrêt, « J'ai terminé » ; **minuteur de 10 min non attendu jusqu'à son terme** |
| 4 | Respirer pour redescendre | joué jusqu'à « Bien joué. » (2 min) ; **« J'ai terminé » impossible à atteindre** (D24) |
| 5 | Surfer sur l'envie | joué (mot nommé « tension », minuteur démarré) ; **minuteur de 3 min non attendu jusqu'au terme**, « J'ai terminé » |
| 6 | Faire place nette | joué (deux cases), « J'ai terminé » |
| 7 | Casser la routine | joué (une substitution écrite, une case), « J'ai terminé » |
| 8 | Occuper les mains et la bouche | joué (case, idée ajoutée), « J'ai terminé » |
| 9 | Une semaine d'observation | joué (« Ouvrir mon carnet », retour par l'historique, « Fermer », « J'ai terminé ») |
| 10 | Ma phrase de refus | joué (phrase choisie), « J'ai terminé » |
| 11 | Se récompenser — la tirelire | joué (curseurs « + »), **aucun écran de fin à jouer**, « J'ai terminé » |
| 12 | La liste anti-ennui | joué (deux cases), « J'ai terminé » |
| 13 | Si j'ai un écart — le plan de secours | joué (deux étapes cochées), « J'ai terminé » |
| 14 | Traiter le manque — les substituts | **ouvert, aucun geste à jouer** : fiche de lecture sans bouton (ni « Démarrer », ni « J'ai terminé ») |

- **Console** : aucune erreur issue de l'app ; une seule erreur `404`, celle de `GET /` (l'adresse racine du serveur n'a pas de page, comme à l'inventaire du 2026-10-06). **Réseau** : 51 requêtes d'illustrations, toutes 200.
- **412 px** : aucun débordement horizontal (`scrollWidth` = 412) sur la racine et six outils ; la différence de largeur de D8 disparaît à 412.
- **Non joué** : 320 px (le volet impose 356 px minimum : l'émulation demandée à 320 a rendu 356) ; « réduire les animations » (non émulable dans le volet : règle globale lue, `src/styles/global.css:269`, et animation du cercle de respiration mesurée à 10 s en boucle) ; lecteur d'écran réel ; impression réelle (« Imprimer » non pressé) ; essai hors ligne.
- **Un rechargement de page spontané** a eu lieu une fois pendant l'essai de la tirelire (type de navigation `reload`, l'écran est revenu sur l'outil) ; non reproduit au second essai (aucun `beforeunload`). Cause non établie.
- **Stockage** : la revue a écrit dans le `localStorage` de `localhost:5184` du navigateur de test (gestes, points, motivations, réponses, clés `etp.tabac.outil-*`). Vide à l'ouverture (seule `etp.patient.version` existait). Effacé en fin de revue par « Mes données » › « Effacer toutes mes données » : 0 clé restante. (Constat annexe : cet écran dit effacer « le carnet, les outils et la récompense » alors qu'il a aussi effacé progression, motivations et réponses.)

## 2. Défauts communs à tous les outils

- **D1 · Deux boutons de retour empilés** · tout outil sauf Journal et Respiration (onze) · constat : « Retour » (barre) et « Retour aux outils » (propre à l'outil) se suivent ; le code les relie à la même sortie (`onClose` = `fermer`, `PatientSituations.tsx:274` — « Retour aux outils » lu, non cliqué) · mesure : le contenu commence à y = 148 px sur 740 (17 % de l'écran) contre 70 px sans le second bouton · critère : une sortie nommée une fois · `gênant` · piste : retirer l'un des deux, ou les distinguer par leur effet.
- **D2 · Cinq vocabulaires pour deux effets** · sorties : « Retour », « Retour aux outils », « Fermer » (Journal), « Arrêter » (minuteurs : remet à zéro sans confirmation), croix (Respiration) ; effets réels : sortir sans compter (tous) ou sortir en comptant (« J'ai terminé », seul) · mesure : « Retour » (108 × 44 px) et « J'ai terminé » (143 × 44 px) sont côte à côte, l'un compte l'outil, l'autre non, sans confirmation · critère : cohérence des boutons d'un outil à l'autre, deux sorties qui se distinguent · `gênant` · piste : un seul mot par effet ; dire ce que « J'ai terminé » fait.
- **D3 · La barre « Retour / J'ai terminé » défile avec la page** · Anti-ennui (page de 1 143 px), SI-ALORS (1 076), Tirelire (1 051), 4D après défilement · mesure : barre à y = 20 ; au défilement maximal de la 4D (243 px) elle est à y = −223 · critère : l'action principale atteignable sans retour en haut · `gênant` · piste : barre fixe en haut ou bouton « J'ai terminé » en bas de l'outil.
- **D4 · « J'ai terminé » hors envie : aucun accusé, arrivée au milieu de l'écran** · tout outil · geste : « J'ai terminé » · constat : retour à l'écran de la situation sans mot (« outil compté » n'est dit nulle part) ; le défilement n'est pas remis en haut · mesure : `scrollY` 320 (après la 4D) et 295 (après Bouger) à l'arrivée ; compteur `outils` et `outilsHorsEnvie` incrémentés en silence · critère : retour d'information, repère d'arrivée · `gênant` · piste : remettre en haut, dire « C'est noté ».
- **D5 · L'action principale tombe sous la barre d'onglets, et il faut démarrer deux fois** · écran d'une situation · mesure : sur Envie irrépressible, « Démarrer » (4D) en haut de page à y = 668 pour une barre d'onglets à y = 672 (4 px visibles sur 44) ; sur Stress, y = 764. Puis dans l'outil un second départ : 4D « J'ai une envie de fumer », Bouger « Démarrer », Respiration « Démarrer l'exercice », Surfer « Démarrer » après « Commencer ». Gestes depuis Aujourd'hui avant que le minuteur ne tourne, en pleine envie : 4D 5 (envie, curseur ou « Passer », situation, « Démarrer », « J'ai une envie de fumer »), Bouger 6 (il n'est jamais la première carte : il faut aussi toucher sa vignette), Respiration par Stress 6, Surfer 8 ; par une carte « Pour vous » : 4 (l'outil s'ouvre directement) · critère : nombre de gestes minimal avant de commencer en pleine envie · `gênant` · piste : démarrer à l'ouverture, ou fusionner les deux « Démarrer ».
- **D6 · En mode envie, les situations sont repoussées sous le pli** · racine, par le raccourci · mesure : avec une raison, le curseur et « Pour vous » (3 outils), la première situation est à y = 1 226 px et « Envie irrépressible » à 1 382 (page de 2 070 px, hauteur utile 672) ; sans « Pour vous » : 495 ; sans mode envie avec « Pour vous » : 877 · critère : première action utile dans le premier écran · `gênant` · piste : replier « Pour vous », ou monter les situations au-dessus des cartes.
- **D7 · Le premier outil d'une situation émotionnelle est un outil d'écriture** · écran d'une situation (Stress, Plaisir, Ennui, Café-clope, En société… : « Mes plans “SI… ALORS…” » est la carte dépliée par défaut) · mesure : sur Stress « Respirer pour redescendre » est en deuxième position, derrière une saisie de plans · critère : en pleine envie, l'outil qui agit tout de suite d'abord · `gênant` · piste : ordre à trancher (le tri par pilier met les transverses pertinents devant ; décision de contenu, pas de code).
- **D8 · Cartes des outils à cases : 340 px de large dans une colonne de 328** · Mains-bouche, Place nette, Routine, Anti-ennui · mesure : carte de 16 à 356 px, barre de 16 à 344, marge droite 4 px au lieu de 16 ; la ligne « Ajouter mon idée » (219 + 113 + 8) impose 340 px ; à 412 px, 380 = 380 · critère : mêmes marges que les autres écrans · `mineur` · piste : champ et bouton qui se replient.
- **D9 · Le focus se perd à chaque sortie** · fermeture de la fiche, croix de la respiration, « J'ai terminé » · mesure : `document.activeElement` = `BODY` (ou le conteneur) à chaque fois, jamais le bouton d'origine · critère : retour du focus au déclencheur · `mineur` · piste : renvoyer le focus à la carte ou au titre de l'écran d'arrivée.
- **D10 · Petits corps et titres tronqués** · SI-ALORS : pastilles à 13 px ; Refus : cinq phrases à 13 px ; Place nette : « Maison », « Voiture » à 13 px ; écran d'une situation : vignettes « Autres idées pour cette situation » à 11,5 px, titres coupés à deux lignes (« Laisser passer la… », « Traiter le manque —… », « Mes plans “SI… ») · critère : corps ≥ 14 px, titre lisible en entier · `gênant` pour les vignettes, `mineur` pour le reste · piste : liste verticale ou vignettes plus larges.
- **D11 · Contrastes sous le seuil (WCAG 1.4.3, 4,5 : 1)** · mesures : pastilles de la famille « Signes physiques du manque » (sept, de « Manque » à « Envie irrépressible ») 2,56 : 1 (texte 15 px gras sur fond ocre pâle) ; pastilles 4D « Différer » 3,28 : 1 et « Se détendre — respirez » 4,14 : 1 ; décompte de la 4D 3,28 : 1 (22,4 px, graisse 600) ; textes à opacité 0,5 : « Touchez un D pour agir… » 3,24 : 1 à 12,8 px, « Durée : 10:00 » 3,24 : 1 (Bouger), libellés de la Tirelire 3,76 : 1 et 3,47 : 1 à 12,8 px · `gênant` · piste : assombrir ces trois teintes et retirer l'opacité des petits textes. (Contraste correct partout ailleurs : respiration, surfer, journal, refus, motivations, racine hors pastilles physiques.)
- **D12 · Les numéros d'écoute ne s'appellent pas** · 4D (« En parler — Tabac Info Service 39 89. »), Plan de secours (étape 2 et encart) · mesure : 0 lien `<a>` dans chacun ; l'encart du Plan de secours coupe « 39 89 » en deux lignes (« 39 » / « 89 ») à 360 px · critère : un numéro à composer est cliquable, d'un appui ≥ 44 px · `gênant` · piste : lien `tel:` plein, sur une ligne.
- **D13 · Images** · mesure : 512 px de large chargées pour des vignettes de 36 px et un en-tête de 64 px ; `alt` = titre de l'outil, lu deux fois à côté du titre visible · `mineur` · piste : version réduite, `alt` vide.
- **D14 · Champs de saisie à 15,2 px** · Routine (trois champs), mesure : 15,2 px < 16 px (déclenche le zoom automatique de Safari iOS à la prise de focus ; **non vérifié sur iOS**, seul le calcul est constaté) · `mineur` · piste : 16 px.

## 3. Défauts par outil, dans l'ordre de `OUTILS`

**1 · 4D** (la fiche et les textes : section 4)
- **D15 · Le titre contredit la courbe et l'encart** · 4D, « J'ai une envie de fumer » · constat : « La vague est en train de redescendre » s'affiche dès 3:00, point au début de la montée ; l'encart « Différer » dit sous ce même titre « l'envie ne fait que monter avant de redescendre » · mesure : texte fixe pendant les trois minutes, quelle que soit la phase · critère : l'écran dit ce que la courbe montre · `gênant` · piste : titre qui suit la phase.
- **D16 · La fin du décompte affirme ce que la carte ne promet pas** · mesure : le minuteur compte 3:00 puis « La vague est passée. », alors que l'écran d'ouverture dit « Ça dure en général 3 à 5 minutes » · critère : cohérence des deux textes · `gênant` · piste : durée ou formule.
- **D17 · Fin du décompte silencieuse** · mesure : « La vague est passée. » est un paragraphe sans `role="status"`, aucune annonce ; le bouton « Pause » qui avait le focus disparaît · `mineur` (voir D9).
- **D18 · Fiche : « Imprimer » et « Fermer » hors de la carte, sur le texte de la page** · mesure : la carte s'arrête à y ≈ 573, les boutons sont à y = 590–634, posés sur le texte assombri de la page (« En parler — [Imprimer] Service 39 89. ») · critère : actions dans la carte ou sur un fond propre · `gênant` · piste : pied de carte fixe.
- **D19 · Fiche : textes de consultation dans l'app patient** · mesure : « Fiche générée en consultation — rien n'est enregistré. » ; QR « Retrouvez l'application et ses outils chez vous — scannez ce code. » affiché à quelqu'un qui est déjà dans l'application · `gênant` · piste : textes de la fiche selon le contexte (texte et QR à retirer ou changer en app patient).
- **D20 · Fiche : étape 3 « Pendant ce temps : » suspendue** · la liste des parades est un bloc à part (« Mes parades — cochez vos préférées ») · `mineur`.

**2 · SI-ALORS**
- **D31 · « Ajouter ce plan » désactivé mais d'aspect actif** · geste : choisir une parade sans choisir le « SI » · mesure : `disabled` = vrai, fond plein et opacité 1 comme actif, aucun message · critère : état désactivé visible et expliqué · `gênant` · piste : style désactivé et phrase « Choisissez d'abord une situation ».
- **D32 · Le « SI » n'est pas prérempli par la situation, et le plan ajouté tombe sous le pli** · mesure : aucune pastille choisie à l'ouverture depuis « Envie irrépressible » ; après l'ajout, les choix sont vidés et la ligne du plan apparaît à y ≈ 630–690 pour une barre d'onglets à 672 · `mineur`.

**3 · Bouger**
- **D22 · La consigne n'est visible qu'après le second « Démarrer »** · constat : l'outil ouvert montre le principe, « Durée : 10:00 » et « Démarrer » ; « Marchez d'un bon pas… » n'apparaît qu'au départ du minuteur, alors que la carte d'avant l'avait sous « Comment faire » · critère : savoir quoi faire avant de lancer · `gênant` · piste : afficher la consigne dès l'ouverture.
- **D23 · « Arrêter » remet à zéro sans confirmation** (Bouger, Surfer, 4D) · mesure : 10:00 → 9:56 → « Arrêter » → retour à « Démarrer 10:00 » · `mineur`.

**4 · Respiration**
- **D24 · « J'ai terminé » est inaccessible après l'exercice** · geste : exercice mené au bout (2:00, « Bien joué. », « Recommencer ») · constat : l'outil est une feuille plein écran au-dessus de la barre ; la seule sortie est la croix (ou Échap), qui équivaut à « Retour » : l'exercice n'est **jamais compté** · mesure : `etp.patient.progression.outils` ne contient pas `outil-respiration` après l'exercice complet (les douze autres outils jouables y sont) ; en mode envie, la sortie par la croix mène bien à la fin d'envie, mais compte en « retour » · critère : la sortie qui compte doit exister sur chaque outil · `bloquant` (l'action prévue par S11 est impossible sur cet outil ; l'outil reste utilisable) · piste : bouton de fin dans la feuille, ou fin automatique.
- **D25 · Le mode proposé n'est pas celui des textes** · mesure : à l'ouverture, « Cohérence cardiaque — 5 s / 5 s » est choisi ; la fiche, la consigne et le plan « je respire (4-7-8) » parlent de 4-7-8 · critère : le texte annonce ce que l'outil fait · `gênant` · piste : mode par défaut ou textes.
- RAS en dehors de cela : focus piégé dans la feuille (Tab ×2 depuis le dernier bouton → retour au premier), Échap ferme, annonces `aria-live="polite"` (« Inspirez… »), contrastes et contours conformes, cibles ≥ 44 px.

**5 · Surfer**
- **D26 · Quatre gestes avant le minuteur, et un écran sans titre d'outil ni sortie propre** · mesure : « Démarrer » (situation), mot (« tension »), « Commencer », « Démarrer » ; l'écran « nommer d'abord » n'a pas « Retour aux outils » (seule la barre) · déjà soumis au N2 de P7/S11 (« Acceptable ? ») · `mineur` · piste : lancer le minuteur à « Commencer ».
- RAS : l'invite « Je ressens une envie… » est un `role="status"`, le mot reste affiché au-dessus du minuteur.

**6 · Place nette** — RAS hors D8 et D10 (cinq cases de 44 × 44 px, contrastes corrects).

**7 · Routine**
- **D28 · Les suggestions sont des valeurs pré-écrites, coupées dans le champ** · mesure : trois champs de 239 px (texte à 15,2 px) ; deux sur trois débordent (« Se lever de table aussitôt (dents, vaisselle, 5 min dehors) », « Dans un lieu où on ne peut pas fumer ») ; la personne édite une phrase qu'elle ne voit pas en entier · `gênant` · piste : suggestions en texte lisible sous le champ, champ vide.

**8 · Mains-bouche**
- **D27 · L'idée ajoutée apparaît sous le pli, et le champ d'ajout passe sous la barre d'onglets** · mesure : après « Ajouter », la ligne « Cure-dent » est en dessous des quatre cases (sans case propre, avec une croix « Retirer ») ; le champ est à y = 673 (barre à 672) ; page de 813 px · `gênant` · piste : ajouter au-dessus du champ et le garder visible.

**9 · Journal**
- **D29 · « Ouvrir mon carnet » arrive en haut de Mon parcours, le carnet est à 850 px** · geste : « Ouvrir mon carnet » · mesure : `scrollY` = 0 sur l'autre onglet ; « Noter une cigarette » est à y = 924 ; le retour à l'outil passe par le bouton « précédent » du navigateur (qui fonctionne) · critère : arriver où l'on va · `gênant` · piste : faire défiler jusqu'au carnet.
- **D30 · Une troisième sortie, « Fermer »** · mesure : ne compte pas (vérifié : compteur inchangé), comme « Retour » ; pas de « Retour aux outils » · `mineur` (voir D2).

**10 · Refus** — RAS hors D10 (cinq phrases de 13 px) : une phrase choisie est recopiée dans le champ et « Phrase retenue : … » s'affiche sous la carte, hors du premier écran (y > 672 à 360 × 740).

**11 · Tirelire**
- **D34 · Des chiffres inventés présentés comme les siens** · constat : à l'ouverture, 10 cigarettes par jour et 12,00 € le paquet sont déjà inscrits, et « Par jour 6,00 € · Par semaine 42,00 € · Par mois 180 € · Par an 2 190 € » s'affichent avant toute saisie · critère : un résultat chiffré ne doit pas sortir de valeurs que la personne n'a pas données · `gênant` · piste : champs vides, ou reprise des chiffres de Mon parcours.
- **D35 · Le « + » des cigarettes ajoute une demi-cigarette** · mesure : 10 → 10,5 → 11 (deux appuis par cigarette) · `mineur`.
- **D36 · Quatre cases de résultat en 2 + 1 + 1** · à 360 px « Par mois » est seul sur la deuxième rangée, « Par an » dessous · `mineur`.

**12 · Anti-ennui**
- **D37 · Le compteur « 2 / 10 choisis » défile hors de l'écran avec la liste (10 cases de 58 px)** · mesure : champ d'ajout à y = 1 003 · `mineur` (voir D3).

**13 · Plan de secours**
- **D38 · « Mes raisons : Notez vos raisons dans « Mes motivations ». » n'est ni un lien ni un bouton** · mesure : 0 élément actionnable dans l'encart ; ce renvoi sort de l'outil sans moyen d'y aller (voir D12 pour le numéro) · `gênant` · piste : bouton vers Mes motivations.

**14 · Substituts**
- **D39 · Impasse : texte sans suite** · constat : fiche de lecture, pas de « Démarrer », pas de renvoi vers le guide des substituts (le `renvoi` des données n'est pas affiché dans l'app patient) ; « Retour » et « Autre situation » portent la même flèche gauche · `mineur` · piste : lien vers le guide dans Comprendre.

**Racine, curseur d'envie, parcours d'une envie, Mes motivations**
- **D40 · Le curseur d'envie est plus court que son échelle** · mesure : piste de 231 px (x 37–268) sous une échelle « 0 · … 10 · … » qui va de 37 à 323 px · `mineur`. (Points positifs mesurés : curseur sans valeur lu « pas encore réglé », contour de focus présent.)
- **D41 · « Mes motivations » : deux curseurs aux couleurs natives du navigateur, « À régler » avec le pouce au milieu** · mesure : curseurs de 191 × 44 px au bleu vif par défaut, piste remplie jusqu'à 5 alors que `aria-valuetext` = « pas encore réglé » et l'étiquette « À régler » ; le curseur d'envie de l'écran voisin garde l'aspect de l'app · critère : un état « non réglé » qui ne ressemble pas à un réglage · `gênant` · piste : style du curseur d'envie.
- **D42 · Consigne du test Horn reprise du papier** · racine, question en bas : « Entourez le chiffre correspondant : 5 = toujours · 4 = souvent… » au-dessus de cinq boutons radio libellés en mots · confirme la ligne du backlog P3 · `gênant` · piste : consigne dite pour l'écran.
- **D43 · Après la question posée, l'accusé « Merci, c'est noté. » est en bas de page (y ≈ 1 180)** et la liste « Pour vous » ne change pas (la question servie, celle de la détente, n'a aucun outil lié : la limite notée en P3/S4 n'a pas pu être reproduite par l'interface) · `mineur`.
- **D44 · « Ce que j'ai remarqué » : les trois amorces ne donnent pas le focus au champ** · mesure : `activeElement` = `BODY` après le geste, le clavier du téléphone ne s'ouvre pas ; champ à 16 px · `mineur`.
- **D45 · Mes motivations : marges de 24 px (16 ailleurs), raison ajoutée affichée en champ avec croix et non en carte cochable, « Une autre raison » coupé à 360 px** · `mineur`.
- Parcours d'une envie, mesuré (7 → 3, « Oui » ; puis « Pas cette fois ») : l'outil est compté dans les deux cas ; l'« envie traversée » seulement après « Oui » (1 → 2) ; `outilsHorsEnvie` ne bouge pas ; retour en haut d'Aujourd'hui. Entre la sortie d'un outil et le second curseur, l'écran « Et maintenant ? » n'affiche que le curseur sur un écran vide aux trois quarts (aucun rappel de ce qui vient d'être fait) · RAS fonctionnel.

## 4. Le « 4D » — textes affichés, mot pour mot

**Carte de la situation (Envie irrépressible)** : titre « Laisser passer la vague — les 4D » · « Recommandé par les experts en tabacologie » · « Une envie de fumer est une vague de 3 à 5 minutes : elle redescend toujours, qu'on fume ou non. Les 4D — Différer, Détourner l'attention, se Détendre, boire De l'eau — aident à tenir pendant le pic. » · « COMMENT FAIRE » · « Quand l'envie arrive, ne luttez pas de front : regardez l'heure, et tenez quelques minutes avec un des 4D. Chronométrez si besoin : vous constaterez que l'envie passe réellement. » · bouton « Démarrer ».

**Outil, avant** : « Retour » · « J'ai terminé » · « Retour aux outils » · « L'envie de fumer est une vague : elle monte, puis redescend d'elle-même — même sans cigarette. Les 4D aident à tenir pendant ce temps. » · « Une envie arrive ? » · « J'ai une envie de fumer » · « Ça dure en général 3 à 5 minutes » · « Préparer ma carte » · « En parler — Tabac Info Service 39 89. »

**Outil, minuteur en cours** : « La vague est en train de redescendre » · « 3:00 » (décompte) · pastilles « Différer », « Détourner l'attention », « Se détendre — respirez », « D'eau » · « Touchez un D pour agir — il aide à tenir pendant le pic de l'envie » (puis « Touchez à nouveau le D actif pour revenir à la vague » quand un D est ouvert, « En pause. » en pause) · « Pause » / « Reprendre ».
**Encarts** :
- Différer : « Attendez encore un peu — l'envie ne fait que monter avant de redescendre. »
- Détourner l'attention : « Occupez vos mains ou votre tête quelques minutes : marchez un peu, appelez quelqu'un. »
- Se détendre — respirez : « Suivez le cercle : inspirez en le regardant grandir, expirez quand il se resserre. » puis « Inspirez 5s en le regardant grandir, expirez 5s »
- D'eau : « Buvez un verre d'eau, lentement, en petites gorgées. »

**Fin du décompte** : « La vague est passée. » · « Elle reviendra peut-être, un peu plus tard ou plus faible. À chaque fois, elle redescend. » · « Recommencer ».

**Fiche imprimée « Ma carte anti-envie »** : « PROGRAMME ETP · SEVRAGE TABAGIQUE » · « Ma carte anti-envie » · date du jour (« 12 décembre 2026 ») · « LA BOUCLE DE L'ENVIE » : « 1 L'envie monte » · « 2 Elle retombe seule — 3 à 5 minutes » · « 3 Pendant ce temps : » · « MES PARADES — COCHEZ VOS PRÉFÉRÉES » : « Différer — Attendez encore un peu, l’envie va redescendre. » · « Détourner l'attention — Occupez vos mains ou votre tête quelques minutes. » · « Se détendre — respirez — Respirez calmement, en suivant le cercle. » · « D'eau — Buvez un verre d’eau, lentement. » · « En parler — Tabac Info Service 39 89 » · « C'est la fumée qui rend malade. C'est le manque qui fait fumer. Et le manque, ça se traite. » · « Retrouvez l'application et ses outils chez vous — scannez ce code. » · « Fiche générée en consultation — rien n'est enregistré. » · boutons « Imprimer », « Fermer ».

Incohérences relevées (à rapprocher des défauts) : la carte et l'outil disent « redescend toujours » / « monte, puis redescend » alors que le titre du minuteur dit « en train de redescendre » dès la première seconde (D15) ; l'encart « Différer » dit « ne fait que monter » (D15) ; « 3 à 5 minutes » contre un décompte de 3 (D16) ; la fiche dit « l'envie va redescendre » là où l'écran dit « ne fait que monter avant de redescendre » ; « D'eau » (pastille) contre « boire De l'eau » (carte) ; « Se détendre — respirez » pointe « le cercle » et « 5s / 5s » tandis que la carte de la Respiration dit 4-7-8 (D25).

## 5. N1 en retard rattrapés

- **P7/S11 · « N1 S11 : à faire » (`plans/P7/S11.md:228`)** :
  - raccourci avec raisons : joué, **RAS** (la raison s'affiche, « Une autre de mes raisons » fait défiler « Ma santé », « Mes proches », « Mon fils ») ; sans raison : ligne « Noter mes raisons » joué, RAS fonctionnel mais située sous les 20 situations (y = 1 162 dans une page de 1 399) ;
  - curseur vide au départ, « Passer », curseur renseigné : joués, **RAS** ; entrée par l'onglet, écran inchangé : joué, **RAS** ;
  - envie avec outil terminé et « Oui » : joué avec Bouger, **RAS** ; envie avec « J'ai terminé » et « Pas cette fois » : joué, RAS ; envie avec retour (croix de la Respiration) puis « Oui » : joué, **D24** ; l'enchaînement exact « retour puis Pas cette fois » n'a pas été joué (même chemin, `sortir`) ;
  - outil hors envie terminé : joué sur douze outils, **RAS** (D4 pour l'absence d'accusé) ; Surfer avec un mot nommé : joué, **RAS** ;
  - stockage : gestes sous la seule clé `etp.patient.progression` (plus les clés `etp.tabac.outil-*` des outils eux-mêmes), joué, **RAS** ; en consultation, Surfer : joué (`/consultation.html`, thème tabac, « Surfer sur l'envie », « Lancer l'outil »), **RAS** — minuteur seul « Surfer sur l'envie · Démarrer · Durée : 3:00 », sans écran « nommer d'abord ».
- **P3/S4 · « N1 S4 : à faire » (`plans/P3/S4.md:170`)** : Mes outils et Mes motivations joués (D40 à D45) ; Aujourd'hui et Comprendre : hors périmètre. La limite « Pour vous » non rafraîchi à l'instant de la réponse : **non reproduite** (la question servie n'a pas d'outil lié, D43).
- **P1/S2 (`plans/P1/S2.md:116`)** : PageDown sur la feuille de la Respiration : **non mesurable** ici (à 360 × 400, la feuille défile de 40 px, la touche synthétique ne la fait pas défiler, `scrollTop` = 0 comme la page nue) ; focus après fermeture : constaté, retombe sur `BODY` (D9).
- **P1/S3 (`plans/P1/S3.md:155`)** : annonces par un lecteur d'écran réel : **non mesurable** ; contour de focus du curseur d'envie : joué, présent (audit de la racine : aucun contrôle sans contour).
- **VALIDATION.md, bloc P2 (« N1 non fait »)** : parcours de P2/S2 (Aujourd'hui, Comprendre, Mon parcours) hors périmètre ; **320 px non jouable** (volet à 356 px minimum) ; `consultation.html` ouvert (thème tabac, Stratégies & outils, Surfer) ; bloc QR de consultation non rejoué.
- **backlog-revues.md** : « Texte de la consigne du Horn (« Entourez le chiffre… ») » (P3) : **constaté à l'écran, D42** ; « PatientCarnet : état muet quand la synthèse est nulle avec des entrées (à confirmer au N1) » et « Annonce.tsx : classe `annonce` posée deux fois (à voir au N1) » (P7) : hors écrans d'outils (Mon parcours, Aujourd'hui), **non joués**.

## 6. Ce que la revue ne peut pas dire

- Si les écrans sont beaux, sobres ou trop chargés : jugement de Thibault, via la maquette S7.
- Le ressenti en pleine envie : mains moites, une main seule, lumière du jour, attention entamée. Les nombres de gestes (D5) et les cibles (toutes ≥ 44 px, relevé) en sont des indices, non une mesure d'usage.
- Un lecteur d'écran réel (seuls les rôles, `aria-live` et libellés ont été lus), l'impression de la fiche, le zoom iOS des champs (D14), le comportement hors ligne, la préférence « réduire les animations » (règle globale lue, non jouée).
- La fin des minuteurs de 10 min (Bouger) et 3 min (Surfer), non attendue.
- La pertinence clinique des textes (D15, D16, D25, D34 sont des incohérences relevées, pas des corrections de contenu).
