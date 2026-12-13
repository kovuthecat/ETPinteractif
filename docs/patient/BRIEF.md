# Brief — app patient sevrage tabagique

Sous-projet autonome du dépôt (décision `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`).
Elle partage avec la consultation les outils, fiches et illustrations du thème tabac
(`src/content/tabac/`) : une correction médicale se fait une seule fois pour les deux.

## À qui elle sert

Deux usages, et elle ne suppose **jamais** qu'une consultation a eu lieu :
- **prolonger une consultation** : le patient retrouve chez lui, par le QR d'une fiche ou du livret,
  ce qui a été vu ensemble ;
- **être remise à un patient jamais vu** par un autre soignant : elle doit se comprendre seule.

## Ce qu'elle fait aujourd'hui (fin du lot L4)

- Une app installable sur le téléphone (« Ajouter à l'écran d'accueil »), qui s'ouvre sans réseau
  après une première visite. Une nouvelle version s'applique au lancement suivant, jamais en cours d'usage.
- Quatre espaces : **Aujourd'hui** (raccourcis envie, cigarette notée, la carte du compagnon, une
  question à la fois) · **Comprendre** (les substituts, le protocole « Bien utiliser mes substituts »,
  toutes les fiches du compagnon) · **Mes outils** (les situations et leurs outils, « Mes motivations »,
  un bloc « Pour vous ») · **Mon parcours** (le carnet, « Mon profil », « Mes données », « À propos »).
- **Le protocole « Bien utiliser mes substituts »** (L2), six écrans dans Comprendre : pourquoi
  associer deux formes ; reconnaître un manque ou un excès de nicotine (les listes de la HAS, jamais un
  signe seul comme preuve) ; ajuster ; ce qui se passe dans la durée (une cigarette, la durée, diminuer,
  reprendre) ; les limites (quand demander conseil, médicaments dont l'effet change à l'arrêt, signes
  d'alerte) ; les idées fausses.
- **Ajuster son patch** : l'écran montre un patch entier et quatre boutons (+ ¼, + ½, − ¼, − ½) ;
  cocher « l'envie persiste » ou « signes d'excès » dit dans quel sens aller. L'app ne retient rien
  de ce réglage. L'ajustement par quart ou demi-patch est contraire aux notices (découpe hors AMM) :
  décision assumée par Thibault, rappelée dans `L2-agir.md` §H.
- **Le compagnon** : sur Aujourd'hui, une carte « À lire aujourd'hui » propose au plus trois fiches,
  outils ou dossiers, choisis par des règles (réponses de L1, confiance, heure des cigarettes notées sur
  sept jours) ; elle n'apparaît pas s'il n'y a rien à proposer et ne dit jamais pourquoi. Les sept fiches
  restent toutes lisibles dans Comprendre, pour tout le monde.
- **Quatre dossiers à lire** (L4), sous « Les dossiers » dans Comprendre. Chacun est un court récit
  illustré et animé, lu **un écran à la fois** (« Précédent » / « Suivant », le retour du téléphone
  recule d'un écran), sans vidéo ni lien externe ; avec « réduire les animations » activé sur le
  téléphone, les dessins s'arrêtent sur leur image finale, lisible. Les titres définitifs :
  - **« Pourquoi c'est si dur »** (sept écrans) : ce qu'est la dépendance et pourquoi arrêter demande plus que de la volonté ;
  - **« Nicotine et fumée »** (huit écrans) : ce que fait la nicotine, ce que fait la fumée, et pourquoi
    un substitut aide à calmer l'envie sans la supprimer ; un lien vers les ressources de sécurité au bon
    écran ;
  - **« Ce que l'arrêt répare »** (cinq écrans) : les risques et les bénéfices dits sans menace
    ni pronostic personnel (l'écran « Sur 100 personnes » et l'écran sur la diminution ne sont pas dans
    l'app : voir « Points ouverts » en fin de document) ; pour qui a arrêté, un bouton « Mes repères » ouvre la frise de Mon parcours ;
  - **« Un écart, et après ? »** (sept écrans, huit pour qui diminue, qui commence par « Si vous
    diminuez ») : une cigarette après l'arrêt n'est ni un échec ni un retour à zéro. Le dossier ne lit
    ni le carnet ni la date d'arrêt.
- **Un quiz, si l'on veut** : à la fin de chaque dossier, « Un quiz, si vous voulez » (ou « Plus tard »).
  Une question par écran ; un choix qui n'est pas le bon se grise et dit pourquoi, on peut en prendre un
  autre ; le bon choix ouvre « Question suivante » ou « Terminer ». **Aucune note, aucun total, aucun
  « bravo » ni « faux »** : le quiz aide à retenir, il ne juge pas.
- **Ce que l'app retient d'un dossier** : seulement qu'il a été lu jusqu'au dernier écran, et le jour de la
  première lecture. Le mot « Lu » s'affiche discrètement sous sa tuile ; ni compteur, ni coche de
  progression, ni point. Les réponses du quiz ne sont jamais gardées. Ces marques partent dans la
  sauvegarde de « Mes données », sont remplacées par une restauration et disparaissent avec « Tout effacer ».
- **Dossiers mis en avant** : dans Comprendre, un bloc « Pour vous » en tête (les dossiers seuls, sans
  phrase) ; sur Aujourd'hui, la carte « À lire aujourd'hui » peut porter un dossier, marqué « Dossier ».
  Règle : l'app ne dit **jamais pourquoi** un dossier est proposé, et **rien n'est retiré** — les quatre
  tuiles restent toutes dans Comprendre. Un dossier lu jusqu'au bout quitte le bloc et la carte, et reste
  parmi les tuiles. Mon profil ne mentionne pas les dossiers (il ne propose que des outils).
- **Les outils, refaits pour le téléphone** : les outils de Mes outils s'ouvrent dans un cadre commun,
  une barre haute (« ‹ Retour » et le titre) et un pied fixe « ✓ J'ai terminé » (« L'outil compte dans Mon
  parcours »), saisie au pouce et champs lisibles sans zoom. En consultation, les mêmes outils s'affichent
  comme avant. Une réserve : le temps de **Respirer** ne compte pas encore comme un outil terminé (voir
  « Points ouverts » en fin de document).
- **Le « 4D » corrigé** : il ouvre sur l'exercice, dit « L'exercice dure 3 minutes. », et ne donne plus
  aucune durée de l'envie elle-même (le texte validé de L4 ; la carte à imprimer est corrigée de même).
- **À propos** : trois phrases, repliées en bas de Mon parcours. L'app s'y dit d'information et
  d'éducation, sans essai à son appui, et dit que rien ne quitte le téléphone.
- **Se comprendre** : trois questionnaires (dépendance CDS-12, raisons de fumer de Horn, motivation Q-MAT),
  que l'on peut passer **en entier** depuis « Mon profil » ou dont on répond aux questions **une à une**,
  là où elles tombent à propos (Aujourd'hui, Mes outils, Comprendre, Mes motivations). Une réponse vaut
  une réponse, d'où qu'elle vienne ; une question répondue n'est jamais reposée, une question passée
  revient plus tard.
- **Mon profil** : ce que disent les réponses, en clair, et les outils qu'elles mettent en avant. Un
  score n'apparaît que pour un questionnaire passé en entier (CDS-12 : un score daté avec une phrase
  neutre ; Horn : six lignes chiffrées ; Q-MAT : les réponses une à une, jamais de total).
- **Pour vous** : en tête de Mes outils, les outils liés aux réponses de la personne. Ils sont remontés,
  jamais retirés : toutes les situations et tous leurs outils restent accessibles.
- **Mes motivations** : ses raisons d'arrêter, et deux échelles de 0 à 10 (importance, confiance) avec
  leurs questions de relance.
- Les données restent sur l'appareil ; elles portent un numéro de version, pour évoluer sans perte.
  « Mes données » permet d'enregistrer une sauvegarde dans un fichier, de la restaurer (elle
  **remplace** les données présentes, après confirmation) et de tout effacer.

## Ce qu'elle ne fait pas

- Pas d'IA conversationnelle (reportée, `PROJECT_BRIEF.md`, Version 2) : le compagnon est scripté.
- Pas de vidéo : les dossiers sont des récits illustrés et animés intégrés, sans fichier ni lien externe.
- Pas de réseau, pas de compte, rien ne quitte l'appareil.
- Pas de balance décisionnelle (R9).
- Le profil issu des questionnaires **suggère sans jamais imposer** : rien n'est verrouillé, aucun
  parcours fermé.
- **Ce que L1 n'affiche jamais** : un palier ou une catégorie de dépendance ou de motivation, un
  pronostic (« vos chances de réussir »), un « type de fumeur », une dose ou une forme de substitut
  conseillée, une courbe de score dans le temps.
- **Ce que L2 n'affiche jamais** : une dose en mg, une dose de départ ou cible, un plafond ; un constat
  sur la personne ou son traitement (« vos envies persistent malgré le patch ») : l'app ne le connaît
  pas et ne le demande pas ; une marque de substitut ; une phrase qui dit pourquoi une fiche est
  proposée. Le compagnon ne lit du carnet que l'heure des cigarettes notées.
- **Ce que L4 n'affiche jamais** : une dose, un dosage, une marque de substitut ; un pronostic (« votre
  risque », des années de vie gagnées, un pourcentage de rechute) ; une catégorie de personne (« gros
  fumeur », « femme enceinte »…) ; la durée d'une envie ou du manque, un délai de retour des récepteurs ;
  un score ou un commentaire de quiz (note, total, « bravo », « faux ») ; une phrase qui dit pourquoi un
  dossier est proposé ; un bénéfice de santé, un pourcentage ou un jalon pour qui diminue ; un seuil de
  cigarettes ou un nombre de tentatives ; « sans danger » pour la nicotine, « le patch sature vos
  récepteurs », « apaise la dépendance » ; une photo choc ou une menace sans l'écran de ressources qui la
  suit ; une balance décisionnelle ; une étiquette sur la personne (« craqué », « rechuté », « échec »,
  « retour à zéro »). Un contrôle automatique des textes de dossiers en garde une partie
  (`src/content/tabac/dossiers/controleDossiers.ts`).
