# L'outil « Jouer » — doc d'autorité du texte de l'outil et des mots de ses quatre jeux

> **Statut : [proposition] — à relire (G1).** Aucun texte de ce doc n'est validé : chaque ligne
> attend ta relecture (validée, corrigée ou refusée) à l'arrêt de la vague 2 du plan P13. S5 reporte
> tes réponses ici ; S6 à S9 recopient ensuite, mot pour mot, ce que tu auras validé, et rien d'autre.
>
> Rédigé le 2026-12-14 (plan P13, session S4). Étape 4 du circuit `recherche-preuve-etp` : la source
> brute est déposée (P13/S1), ce doc la cite sans la retoucher.
>
> **Sources** :
> - **Rapports OpenEvidence** (bruts, posés le 2026-12-14, P13/S1, code de sortie 0 tous deux) :
>   `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-jouer-q1.md` (« Q1 » : effet sur
>   l'envie, types de tâche, durée, effet sur l'arrêt, niveau de preuve) et `…-q2.md` (« Q2 » :
>   distraction et acceptation, risques, score et chrono, formulations, l'envie qui n'a pas baissé).
>   Prompt à côté : `…-prompt-openevidence-app-patient-jouer.md`. Deux requêtes sur deux accordées.
> - **Relevé public français** (P13/S1) : `docs/evidence-tabac/2026-12-13-sources-documentaires-jouer.md`
>   (« J1 » à « J5 » : quatre pages de Tabac Info Service et le dossier patient de la HAS de 2014).
> - **Textes déjà validés, repris** : la formule « faire autre chose pendant que l'envie est là »
>   (`docs/patient/L3-tenir-ajouts.md` §P, « L3-aj §P ») ; la règle « aucune durée donnée à l'envie,
>   la durée de l'exercice se dit » (`docs/patient/L4-apprendre.md` §C, « L4 §C », garde-fou
>   `src/content/tabac/outils.test.ts`) ; les mots de l'outil voisin « Regarder », validés le
>   2026-12-14 (`docs/patient/L3-regarder.md`, « Regarder »).
> - **Maquette** : `design/maquettes/jouer.html` (P13/S2, « la maquette ») — où chaque mot s'affiche.
>   Ses textes neufs sont tous marqués « texte provisoire » : ce doc les remplace ou les reprend, en
>   disant lequel.
>
> **Convention de citation** : « Q1 §2 [3] » = rapport Q1, section 2, référence n° 3 de ce rapport ;
> « Q1 synthèse » = paragraphe d'ouverture ; « Q1 chiffres » = sa section « Chiffres : ce qui peut
> être affiché ou non » ; « Q1 transpositions » = sa section « Transpositions hasardeuses » ;
> « Q2 §4 tableau » = le tableau de la section 4 de Q2. « C3 » = constat n° 3 ci-dessous. Une phrase
> marquée **« consigne d'usage, sans source »** dit comment se servir de l'écran, rien de médical (même
> convention que L4 §C et « Regarder »). **Les résumés PubMed de la décision du 2026-12-13 ne sont
> cités nulle part comme source** : ils ont été lus hors circuit ; seuls les rapports et le relevé
> appuient un texte.

## En trois lignes

- **Ce que ça change pour toi** : ici sont tous les mots de « Jouer » — la carte (accroche, principe,
  « Comment faire »), l'écran de choix, ce que disent les jeux (un bouton, un nom lu par le lecteur
  d'écran), la fin d'une partie et le repère des trois minutes —, chacun avec sa source. Tu relis,
  tu tranches cinq arbitrages, tu rends tes choix sur la maquette ; S5 reporte le tout.
- **Ce que disent les études, sans détour** : une tâche qui occupe l'attention fait baisser **un
  peu** l'envie, **sur le moment** ; c'est reproduit en laboratoire, une seule étude de terrain le
  confirme (31 étudiants). **Aucune étude ne porte sur l'un de nos quatre jeux pendant une envie de
  fumer**, et aucun jeu n'a montré d'effet sur l'arrêt ni sur la consommation. Le texte ne promet donc
  rien de plus qu'une aide pour passer le moment.
- **Ce que je recommande en premier** : sur la carte, **aucune étiquette de niveau de preuve**, comme
  pour « Regarder » (arbitrage n° 1) — aucune des deux étiquettes du code ne dit vrai pour cet outil,
  et tes deux outils voisins se liront ainsi de la même façon. Revers : la carte ne dit pas ce que
  vaut la preuve, et il faut un changement de contrat dans le code (« Ce que le code devra savoir »).

## Ce qui manque, dit d'emblée

- **Les deux rapports existent et sont complets** : code de sortie 0 pour chacun, aucun en-tête de
  réponse incomplète (bilan de `plans/P13/S1.md`). Aucune phrase de ce doc n'est donc marquée
  « source : résumé PubMed de la décision, hors circuit ».
- **Le relevé français est mince et lu par un outil qui résume** : quatre pages de Tabac Info
  Service et le dossier patient de la HAS, toutes « à revérifier au navigateur » avant reprise mot
  pour mot (relevé, « Règle de lecture ») ; la recommandation HAS de 2014 n'a pas été relue pour ce
  sujet ; la brochure de Santé publique France et le livret « Programme 40 jours » n'ont pas été
  ouverts ; la Société francophone de tabacologie n'a pas été consultée (relevé, « Ce qui manque »).
  **Aucun texte de l'outil ne reprend une citation française** : elles servent ici d'arrière-plan
  (arbitrage n° 1) ou de contre-exemples (durée d'une envie).
- **Rien n'a été étudié pour nos quatre jeux** : Dessin en miroir, Relier d'un trait et Tuiles à
  pivoter n'ont jamais été testés sur l'envie ; Emboîter est le plus proche du jeu de blocs des
  études, sans chute ni temps, donc transposé lui aussi (Q1 §2).
- **Quelques renvois des rapports sont faibles** : Crave-Out est cité à travers une revue de 2017
  (Q1 [5], Q2 [5]) et non l'article de 2016 ; l'essai pilote de 2020 est nommé sans référence dans la
  liste (Q1 §4, Q2 tableau des transpositions) ; l'étude de Bowen et Marlatt sur « surfer sur l'envie »
  est citée à travers une revue pédiatrique (Q2 [17]). **Aucun texte de l'outil ne repose sur ces
  seuls renvois.**
- **Ce que les rapports corrigent dans la décision du 2026-12-13** (à savoir, rien à trancher) : la
  décision dit que « les tâches verbales non » ; Q1 §1 trouve l'avantage du visuel inconstant (une
  étude de 2019 trouve un effet égal des deux), et Q2 §1 conclut que l'ingrédient probable est
  l'attention mobilisée, pas l'image (C3). Le texte ne dit donc nulle part « visuel » ni « spatial ».

