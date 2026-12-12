# Brief — app patient sevrage tabagique

Sous-projet autonome du dépôt (décision `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`).
Elle partage avec la consultation les outils, fiches et illustrations du thème tabac
(`src/content/tabac/`) : une correction médicale se fait une seule fois pour les deux.

## À qui elle sert

Deux usages, et elle ne suppose **jamais** qu'une consultation a eu lieu :
- **prolonger une consultation** : le patient retrouve chez lui, par le QR d'une fiche ou du livret,
  ce qui a été vu ensemble ;
- **être remise à un patient jamais vu** par un autre soignant : elle doit se comprendre seule.

## Ce qu'elle fait aujourd'hui (fin du lot L2)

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
- **Le compagnon** : sur Aujourd'hui, une carte « À lire aujourd'hui » propose au plus trois fiches ou
  outils, choisis par cinq règles (réponses de L1, confiance, heure des cigarettes notées sur sept
  jours) ; elle n'apparaît pas s'il n'y a rien à proposer et ne dit jamais pourquoi. Les sept fiches
  restent toutes lisibles dans Comprendre, pour tout le monde.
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
- Pas de vidéo : les futurs dossiers sont des récits animés intégrés, sans fichier ni lien externe.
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
- Pas d'exercice des valeurs : reporté de L1 à L4, puis clos à la relecture de L4 (G1 du
  2026-12-12, `docs/patient/L4-apprendre.md` §E) — aucun effet démontré dans une app utilisée seule,
  et un signal défavorable dans l'essai sur mobile.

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
Choix de Thibault : pas encore faits.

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
ci-dessus). **Reste à faire** : l'outil « 4D » (hors du plan P7). Jugements humains en attente : `docs/patient/VALIDATION.md`, un bloc par écran.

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

## Points ouverts

- Aucune date d'arrêt n'existe dans l'app avant L3 : le carnet enregistre des cigarettes sans savoir si
  la personne a arrêté, d'où les règles du compagnon qui ne lisent que l'heure des saisies, et les
  fiches sur l'écart ou le sommeil qu'aucune règle ne déclenche.
- Relecture des textes de présentation de l'app (nom, exergue d'Aujourd'hui, introductions, manifeste
  d'installation) : jamais « traitement », jamais « supprime l'envie de fumer », jamais une promesse
  de résultat (`L2-agir.md` §I) ; relevé fait en fin de L2, c'est Thibault qui tranche.
- Nom et adresse définitifs : avant diffusion.
- Comportement sur iPhone (hors-ligne, données de l'onglet Safari vs app installée, téléchargement
  de la sauvegarde) : à confirmer par l'essai sur téléphone décrit dans `plans/P2/S3.md`.

## Choix de maquette des outils — vague 4 du plan P11, 2026-12-12 (Thibault)

Texte rendu par le bouton « Copier mes choix » de la maquette `design/maquettes/outils-patient.html`,
déposé tel quel. À intégrer au corps du brief par la session S8 ; rien ci-dessous n'est encore reporté.
Les huit planches sont en variante A, sans remarque.

- **Planche 1. Le cadre commun d'un outil** — A. Retour en haut, « J'ai terminé » en pied fixe.
  Coût : habillage seul + apparence de l'outil dans l'app (« Retour aux outils » et « Fermer » masqués).
- **Planche 2. Le « 4D »** — A. Un seul départ : l'outil s'ouvre sur l'exercice lancé.
  Coût : variante patient du composant (structure changée) : l'écran de repos est sauté dans l'app.
- **Planche 3. Les minuteurs guidés (Bouger, Surfer, Respirer)** — A. Consigne d'abord, un seul départ,
  une fin dans la feuille. Coût : variante patient du composant (structure changée) : minuteur guidé
  et respiration.
- **Planche 4. Les listes à cocher (place nette, routine, mains et bouche, anti-ennui)** — A. L'ajout
  juste au-dessus du champ, les suggestions hors du champ. Coût : variante patient du composant
  (structure changée) : la liste à cocher.
- **Planche 5. Les outils où l'on écrit (plans « si… alors », journal, phrase de refus, plan de secours)**
  — A. Chaque outil mène quelque part. Coût : variante patient du composant (plans « si… alors », plan
  de secours) + habillage seul (journal) + apparence de l'outil dans l'app.
- **Planche 6. La tirelire et Mes motivations** — A. Les chiffres de la personne, ou des champs vides.
  Coût : variante patient du composant (tirelire : valeurs de départ lues dans l'app) + apparence de
  l'outil dans l'app + habillage seul (Mes motivations).
- **Planche 7. La racine de Mes outils et l'écran d'une situation** — A. Les situations d'abord,
  « Pour vous » replié en mode envie ; l'outil et son bouton dans le premier écran. Coût : habillage seul.
- **Planche 8. Boutons et cartes** — A. Règles propres aux écrans d'outils. Coût : habillage seul +
  apparence de l'outil dans l'app ; aucune ligne de style commune modifiée.

Non tranché par ces choix : le rythme de respiration par défaut que propose la variante 3-A (4-7-8),
qui est un choix de contenu et non de forme.