- Pas d'exercice des valeurs : reporté de L1 à L4, puis **clos** à la relecture de L4 (G1 du
  2026-12-12, `docs/patient/L4-apprendre.md` §E) — aucun effet démontré dans une app utilisée seule,
  et un signal défavorable dans l'essai sur mobile. Il n'est ni dans un dossier ni ailleurs : rien à
  jouer, rien à valider.

## Invariants (repris de `CLAUDE.md`)

- Persistance locale (`localStorage`) autorisée pour l'app patient : jamais de réseau ; prévoir
  l'effacement et le repli si le stockage est indisponible.
- Local-first / hors-ligne : pas de dépendance réseau au runtime.
- Pile runtime figée : aucune dépendance runtime ajoutée (`qrcode` est une devDependency d'outillage,
  utilisée par un seul script).
- Exactitude médicale : contenu sourcé ; en cas de doute, signaler plutôt qu'inventer.
- Le bundle patient n'importe aucun module de consultation.

## Où elle vit

- **Adresse de test** : `https://etp-interactif.vercel.app/patient/` (sous-chemin du déploiement de la
  consultation). L'adresse remise à de vrais patients se décidera à la diffusion.
- **Nom provisoire** « Sans filtre » (Thibault, 2026-12-10 ; à rediscuter à la diffusion) : un seul
  fichier, `src/patient/identite.ts`.
- **QR** : image statique `public/qr/patient.png`, encodant `PATIENT_APP_URL`
  (`src/content/patientAppUrl.ts`). Si l'adresse change : `npm run qr:patient`, puis commiter l'image.

## Feuille de route