## Ce que disent les sources

Constats numérotés, repris par les textes plus bas (« C3 » = constat n° 3).

**Sur l'effet de l'outil**

1. **Un effet petit sur l'envie, sur le moment.** Une tâche visuelle et spatiale brève fait baisser
   un peu l'intensité de l'envie, pendant la tâche et juste après ; c'est reproduit en laboratoire
   (fumeurs abstinents sur consigne, étudiants), et **une seule** étude de terrain contrôlée existe :
   31 étudiants, une semaine, toutes envies confondues — tabac, alcool, café, nourriture (Q1 synthèse ;
   Q1 §1 [1-3]). L'essai sans groupe témoin sur 30 fumeurs ne trouve pas de baisse significative
   (Q1 §1 [5]).
2. **Rien ne dit combien de temps l'effet dure.** Les études mesurent l'envie juste après la tâche ;
   aucune ne mesure la suite chez le fumeur. Une distraction réduit l'envie sur le moment autant
   qu'une réévaluation, mais n'a plus d'effet quand les images de cigarettes reviennent (Q1 §1 [7] ;
   Q2 §1 [2]).
3. **Ce qui agit, c'est probablement l'attention, pas l'image.** L'avantage d'une tâche visuelle sur
   une tâche verbale n'est pas constant ; une tâche qui mobilise l'attention fait mieux qu'une
   distraction passive (Q1 §1 [1][8-10] ; Q2 §1 [15-16]). **Conséquence** : le texte dit « un jeu qui
   demande de l'attention », jamais « visuel » ; aucune comparaison avec « Regarder » ni un autre outil.
4. **Quels jeux ont été testés.** Le jeu de blocs des études est le mieux étayé (seul testé contre un
   groupe témoin en vie réelle), et les preuves restent minces. **Emboîter** en est l'analogue le plus
   proche, mais sans chute ni temps : transposé. **Relier** et **Tuiles** : aucune étude. **Dessin en
   miroir** : aucune étude, et **un signal contraire** — le tracé en miroir est une tâche classique de
   laboratoire pour provoquer de la frustration chez le fumeur ; l'absence de défaite atténue ce
   risque ; le rapport conseille de le garder facile ou facultatif (Q1 §2). Formulation que le
   rapport soutient : « Des jeux proches de celui-ci ont été étudiés » ; à éviter : « Ces jeux ont été
   testés scientifiquement » (Q1 §2).
5. **Aucun effet sur l'arrêt ni sur la consommation.** Aucun essai de jeu de distraction ne montre
   d'effet sur l'arrêt ou le nombre de cigarettes ; le jeu ajouté à une application de 500 personnes
   a augmenté l'usage, pas l'abstinence à 8 semaines ; un programme qui contenait des mini-jeux a
   augmenté l'arrêt, mais avec d'autres volets (dont des substituts), si bien que l'effet ne revient
   pas aux jeux ; des jeux d'entraînement cérébral n'ont rien changé. Seul signal sur la
   consommation : un entraînement bref en laboratoire à réguler l'envie, distraction comprise, a
   baissé les cigarettes déclarées dans deux pilotes de 33 et 60 personnes — ce n'était pas un jeu
   (Q1 §4 [4][17-19] ; Q2 synthèse).
   On peut dire « une aide pour passer un moment difficile » ; on ne peut pas dire « aide à arrêter »,
   « fait fumer moins » (Q1 §4).
6. **Aucune recommandation ne parle de ces jeux** : ni la HAS, ni NICE, ni l'USPSTF, ni l'OMS ; elles
   recommandent un accompagnement et des traitements (Q1 §5 ; Q2 « Cadre des recommandations »).
   L'USPSTF range les interventions par téléphone mobile parmi les interventions efficaces, mais ce
   sont surtout des SMS (Q2 « Cadre » [7]). Les thérapies cognitives et comportementales comptent la
   distraction parmi les façons de faire face à l'envie (Q1 §5 [26-27]).
7. **Tabac Info Service conseille des jeux**, sans citer d'étude : « faites un mini-jeu sur
   l'application Tabac info service », sudoku, mots croisés, casse-tête, puzzles, « faire un jeu sur
   votre téléphone », et « occupez vos mains et votre tête » (J1, J2, J3, J4 — lus par un outil qui
   résume, à revérifier au navigateur). La HAS (J5) et Santé publique France : rien sur le jeu ni la
   distraction (relevé §2, §3).

**Sur la durée**

8. **Trois minutes, c'est la durée testée, pas une durée efficace.** Les études du jeu de blocs
   duraient 3 minutes ; d'autres 2 à 4, jusqu'à 10 ; aucune ne compare des durées chez le fumeur
   (Q1 §3). « Environ 3 minutes » est affichable **comme information pratique** (Q1 chiffres ; Q2
   chiffres).
9. **Aucune durée d'une envie n'est établie** : « une envie dure 3 minutes » ne doit pas s'afficher
   (Q1 §3 ; Q2 chiffres). Tabac Info Service donne trois durées différentes sur trois pages (« 2 à
   3 minutes », « en moyenne 3 minutes », « 3 à 5 minutes » : J1, J2, J3) — **contre-exemples, non
   repris**. C'est la règle déjà validée pour les 4D (L4 §C) : la durée de l'exercice se dit, jamais
   celle de l'envie ; **aucune phrase ne met une durée à côté du mot « envie »**.

**Sur le cadre et les mots**