Lots L1 à L5 : voir la décision du 2026-12-09 (elle seule fait foi, rien n'est recopié ici).

Maquette de L3 « Tenir » : https://claude.ai/artifact/BXEgQR9pmaUGQdWLbGMumy · source
`design/maquettes/L3-tenir.html`. Choix de Thibault (2026-12-10), variante A partout : durée depuis
la date d'arrêt · frise des jalons dans le temps · un seul défi à la fois · après une cigarette
notée, une phrase et la fiche sur l'écart. Ces choix ont été faits avant l'exigence ci-dessous et
sont à reprendre au cadrage de L3 pour la personne qui diminue.

Maquette des écrans existants : https://claude.ai/artifact/9boePtkXVsqcud4UpEXTr6 · source
`design/maquettes/patient-existant.html`. Choix de Thibault (2026-12-10), pas encore codés :
Aujourd'hui, deux gestes côte à côte et question repliée · la question de test, une ligne repliée
qui s'ouvre au toucher · Comprendre, un sommaire à trois entrées · Mes outils, écran actuel gardé ·
Mon parcours, la tendance des sept derniers jours d'abord et « noter » en un bouton.

Maquette des états « je diminue » et « je prépare un arrêt » de L3 :
https://claude.ai/artifact/Nk64UCXBfU5vjuYhJDF7Fi · source `design/maquettes/L3-tenir-etats.html`.
Cinq planches : la carte « Où en êtes-vous ? », Mon parcours pour qui diminue, la question de la
semaine, Mon parcours pour qui prépare un arrêt (hypothèse du cadrage, point ouvert n° 2), le
changement d'objectif. Choix de Thibault (2026-12-11), variante A sur les cinq planches, sans
remarque :
1. **La carte « Où en êtes-vous ? »** : sous les deux gestes d'Aujourd'hui (envie, cigarette notée),
   trois réponses visibles, choisies d'un appui sans quitter l'écran ; on peut la passer, elle
   revient (libellé du bouton : celui du doc d'autorité, §A). Une fois l'objectif choisi, elle laisse un repère sur Aujourd'hui (pour qui diminue :
   le chiffre de la semaine et celui du départ). L'ordre des réponses suit la réponse G1 n° 9 (je
   prépare un arrêt, je diminue, j'ai arrêté), quel que soit l'ordre dessiné.
2. **Mon parcours, « je diminue »** : les deux chiffres déclarés en tête, côte à côte (par jour au
   départ, par jour cette semaine), puis une carte des journées sans tabac déclarées, avec de quoi en
   ajouter une ; la tendance des sept derniers jours du carnet vient dessous, à côté des chiffres,
   jamais leur source.
3. **La question de la semaine** : une carte sur Aujourd'hui, une fois par semaine, « combien par
   jour en ce moment ? », pré-remplie avec la dernière réponse, à valider ou à remettre à plus tard ;
   une journée sans tabac se déclare à tout moment depuis Mon parcours (hier, aujourd'hui ou un autre
   jour).
4. **Mon parcours, « je prépare un arrêt »** : la date prévue et le temps qui reste, avec de quoi la
   déplacer ; le chiffre de la semaine ; un défi de préparation à la fois, qui mène à un écran
   existant, les défis faits rappelés dessous. Précision G1 n° 2 : le chiffre hebdomadaire est
   **proposé**, activé par la personne, pas montré d'office comme sur la planche.
5. **Changer d'objectif** : un écran « Mon objectif », à un appui de Mon parcours, qui réunit les
   trois objectifs et la date (« depuis quand ? », aujourd'hui par défaut, pour « j'ai arrêté ») ; le
   retour à « je diminue » dit que rien n'est effacé et redemande aussitôt le chiffre du moment.

Maquette des huit ajouts du 2026-12-11 : https://claude.ai/artifact/1sp9AYBeUEX5mAurCVXpD8 · source
`design/maquettes/L3-tenir-ajouts.html`. Six planches : l'accueil composé, l'envie mesurée avant et
après, les victoires par familles, les niveaux et points (barème complet sous chaque variante : la
planche qui porte une décision), le point du jour, « Surfer sur l'envie » approfondi. Les mots sont
ceux de `docs/patient/L3-tenir-ajouts.md`. Choix de Thibault (2026-12-11) : planche 1, C (épinglé
depuis Mon parcours) ; planche 2, A (curseur en tête de Mes outils, retour à la fin de l'outil) ;
planche 3, B (familles en rangées dans Mon parcours, avec un badge SVG par victoire) ; planche 4, A
(cinq niveaux, les gestes qui coûtent pèsent plus), **sans limite de niveau** ; planche 5, A (ligne
repliée sur Aujourd'hui, liste des réponses dans Mon parcours) ; planche 6, A (nommer d'abord, puis le
minuteur qui reprend le mot). Les niveaux sont montrés par **un compagnon** que la personne choisit
(être vivant, plante ou forme abstraite) : il grandit du niveau 1 au niveau 5, puis chaque niveau
donne un détail à choisir ; il n'a pas de voix à lui, et en changer ne fait rien perdre. Cadré le
2026-12-12 (`docs/decisions/2026-12-12-app-patient-compagnon-qui-evolue.md`). Maquette du
compagnon : https://claude.ai/artifact/KxXin8fv2d9d2ndWMpNQTE (version republiée le 2026-12-12,
plan P9, S1-S7 : six compagnons, neuf choix, animations propres à chaque famille, la plante ondule depuis le pied de sa tige) · source
`design/maquettes/compagnon.html`. Neuf planches : le style, la croissance, un ou deux compagnons
par famille, les détails, le choix (avec « Plus tard »), sa place sur Aujourd'hui, les moments
(niveau, détail, cigarette notée), Mon parcours (changer de compagnon, chiffres masqués), tous les
détails choisis. Choix de Thibault : faits le 2026-12-12
(`docs/decisions/2026-12-12-app-patient-compagnon-choix-de-la-maquette.md`, avec les précisions pour
le code tranchées au découpage du plan P10).

Maquette des écrans d'outils refaits (plan P11) : https://claude.ai/artifact/HznfyAqkVsjyS7VKbFSjL9 ·
source `design/maquettes/outils-patient.html`. Huit planches, chacune répondant à des défauts nommés
de la revue au navigateur (`docs/patient/revue-outils-2026-12.md`, D1 à D45), avec sous chaque
variante son coût (habillage seul, apparence de l'outil dans l'app, ou variante patient du
composant) : le cadre commun d'un outil, le « 4D » avec son texte validé (L4 §C), les minuteurs
guidés (dont D24, le seul défaut bloquant), les listes à cocher, les outils où l'on écrit, la
tirelire et Mes motivations, la racine de Mes outils et l'écran d'une situation, boutons et cartes.
Choix de Thibault : faits le 2026-12-12 (arrêt de la vague 4 du plan P11) — **variante A sur les huit
planches, sans aucune remarque** (ni par planche, ni générale) ; texte copié depuis la maquette :
commit `3ff6dcf`. Chaque choix est écrit ci-dessous pour être codé tel quel, avec son **coût**, qui
dit comment le coder sans changer la consultation (`plans/P11/S9.md`, T3) : *habillage seul* → rien
hors de `src/patient/` ; *apparence de l'outil dans l'app* → une classe de portée côté patient et,
au besoin, un attribut `data-…` sur le composant partagé ; *variante patient du composant* → une prop
optionnelle du composant partagé, dont la valeur par défaut rend le HTML d'avant. Les mots
d'habillage que la planche retenue montrait comme exemples sont repris mot pour mot (choisis sans
remarque). « D<n> » renvoie aux défauts de la revue (`docs/patient/revue-outils-2026-12.md`).

1. **Le cadre commun d'un outil** (les quatorze outils ; codé par S9) — *retour en haut, « J'ai
   terminé » en pied fixe.* En haut, une barre fixe : « ‹ Retour » (sort sans compter) et le titre de
   l'outil. En bas, au-dessus de la barre d'onglets, un pied fixe : le bouton plein « ✓ J'ai
   terminé » (sort en comptant), avec dessous « L'outil compte dans Mon parcours. ». Ni la barre ni
   le pied ne défilent. Dans l'app, « Retour aux outils » et le « Fermer » du journal sont masqués :
   un seul mot par effet. Après « J'ai terminé » hors envie : arrivée **en haut** de l'écran de la
   situation, une ligne « C'est noté : « <titre de l'outil> » compte dans Mon parcours. », focus sur
   le titre de l'écran d'arrivée (de même à la sortie par « Retour »). En envie, l'enchaînement du
   parcours (curseur après l'outil) ne change pas. Règle D1, D2, D3, D4, D9, D30. *Coût : habillage
   seul (barre, pied, accusé, focus) + apparence de l'outil dans l'app (deux boutons masqués).*
   Remarque : aucune.
2. **Le « 4D »** (S9) — *un seul départ : l'outil s'ouvre sur l'exercice lancé.* Dans l'app, l'écran
   de repos est sauté : « Démarrer » sur la carte de la situation lance le décompte (l'introduction
   de la vague reste sur cette carte). Pendant l'exercice : « Laissez passer la vague », la vague, le
   décompte, « L'exercice dure 3 minutes. », les quatre D en quatre grands boutons (deux sur deux),
   « Touchez un D pour agir — il aide à tenir pendant le pic de l'envie », « Pause » ; un D ouvert
   montre sa carte sous la grille. À la fin du décompte : « Fin de l'exercice. », le texte de fin,
   « Recommencer » (qui reçoit le focus ; la fin est annoncée au lecteur d'écran), le lien
   « Préparer ma carte › », puis l'encart « En parler — Tabac Info Service » et son bouton « Appeler
   le 39 89 » (lien `tel:`). Lancer n'est pas compter : seul « J'ai terminé » compte. Mots : le
   tableau validé de `L4-apprendre.md` §C. La carte « Ma carte anti-envie » ouverte dans l'app :
   « Imprimer » et « Fermer » dans le pied de la carte, sur fond propre ; l'étape 3 « Pendant ce
   temps : » enchaîne sur les parades ; ni « Fiche générée en consultation — rien n'est enregistré. »
   ni le QR et sa phrase. La consultation garde son écran de repos, sa carte et ses lignes. Règle D5,
   D11, D12, D15 à D20. *Coût : variante patient du composant (`VagueCraving.tsx` : écran de repos
   sauté, carte et numéro à la fin, option qui retire les deux lignes de consultation de la carte) +
   apparence de l'outil dans l'app (contrastes, D en grille, pied de la carte).* Remarque : aucune.
3. **Les minuteurs guidés : Bouger, Surfer, Respirer** (S11) — *consigne d'abord, un seul départ, une
   fin dans la feuille.* Bouger s'ouvre sur sa consigne (« Marchez d'un bon pas… »), puis un seul
   bouton « ▶ Démarrer · 10:00 », le principe dessous. Surfer garde sa forme de L3 (nommer d'abord,
   puis le minuteur qui reprend le mot) : « Commencer » lance le minuteur, sans second « Démarrer ».
   Dans l'app, « Arrêter » disparaît, « Pause » reste, « Retour » sort ; la durée est lisible (sans
   transparence). La Respiration, feuille plein écran, porte à la fin de l'exercice, sous
   « Recommencer », un bouton « ✓ J'ai terminé » qui la compte (D24, le seul défaut bloquant) ; la
   croix reste la sortie sans compter. Son rythme à l'ouverture : en attente (ci-dessous). Règle D5,
   D11, D22, D23, D24, D26 (D25 : voir « En attente »). *Coût : variante patient du composant —
   `MinuteurGuide.tsx` (consigne avant le départ, départ à « Commencer », « Arrêter » retiré) et
   `src/components/RespirationGuidee.tsx` (bouton de fin dans la feuille ; voir « À rattacher »).*
   Remarque : aucune.
4. **Les listes à cocher : place nette, routine, mains et bouche, anti-ennui** (S11) — *l'ajout juste
   au-dessus du champ, les suggestions hors du champ.* Une idée ajoutée devient une case de la liste,
   cochée, suivie de « (mon idée) », placée juste au-dessus du champ d'ajout, qui reste à l'écran ;
   le champ et « Ajouter » passent à la ligne plutôt que de dépasser la colonne. Routine : sous chaque
   rituel, la suggestion se lit en entier (« Idée · … »), avec « Reprendre cette idée » qui la recopie
   dans le champ ; le champ (« Ce que je change… ») est vide, à 16 px. Noms de famille à 14 px ; le
   compteur « n / 10 choisis » de l'anti-ennui reste visible en haut. Règle D8, D10, D14, D27, D28,
   D37. *Coût : variante patient du composant (`OutilChecklist.tsx` : place de l'ajout, suggestions
   hors du champ).* Remarque : aucune.
5. **Les outils où l'on écrit : plans « si… alors », journal, phrase de refus, plan de secours**
   (S11) — *chaque outil mène quelque part.* Plans : le « SI » arrive prérempli avec la situation
   d'où l'on vient ; « Mes plans (n) » en haut, où le nouveau plan se voit ; « Ajouter ce plan »
   désactivé en a l'air (règle de la planche 8) et dit dessous ce qui manque : « Choisissez d'abord
   une parade. » (dessiné), ou « Choisissez d'abord une situation. » quand c'est le « SI » qui manque
   (piste de la revue, D31). Plan de secours : l'encart « Tabac Info Service » et son bouton
   « Appeler le 39 89 » (`tel:`, sur une ligne) ; sous « Mes raisons », les raisons notées dans Mes
   motivations (lues, jamais écrites), sinon « Aucune raison notée pour l'instant. », et le bouton
   « Ouvrir Mes motivations › ». Journal : « Ouvrir mon carnet » arrive dans Mon parcours **au
   carnet**, « Noter une cigarette » visible (voir « À rattacher »). Pastilles des plans et phrases de
   refus à 14 px. Règle D10, D12, D29, D31, D32, D38. *Coût : variante patient du composant
   (`PlansSiAlors.tsx` : SI prérempli, liste en haut ; `PlanSecours.tsx` : raisons et bouton vers Mes
   motivations) + habillage seul (journal : défilement) + apparence de l'outil dans l'app (bouton
   désactivé, numéro, tailles).* Remarque : aucune.
6. **La tirelire et Mes motivations** (S11) — *les chiffres de la personne, ou des champs vides.* La
   tirelire n'affiche jamais un chiffre que la personne n'a pas donné. Valeurs de départ, dans cet
   ordre : celles que la tirelire a déjà enregistrées ; sinon celles de Mon objectif — cigarettes par
   jour : `cigarettesParJourAvant()` (`src/patient/objectif/regles.ts`), prix et contenu du paquet :
   `prixPaquet`, `cigsParPaquet` — avec la ligne « Repris de Mon objectif » au-dessus des compteurs,
   qui restent modifiables (le « · modifier » de la planche, ce sont eux : aucun écran de plus) ; sinon
   des champs vides (« Combien par jour ? », « En euros »), les quatre résultats en « — » et « Entrez
   vos chiffres pour voir la somme. ». Ce que la tirelire enregistre ne change pas, et elle n'écrit
   jamais dans Mon objectif. Le « + » des cigarettes ajoute une cigarette entière ; résultats en deux
   sur deux ; libellés sans transparence. Mes motivations : les deux curseurs prennent l'aspect du
   curseur d'envie ; non réglé, un curseur n'a ni pouce ni piste remplie, avec « À régler : touchez la
   piste » ; marges de 16 px ; raisons en cartes cochables ; « + Une autre raison » entier à 360 px.
   Règle D11, D34, D35, D36, D41, D45. *Coût : variante patient du composant (`Tirelire.tsx` : valeurs
   de départ reçues de l'app, pas d'une demi-cigarette) + apparence de l'outil dans l'app (résultats,
   libellés) + habillage seul (Mes motivations).* Remarque : aucune.
7. **La racine de Mes outils et l'écran d'une situation** (S11, dans `src/patient/situations/` et
   `src/patient/envie/`) — *les situations d'abord, « Pour vous » replié en mode envie ; l'outil et son
   bouton dans le premier écran.* En mode envie, sous le curseur, « Pour vous » tient en une ligne
   repliée (« Pour vous · n outils › ») qui s'ouvre au toucher, puis la question des situations et les
   situations ; hors mode envie, la racine ne change pas. Sur une situation, la carte du premier outil
   porte « ▶ Démarrer » sous son titre, dans le premier écran, puis son principe et « Comment faire
   ⌄ » ; dessous, « Autres idées pour cette situation » en liste verticale de titres entiers à 14 px.
   La carte « Traiter le manque — les substituts » mène au guide des substituts de Comprendre (voir
   « À rattacher ») ; la piste du curseur d'envie va d'un bout à l'autre de son échelle ; les images
   d'outils ont un texte alternatif vide (le titre est écrit à côté). Règle D5, D6, D10, D13 (en
   partie), D39, D40. *Coût : habillage seul.* Remarque : aucune. La planche montre l'outil qui agit
   tout de suite en tête (sur Stress, « Respirer pour redescendre » avant les plans), mais en renvoie
   la règle « à vos choix », qui ne l'ont pas écrite : l'ordre des outils ne change pas (D7, liste
   ci-dessous).