10. **Pas de rebond après une distraction.** Le rebond de l'envie est documenté pour la suppression
    de pensée (« ne pas y penser »), pas pour la distraction ; dans l'étude de terrain, l'effet est
    resté stable sur la semaine (Q2 synthèse [1] ; Q2 §1 [4]).
11. **Accepter l'envie, sans opposer les deux.** « Surfer sur l'envie » réduit la consommation sans
    réduire l'intensité des envies ; le message cohérent est « l'envie peut rester là ; le jeu occupe
    les yeux et les mains » ; des messages de distraction et d'acceptation sont reçus pareillement
    (Q2 §1 [17-18]). C'est le cadre déjà validé : **faire autre chose pendant que l'envie est là**
    (L3-aj §P), le même que « Regarder ».
12. **Les risques ne sont pas étudiés ; ce qui suit est une inférence** (Q2 §2) : un jeu ouvert à
    chaque envie pourrait renforcer le lien « envie → téléphone », surtout avec points ou séries ; le
    jeu sans score va dans le sens de la prudence ; **le risque principal est que l'outil remplace les
    traitements efficaces**. Personnes plus exposées (plausibilité, pas de données) : usage
    problématique du jeu ou du téléphone, personnes qui fument téléphone en main, personnes dans
    l'évitement, fumeurs très dépendants à qui un outil seul ne doit pas faire retarder une aide.
    Choix prudents proposés par Q2 (non évalués) : pas de notification liée à l'envie ; **une fin
    naturelle vers trois minutes, sans mode infini ni série de jours** ; une sortie qui renvoie vers
    les autres outils (Q2 §2 [6][11][19-22]).
13. **Score, défaite, chrono : jamais comparés sur l'envie.** Le jeu de blocs des études avait un
    score et réduisait quand même l'envie ; hors tabac, un jeu trop difficile donne plus de détresse
    et fait décrocher. « Sans défaite » ne veut pas dire « sans effort » : l'effet semble tenir à
    l'attention mobilisée (Q2 §3 [3-4][16][23]).
14. **Les mots à bannir** : chasser, vaincre, battre, bloquer ou faire disparaître l'envie ; « n'y
    pensez plus » ; « détox » ; « entraînez votre cerveau » ; toute promesse d'arrêt ; tout
    pourcentage ; le nom de marque du jeu de blocs des études (Q2 §4). À éviter aussi : « Ce jeu fait
    disparaître l'envie », « l'effet dure », « plus efficace que les autres méthodes » (Q1 §1) ;
    « Remplacez la cigarette par le jeu », « À chaque envie, jouez », « Jouez autant que vous voulez »
    (Q2 §4 tableau).
15. **Quand l'envie n'a pas baissé après le jeu, il faut dire quelque chose** — ne pas fumer malgré
    une envie qui reste est une réussite ; à éviter : « Rejouez jusqu'à ce que l'envie passe », « Le
    jeu n'a pas marché pour vous » (Q2 §5). **C'est déjà dit par le parcours envie**, identique pour
    tous les outils et hors de ce plan : « Le but n'est pas que l'envie disparaisse : c'est de la
    laisser être là sans lui obéir. » (`src/patient/envie/textes.ts`, `PHRASE_ENVIE`), puis la
    question de l'envie traversée.
16. **Le niveau de preuve honnête** : « des études ont observé, sur le moment », **jamais
    « démontré » ni « recommandé par les experts »** (Q1 synthèse). Q1 §5 range « Occuper son esprit
    quelques minutes peut atténuer une envie sur le moment » sous « Des études ont observé », et « Ce
    jeu aide à arrêter » sous « Ne pas afficher ».
17. **Chiffres** : affichable, la durée du jeu (« environ 3 minutes ») ; non affichables, la baisse de
    13,9 points sur 100, les tailles d'effet, les valeurs de p, les effectifs, les 17,3 % contre
    12,4 %, toute durée de l'envie, tout pourcentage de réduction (Q1 chiffres ; Q2 chiffres).
18. **Transpositions signalées** : laboratoire → vie réelle ; étudiants et fumeurs abstinents sur
    consigne → fumeurs de la population générale ; étude où un SMS déclenchait la tâche → application
    ouverte par la personne seule ; alcool et nourriture → tabac ; jeu de blocs → nos quatre jeux ;
    mesures déclarées, sans aveugle possible (Q1 transpositions ; Q2 tableau des transpositions).
19. **Une option parmi d'autres, avec un renvoi aux traitements** : le jeu gagne à être proposé à
    côté de « surfer sur l'envie » et de la respiration, avec un renvoi vers les traitements dont
    l'efficacité est démontrée — substituts nicotiniques, varénicline, Tabac Info Service (39 89)
    (Q1, dernier paragraphe ; Q2 synthèse).

**Ce qui n'est pas étayé, dit comme tel** : un effet de nos quatre jeux sur l'envie (C4) ; la durée
de l'effet (C2) ; trois minutes comme durée utile (C8) ; toute durée d'une envie (C9) ; un effet sur
l'arrêt ou la consommation (C5) ; les risques, dans un sens comme dans l'autre (C12) ; l'effet d'un
score ou de son absence (C13).

## Le texte de l'outil   **[proposition]**

Aux champs de `Outil` (`src/content/tabac/outils.ts`). Où chaque champ s'affiche dans l'app :
l'**accroche** dans « Pour vous » et les listes d'outils ; le **principe** sur la carte, sous
« ▶ Démarrer » ; la **proposition** sous « Comment faire ⌄ », replié ; le **niveau de preuve** sur la
carte, sous le titre (maquette, planche 1).

**Contrôle fait à la main** (étape 3 de la fiche S4) : chaque texte de ce tableau et des tableaux
suivants passe les `INTERDITS` de `src/content/tabac/controleTextes.ts` — aucun « votre envie » ni
« vos envies » (tournure d'observation), aucun pourcentage, aucune marque, aucun « vous aide à
arrêter » (promesse de traitement) ; « vos yeux et vos mains » ne tombe sous aucune règle. Et les
règles de fond de la décision : aucune promesse sur l'arrêt ni sur la consommation, ni « chasser »,
ni « à tout prix », ni « ça marche », ni durée donnée à l'envie, ni mot de défaite, de score, de
record ou de performance. Le même crible a été rejoué le 2026-12-14 par un petit script hors du
dépôt (copie des motifs de `controleTextes.ts`, du détecteur de durée de `outils.test.ts` et de la
liste de mots du contrôle prévu plus bas), sur les 33 textes proposés de ce doc : aucune infraction.

| Champ | Texte proposé | Motif sourcé |
| --- | --- | --- |
| `titre` | « Jouer » | Nom tranché par la décision du 2026-12-13. |
| `accroche` | « Faire autre chose pendant que l'envie est là : un petit jeu, pour les yeux et les mains. » | Formule validée de L3-aj §P, mot pour mot (C11) ; même construction que l'accroche validée de « Regarder ». « Pour les yeux et les mains » : Q2 §4 tableau, ligne « Carte de l'outil » (« occuper les yeux et les mains »). La formulation de Q2 met « quelques minutes » dans la même phrase que l'envie : retirée (C9). Remplace l'accroche provisoire de la maquette (« … : un petit jeu, d'une main. »), qui dit le geste plutôt que ce que le jeu occupe. |
| `principe` | « Quand l'envie est là, un jeu qui demande de l'attention peut rendre ce moment plus facile à traverser, et parfois rendre l'envie un peu moins forte. C'est une aide pour passer un moment difficile, pas un traitement. » | Phrase 1 : Q2 §4 tableau, ligne « Ce qu'il fait », formulation soutenue, reprise presque mot pour mot (C1, C3) ; « parfois » et « un peu » disent un effet petit et inconstant (C1) — **la seconde moitié est l'arbitrage n° 2**. Phrase 2 : Q1 §4, « On peut dire : Ce jeu est une aide pour passer un moment difficile » (C5) ; « pas un traitement » : principe validé de « Regarder », et Q2 synthèse (« s'ajoute aux traitements validés sans les remplacer », C12, C19). |
| `proposition` (« Comment faire ») | « Choisissez un jeu et laissez-le occuper vos yeux et vos mains. Pas besoin de lutter contre l'envie : elle peut rester là pendant que vous jouez. Comptez environ 3 minutes ; vous pouvez arrêter quand vous voulez. Jouez quand cela vous aide, à côté d'autres façons de faire. Si l'envie reste très forte, essayez un autre outil, ou pensez aux substituts nicotiniques, qui peuvent aider. » | Phrase 1 : Q2 §1 (« le jeu occupe les yeux et les mains », C11). Phrase 2 : Q2 §4 tableau, ligne « Avec l'acceptation », et la phrase 2 validée de « Regarder » (« Pas besoin de lutter contre l'envie : elle peut rester là pendant que vous regardez ») ; la fin proposée par Q2 (« et elle finit par redescendre ») est retirée : sans « même si elle peut revenir », c'est une promesse (C9). Phrase 3 : durée du jeu, affichable comme information pratique (C8, C17) ; la phrase ne contient pas « envie » (C9) ; « trois minutes proposées, jamais imposées » (décision). Phrase 4 : Q2 §4 tableau, ligne « Fréquence » (« Utilisez-le quand il vous aide, à côté d'autres façons de faire », C12, C19). Phrase 5 : phrase 5 validée de « Regarder » (arbitrage n° 8 a de son doc), **sans « recommencez »** : dans un jeu, ce serait « rejouez », que Q2 §5 écarte ; renvoi aux traitements (C19). |
| `preuve` | **à trancher : arbitrage n° 1** (recommandation : aucune étiquette) | Aucune des deux valeurs du type ne décrit l'outil (C16). |
| `consigneFiche` | « Je fais un petit jeu pendant que l'envie est là, sans lutter. » | Champ obligatoire du type, **jamais imprimé** : l'outil n'entre ni dans la consultation ni dans son livret (`reserveApp`). Ligne courte, mêmes appuis que l'accroche et la phrase 2 de la proposition ; même forme que la consigne validée de « Regarder ». |

**Déjà tranché par toi le 2026-12-13, écrit comme acquis** (sans arbitrage) : « Jouer » est
**transverse** — `situations: []`, `transverse: true`, pas de `piliers` —, proposé sous toutes les
situations et en pleine envie ; **rien de neuf n'est gardé sur l'appareil**, chaque partie repart
d'une grille neuve ; l'outil est **réservé à l'app** (décision : « l'outil n'apparaît pas dans la
consultation »).

## Les mots des écrans   **[proposition]**

Chaque texte porte une **clé**, pour que S6 à S9 le rangent sans le réécrire
(`src/patient/jouer/textes.ts`). La colonne « Affiché si » dit de quelle case de la maquette dépend
un texte : un texte dont la variante n'est pas retenue ne s'affiche pas, et S5 le barrera. **Rappel
de la décision : aucune lecture pendant le jeu** — les seuls mots visibles dans un jeu sont ceux
d'un bouton, et le mot unique de la fin ou des trois minutes si tu les retiens.

### Le cadre (existant, inchangé)

Repris du code, ni à relire ni à changer : la barre « ‹ Retour » (`RETOUR_OUTIL`), le titre de la
barre (le `titre`, « Jouer »), l'étoile des favoris, le pied « ✓ J'ai terminé » (`J_AI_TERMINE`)
et sa ligne « L'outil compte dans Mon parcours. » (`PIED_OUTIL`), l'accusé « C'est noté : « Jouer »
compte dans Mon parcours. » (`accuseOutil`), « ▶ Démarrer », « Comment faire ⌄ » ; en pleine envie,
les curseurs avant et après, la phrase d'après et la question de l'envie traversée
(`src/patient/envie/textes.ts`).

### Écran de choix (planche 1)

| Clé | Texte proposé | Affiché si | Source |
| --- | --- | --- | --- |
| `choix-titre` | « À quoi voulez-vous jouer ? » | toujours | consigne d'usage, sans source ; même tournure que le titre validé de « Regarder » (« Que voulez-vous regarder ? »). Remplace le provisoire « Choisissez un jeu », que tu peux préférer à la relecture : il ne pose aucun problème de fond. |
| `choix-duree` | « Comptez environ 3 minutes. Vous pouvez arrêter quand vous voulez. » | **arbitrage n° 3** | C8, C17 (durée du jeu affichable) ; décision (« proposées, jamais imposées ») ; même rôle que la ligne validée de « Regarder ». Ne contient pas « envie » (C9). Absent de la maquette : sa place serait sous le titre, comme dans « Regarder ». |
| `au-hasard` | « Au hasard » | planche 1, « Au hasard » : oui | consigne d'usage, sans source (bouton de la maquette). |

**Le nom de chaque jeu, et sa ligne.** Les noms sont ceux de la décision, dans son ordre. La ligne
ne s'affiche qu'avec la **liste** (planche 1, B) ; la grille (A) ne montre que le nom.

| Clé du nom | Nom | Clé de la ligne | Ligne (liste seulement) | Source |
| --- | --- | --- | --- | --- |
| `nom-miroir` | « Dessin en miroir » | `ligne-miroir` | « Tracez : le trait se répète. » | consigne d'usage, sans source ; ligne de la maquette, reprise |
| `nom-relier` | « Relier d'un trait » | `ligne-relier` | « Un seul trait, par toutes les cases. » — variante `ligne-relier-retour` : **arbitrage n° 5** | consigne d'usage, sans source ; ligne de la maquette, reprise |
| `nom-tuiles` | « Tuiles à pivoter » | `ligne-tuiles` | « Touchez une tuile pour la tourner. » | consigne d'usage, sans source ; ligne de la maquette, reprise |
| `nom-emboiter` | « Emboîter » | `ligne-emboiter` | « Posez les pièces ; une ligne pleine s'efface. » | consigne d'usage, sans source ; ligne de la maquette, reprise ; « posez » vaut pour les deux gestes de la planche 5 |

Aucune ligne ne parle de l'envie, d'un but à atteindre ni d'une durée : elles disent le geste, une
fois, avant de jouer (maquette, planche 1, « Pourquoi B »).

### Dans les jeux (planches 2 à 5)

| Clé | Texte proposé | Où | Affiché si | Source |
| --- | --- | --- | --- | --- |
| `effacer` | « Effacer » | bouton sous le dessin, Dessin en miroir | toujours | consigne d'usage, sans source (maquette, planche 2) |
| `pas-garde` | « Le dessin n'est pas gardé. » | ligne sous le dessin, Dessin en miroir | planche 2, « À la sortie » : la ligne | consigne d'usage, sans source (maquette) ; dit vrai : rien n'est gardé (acquis) |
| `recommencer` | « Recommencer » | bouton sous la grille, Relier | planche 3, « Revenir en arrière » : le bouton | consigne d'usage, sans source (maquette). Recommence **la grille**, pas le jeu après une envie : ne tombe pas sous « rejouez » (C15). |

**Les noms lus par un lecteur d'écran** (invisibles à l'écran). La maquette n'en écrit pas ; sans
eux, une session de code les inventerait. Ils nomment la chose ou le geste, rien d'autre ; l'état
(teinte choisie) est porté par l'attribut `aria-pressed`, pas par un mot.

| Clé | Texte proposé | Ce qu'il nomme | Source |
| --- | --- | --- | --- |
| `nom-surface-miroir` | « Surface de dessin » | la surface où l'on trace | consigne d'usage, sans source |
| `nom-teinte-bleu` · `nom-teinte-vert` · `nom-teinte-ocre` | « Teinte bleue » · « Teinte verte » · « Teinte ocre » | les trois pastilles (si planche 2, « Le trait » : trois pastilles) | consigne d'usage, sans source ; couleurs de la maquette |
| `nom-surface-relier` | « Grille à relier d'un trait » | la grille de Relier | consigne d'usage, sans source |
| `nom-surface-tuiles` | « Grille de tuiles » | la grille de Tuiles | consigne d'usage, sans source |
| `nom-tuile` | « Tourner la tuile » | chaque tuile (un bouton) | consigne d'usage, sans source ; dit l'effet du toucher (maquette, planche 4) |
| `nom-surface-emboiter` | « Grille où poser les pièces » | la grille d'Emboîter | consigne d'usage, sans source |
| `nom-bac` | « Pièces à poser » | le bac de trois pièces | consigne d'usage, sans source |

Ces jeux sont faits pour l'œil et le doigt : un lecteur d'écran saura ce qu'est chaque zone, il ne
pourra pas jouer. C'est une limite de l'outil, pas un texte à écrire ; elle se juge en fin de plan.

### La fin d'une partie (planche 6)

Seuls Relier et Tuiles ont une fin (maquette). Aucun mot de réussite : ni « bravo », ni « bien
joué », ni « gagné » (règles de fond ; maquette, revers de B).

| Clé | Texte proposé | Affiché si | Source |
| --- | --- | --- | --- |
| `autre-grille` | « Une autre grille » (bouton) | planche 6 : A ou B | **arbitrage n° 4** (le provisoire de la maquette est « Encore une ») ; consigne d'usage, sans source |
| `fin-mot` | « Grille complète. » | planche 6 : B | consigne d'usage, sans source ; mot de la maquette, repris : il constate, il ne félicite pas. Vaut pour Tuiles, dont le motif refermé est aussi une grille. |

### Le repère des trois minutes (planche 7)

| Clé | Texte proposé | Affiché si | Source |
| --- | --- | --- | --- |
| `trois-minutes` | « Trois minutes. Vous pouvez continuer, ou terminer. » | planche 7 : B | C8 (durée du jeu) ; décision (« proposées, jamais imposées ») ; ne contient pas « envie » (C9). Remplace « … continuer ou arrêter » de la maquette : « terminer » renvoie au bouton « J'ai terminé », comme la phrase de fin validée de « Regarder » (« Vous pouvez rester encore, ou terminer. »). Pas « sont passées » : trop proche de « l'envie est passée », que « Regarder » écarte. |

Variante A (trait qui se remplit) et C (aucun repère) : **aucun mot**. Sous « réduire les
animations », **aucun mot propre** : les textes sont les mêmes, seuls les mouvements changent
(maquette, planche 7, tableau).

## Ce qui ne s'affiche pas

**Les textes provisoires de la maquette, remplacés** :

| Texte | Où | Pourquoi |
| --- | --- | --- |
| « Niveau de preuve : à écrire » | carte, planche 1 | emplacement provisoire : arbitrage n° 1 |
| « Quatre petits jeux à toucher et à regarder, sans mots ni son, pour faire autre chose pendant que l'envie est là. Vous arrêtez quand vous voulez. » | principe de la carte, planche 1 | dit la forme, pas ce que l'outil peut faire ni ce qu'il n'est pas ; remplacé par le `principe` sourcé ; « vous arrêtez quand vous voulez » passe dans la proposition et `choix-duree` |
| « Faire autre chose pendant que l'envie est là : un petit jeu, d'une main. » | accroche, planche 1 | remplacée par l'`accroche` (ce que le jeu occupe, Q2 §4) |
| « Choisissez un jeu » | titre de l'écran de choix | remplacé par `choix-titre` (même tournure que « Regarder ») — sans faute de fond, à toi de préférer l'un ou l'autre |
| « Encore une » | bouton de fin, planche 6 | arbitrage n° 4 |
| « Trois minutes. Vous pouvez continuer ou arrêter. » | planche 7, B | remplacé par `trois-minutes` (« terminer », le mot du bouton) |

**Les formulations des sources, écartées** :

- Toute durée d'une envie : « 2 à 3 minutes », « en moyenne 3 minutes », « 3 à 5 minutes » (J1,
  J2, J3), « une envie dure 3 minutes », « L'envie passe toujours en trois minutes » (Q1 §3) ; et
  toute durée **dans la même phrase** que l'envie, même celle du jeu : « Pendant quelques minutes, un
  petit jeu… peut rendre l'envie un peu moins forte » (Q1 §1, reprise sans ses premiers mots),
  « Environ trois minutes, le temps de laisser l'envie redescendre un peu » (Q1 §3), « un petit jeu
  de quelques minutes… pendant qu'une envie est là » (Q2 §4 tableau, coupé en deux) (C9 ; L4 §C).