8. **Boutons et cartes** (règles posées par S9, appliquées par S9 et S11) — *règles propres aux écrans
   d'outils* (Mes outils et ses outils, nulle part ailleurs) : **bouton qui compte** plein, couleur de
   navigation, ≥ 44 px, texte 16 px ; **bouton de sortie** en contour ou lien, jamais plein, à
   l'opposé du bouton qui compte ; **bouton désactivé** pâle, sans ombre, avec la phrase qui dit quoi
   faire ; **bouton d'appel** plein, « Appeler le 39 89 », sur une ligne, le numéro restant écrit ;
   **pastille et petit texte** : texte foncé sur fond pâle (contraste ≥ 4,5 : 1), aucune transparence,
   ≥ 14 px (pastilles « Signes physiques du manque » comprises). Aujourd'hui, Comprendre, Mon
   parcours, le compagnon et la consultation ne changent pas ; aucune ligne de `src/styles/global.css`
   n'est modifiée. Règle D2, D10, D11, D12, D31. *Coût : habillage seul + apparence de l'outil dans
   l'app (une feuille propre aux écrans d'outils).* Remarque : aucune.

**Outils dont la structure change** — ils demandent une variante patient, c'est-à-dire une prop
optionnelle du composant partagé, à défaut inchangé : le « 4D » (`VagueCraving.tsx`, S9) ; Bouger et
Surfer (`MinuteurGuide.tsx`, S11) ; Respirer (`src/components/RespirationGuidee.tsx`, S11, voir « À
rattacher ») ; les quatre listes à cocher (`OutilChecklist.tsx`, S11) ; les plans « si… alors »
(`PlansSiAlors.tsx`, S11) ; le plan de secours (`PlanSecours.tsx`, S11) ; la tirelire
(`Tirelire.tsx`, S11). Les autres (journal, phrase de refus, substituts, Mes motivations) ne changent
que d'habillage ou d'apparence.

**À rattacher par l'orchestrateur** — trois choix que la zone d'aucune session ne permet de coder
(sans rattachement, S11 code le reste de sa planche et les liste à son bilan) :
- **Respiration, fin dans la feuille (D24, bloquant)** : `src/components/RespirationGuidee.tsx` ne
  reçoit que `onClose` et `dureeSeconde` ; le bouton de fin demande une prop optionnelle (défaut :
  rendu d'avant, consultation inchangée). Ce fichier est hors de la zone de S11, dont la fiche dit
  « aucune modification ». Issue proposée : zone de S11 étendue à ce fichier.
- **Journal, arrivée au carnet (D29)** : Mon parcours s'ouvre aujourd'hui en haut
  (`src/patient/PatientApp.tsx`, `window.scrollTo(0, 0)`). Y arriver au carnet demande
  `PatientApp.tsx` (à S12 dans la même vague) ou `src/patient/carnet/` / `src/patient/espaces/`, que
  la preuve de S11 veut inchangés.
- **Substituts, renvoi au guide de Comprendre (D39)** : `onNavigate` de `PatientSituations` ne connaît
  que le carnet ; le renvoi demande un rappel câblé dans `PatientApp.tsx` — même cas que D29.

**En attente (outils)** — **le rythme de la Respiration à l'ouverture, dans l'app** (D25). La planche
3-A l'ouvre sur 4-7-8, le rythme que décrivent ses textes (la fiche, la consigne, le plan « je respire
(4-7-8) »), avec ce revers : plus exigeant (retenir 7 secondes) pour qui est essoufflé ou très tendu.
Le dépôt des choix le note « non tranché : un choix de contenu, pas de forme ». Issues : (i) 4-7-8
par défaut dans l'app, comme dessiné ; (ii) garder 5 s / 5 s et reprendre les textes qui annoncent
4-7-8 (un texte à valider). Tant que ce n'est pas tranché, S11 ne change pas le rythme par défaut
(5 s / 5 s, l'existant) et D25 reste ouvert ; le bouton de fin (D24) se code sans attendre.

**Défauts de la revue non traités par la maquette** — ils restent au backlog ; S16 les verse dans
`TASKS.md` :
- **D7** — l'ordre des outils d'une situation (l'outil qui agit tout de suite en tête) : montré sur
  Stress, règle non écrite (planche 7) ; décision de contenu selon la revue.
- **D42** — la consigne du test de Horn reprise du papier (« Entourez le chiffre… ») : texte à
  réécrire pour l'écran, à valider à part (planche 7).
- **D43** — l'accusé « Merci, c'est noté. » en bas de la racine : la planche dit « à sa place » sans
  dire où ; l'accusé remplace déjà la question, et son composant
  (`src/patient/questions/QuestionRepartie.tsx`) n'est dans la zone d'aucune session.
- **D44** — « Ce que j'ai remarqué » : les trois amorces ne donnent pas le focus au champ (exclu par la
  maquette, mineur).
- **D13, en partie** — des images allégées : de nouveaux fichiers sous `public/illustrations/tabac/`,
  hors de toute zone (le texte alternatif vide, lui, est traité planche 7).
- **D25**, tant que le rythme par défaut n'est pas tranché (ci-dessus).
- **Constat annexe** de la revue : « Mes données » dit effacer « le carnet, les outils et la
  récompense » alors qu'il efface aussi progression, motivations et réponses (hors écrans d'outils).

**Le compagnon est codé (plan P10, 2026-12-12).** Sur Aujourd'hui, une carte propose de le choisir
parmi six (jamais imposé : « Plus tard » range le choix dans Mon parcours) ; choisi, il se tient en
tête sous les deux gestes et dans la carte du niveau de Mon parcours, d'où l'on en change sans rien
perdre. Il change de forme aux niveaux 1 à 5 ; après, chaque niveau donne un détail (couleur,
accessoire, décor) à choisir dans l'annonce de niveau ou dans Mon parcours, points masqués compris ;
quand les huit sont choisis, l'écran le dit une fois. Tout reste sur le téléphone (clé
`etp.patient.compagnon`, sauvegardée et effacée avec le reste). Code : `src/patient/monCompagnon/` —
à ne pas confondre avec `src/patient/compagnon/`, la carte « À lire aujourd'hui ».

**État du code de L3 « Tenir » (fin du plan P7, 2026-12-11).** Codés, dans l'app : les choix de la
maquette de L3 (variante A : durée depuis la date d'arrêt, frise des jalons, un seul défi à la fois,
phrase et fiche après une cigarette notée) ; les cinq planches des états « je diminue » et « je
prépare » (carte « Où en êtes-vous ? », Mon parcours selon l'objectif, question de la semaine,
changement d'objectif) ; les six planches des huit ajouts : l'accueil composé (planche 1, C : jusqu'à
trois repères épinglés depuis Mon parcours, sous les deux gestes, avec l'annonce d'une victoire ou
d'un niveau, une fois chacune), l'envie mesurée avant et après (2), les victoires par familles avec
leurs badges (3), les niveaux et points sans limite de niveau (4), le point du jour (5), « Surfer sur
l'envie » en deux temps (6). Le compagnon qui évolue avec les niveaux est codé depuis (plan P10,
ci-dessus). Le « 4D » corrigé est livré avec le plan P11 (voir « Ce qu'elle fait aujourd'hui »). Jugements humains en attente : `docs/patient/VALIDATION.md`, un bloc par écran.

**Exigence posée le 2026-12-10 (Thibault)** : l'app prend en compte la phase de diminution de la
consommation sans sevrage total, qui est parfois l'objectif de la personne. Elle ne suppose donc
plus que l'arrêt complet est le but de tous. L'objectif est **demandé à la personne**, parmi les
premières cartes d'Aujourd'hui : « je diminue », « je prépare un arrêt », « j'ai arrêté ». Qui
diminue voit un chiffre qu'il donne lui-même chaque semaine et ses journées sans tabac, jamais un
jalon de santé ni un pourcentage. Cadrage clos :
`docs/decisions/2026-12-10-app-patient-l3-tenir-cadrage-clos.md` (elle seule fait foi).

**Ajouts à L3 décidés le 2026-12-11 (Thibault)**, après analyse de Kwit et des apps évaluées : envies
traversées comptées, envie mesurée avant et après l'outil, victoires par familles (dont écologie,
sous réserve de sources), ses propres raisons au moment de l'envie, une phrase après l'épisode,
niveaux et points jamais retirés, indicateurs de l'accueil choisis par la personne, point du jour
facultatif ; « Surfer sur l'envie » à approfondir. Détail, reports et refus :
`docs/decisions/2026-12-11-app-patient-idees-transposees-de-kwit.md` (elle seule fait foi).