- « … pendant qu'elle passe » (Q2 §1) : remplacé par « pendant que l'envie est là » (L3-aj §P), qui
  ne dit pas qu'elle passe. « … et elle finit par redescendre » (Q2 §4 tableau) : promesse sans la
  nuance « même si elle peut revenir » (C9).
- « Pour faire passer une envie de fumer, il suffit souvent de penser à autre chose » (J1) : promet
  que l'envie passe, et « il suffit ».
- « Ce jeu ne suffit pas, à lui seul, pour arrêter de fumer. Il s'ajoute aux autres aides… » (Q2 §4
  tableau) : « à lui seul » laisse entendre qu'il contribue à l'arrêt, ce qu'aucune étude ne montre
  (C5) ; remplacé par « pas un traitement » et la phrase des substituts.
- « Des jeux proches de celui-ci ont été étudiés » (Q1 §2) : vrai pour Emboîter seulement, faux pour
  les trois autres (C4) ; l'outil n'a qu'un texte pour quatre jeux.
- « Ce jeu fait disparaître l'envie », « l'effet dure », « plus efficace que les autres méthodes »,
  « Ces jeux ont été testés scientifiquement », « scientifiquement prouvé », « efficace contre
  l'envie », « bloque l'envie », « Le jeu anti-envie », « Chassez l'envie en 3 minutes » (Q1 §1, §2 ;
  Q2 §4 tableau).