Maquette du plan P12 (ouverture, Mon parcours, favoris) : https://claude.ai/artifact/BfnqbpGnpzwAH2ei7bdHiW
· source `design/maquettes/premier-lancement.html` · choix de Thibault : faits le 2026-12-13 (arrêt
de la vague 2 du plan P12) ; texte recopié depuis la maquette : `docs/patient/choix-maquettes-p12.md`
(commit `a10c317`). Planche par planche : **1**, B (cinq écrans), « Précédent » et « Suivant » en
bas, après « Tout effacer » la présentation revient (l'appareil est comme neuf), « Revoir la
présentation » en bas d'« À propos » — remarque : « remplacer « idées de mort » par « idées
noires » » · **2**, A (la présentation se termine sur « Où en êtes-vous ? ») · **3**, A (une carte
sur Aujourd'hui avec les trois pas), une ligne « Mes premiers pas » au-dessus du défi dans Mon
parcours, la carte quitte Aujourd'hui quand la personne la range · **4**, A (carnet résumé juste sous
le repère de l'objectif), en carte avec le chiffre des sept derniers jours et « Noter » · **5**, A
(retour d'où l'on vient, avec « C'est noté ») · **6**, A (tendances, puis « Noter », puis
l'historique) · **7**, C (étoile sur la carte et dans la barre), c (en mode envie, en tête, juste
sous le curseur), « Une fois » — coché « un favori quitte « Pour vous » », mais retenu selon la
remarque, sur réponse de Thibault le 2026-12-13 : l'outil proposé dans « Pour vous » ne s'affiche pas
dans « Mes favoris » —, avec une question (bloc « Favoris », ci-dessous). Planches 1 à 3 écrites pour le code dans
`docs/patient/premier-lancement.md`, §G « Forme arrêtée » ; planches 4 à 7 ci-dessous.

Maquette du plan P12 (animations à reprendre, style des illustrations) :
https://claude.ai/artifact/FcVnqv3QDjvn4we27JMKv2 · source `design/maquettes/animations-illustrations.html`
(lien pris au bilan de `plans/P12/S5.md`) · choix de Thibault : faits le 2026-12-13 (arrêt de la
vague 2 du plan P12), même texte recopié (`docs/patient/choix-maquettes-p12.md`). Planche 1 : dix
animations cochées « à reprendre » sur 33 ; planche 2 : les quatre propositions prises ; planche 3 :
A sur les trois questions ; planche 4 : A (SVG en aplats doux), sur la fiche et en vignette, animée,
une par section ; planche 5 : aucune correction. Écrits pour le code dans les blocs « Animations à
reprendre » et « Illustrations », ci-dessous.

Les quatre blocs qui suivent se codent tels quels. Les mots que la maquette montrait sur les
variantes retenues, marqués « texte provisoire » sur la planche, sont repris mot pour mot (choisis
sans remarque) et notés **(mot de la maquette)** : ils se jugent à l'écran, en fin de plan (S18).

**En attente (P12)** — rien de ceci ne se tranche par défaut :
1. *Tranché le 2026-12-13* (favori et « Pour vous ») : « Pour vous » garde l'outil — bloc
   « Favoris », « Doublon avec « Pour vous » ». Ne bloque plus S10.
2. **A1 coché sans défaut ni remarque transmis** : rien ne dit ce qui gêne dans A1 (bloc
   « Animations à reprendre »). **Bloque S15 pour A1 seulement.**
3. **Des remarques qui portent sur le dessin, pas sur le mouvement** (A3, B1, B3, D1, D3, F4, F6, F7 :
   « la jauge ressemble à une cigarette », « le cerveau ne ressemble pas à un cerveau », « silhouette
   du corps à refaire », « le patch ressemble à un pansement »…). La fiche de S15 exclut « les dessins
   eux-mêmes hors ce que la reprise d'un mouvement exige ». À arbitrer par l'orchestrateur avant S15
   (étendre la reprise au dessin, ou garder ces remarques pour plus tard). **Bloque S15 sur ces
   remarques.**
4. **Les défauts cochés** (rythme · fluidité · sens) de chaque animation **ne sont pas dans le texte
   recopié**, seulement les remarques. S15 reprend d'après la remarque ; ne bloque pas, sauf A1
   (point 2).

*Mon parcours allégé* (planches 4 à 6 ; codé par S9) :
- **Ordre des blocs de la racine** (planche 4, A), de haut en bas : Mon profil · Mes données ;
  « Changer d'objectif › » ; le repère de l'objectif (date, chiffres) ; **l'entrée « Mon carnet de
  suivi »** (neuve) ; **la ligne « Mes premiers pas › »** (neuve, codée par S14) ; le défi ; le niveau
  et le compagnon ; les envies traversées et « Mes victoires » ; « Ce que je veux voir en ouvrant
  l'app » (repères à épingler) ; « Ce que j'ai remarqué » (s'il y a des phrases) ; « À propos ». Le
  carnet entier quitte la racine pour son écran. Revers accepté : le défi et le niveau descendent
  d'une carte ; pour qui a arrêté, le chiffre des cigarettes notées est la deuxième chose vue.
- **L'entrée vers le carnet : une carte** (planche 4, sous-question) — le titre « Mon carnet de
  suivi », le nombre de cigarettes notées sur les sept derniers jours (dès une seule), dessous
  « consommations notées ces 7 derniers jours » (mot de la maquette), puis « + Noter une cigarette »
  (ouvre l'écran « Noter une cigarette ») et « Voir mon carnet › » (ouvre l'écran du carnet). Sans
  aucune cigarette notée : « Aucune cigarette notée ces 7 derniers jours. » (mot de la maquette).
- **« Noter une cigarette », un écran à part** (planche 5) : le bouton d'Aujourd'hui l'ouvre
  directement, de même que « Noter » du carnet et de l'entrée ci-dessus. L'écran : « ← Retour »
  (ramène d'où l'on vient, sans rien noter), le titre « Noter une cigarette », la saisie du carnet
  préremplie à maintenant (date et heure, contexte, ressenti), « + Ajouter » et « ✕ Annuler », la
  mention de confidentialité. **Ce qui suit « Ajouter »** (A) : retour d'où l'on vient, avec une
  ligne « C'est noté : la cigarette est dans votre carnet. » (mot de la maquette) qui vit le temps de
  l'écran ; depuis le carnet, retour au carnet, l'entrée neuve en tête de l'historique. Pour qui a
  arrêté, la phrase après un écart (texte validé, au plus une fois par jour) arrive sur l'écran
  d'arrivée, avec « Lire « Un écart après l'arrêt » › ». Rien ne change à ce qui est gardé. Revers
  accepté : la phrase après un écart se remarque moins parmi les cartes de l'écran d'arrivée.
- **« Mon carnet de suivi », un écran à part** (planche 6, A, l'ordre d'aujourd'hui) : « ← Retour »,
  le titre, la phrase du carnet, la mention de confidentialité, les tendances des sept derniers
  jours, « + Noter une cigarette » (ouvre l'écran ci-dessus), l'en-tête « Historique » avec
  « Effacer le carnet » (qui demande confirmation, comme aujourd'hui), puis les entrées. « Ouvrir mon
  carnet » (outil « Une semaine d'observation ») y mène. Textes : ceux du code.
- **Rappel — « Modifier » se fait sur place, dans le carnet** (acquis) : le crayon d'une entrée ouvre
  le formulaire sous elle, sans quitter l'écran (« Modifier l'entrée », les trois champs,
  « + Enregistrer », « ✕ Annuler ») ; une seule entrée ouverte à la fois.
- Remarques sur les planches 4 à 6 : aucune.

*Favoris* (planche 7 ; codé par S10) :
- **Où se marque un favori : les deux** (C) — une étoile sur la carte de l'outil, dans l'écran d'une
  situation, à côté du titre ; et une étoile dans la barre de l'outil ouvert (« ‹ Retour », le titre,
  l'étoile). Étoile vide : « Ajouter aux favoris » ; pleine : « Retirer des favoris ». Les deux
  étoiles disent toujours la même chose. Revers accepté : dans la barre, à 360 px, un titre long se
  termine par « … ». Marquer un favori ne compte pas comme un outil essayé (acquis).
- **La liste, hors envie** : sous le titre « Agir face à une situation », au-dessus de « Quelle
  situation vous donne le plus envie de fumer ? », un bloc « Mes favoris », une ligne par favori dans
  l'ordre où ils ont été marqués ; l'étoile pleine de la ligne le retire ; sans aucun favori, rien ne
  s'affiche à cette place. Un favori ouvre l'outil directement, comme « Pour vous » ; « Retour »
  ramène à la racine. Les favoris sont gardés sur le téléphone, sauvegardés, restaurés et effacés
  avec le reste.
- **En mode envie** (arrivée par « J'ai une envie de fumer ») : **c**, les favoris **en tête, juste
  sous le curseur**, dépliés, avant « Pour vous » (replié en une ligne, comme aujourd'hui) et avant
  le titre et les situations. Revers accepté : la racine n'a plus le même ordre en envie et hors
  envie ; les situations passent sous le pli dès deux favoris avec une raison affichée.
- **Doublon avec « Pour vous » : l'outil reste dans « Pour vous » et ne s'affiche pas dans « Mes
  favoris »** (tranché le 2026-12-13). Choix coché : « Une fois : un favori quitte « Pour vous » ».
  Remarque de Thibault, citée : « un favori n'apparaît pas dans les favoris s'il est déjà dans « Pour
  vous » ». Les deux se contredisaient ; réponse de Thibault (question de P12/S7, option 2),
  citée : « un outil proposé dans « Pour vous » ne s'affiche pas dans « Mes favoris » (« Pour vous »
  est au-dessus des favoris) ». Pour le code : « Pour vous » se calcule comme aujourd'hui, sans lire
  les favoris ; « Mes favoris » montre les favoris **moins** ceux que « Pour vous » propose à ce
  moment, dans l'ordre où ils ont été marqués — un favori que « Pour vous » ne propose plus y reprend
  sa place. Règle valable hors envie et en mode envie. Si tous les favoris sont proposés dans « Pour
  vous », le bloc « Mes favoris » ne s'affiche pas (même règle que sans aucun favori). Revers
  acceptés (option 2) : « Mes favoris » ne montre pas tous les favoris ; en mode envie, où les
  favoris sont en tête et « Pour vous » replié, un tel outil passe à deux appuis.
- **Question de Thibault**, citée : « qu'est-ce qui alimente « Pour vous » ? » — **ce que fait le code
  aujourd'hui** : « Pour vous », en tête de Mes outils, montre les outils liés à une observation
  tirée des réponses aux questionnaires de « Se comprendre » (CDS-12, Horn, Q-MAT), qu'ils soient
  passés en entier ou répondus une question à la fois ; jamais d'un score
  (`observations` et `outilsMisEnAvant`, `src/patient/tests/moteur.ts` ; filtre dans
  `src/patient/situations/PatientSituations.tsx`). Sans réponse, il est vide. Il ne lit ni le
  carnet ni les outils déjà faits.

*Animations à reprendre* (maquette de S5, planches 1 à 3 ; codé par S15). Treize lignes : les dix
cochées en planche 1, plus F3, « Respirer » et le « 4D », repris par leur proposition de planche 2.
Les dessins des dossiers vivent dans `src/patient/dossiers/illustrations/` — images clés dans
`illustrations.module.css`, dessins dans `pourquoiSiDur.tsx` (A), `nicotineEtFumee.tsx` (B),
`risquesEtBenefices.tsx` (D), `fauxPasEtRechute.tsx` (F). Défaut coché : absent du texte recopié
pour toutes (En attente, point 4). Remarques citées telles que recopiées.

| Code | Animation (écran) | Fichier, images clés | Remarque de Thibault | Proposition retenue |
| --- | --- | --- | --- | --- |
| A1 | « Ce n'est pas une question de volonté » (« Pourquoi c'est si dur », écran 1) | `pourquoiSiDur.tsx` · `psdA1B1` à `psdA1B3` | aucune transmise — En attente, point 2 | — |
| A3 | « Le corps réclame : le manque » (écran 3) | `pourquoiSiDur.tsx` · `psdA3Jauge`, `psdA3P1` à `psdA3P4`, `psdA3Main` | « la jauge ressemble à une cigarette, icône rose en dernier pas clair » | — |
| B1 | « Deux rôles différents » (« Nicotine et fumée », écran 1) | `nicotineEtFumee.tsx` · `nefB1Cle`, `nefB1Nuage` | « le cerveau ne ressemble pas à un cerveau ; effet délétère de la fumée sur le cœur pas compris » | — |
| B3 | « La nicotine n'est pas anodine pour autant » (écran 3) | `nicotineEtFumee.tsx` · `nefB3Cle`, `nefB3Coeur`, `nefB3Battements`, `nefB3Boite`, `nefB3Couvercle` | « boîte qui se ferme et se range pas comprise » | — |
| B4 | « Pourquoi la cigarette accroche autant » (écran 4) | `nicotineEtFumee.tsx` · `nefB4Cle`, `nefB4Neuve` | « serrures à étapes croissantes à illustrer » | **oui** : les clés descendent jusqu'aux serrures (deux salves plus lentes, la nouvelle serrure au même moment, image finale inchangée ; images clés `propB4Cle` de la planche 2) |
| D1 | « Ce que fait le tabac » (« Ce que l'arrêt répare », écran 1) | `risquesEtBenefices.tsx` · `rebD1Poumons`, `rebD1Vaisseaux`, `rebD1Coeur` | « silhouette du corps à refaire » (D1 et D3) | — |
| D3 | « Il n'est jamais trop tard » (écran 2) | `risquesEtBenefices.tsx` · `rebD3Poumons`, `rebD3Coeur` | « silhouette du corps à refaire » (D1 et D3) | — |
| F3 | « Repartir tout de suite » (« Un écart, et après ? », écran 4) | `fauxPasEtRechute.tsx` · `fprF3Marcheur` | — (non cochée en planche 1) | **oui** : elle trébuche, se rattrape, repart (même durée, même fin ; images clés `propF3` de la planche 2) |
| F4 | « Garder son traitement » (écran 5) | `fauxPasEtRechute.tsx` · `fprF4Flamme`, `fprF4Bulle` | « le patch ressemble à un pansement » | — |
| F6 | « Plusieurs tentatives » (écran 7) | `fauxPasEtRechute.tsx` · `fprF6S1` à `fprF6S3` | « les chemins ressemblent à des cigarettes ; les pierres dans un sac pas claires » | — |
| F7 | « De l'aide, tout de suite » (écran 8) | `fauxPasEtRechute.tsx` · `fprF7Main` | « la main pas comprise » | — |
| Respirer | « Respirer pour redescendre » : le cercle guidé (Mes outils) | `src/components/RespirationGuidee.tsx` (transition du cercle) — **partagé avec la consultation** | — | **oui** : il ralentit en fin de souffle (courbe `ease-in-out` au lieu de `linear` ; durées, tailles et rythmes inchangés) ; dans l'app seulement |
| 4D | « 4D » : le cercle de « Se détendre » (Mes outils, « Laisser passer la vague — les 4D ») | `src/features/tabac/boite-a-outils/VagueCraving.module.css` (`etp-breathe-outil`) — **partagé avec la consultation** | — | **oui** : un cercle un tiers plus grand, même mouvement et même durée (10 s), et sous lui le mot de la phase (« Inspirez… », « Expirez… », repris de « Respirer ») à la place de la consigne fixe ; dans l'app seulement |

**Sous « réduire les animations »** (planche 3, A sur les trois questions) : le cercle du « 4D »
immobile, et les mots « Inspirez… / Expirez… » qui alternent toutes les 5 s ; le cercle de
« Respirer » immobile, les mots « Inspirez… / Expirez… » guident seuls (plus de saut de taille à
chaque phase) ; le point de la vague du « 4D » continue d'avancer (c'est le décompte de l'exercice).
Les dessins des dossiers et le compagnon gardent leur règle (image finale fixe). Remarques sur les
planches 2 et 3 : aucune.

*Illustrations* (maquette de S5, planches 4 et 5 ; codé par S11 et S12) :
- **Style : A, SVG en aplats doux**, le style des dossiers (surfaces pleines, sans contour ni
  dégradé, teintes de l'app).
- **Où** : sur l'écran de la fiche **et en vignette dans la liste** des fiches (sous-question 1).
- **Mouvement** : **animée, d'un mouvement léger** (comme les dossiers, cycle de 9 s) (sous-question
  2) ; sous « réduire les animations », une image fixe qui dit la même chose (règle des dossiers).
- **« Bien utiliser mes substituts »** : **une illustration par section, six** (sous-question 3).
- **Les treize sujets** (planche 5) : **aucune correction** ; les idées de la planche 5 valent telles
  quelles.
- **Images (PNG)** : non retenues ; aucune image à fournir, rien à déposer dans
  `public/illustrations/tabac/`. S11 et S12 dessinent en SVG.

## Points ouverts

- Aucune date d'arrêt n'existe dans l'app avant L3 : le carnet enregistre des cigarettes sans savoir si
  la personne a arrêté, d'où les règles du compagnon qui ne lisent que l'heure des saisies, et les
  fiches sur l'écart ou le sommeil qu'aucune règle ne déclenche.
- Relecture des textes de présentation de l'app (nom, exergue d'Aujourd'hui, introductions, manifeste
  d'installation) : jamais « traitement », jamais « supprime l'envie de fumer », jamais une promesse
  de résultat (`L2-agir.md` §I) ; relevé fait en fin de L2, c'est Thibault qui tranche.
- Nom et adresse définitifs : avant diffusion.
- **Fin du lot L4 — ce qui n'est pas dans l'app** (détail : `docs/patient/L4-apprendre.md`, « En attente »,
  et le bilan de `plans/P11/S16.md`) :
  - dans le dossier « Ce que l'arrêt répare », l'écran « Sur 100 personnes » (forme du chiffre à choisir)
    et l'écran « Et si je diminue ? » ne sont pas codés ; la question « Marc » du quiz non plus. Les deux
    phrases sur la diminution sont refusées par le contrôle de contenu commun (motif « cigarettes par
    jour ») : trois issues posées à Thibault (resserrer la règle, réécrire les phrases, ou s'en passer) ;
  - **Respirer** : l'outil se ferme sans compter dans Mon parcours et n'a pas de « J'ai terminé » (il faut
    une option du composant partagé de la consultation, hors de la zone du plan) ; son rythme par défaut
    (5 s / 5 s) ne dit pas le même rythme que les textes (4-7-8) ;
  - les phrases marquées « à revalider » et le texte des quiz (non relu en G1) restent à relire à l'écran ;
  - trois rattachements de la revue d'outils ne sont pas codés : fin de Respirer, journal vers carnet,
    substituts vers le guide.
- Comportement sur iPhone (hors-ligne, données de l'onglet Safari vs app installée, téléchargement
  de la sauvegarde) : à confirmer par l'essai sur téléphone décrit dans `plans/P2/S3.md`.