- « N'y pensez plus », « Oubliez la cigarette », « Battez l'envie », « chasser », « vaincre »,
  « détox », « entraînez votre cerveau », « à tout prix » (Q2 §4 ; L3-aj §P ; décision).
- « Arrêtez de fumer en jouant », « Remplacez la cigarette par le jeu », « aide à arrêter », « fait
  fumer moins », « double les chances » ; toute promesse sur l'arrêt ou la consommation (Q1 §4 ; Q2 §4
  tableau ; décision).
- « À chaque envie, jouez », « Jouez autant que vous voulez », « Rejouez jusqu'à ce que l'envie
  passe », « recommencez » dans « Comment faire » (Q2 §4 tableau, §5 ; C12).
- « Le jeu n'a pas marché pour vous » ; toute phrase qui fait dépendre la réussite de la baisse de
  l'envie (Q2 §5).
- Le nom de marque du jeu de blocs des études, et tout nom ou visuel d'un jeu existant (Q2 §4 ;
  décision, « jeux originaux »).
- Tout mot de score, de record, de niveau, de défaite ou de félicitation : « bravo », « bien joué »,
  « gagné », « perdu », « réussi », « record », « score », « niveau », « essai » (décision, règles de
  conception ; C13).
- Tout chiffre d'étude, tout pourcentage (C17).
- La phrase d'après le jeu proposée par Q2 §5 (« L'envie est encore là ? C'est fréquent… »), le
  repère sur les substituts mal ajustés et le 39 89 de Q2 §5 : ils relèvent du parcours envie, **hors
  de ce plan**, qui dit déjà l'essentiel (C15).

## Ce que le code devra savoir (pour S6)

- **Le niveau de preuve est l'arbitrage n° 1 : rien ne se code avant ta réponse.** Ce que le dépôt
  impose aujourd'hui (mesuré le 2026-12-14) : `preuve: Preuve` est **obligatoire** dans `Outil`
  (`src/content/tabac/outils.ts:37`) ; l'étiquette s'affiche sans condition sur la carte de l'app
  (`src/patient/situations/PatientSituations.tsx:532`) et dans la consultation
  (`src/features/tabac/boite-a-outils/BoiteAOutilsModule.tsx:148`, qui indexe `PREUVE_LABELS` par ce
  champ). Selon la réponse :
  - (a) ou (b) : une valeur existante, rien d'autre ne change ;
  - (c) : une **troisième valeur** du type `Preuve` et son libellé exact dans `PREUVE_LABELS` — ce que
    la fiche S6 prévoit déjà (T1, « Décision clé ») ; aucun rendu de consultation ne change (l'outil y
    est écarté) ;
  - (d) : **aucune étiquette**. La fiche S6 ne le prévoit pas. Rendre `preuve` facultatif est le plus
    direct, mais casse le typage de `BoiteAOutilsModule.tsx:148`, hors de la zone de S6 (`src/features/`
    hors le test d'exclusion). « Regarder » a reçu la même réponse le 2026-12-14 et attend le même
    changement (`docs/patient/L3-regarder.md`, tête de « Ce que le code devra savoir » ; plan P15,
    session S8, en attente de la vague 4 de ce plan) : **un seul changement de contrat doit servir
    les deux outils**. S5 écrit la forme retenue et la session qui la fait.
- **L'entrée dans `OUTILS`** : `id: 'outil-jouer'` ; `titre`, `accroche`, `principe`, `proposition`,
  `consigneFiche` du tableau « Le texte de l'outil », recopiés mot pour mot **une fois validés** ;
  `situations: []`, `transverse: true`, pas de `piliers`, `reserveApp: true`, **aucune** valeur
  `interactif` (l'outil n'entre pas dans le registre partagé avec la consultation) ; `preuve` selon
  l'arbitrage n° 1. Commentaire au-dessus : date de la G1 et chemin de ce doc.
- **Les mots des écrans** : un texte par clé dans `src/patient/jouer/textes.ts`, **seulement** ceux
  que la relecture valide et dont la variante est retenue (colonne « Affiché si »). Clés possibles :
  `choix-titre`, `choix-duree`, `au-hasard` ; `nom-miroir`, `nom-relier`, `nom-tuiles`,
  `nom-emboiter` ; `ligne-miroir`, `ligne-relier` (ou `ligne-relier-retour`), `ligne-tuiles`,
  `ligne-emboiter` ; `effacer`, `pas-garde`, `recommencer` ; `nom-surface-miroir`,
  `nom-teinte-bleu`, `nom-teinte-vert`, `nom-teinte-ocre`, `nom-surface-relier`,
  `nom-surface-tuiles`, `nom-tuile`, `nom-surface-emboiter`, `nom-bac` ; `autre-grille` (ou
  « Encore une », arbitrage n° 4), `fin-mot` ; `trois-minutes`. Aucun autre mot dans un jeu.
- **Le contrôle (`textes.test.ts`, et l'entrée de `OUTILS`)** : chaque texte passe
  `controlerTexte` (`controleTextes.ts`) ; **les seules durées** sont dans `choix-duree`,
  `trois-minutes` et la phrase 3 de la proposition, et **aucune de ces phrases ne contient
  « envie »** (C9 — le détecteur de `outils.test.ts` peut être réemployé) ; aucun texte retenu ne
  contient « chasser », « disparaître », « à tout prix », « passée », « passera », « bravo »,
  « gagné », « perdu », « record », « score », « niveau », « cigarette », « fumée », ni le nom de
  marque du jeu de blocs des études ; aucun texte écarté (« Ce qui ne s'affiche pas », tableau des
  provisoires) ne figure dans le code.
- **Rien de neuf n'est gardé** (acquis) : aucune clé de stockage, aucun champ ajouté ; chaque partie
  repart d'une grille neuve ; le dessin n'est pas gardé.
- **Rien du parcours envie ne change** : curseurs, envie traversée, phrase d'après, points ; « Retour »
  sans avoir joué ne compte pas (décision).
- **Repères venus des sources, à tenir par S6 à S9 et à juger en fin de plan** (ce ne sont pas des
  choix de forme) : aucune notification liée à l'envie (C12) ; **Dessin en miroir reste sans but à
  atteindre** — rien à réussir, rien à reproduire —, ce qui écarte le ressort de frustration du
  tracé en miroir de laboratoire (C4) ; les grilles de Relier et de Tuiles demandent un peu de
  recherche sans devenir difficiles : « sans défaite ne veut pas dire sans effort », un jeu trop dur
  fait décrocher (C13).

## Arbitrages

Chacun avec ma recommandation et son revers. Tu réponds par le numéro et la lettre.

1. **Le niveau de preuve affiché sur la carte** (`preuve`) — aucune des deux valeurs du type ne
   décrit l'outil (C16).
   - (a) `experts` — « Recommandé par les experts en tabacologie ». *À raison* : Tabac Info Service
     conseille des jeux face à l'envie, jusqu'au « jeu sur votre téléphone » (C7, à revérifier) ; les
     thérapies comportementales comptent la distraction parmi les façons de faire face (C6) ; c'est
     la valeur de « Surfer sur l'envie » et des 4D. *À tort* : aucune recommandation — HAS, NICE,
     USPSTF, OMS — ne parle de ces jeux (C6), et Q1 dit expressément « jamais recommandé par les
     experts » (Q1 synthèse, C16).
   - (b) `demontree` — « Efficacité démontrée dans les études ». *À raison* : un effet sur l'envie, sur
     le moment, est reproduit en laboratoire (C1). *À tort* : il n'est pas démontré pour nos jeux
     (C4) ni sur l'arrêt (C5), et « démontré » est précisément ce que Q1 écarte (C16) ; à côté des
     substituts (`demontree` eux aussi), la carte mettrait un jeu au même rang qu'un traitement. À
     écarter.
   - (c) **une troisième valeur**, par exemple `observee` — « Effet observé sur le moment dans des
     études ». *À raison* : c'est ce que Q1 §5 propose d'afficher (« Des études ont observé »), au
     plus près de C1. *Coût* : le type `Preuve` est partagé avec la consultation ; S6 y ajoute une
     valeur et son libellé (une ligne chacun), sans qu'aucun écran de la consultation change ; l'app
     aurait trois niveaux, et « Regarder » resterait seul sans étiquette.
   - (d) **aucune étiquette**, comme « Regarder » (ta réponse du 2026-12-14 pour cet outil, motif :
     un affichage de preuve pourrait produire un effet nocebo). *À raison* : le motif vaut ici
     pareillement ; deux outils voisins, faits pour le même moment, se lisent de la même façon ; et le
     principe dit déjà, en mots simples, ce que vaut l'outil (« parfois… un peu », « pas un
     traitement »). *Coût* : le changement de contrat décrit dans « Ce que le code devra savoir »,
     hors de ce que la fiche S6 prévoit — mais le même que celui que « Regarder » attend déjà.
   - **Recommandation : (d).** *Revers* : la carte ne dit pas le niveau de preuve, alors que Q1 §5 en
     propose un honnête (c) ; deux outils sans étiquette parmi des outils qui en ont tous une, que la
     personne peut lire comme « non évalués » ou ne pas remarquer ; et un changement de contrat à
     placer dans une session.

2. **Le principe : garder « et parfois rendre l'envie un peu moins forte » ?** (C1, C11, C15)
   - (a) **La garder** : « Quand l'envie est là, un jeu qui demande de l'attention peut rendre ce
     moment plus facile à traverser, et parfois rendre l'envie un peu moins forte. C'est une aide pour
     passer un moment difficile, pas un traitement. »
   - (b) La retirer : « Quand l'envie est là, un jeu qui demande de l'attention peut rendre ce moment
     plus facile à traverser. C'est une aide pour passer un moment difficile, pas un traitement. »
   - **Recommandation : (a).** C'est le seul effet que les études ont observé (C1), Q2 §4 le propose
     tel quel, et « parfois » et « un peu » le disent à sa taille. *Revers* : la phrase parle de
     baisse de l'envie, alors que le parcours envie dit ensuite « Le but n'est pas que l'envie
     disparaisse » (C15) ; qui ne sent aucune baisse peut lire le jeu comme raté. (b) garde le seul
     cadre de l'acceptation, comme « Regarder », au prix de ne plus dire pourquoi un jeu plutôt
     qu'autre chose.

3. **Dire la durée sur l'écran de choix ?** (`choix-duree`, C8)
   - (a) **Oui**, sous le titre : « Comptez environ 3 minutes. Vous pouvez arrêter quand vous
     voulez. »
   - (b) Non : « Comment faire » le dit, et le repère de la planche 7 si tu en retiens un.
   - **Recommandation : (a).** « Comment faire » est replié : il faut l'ouvrir pour le lire, ce qu'on
     ne fait pas forcément en pleine envie ; l'écran de choix est le seul endroit vu avant de jouer, et c'est la forme que tu as retenue pour
     « Regarder ». *Revers* : une ligne de plus sur l'écran de choix ; avec la variante B de la
     planche 7, trois minutes sont dites deux fois ; une durée affichée peut être lue, malgré les
     mots, comme celle de l'envie — la phrase ne nomme pas l'envie pour l'éviter.

4. **Le bouton de fin de partie : « Une autre grille » ou « Encore une » ?** (planche 6, A ou B)
   - (a) **« Une autre grille »**.
   - (b) « Encore une » (le provisoire de la maquette).
   - **Recommandation : (a).** « Encore » pousse à la répétition, ce que Q2 met en garde contre
     (« Jouez autant que vous voulez », la boucle « envie → téléphone » : C12, C14) ; « Une autre
     grille » dit seulement ce que fait le bouton. *Revers* : un libellé plus long (il tient sur
     328 px) ; il s'écarte du nom que la maquette et la fiche S6 emploient — S6 reprendra le mot que tu
     retiens.

5. **Relier : dire sur l'écran de choix comment revenir en arrière ?** (seulement si tu retiens
   « repasser sur son trait » à la planche 3 ; la maquette le suggère dans son revers)
   - (a) **Non** : `ligne-relier` = « Un seul trait, par toutes les cases. »
   - (b) Oui : `ligne-relier-retour` = « Un seul trait, par toutes les cases. Repassez dessus pour
     revenir. »
   - **Recommandation : (a).** Revenir sur son trait du doigt est le geste qu'on essaie de soi-même,
     et les quatre lignes restent d'une phrase chacune. *Revers* : qui ne le devine pas reste dans une
     impasse sans indice, dans un jeu qui n'a pas de mot ; (b) l'évite, au prix d'une phrase de plus,
     la seule ligne qui en ait deux.

## Ce que tu rends à cet arrêt

Liste fermée. S5 reporte tes réponses dans ce doc ; rien ne passe au code sans elles.

1. **Relecture G1** : chaque ligne du **texte de l'outil** (`titre`, `accroche`, `principe`,
   `proposition`, `consigneFiche`) et chaque **mot des écrans** par clé (écran de choix, noms et
   lignes des jeux, textes dans les jeux, noms lus par le lecteur d'écran, fin de partie, repère des
   trois minutes) — validée, corrigée (avec ta correction, mot pour mot) ou refusée.
2. **Une réponse à chacun des cinq arbitrages** (n° 1 à 5).
3. **Tes choix sur la maquette** — le texte rendu par « Copier mes choix » :
   https://claude.ai/artifact/8nzPaUYsNa9mFyzacPcQH3 (`design/maquettes/jouer.html`). Ce que les
   sources en disent, pour t'aider sans choisir à ta place :
   - planche 2 : le tracé en miroir est, en laboratoire, une tâche pour provoquer la frustration ; Q1
     conseille de le garder facile (C4). Le jeu de la maquette n'a ni but ni fin, ce qui écarte ce
     ressort ; à symétrie égale, A est le plus lisible, C le plus dense ;
   - planches 3 et 4 : l'effet tient à l'attention mobilisée, et un jeu trop difficile fait décrocher
     (C3, C13) — c'est l'enjeu des tailles de grille, sans étude pour trancher entre elles ;
   - planche 5, « Quand la grille se remplit », et planche 6, C : Q2 propose, sans l'avoir évalué,
     « une fin naturelle vers trois minutes, sans mode infini » (C12) ; Emboîter et Dessin en miroir
     se jouent sans fin dans toutes les variantes, et C enchaîne les grilles sans pause ;
   - planche 6, B : tout mot de fin glisse vers le compliment ; « Grille complète. » constate sans
     féliciter ;
   - planche 7 : aucune étude ne compare un jeu avec et sans chrono (C13) ; A en a l'allure, B dit une
     fois la durée du jeu, C n'en dit rien pendant le jeu ;
   - planche 1, « Au hasard » et « Retour » : aucune source, choix de forme seul.
