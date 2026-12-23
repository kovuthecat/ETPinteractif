# L4 « Apprendre » — doc d'autorité : les quatre dossiers, leurs quiz, le texte du « 4D », les suggestions

Maquette : https://claude.ai/artifact/Mg7TNTsCetTvmaaXZtS9yo · source `design/maquettes/L4-dossiers.html` · choix de Thibault : faits le 2026-12-12 (arrêt de la vague 4 du plan P11), sans remarque — écrits pour le code en fin de doc, section « Forme arrêtée »

> **Statut : validé à la gate G1 le 2026-12-12** (arrêt de la vague 2 du plan P11). Les quinze
> arbitrages sont tranchés : réponses en fin de doc (« Décisions tranchées »), reportées dans les
> sections ; une réponse qui diffère de la recommandation d'origine la remplace partout. Ce qui reste
> ouvert est listé juste en dessous (« En attente »), avec les sessions du plan qu'il bloque. Une
> phrase marquée **« à revalider »** a été réécrite en S5 à la demande de la relecture, dans les
> limites de sa source : elle repasse sous tes yeux avant d'être codée.
>
> Rédigé le 2026-12-12 (plan P11, session S4) ; réponses G1 intégrées le même jour (P11/S5).
> Étape 4 du circuit `recherche-preuve-etp` : la source
> brute est déposée (S1, S2), ce doc la cite.
>
> Sources :
> - **Rapports Q1 à Q4** : `docs/evidence-tabac/2026-12-12-rapport-openevidence-app-patient-L4-q1.md`
>   (dépendance, manque, habitudes, émotions, volonté), `…-q2.md` (nicotine, fumée, récepteurs,
>   substituts), `…-q3.md` (risques, bénéfices, diminution, auto-affirmation), `…-q4.md` (faux pas,
>   rechute, tentatives, quiz). Prompt à côté : `…-prompt-openevidence-app-patient-L4.md`. Rapports
>   bruts, non retouchés.
> - **Sources françaises** : `docs/evidence-tabac/2026-12-12-sources-documentaires-L4.md` (relevé de
>   S2, pages numérotées F1 à F62, lues le 2026-12-12). « D1 » = recommandation HAS d'octobre 2014,
>   « D2 » = son argumentaire (déjà relevés en L2, `2026-12-09-sources-francaises-L2-has-sft.md`).
> - **Pour le « 4D »** : `docs/evidence-tabac/2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q1.md`
>   (« L3-Q1 ») et `docs/evidence-tabac/2026-07-10-rapport-openevidence-sevrage.md` (« SEV », d'où
>   vient le texte actuel de l'outil).
> - **Textes déjà validés** : `docs/patient/L3-tenir-ajouts.md` (« L3-aj », validé en G1 le
>   2026-12-11 ; « G1 n° 4 » = sa décision tranchée n° 4).
>
> **Convention de citation** : « Q1 §3 [10] » = rapport Q1, section 3, référence n° 10 de ce rapport ;
> « Q1 synthèse » = paragraphe d'ouverture du rapport ; « Q1 chiffres » = sa section « Chiffres :
> affichables ou non » ; « F23 » = page F23 du relevé de S2 ; « E24 » = document E24 du relevé de L3
> (`docs/evidence-tabac/2026-12-11-sources-documentaires-L3-ajouts.md`) ; « D1 p. 33 (AE) » = HAS 2014, page 33,
> grade AE (accord d'experts). **Les sources françaises priment sur les rapports quand elles
> divergent** ; chaque divergence est dite là où elle joue. Les phrases entre guillemets destinées à
> l'app sont, sauf mention contraire, du **texte validé** (G1 du 2026-12-12) : elles se recopient mot
> pour mot. **sans source** = une phrase d'écran qu'aucune source ne porte : chacune est listée au §Z
> et gardée par décision (G1 n° 6). **à revalider** = phrase réécrite en S5 (voir le statut).
> **[seuil inventé]** = un nombre sans source (aucun dans ce doc à ce jour).
>
> Ce doc décide **les mots et leur découpage en écrans**. La forme (nombre de planches, mise en page,
> animation) se décide dans la maquette (S6, S7) : une idée d'illustration écrite ici est une piste
> pour elle, pas une consigne.

## En attente

Ce que la relecture G1 du 2026-12-12 n'a pas tranché, ou a renvoyé à plus tard. Rien de ceci ne se
tranche par défaut ; chaque point dit ce qu'il bloque.

**Bloquants pour une session du plan**

1. **D2, la forme du chiffre « jusqu'à la moitié »** (G1 n° 11 : les trois chiffres sont gardés, mais
   « jusqu'à la moitié » ne se dessine pas sur un pictogramme de 100 silhouettes). Deux issues, posées
   par la relecture, « à trancher avant la maquette » :
   - (i) écrire « environ une sur deux » (la HAS écrit « tue un fumeur sur deux », F24) et garder le
     pictogramme : « Parmi les personnes qui fument toute leur vie, environ une sur deux mourra d'une
     maladie due au tabac. » [F24 ; Q3 chiffres [5, 15, 18]] — **à revalider** ;
   - (ii) garder « jusqu'à la moitié » et renoncer au pictogramme (l'illustration et le titre de
     l'écran, « Sur 100 personnes », sont alors à reprendre).

   Bloque : **S13** (dossier 3). Toujours ouvert après la maquette : elle n'a pas dessiné D2, faute
   de réponse, et les choix du 2026-12-12 ne le tranchent pas.
2. ~~Le lien de sécurité du dossier 2 : depuis B5 ou depuis B7~~ — **tranché le 2026-12-12 sur la
   maquette : depuis B7** (« Forme arrêtée », §1). Ne bloque plus rien.
3. ~~La place réservée d'un dossier sur la carte « À lire aujourd'hui »~~ — **confirmée le
   2026-12-12 sur la maquette** (option c, cas de `fiche-confiance` montré) : les règles du §I
   s'appliquent telles quelles (« Forme arrêtée », §7). Ne bloque plus S15.
4. ~~Ce que le quiz retient~~ — **tranché le 2026-12-12 sur la maquette : « dossier lu »** (§H ;
   forme codable : « Forme arrêtée », §5). L'entrée « dossier déjà lu » des suggestions existe donc
   (G1 n° 14, §I). Ne bloque plus S10 ni S15.
5. **Le texte des 16 questions de quiz** (§G) : la relecture n'y a pas répondu en propre. Les
   questions, leurs choix et leurs retours restent dans l'état de S4, **non validés**. Bloque : **S12**
   (quiz du dossier 1), **S13** (quiz 2 et 3), **S14** (quiz 4). La maquette a montré les questions
   du dossier 2 marquées « non relues » ; choisir la forme du quiz (planche 3) ne les a pas validées.
6. **Phrases réécrites ou ajoutées en S5, marquées « à revalider »** :
   - B3 : les effets de la nicotine rattachés à « beaucoup moins que fumer » ;
   - D6 : « presque autant de fumée », vérifié sur F44 et F48 (« quasiment autant ») et donc gardé ;
     mais le rapport Q3 parle d'une compensation partielle. Si tu suis le rapport plutôt que la page
     française, la phrase devient : « Et l'on a tendance à tirer plus fort sur les cigarettes qui
     restent, ce qui reprend une partie du bénéfice. » [Q3 §4 [39]] ;
   - le libellé du lien de sécurité (§A, « Le lien de sécurité ») : l'accroche existante de la
     section « Les limites » de L2 ;
   - §C, surfaces voisines : `docs/BRIEF_TABAC.md` l. 199, relevée en S5, à marquer « écartée » ;
   - D2 : la forme (i) du point n° 1.

   Bloque : **S13** (dossiers 2 et 3) et **S9** (pour la ligne de `BRIEF_TABAC.md`), si elles
   changent encore.

6 bis. **Qui applique la décision n° 10 (surfaces voisines)** : le plan ne la confie à personne. S9
   (« 4D ») a pour consigne de lister ces surfaces au bilan **sans les corriger** (S9, T2, étape 3,
   écrite avant la G1), et plusieurs de leurs fichiers ne sont dans la zone d'aucune session :
   `src/features/tabac/idees-recues/data.ts` (`vf-vague`, `vf-tentatives`) et `docs/BRIEF_TABAC.md`.
   `src/patient/compagnon/fiches.ts` (`fiche-envies-soir`) est dans la zone de S15,
   `src/content/tabac/modulation.ts` (`IDEES_FAUSSES` n° 5) dans celle de S13. À rattacher par
   l'orchestrateur (par exemple : zone de S9 étendue à ces fichiers). Bloque : **S9**, qui sinon
   laisse « 3 à 5 minutes » dans « Idées reçues » de la consultation.

**Non bloquants (à vérifier, sans arrêter le plan)**

7. **Outil HAS « Les TNS en pratique »** : contrôler sur le PDF la phrase « une nicotinémie relativement
   constante ». Si elle n'y est pas, l'écran B6 (variante b retenue) tient sur Q2 §2 [26] seul (G1 n° 1).
8. **Les citations françaises reprises mot pour mot** (pages F, D1, D2) restent à revérifier au
   navigateur.
9. **Le refrain du thème** (« C'est la fumée qui rend malade… ») : traité à part, plus tard (G1 n° 9).
   **À inscrire dans `TASKS.md`** — non fait en S5 (session de vague parallèle : `TASKS.md` est écrit
   par le moteur ou la clôture du plan).
10. **Les écrans qui débordent dans la forme retenue** (planche 1, A ; mesure du navigateur de
    Thibault à 360 × 640) : **A3** (dossier 1, codé par **S12**) ; **B4**, **B7** avec son lien de
    sécurité, **D6** (dossiers 2 et 3, codés par **S13**). La forme A a été choisie en connaissance
    de ce débordement, sans remarque : le texte défile sous les boutons, qui restent en place
    (« Forme arrêtée », §1), et **aucun texte n'est raccourci**. Reste à traiter, et ne se tranche
    pas par défaut : faut-il en plus réduire l'illustration des écrans longs (piste de la planche,
    non choisie) ? À juger à l'écran : S16 mesure ces quatre écrans et les consigne pour Thibault.
    Ne bloque aucune session.

## Ce qui manque, dit d'emblée

- **Les quatre rapports existent et sont complets** (aucun code 1, aucun avertissement d'extraction ;
  Q1 a été reposée une fois après un premier rapport hors sujet, P11/S1). Le relevé de S2 existe.
  Aucune section ne s'écrit donc « avec ce qui existe » faute de rapport.
- **Société francophone de tabacologie : rien.** Son site a refusé toute connexion pendant S2 ;
  aucune position de la SFT n'est citée dans ce doc, sur aucun point.
- **Les trois composantes de la dépendance** ne sont définies par aucune page HAS lue : ce sont des
  mots de Tabac Info Service et d'ameli (F1-F3, F5, F8, F9). Le mot « gestuelle » n'est écrit nulle
  part ; les pages disent « comportementale ».
- **Saturation continue des récepteurs** : aucune institution ne l'écrit (S2, §2c) ; le rapport Q2 la
  classe en imagerie, inférence et hypothèse, et range « le patch sature vos récepteurs » parmi les
  formulations à éviter (§B, en tête de l'écran B6).
- **Durée d'une envie** : aucune source ne donne « 3 à 5 minutes » (S2 « Non trouvé » ; L3-Q1 §1 [9]).
- **Nombre moyen de tentatives** : aucune page française ouverte n'en donne ; Santé publique France
  écrit que les chances « diminueraient » avec le nombre de tentatives (F62).
- **Exercice des valeurs** : aucune étude dans une app utilisée seule ne montre d'effet ; les essais
  en ligne et en app sont nuls ou inverses (Q3 §5).
- **Quiz** : l'effet de test est établi chez des étudiants et des soignants, jamais dans le tabac
  (Q4 §6).
- **Recommandation HAS actualisée** : toujours non trouvée (la HAS de 2014 reste la référence lue).

## 0. Règles communes aux dossiers

- **Un dossier = 5 à 8 écrans courts.** Un écran = un titre de quelques mots et un texte d'**au plus
  trois phrases**, lisible à voix haute.
- **Chaque phrase d'écran porte sa source** entre crochets, ou la mention « sans source ». Le titre
  d'un écran n'est pas une phrase : il reprend les mots du texte qu'il coiffe et n'avance rien qu'il
  ne dise.
- **Une idée d'illustration animée par écran**, en une ligne : ce qui bouge, ce que ça montre. Les
  dossiers sont animés en SVG/CSS, sans vidéo ni réseau (décision du 2026-12-12).
- **Vouvoiement, pas de jargon** ; un terme technique s'explique une fois, là où il apparaît.
- **Les trois objectifs** (« je prépare un arrêt », « je diminue », « j'ai arrêté ») : chaque écran dit
  s'il vaut pour les trois, ou pour lequel il ne vaut pas, et ce qui change alors. Le dossier lui-même
  est le même pour tous : un écran qui ne vaut pas pour un objectif est retiré pour lui, ou précédé
  d'un écran propre à cet objectif écrit dans ce doc (écran F0) — jamais réécrit en cachette.
- **Ni dose, ni pronostic, ni catégorie de personne, ni marque, ni durée fixe d'une envie**
  (`docs/patient/BRIEF.md`, « Ce qu'elle ne fait pas »). Une forme de substitut se nomme par son type
  (patch, gomme, pastille), jamais par sa marque.
- **Pas de chiffre de santé** hors des trois que les rapports donnent comme affichables (« environ
  73 000 bouffées par an », « environ 7 000 substances », « jusqu'à la moitié ») : tous trois
  s'affichent (tranché, G1 n° 11 ; la forme du troisième sur l'écran D2 est en attente, point n° 1).
  Un chiffre faux ne s'affiche pas non plus comme mauvaise réponse d'un quiz. Le
  39 89 et le temps d'une situation de quiz (« il y a deux jours ») ne sont pas des chiffres de santé.
- **Le renvoi vers un professionnel** reprend mot pour mot la phrase validée (L3-aj, G1 n° 8) : « Être
  accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un médecin,
  une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89. »

## 1. Ce qui affaiblit la preuve, à lire avant le reste

1. **Un dossier lu seul, sur un téléphone, n'a pas d'effet démontré sur l'arrêt.** Les apps seules ne
   montrent pas d'efficacité à long terme ; leur effet apparaît quand elles accompagnent un traitement
   (Q1 « Transpositions » [3-5]). D'où le renvoi vers un professionnel et le 39 89 dans chaque dossier.
2. **Le modèle des trois composantes est pédagogique, pas validé** : les catégories se recouvrent, et
   la littérature internationale raisonne en deux axes, nicotine et comportement appris (Q1 §1 [1][7][9-10]).
3. **« Dépendance, pas manque de volonté » n'a jamais été testé en essai** ; une explication
   biologique peut accroître le fatalisme (transposition de la santé mentale ; Q1 §6). Le message
   doit toujours dire, dans le même écran, que la dépendance diminue.
4. **La saturation des récepteurs n'est pas démontrée sous patch** chez l'humain : imagerie chez des
   fumeurs qui fument, inférence pharmacologique, hypothèse (Q2 §2 [19-25]).
5. **Le cadrage par les gains a un avantage modeste et bref** ; les messages de peur n'agissent que si
   la personne se sent capable d'agir (Q3 synthèse [4-7]).
6. **Aucun essai ne montre un bénéfice de santé à long terme de la seule diminution** (Q3 §4 [14]).
7. **L'auto-affirmation est nulle ou inverse en ligne et en app** (Q3 §5 [9-10]).
8. **« Une cigarette n'efface pas le chemin fait » n'est testée par aucune étude**, et le risque de
   banaliser la cigarette est réel (Q4 §4).
9. **L'analyse de la situation après un faux pas n'a pas montré d'effet préventif** en essai (RR 0,99,
   non affichable ; Q4 §3 [6-7]) : le dossier ne la présente pas comme une méthode qui empêche la
   rechute.
10. **Toutes les données sur le faux pas viennent d'essais encadrés** par des soignants (Q4
    « Transpositions »).

---

## A. Dossier 1 — « Pourquoi c'est si dur »

Titre définitif (tranché, G1 n° 5 : option a).

### Ce que disent les sources

- **Les trois composantes** : Tabac Info Service parle de « triple dépendance » (F5) et la décrit en
  physique, psychologique et comportementale (F1, F3) ; ameli de même (F8, F9). La HAS ne les nomme
  pas (S2 §1a). Le rapport Q1 garde le fond (trois courants de recherche solides : pharmacodépendance,
  conditionnement, soulagement des émotions) mais avertit que les catégories se recouvrent, et qu'il
  faut éviter « trois dépendances bien séparées » (Q1 §1 [7][10]).
- **Le mot de la troisième composante** : la décision du 2026-12-12 dit « gestes » ; les pages disent
  « comportementale » (habitude de fumer en faisant une certaine action, F3 ; « cigarette réflexe »,
  « rituel quotidien », F8). Tranché (G1 n° 5) : **« les habitudes »**, plus large que les gestes (le
  café, la pause, le lieu) et compris sans explication.
- **Le message de fond** : « Si c'est difficile, ce n'est pas un manque de volonté : la nicotine crée
  une vraie dépendance. Et cette dépendance diminue avec le temps et avec de l'aide. » est la
  formulation soutenue (Q1 §6 [35-37]). **Le risque que le rapport signale** : 35 % des fumeurs se
  croient « trop dépendants pour arrêter » ; croire la dépendance modifiable va avec plus de confiance
  (Q1 §6 [35][37-38]). La seconde phrase n'est donc pas un ajout : elle porte le contrepoids et ne se
  sépare jamais de la première. À éviter : « dépendant(e) à vie », « la volonté ne sert à rien ».
- **Le manque** : signes validés (irritabilité, anxiété, humeur triste, concentration, impatience,
  insomnie, agitation, envie, appétit) ; **la fatigue n'est pas un signe validé** (Q1 §3 [1][10]). La
  HAS donne la même liste, sans la fatigue (D1 p. 31) ; Tabac Info Service cite la fatigue (F4, F7) :
  la HAS et le rapport concordent, je suis la HAS. Nommer les signes a une valeur éducative directe :
  les personnes ne les reconnaissent souvent pas (Q1 §3 [1]).
- **Durée** : pas de compte à rebours. Les sources donnent des durées qui ne se recoupent pas
  (« quelques jours à quelques semaines », F6 ; « 4 à 8 semaines », F7 ; « 2 à 4 semaines », D2 p. 10 ;
  envies possibles pendant des années, D2 p. 10). Formulation soutenue : « le plus fort dans les
  premiers jours, puis diminue nettement au fil des semaines » (Q1 §3 [10, 22, 24]).
- **Pour « je diminue »** : le manque peut aussi apparaître quand on réduit (Q1 §3 [22]). Pour les
  fumeurs non quotidiens, le volet « manque » s'applique moins (Q1 « Transpositions » [27]) : le
  dossier ne le dit pas (ce serait une catégorie de personne), il évite seulement d'affirmer que tout
  le monde ressent le manque.
- **Émotions** : la cigarette soulage « en grande partie » la tension créée par le manque, pas
  « uniquement » (Q1 §5 [7][12]). À éviter : « fumer ne calme pas du tout » (nie le ressenti).
- **Message de sécurité** : le rapport le dit « indispensable sans soignant » (médicaments dont
  l'élimination change à l'arrêt, humeur très basse ; Q1 §5). L'app patient l'a déjà en L2
  (`MEDICAMENTS_A_SIGNALER`, `SIGNES_URGENCE`, `src/content/tabac/modulation.ts`) ; le dossier ne le
  recopie pas. Tranché (G1 n° 12, option b étendue) : **un lien vers cette section de L2 part des
  écrans A3 et A6** (et d'un écran du dossier 2, §B).
- **Le lien de sécurité** (A3, A6, dossier 2) : il mène à la section « Les limites » du protocole de
  L2 (`SECTIONS_PROTOCOLE`, id `limites`, `src/content/tabac/modulation.ts`), qui porte
  `MEDICAMENTS_A_SIGNALER` et `SIGNES_URGENCE`. Son libellé reprend l'accroche déjà en place de cette
  section, « Quand demander conseil avant d'ajuster seul. » — aucune phrase nouvelle ; forme du
  lien : une ligne sous le texte, avec un petit pictogramme (tranché sur la maquette, « Forme
  arrêtée », §1). **à revalider** (choix du libellé fait en S5).

> **Amendé le 2026-12-23** (`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 16) :
> le lien « Quand demander conseil avant d'ajuster seul. » est réservé aux pages des substituts. Il quitte
> **A3 et A6** (et, dans `L4-apprendre-suite.md`, A8 « Et le poids ? » et B8 « La vapoteuse ») ; un seul écran
> de dossier le porte, **B7 « Associer deux formes »** du dossier 2. Les écrans qui le perdent renvoient déjà à
> un professionnel par leur texte, inchangé. Les mentions « A3, A6 » ci-dessous valent histoire.

### Les écrans — texte validé (G1 du 2026-12-12)

**A1 — Ce n'est pas une question de volonté**
- « Si c'est difficile, ce n'est pas un manque de volonté : la nicotine crée une vraie dépendance. »
  [Q1 §6 [35-37] ; F13, F16]
- « Et cette dépendance diminue avec le temps et avec de l'aide. » [Q1 §6 [35-37] ; F12 « Petit à
  petit, le besoin diminue »]
- *Illustration* : un nœud serré au centre de l'écran se desserre lentement, boucle après boucle,
  sans jamais se rompre d'un coup.
- *Objectifs* : les trois.

**A2 — Trois fils emmêlés**
- « On parle souvent de trois dépendances : au corps, aux habitudes et aux émotions. » [F5 ; F1, F3,
  F8, F9]
- « Elles ne sont pas séparées : une émotion peut déclencher l'envie, et le manque se ressent aussi
  dans l'humeur. » [Q1 §1 [7][10]]
- « Toutes les trois se travaillent. » [sans source — le rapport le dit de deux composantes, nicotine
  et habitudes apprises (Q1 §1 [1, 9]) ; l'étendre aux trois est une reformulation, gardée (G1
  n° 6)]
- *Illustration* : trois fils de couleur (corps, habitudes, émotions) se tressent en une seule corde ;
  un point lumineux passe d'un fil à l'autre aux croisements.
- *Objectifs* : les trois.

**A3 — Le corps réclame : le manque**
- « Quand le taux de nicotine baisse, le corps la réclame : c'est le manque. » [Q1 §2 [1][12] ; F11]
- « Irritabilité, nervosité, tristesse, mal à se concentrer, sommeil perturbé, faim : ce sont souvent
  des signes de manque. » [Q1 §3 [1][10] ; D1 p. 31]
- « Ils montrent que le corps se réadapte, et il existe des aides contre eux : un pharmacien ou un
  médecin peut vous conseiller. » [Q1 §3 [25-26]]
- *Illustration* : une jauge de nicotine descend ; autour d'une silhouette s'allument, un à un, de
  petits pictogrammes (éclair, nuage, lune barrée, assiette) ; une main tendue apparaît à côté.
- *Lien* : vers la section de sécurité de L2 (G1 n° 12 ; libellé et cible : §A, « Le lien de
  sécurité »).
- *Objectifs* : les trois (le manque apparaît aussi en réduisant, Q1 §3 [22]).

**A4 — Le manque passe**
- « Pour la plupart des gens, le manque est le plus fort dans les premiers jours, puis diminue
  nettement au fil des semaines. » [Q1 §3 [10, 22, 24] ; F6]
- « Des envies peuvent revenir plus tard, surtout dans certaines situations. » [Q1 §3 [7, 12, 24] ;
  D2 p. 10 ; F5]
- « Ce n'est pas un échec : elles deviennent en général moins fréquentes. » [Q1 §3]
- *Illustration* : une ligne de vagues, haute au départ, puis des vagues plus basses et plus
  espacées ; aucune graduation de temps sous la ligne (pas de compte à rebours).
- *Objectifs* : les trois ; pour « je diminue », les « premiers jours » sont ceux d'une baisse, la
  phrase reste vraie telle quelle.

**A5 — Des habitudes apprises**
- « Le café, un verre, la pause, voir quelqu'un fumer : le cerveau a associé ces moments à la
  cigarette, et l'envie peut surgir automatiquement. » [Q1 §4 [7, 27] ; F3, F8]
- « Un paquet par jour, c'est environ 73 000 bouffées par an : un geste aussi répété devient
  automatique. » [Q1 §4 [6] ; Q1 chiffres — affiché : G1 n° 11]
- « Repérez vos moments à risque et prévoyez quoi faire à la place. » [Q1 §4 [6, 30] ; D1 p. 32]
- *Illustration* : une tasse, un verre, une horloge de pause s'allument tour à tour, chacun relié à
  une cigarette par un pointillé ; à la fin, un pointillé se détourne vers un verre d'eau.
- *Objectifs* : les trois. « Un paquet par jour » est un ordre de grandeur, pas la consommation de la
  personne ni une catégorie.

**A6 — Ce que la cigarette calme**
- « La cigarette calme surtout la tension créée par le manque de nicotine entre deux cigarettes. »
  [Q1 §5 [7, 12]]
- « Les premiers jours sans fumer, on peut se sentir plus nerveux ou à fleur de peau : c'est attendu,
  et ça passe. » [Q1 §5 [23, 31]]
- « En moyenne, les personnes qui ont arrêté se sentent moins stressées et moins anxieuses que celles
  qui continuent. » [Q1 §5 [32] ; Q3 §3 [35] ; F50]
- *Illustration* : une courbe de tension en dents de scie (elle monte entre deux cigarettes, retombe
  à chacune), puis, sans cigarettes, elle s'aplatit doucement.
- *Lien* : vers la section de sécurité de L2 (G1 n° 12 ; libellé et cible : §A, « Le lien de
  sécurité »).
- *Objectifs* : les trois ; pour « je diminue », la deuxième phrase parle d'un arrêt à venir et reste
  vraie.

**A7 — Se faire aider**
- « Utiliser une aide, ce n'est pas tricher : c'est mettre les chances de son côté. » [Q1 §6 [2, 35] ;
  `IDEES_FAUSSES` n° 4, déjà dans l'app]
- « Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un
  médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89. »
  [L3-aj G1 n° 8 ; Q1 §1 [1-2] ; D1 p. 22, p. 29]
- *Illustration* : un chemin en montée ; deux rampes apparaissent de part et d'autre (une pour le
  manque, une pour l'accompagnement), et la silhouette avance d'un pas plus sûr.
- *Objectifs* : les trois ; pour « je diminue », « réussir son arrêt » vise l'arrêt à venir (même
  phrase que L3, déjà validée pour tous).

### Ce qui ne s'affiche pas

- Aucune durée du manque, aucun délai de retour des récepteurs à la normale (« 21 jours »,
  « 6 à 12 semaines », « 2 à 3 mois » de F5) : imagerie, petits effectifs, risque de compte à rebours
  (Q1 chiffres [14-15]).
- La fatigue comme signe de manque (non validée, Q1 §3).
- « Trois dépendances bien séparées » ; « le physique, c'est trois semaines de patch, le reste c'est
  la volonté » (Q1 §1).
- « Dépendant(e) à vie », « la volonté ne sert à rien », « cerveau câblé à vie » (Q1 §2, §6).
- « Shoot de dopamine », « le cerveau ne sait plus produire de plaisir » (Q1 §2).
- « Fumer ne calme pas du tout » (Q1 §5).
- Les taux de rechute, les pourcentages de dopamine, « 70 % des fumeurs veulent arrêter » (chiffre
  américain ; Q1 chiffres).
- Toute invitation à s'exposer à ses déclencheurs « pour ne plus rien ressentir » (Q1 §4 [30]).

---

## B. Dossier 2 — « Nicotine et fumée »

Titre définitif (tranché, G1 n° 5 : option a). Ce dossier porte ta demande propre (la saturation
continue des récepteurs, écran B6 ; tranché, G1 n° 1 : variante B6-b).

### Ce que disent les sources

- **La nicotine accroche, c'est surtout la fumée qui rend malade.** Le mot « surtout » est exigé : la
  nicotine n'est pas cancérigène (F16, F23, F9 ; Q1 §2 [21]) et, aux doses des substituts, aucun excès
  d'événements cardiovasculaires majeurs ni de cancer n'a été montré chez l'humain, mais elle n'est pas
  anodine : effets aigus sur le cœur et la tension, palpitations, données à long terme manquantes,
  toxique pour un enfant qui l'avale (Q2 §1). À éviter : « sans danger », « ne fait rien au cœur »,
  « ce n'est que la fumée » (Q2 §1).
- **Divergence à trancher côté sources** : Tabac Info Service écrit que la nicotine « ne présente pas
  de danger » (F16) ; une autre de ses pages lui rattache infarctus et AVC (F14, attribution ambiguë,
  à rouvrir au navigateur). Je suis le rapport Q2 et la HAS (« pas d'effet indésirable grave
  identifié » pour les substituts, D1 p. 22) : **jamais « sans danger »**.
- **La fumée** : « 7 000 substances, dont 70 cancérigènes connus » (INCa F23, ameli F9) ; Tabac Info
  Service et Santé publique France (version anglaise) écrivent encore « 4 000, dont au moins 50 »
  (F15, F22). Le rapport Q2 donne « environ 7 000 substances, dont des dizaines de cancérigènes »
  comme affichable ; cette forme, qui tient avec les deux jeux de chiffres, est retenue et s'affiche
  (G1 n° 11). « Le CO bouche les artères » est inexact (Q2 §1).
- **Vitesse** : la cigarette envoie la nicotine au cerveau en quelques secondes, les substituts en
  plusieurs heures ou dizaines de minutes ; preuve modérée, convergente, indirecte, en partie
  transposée de la cocaïne (Q2 §3 [1][25][28-30]). À éviter : « c'est uniquement la vitesse »,
  « les substituts ne rendent jamais dépendant ».
- **Combinaison** : patch + forme à prendre au moment d'une envie : plus d'arrêts à long terme qu'une
  forme seule (Cochrane 2023, certitude élevée ; Q2 §4 [8]) ; recommandée par la HAS (D1 p. 22) et
  présentée par Tabac Info Service et ameli (F33, F35). Le critère mesuré est l'abstinence, pas une
  « dépendance apaisée » ; le gain n'est démontré que pour l'arrêt, pas pour la diminution (Q2 §4).
- **Dépendance aux substituts** : rare (F36, F37 ; Q2 §5) ; continuer plus longtemps que prévu est
  beaucoup moins risqué que de reprendre la cigarette (Q2 §5).
- **Deux situations que le rapport veut voir renvoyées à un professionnel** : la grossesse (substituts
  ni interdits ni anodins : en parler à une sage-femme ou à un médecin) et un infarctus ou un AVC
  récent (Q2 §1 [13]). Les nommer à l'écran reviendrait à parler d'une catégorie de personne : le
  dossier s'en tient au renvoi général (écran B7, qui nomme la sage-femme), et, tranché (G1 n° 12,
  option b étendue), **un lien vers la section de sécurité de L2 part aussi du dossier 2** — même
  cible et même libellé qu'au dossier 1 (§A, « Le lien de sécurité »). Son écran : **B7** (tranché
  sur la maquette le 2026-12-12 ; « Forme arrêtée », §1).
- **Les récepteurs** : voir l'en-tête de B6.

### Les écrans — texte validé (G1 du 2026-12-12)

**B1 — Deux rôles différents**
- « La nicotine rend dépendant. » [Q2 §1 ; F13, F21, F23]
- « Ce qui rend surtout malade, c'est la fumée : goudrons, monoxyde de carbone, particules et des
  milliers de substances, dont de nombreuses cancérigènes. » [Q2 §1 ; F9, F15, F23]
- *Illustration* : une cigarette se dédouble ; une petite clé (la nicotine) file vers le contour d'un
  cerveau, un nuage gris (la fumée) descend vers les poumons et le cœur.
- *Objectifs* : les trois.

**B2 — Ce que fait la fumée**
- « Quand le tabac brûle, il produit environ 7 000 substances, dont des dizaines sont cancérigènes. »
  [Q2 chiffres ; F9, F23 — affiché : G1 n° 11]
- « Le monoxyde de carbone prend la place de l'oxygène dans le sang. » [Q2 §1 [11, 18] ; F14]
- « C'est surtout elle qui abîme le cœur, les vaisseaux et les poumons, et qui cause des cancers. »
  [Q3 §1 [17-18] ; F9, F38]
- *Illustration* : dans un vaisseau, des globules rouges portent des bulles d'oxygène ; à l'arrivée
  de la fumée, des points gris prennent la place de certaines bulles.
- *Objectifs* : les trois.

**B3 — La nicotine n'est pas anodine pour autant**
- « La nicotine n'est pas cancérigène. » [F16, F23, F9 ; Q1 §2 [21]]
- « Elle a tout de même des effets : elle accélère le cœur et fait monter la tension, mais les
  substituts restent beaucoup moins risqués que de fumer. » [Q2 §1 [11] ; Q2 §1 « Formulation
  soutenue » ; D1 p. 22, p. 37] — **à revalider** : la relecture G1 demande de rattacher ces effets à
  « beaucoup moins que fumer », pour que la phrase, lue seule, ne détourne pas du patch. Texte d'avant :
  « Elle a tout de même des effets : elle accélère le cœur et fait monter la tension. » La fin ajoutée
  reprend mot pour mot la phrase de B5 (« beaucoup moins risqués que de fumer »), soutenue par Q2 §1.
- « Gardez patchs et gommes hors de portée des enfants et des animaux. » [Q2 §1 ; `SIGNES_URGENCE`,
  `modulation.ts`]
- *Illustration* : un cœur bat un peu plus vite à l'arrivée d'une clé de nicotine ; puis une boîte se
  ferme et monte sur une étagère haute.
- *Objectifs* : les trois.

**B4 — Pourquoi la cigarette accroche autant**
- « La nicotine agit comme une clé sur des serrures du cerveau. » [Q1 §2 [1, 11]]
- « La cigarette l'y envoie en quelques secondes : c'est l'une des raisons pour lesquelles elle
  accroche autant. » [Q2 §3 [1, 25] ; Q1 §2 [1, 6] ; F25]
- « Avec le temps, le cerveau s'adapte à la nicotine ; sans elle, il lui faut du temps pour se
  réadapter. » [Q1 §2 [12-14]]
- *Illustration* : des clés arrivent par salves rapides sur une rangée de serrures ; au fil des
  salves, de nouvelles serrures apparaissent sur la rangée.
- *Objectifs* : les trois.

**B5 — Les substituts : la nicotine sans la fumée**
- « Les substituts apportent de la nicotine sans la fumée. » [Q2 §1 ; F17, F21]
- « Ils la libèrent lentement, ce qui explique qu'ils accrochent beaucoup moins. » [Q2 §3 ; F25, F37]
- « Ils sont beaucoup moins risqués que de fumer. » [Q2 §1 ; D1 p. 22, p. 37 ; F24]
- *Illustration* : deux courbes côte à côte : la cigarette en pics serrés, le substitut en une colline
  lente et basse.
- *Lien de sécurité* : pas ici — il part de B7 (tranché sur la maquette, « Forme arrêtée », §1).
- *Objectifs* : les trois.

**B6 — Le patch, en continu** (écran des récepteurs — tranché, G1 n° 1 : variante B6-b, à-coups
contre continu)

- « La cigarette apporte la nicotine par à-coups : un pic, puis une baisse, et le manque revient. »
  [Q1 §2 [1][12] ; F25]
- « Le patch l'apporte lentement et en continu : le niveau reste stable, sans pics. » [Q2 §2 [26],
  §3 ; fiche `fiche-envies-soir`, déjà dans l'app]
- « Cela diminue le manque et l'envie de fumer. » [Q2 §2 [9]]
- *Illustration* : deux tracés : celui de la cigarette en dents de scie, celui du patch en ligne
  douce ; à chaque creux de la dent de scie, une flamme d'envie s'allume ; sous la ligne douce, les
  flammes sont plus petites et plus rares (jamais absentes : le patch diminue l'envie, il ne la
  supprime pas). Aucun récepteur à l'écran.
- *Objectifs* : les trois ; pour « je diminue », le gain du patch sur l'arrêt n'est pas démontré dans
  la stratégie « réduire pour arrêter » (Q2 §4) — l'écran ne promet aucun effet sur la réduction.
- *Ce qui soutient l'écran* : le pic et la baisse, établis chez l'humain (Q1 §2) ; la nicotine lente
  à pics bas, essais (Q2 §2 [26]) ; l'effet sur le manque, essais (Q2 §2 [9]). Le « cycle » pic →
  manque → envie n'est écrit par aucune page française comme tel (S2 §5) : il se reconstitue de deux
  constats établis. La HAS écrirait que le patch donne « une nicotinémie relativement constante »
  (outil HAS « Les TNS en pratique », restitution d'un agent, S2 §2c) : à contrôler sur le PDF ; si
  elle n'y est pas, l'écran tient sur Q2 §2 [26] (G1 n° 1 ; En attente, point n° 7).
- *Écartées* (G1 n° 1) : la variante sans récepteurs ni contraste (B6-a) et celle des récepteurs
  occupés en continu (B6-c, imagerie, inférence et hypothèse, non démontrée chez l'humain sous patch).

**Ce que le rapport Q2 dit de ta demande, pour mémoire.** Il ne la contredit pas sur le fond, il la
découpe :
- *Démontré chez l'humain, par des essais* : le patch diminue l'envie de fumer et l'humeur négative
  (pas la faim ni la prise de poids) ; la nicotine lente donne des pics plus bas et moins de
  récompense ; elle peut rendre une cigarette d'écart moins satisfaisante ; le patch commencé avant
  la date d'arrêt améliore l'abstinence (Q2 §2 [8][9][26]).
- *Imagerie humaine, chez des fumeurs qui fument* : une à deux bouffées occupent environ la moitié des
  récepteurs, une cigarette presque tous ; les récepteurs des fumeurs sont plus nombreux (Q2 §2
  [19-22]). Chiffres non affichables.
- *In vitro et animal* : le lien « désensibilisation → plus de récepteurs » (Q2 §2 [23-24]).
- *Hypothèse* : le manque viendrait des récepteurs qui redeviennent réactifs, et la nicotine le
  soulagerait en les réoccupant (Q2 §2 [25]).
- *Inférence* : sous patch, l'occupation des récepteurs est déduite des concentrations sanguines ;
  l'imagerie propre au patch est limitée (Q2 §2 [19]).
- *Trop large* : « lutter contre les mécanismes de l'addiction » — les substituts agissent sur le
  manque, pas sur les automatismes ni les déclencheurs (Q2 §2 [9]).
- **Le rapport range « le patch sature / bloque vos récepteurs » parmi les formulations à éviter.**
  Aucune institution française ne parle de saturation ; Tabac Info Service se contredit d'une page à
  l'autre sur ce que deviennent les récepteurs sous patch (F25-F31) ; la seule page qui écrit
  « saturer » (Revue du Praticien, F32, hors institution) ne relie pas cette saturation à l'envie ni
  à la dépendance (S2 §2c).

D'où la règle appliquée : l'imagerie, l'animal et l'hypothèse sont écrits ici, **jamais à
l'écran**.

**B7 — Associer deux formes**
- « Associer un patch et une forme à prendre au moment d'une envie (gomme, pastille…) augmente les
  chances de réussir son arrêt par rapport à un seul produit. » [Q2 §4 [8] ; D1 p. 22 ; F33, F35]
- « La forme à prendre aide à calmer les envies soudaines. » [Q2 §4 [26, 28] ; F33, F35]
- « Le choix et le réglage se font avec un pharmacien, un médecin, une sage-femme ou un infirmier. »
  [Q4 §3 ; L3-aj G1 n° 8]
- *Illustration* : la ligne douce du patch, et par-dessus, au moment où une flamme d'envie surgit,
  une petite pastille qui l'éteint.
- *Lien de sécurité* : **ici** (tranché sur la maquette le 2026-12-12, « Forme arrêtée », §1 ; cible
  et libellé : §A, « Le lien de sécurité »).
- *Objectifs* : vaut pour « je prépare » et « j'ai arrêté ». Pour « je diminue », la première phrase
  parle de l'arrêt et reste vraie, mais rien n'est dit de la réduction : le gain de la combinaison
  n'y est pas démontré (Q2 §4 [33]).

**B8 — Et si je garde les substituts longtemps ?**
- « Il arrive de continuer les substituts plus longtemps que prévu. » [Q2 §5 ; F33]
- « C'est beaucoup moins risqué que de reprendre la cigarette. » [Q2 §5]
- « Si l'arrêt des substituts est difficile, il peut se faire progressivement, avec l'aide d'un
  professionnel. » [Q2 §5 ; F28]
- *Illustration* : un escalier qui descend marche par marche, à son rythme, une main posée sur la
  rampe.
- *Objectifs* : les trois.

### La phrase de `IDEES_FAUSSES` sur la forme continue (tranché, G1 n° 7 : remplacée)

Texte actuel (`src/content/tabac/modulation.ts`, idée « On devient dépendant aux substituts. »,
champ `fait`, marqué « à revalider (Thibault) ») :

> « Cela arrive rarement. Même utilisés longtemps, les substituts n'ont pas montré de danger : ils sont
> moins nocifs que de continuer à fumer. Et la cigarette fonctionne par à-coups : un pic de nicotine,
> puis le manque, puis l'envie de rallumer. Une forme continue (le patch) associée à une forme
> ponctuelle (gomme, pastille…) casse ce cycle. Avec une nicotine présente en continu, ce
> fonctionnement s'apaise peu à peu, et la dépendance avec lui. »

Ce que la collecte en dit, phrase par phrase :

| Phrase | Verdict | Source |
| --- | --- | --- |
| « Cela arrive rarement. » | soutenue | F36, F37 ; Q2 §5 |
| « Même utilisés longtemps… moins nocifs que de continuer à fumer. » | soutenue | D1 p. 22, p. 37 ; F24 |
| « …par à-coups : un pic de nicotine, puis le manque, puis l'envie de rallumer. » | partiellement soutenue (le pic, la baisse ; le cycle n'est écrit nulle part comme tel) | Q1 §2 [1][12] ; F25 ; S2 §5 |
| « …associée à une forme ponctuelle… casse ce cycle. » | association soutenue ; « casse ce cycle » sans source | D1 p. 22 ; F33, F35 ; S2 §5 |
| « …ce fonctionnement s'apaise peu à peu, et la dépendance avec lui. » | **sans source** ; « apaise la dépendance » est explicitement à éviter (pas un critère d'essai) | Q2 §4 ; S2 §5 |

**La phrase n'est donc pas confirmée.** Texte validé qui la remplace (champ `fait`, G1 n° 7) :

> « Cela arrive rarement, et c'est beaucoup moins risqué que de reprendre la cigarette. Même utilisés
> longtemps, les substituts n'ont pas montré de danger : ils sont moins nocifs que de continuer à
> fumer. Ils libèrent la nicotine lentement, sans les à-coups de la cigarette, ce qui explique qu'ils
> accrochent beaucoup moins. »

Sources : [F36, F37 ; Q2 §5] · [D1 p. 22, p. 37 ; F24] · [Q2 §3 ; F25, F37]. La phrase sur la
combinaison sort de cette idée fausse, qui parle de dépendance aux substituts : elle a sa place dans
le dossier (écran B7), dans les mots du rapport (« augmente les chances de réussir son arrêt », « aide
à calmer les envies soudaines »). Le remplacement est le fait de S13 (`modulation.ts`, zone de S13).

### Ce qui ne s'affiche pas

- « La nicotine est sans danger », « ne fait rien au cœur », « ce n'est que la fumée » (Q2 §1).
- « Le patch sature / bloque vos récepteurs », « désactive l'addiction », « supprime l'effet de la
  cigarette » (Q2 §2) ; « apaise la dépendance » (Q2 §4) ; B6-c est écartée (G1 n° 1).
- Les pourcentages d'occupation des récepteurs, les milligrammes par cigarette, les risques relatifs
  (Q2 chiffres).
- « Le CO bouche les artères » (Q2 §1).
- « C'est uniquement la vitesse », « les substituts ne rendent jamais dépendant » (Q2 §3).
- « Avec deux produits, l'arrêt est assuré » ; un gain de la combinaison promis à qui diminue (Q2 §4).
- « Plus addictif que l'héroïne » (Q1 §2) — ameli écrit « tout comme le ferait une drogue telle que
  l'héroïne » (F10) : je ne le reprends pas.
- Toute marque, toute dose, tout dosage de patch ou de forme orale.

---

## C. Le texte du « 4D »

L'outil « Laisser passer la vague — les 4D » (`outil-vague-4d`) est **partagé avec la consultation**
(`src/content/tabac/outils.ts`, dont l'en-tête interdit de reformuler `principe`, `proposition` et
`consigneFiche` « sans repasser par le plan ») ; ses chaînes affichées vivent en dur dans
`src/features/tabac/boite-a-outils/VagueCraving.tsx`, dont un commentaire fige aussi les cartes des D
(`plans/extensions-tabac/X2.md`). **Le tableau ci-dessous est validé en bloc** (G1 n° 8, option a) :
c'est le « repasser par le plan » que ces en-têtes demandent, comme pour « Surfer sur l'envie »
(L3-aj §P). Il vaut pour l'app et pour la consultation, une seule fois, et se recopie tel quel (S9).
Le commentaire de `VagueCraving.tsx` qui fige les cartes (X2) tombe avec lui.

### Ce que disent les sources

- **Aucune étude n'établit une durée fixe d'une envie** (L3-Q1 §1 [9]) ; « 3 à 5 minutes » circule
  largement sans donnée solide (Q1 §3) et n'est dans aucune page française ouverte ; Tabac Info
  Service écrit « 2 à 3 minutes », sans source (F55 ; S2 « Non trouvé »).
- **Formulation déjà validée** pour « Surfer sur l'envie » (G1 du 2026-12-11) : « Une envie monte,
  atteint un pic, puis finit par redescendre, même si elle peut revenir. » Le rapport Q1 ajoute :
  « une envie forte finit par redescendre, même sans fumer » (Q1 §3).
- **D'où vient le texte actuel** : de la formulation suggérée par SEV (« L'envie dure 2 à 3 minutes,
  je peux attendre. Chronométrez si besoin : vous constaterez que l'envie passe réellement »). C'est
  une suggestion de présentation du rapport, pas une donnée.
- **La durée de l'exercice** : 3 minutes plausibles, non évaluées ; les exercices testés en
  laboratoire duraient 6 à 11 minutes (L3-Q1 §1 [9]). L'envie n'y baissait pas davantage avec
  l'exercice. Le minuteur de 180 s a été gardé pour « Surfer » comme **durée de l'exercice**
  (L3-aj §P).
- **Les 4D eux-mêmes** :
  - *Différer* (« attends 1 à 2 minutes, l'envie va passer ») et *De l'eau* (substitution
    comportementale : gomme, balle anti-stress, eau) : **recommandation d'experts** (ACC), effet non
    isolé en essai (SEV, « substitution et recadrage », « synthèse par mécanisme »).
  - *Se détendre — respirer* : **recommandation d'experts** ; preuve propre à chaque technique de
    relaxation limitée (SEV, « respiration contrôlée »).
  - *Détourner l'attention* : la diversion n'est pas à bannir (L3-Q1 §1 [15]) ; l'activité physique
    brève (« marchez un peu ») a une preuve **élevée pour l'effet immédiat sur l'envie** (SEV,
    « activité physique brève »). Le reste de « détourner » relève de l'avis d'experts.
  - Le champ `preuve: 'experts'` (« Recommandé par les experts en tabacologie ») est donc juste et
    reste inchangé.
- **Défauts déjà relevés au navigateur** (`docs/patient/revue-outils-2026-12.md`) : D15 (« La vague
  est en train de redescendre » s'affiche dès 3:00, au début de la montée) et D16 (« La vague est
  passée » à 3:00, alors que l'écran d'ouverture annonce « 3 à 5 minutes »). Les libellés ci-dessous
  les règlent pour le texte ; le reste de ces défauts relève de la maquette (S7).

### Le texte actuel en regard du texte validé (G1 n° 8, en bloc)

Toutes les chaînes affichées de l'outil, relevées par lecture du fichier ; « inchangé » est validé
aussi. **Texte validé, prêt à recopier par S9** : la colonne « Texte actuel » sert à retrouver la
chaîne dans le code, la colonne « Texte validé » la remplace mot pour mot.

| # | Champ ou chaîne | Texte actuel (mot pour mot) | Texte validé | Source |
| --- | --- | --- | --- | --- |
| 1 | `outils.ts` · `titre` | « Laisser passer la vague — les 4D » | **Inchangé** | La vague reste l'image de « Surfer » (L3-aj §P). |
| 2 | `outils.ts` · `accroche` | « L'envie monte, culmine, puis retombe d'elle-même en quelques minutes. » | « L'envie monte, atteint un pic, puis finit par redescendre, même si elle peut revenir. » | L3-Q1 §1 [9] ; formulation de « Surfer » validée (G1 2026-12-11) |
| 3 | `outils.ts` · `principe` | « Une envie de fumer est une vague de 3 à 5 minutes : elle redescend toujours, qu'on fume ou non. Les 4D — Différer, Détourner l'attention, se Détendre, boire De l'eau — aident à tenir pendant le pic. » | « Une envie de fumer monte, atteint un pic, puis finit par redescendre, même sans fumer, même si elle peut revenir. Les 4D — Différer, Détourner l'attention, se Détendre, boire De l'eau — aident à tenir pendant ce temps. » | L3-Q1 §1 [9] ; Q1 §3 ; SEV (4D : avis d'experts) |
| 4 | `outils.ts` · `proposition` | « Quand l'envie arrive, ne luttez pas de front : regardez l'heure, et tenez quelques minutes avec un des 4D. Chronométrez si besoin : vous constaterez que l'envie passe réellement. » | « Quand l'envie arrive, ne luttez pas de front : choisissez un des 4D et laissez passer le pic avec lui. Si l'envie revient, recommencez, ou essayez un autre D. » | Retire une promesse de SEV qui n'est pas une donnée ; L3-Q1 §1 [9][15]. La seconde phrase est une consigne d'usage : **sans source**, gardée (G1 n° 6). |
| 5 | `outils.ts` · `preuve` | `experts` (« Recommandé par les experts en tabacologie ») | **Inchangé** | SEV : consensus d'experts (ACC) |
| 6 | `outils.ts` · `consigneFiche` (imprimée aussi dans le livret du plan d'arrêt, `livretSections.tsx`) | « Différer · Détourner · Détendre · D'eau — l'envie passe en 3 à 5 min. » | « Différer · Détourner · Détendre · D'eau — l'envie monte, puis finit par redescendre. » | L3-Q1 §1 [9] |
| 7 | `VagueCraving.tsx` · introduction | « L'envie de fumer est une vague : elle monte, puis redescend d'elle-même — même sans cigarette. Les 4D aident à tenir pendant ce temps. » | « L'envie de fumer est une vague : elle monte, atteint un pic, puis finit par redescendre, même sans cigarette, même si elle peut revenir. Les 4D aident à tenir pendant ce temps. » | L3-Q1 §1 [9] ; Q1 §3 |
| 8 | `VagueCraving.tsx` · repos, titre | « Une envie arrive ? » | **Inchangé** | — |
| 9 | `VagueCraving.tsx` · repos, bouton | « J'ai une envie de fumer » | **Inchangé** | — |
| 10 | `VagueCraving.tsx` · repos, indication sous le bouton | « Ça dure en général 3 à 5 minutes » | « L'exercice dure 3 minutes. » | L3-aj §P (durée du minuteur = durée de l'exercice) ; L3-Q1 §1 [9] |
| 11 | `VagueCraving.tsx` · décompte (`CRAVING_DURATION = 180`, affiché « 3:00 » → « 0:00 ») | 180 s, présentées sous le titre « La vague est en train de redescendre » | **180 s inchangées**, présentées comme la durée de l'exercice (lignes 10, 12 et 18) ; le nom de la constante, non affiché, relève du code (signalé pour S9 : il dit « durée de l'envie ») | L3-aj §P ; L3-Q1 §1 [9] |
| 12 | `VagueCraving.tsx` · en cours, titre | « La vague est en train de redescendre » | « Laissez passer la vague » | Ne décrit plus une phase que la courbe ne montre pas (revue D15) ; L3-Q1 §1 [9] |
| 13 | `VagueCraving.tsx` · carte « Différer » | « Attendez encore un peu — l'envie ne fait que monter avant de redescendre. » | « Attendez encore un peu : une envie monte, puis finit par redescendre. » | L3-Q1 §1 [9] ; SEV (temporisation, avis d'experts) |
| 14 | `VagueCraving.tsx` · carte « Détourner l'attention » | « Occupez vos mains ou votre tête quelques minutes : marchez un peu, appelez quelqu'un. » | **Inchangé** (« quelques minutes » y est la durée du geste, pas celle de l'envie) | L3-Q1 §1 [15] ; SEV (activité physique brève) |
| 15 | `VagueCraving.tsx` · carte « Se détendre — respirez » et son indication « Inspirez 5s en le regardant grandir, expirez 5s » | (voir colonne) | **Inchangé** | SEV (respiration, avis d'experts) |
| 16 | `VagueCraving.tsx` · carte « D'eau » | « Buvez un verre d'eau, lentement, en petites gorgées. » | **Inchangé** | SEV (substitution, avis d'experts) |
| 17 | `VagueCraving.tsx` · indications sous les D | « Touchez un D pour agir — il aide à tenir pendant le pic de l'envie » · « Touchez à nouveau le D actif pour revenir à la vague » · « En pause. » · « Pause » · « Reprendre » | **Inchangé** | — |
| 18 | `VagueCraving.tsx` · fin, titre | « La vague est passée. » | « Fin de l'exercice. » | La fin du décompte n'est pas la fin de l'envie (revue D16) ; L3-Q1 §1 [9] |
| 19 | `VagueCraving.tsx` · fin, texte | « Elle reviendra peut-être, un peu plus tard ou plus faible. À chaque fois, elle redescend. » | « Si l'envie est encore là, vous pouvez recommencer. Elle peut revenir plus tard : à chaque fois, elle finit par redescendre. » | « Plus faible » est une promesse (le rapport dit « moins fréquentes », Q1 §3) ; L3-Q1 §1 [9]. Première phrase : consigne d'usage, **sans source**, gardée (G1 n° 6). |
| 20 | `VagueCraving.tsx` · fin, bouton | « Recommencer » | **Inchangé** | — |
| 21 | `VagueCraving.tsx` · bouton et aparté | « Préparer ma carte » · « En parler — Tabac Info Service 39 89. » | **Inchangé** | — |
| 22 | `VagueCraving.tsx` · carte imprimée, étape 1 | « L'envie monte » | **Inchangé** | — |
| 23 | `VagueCraving.tsx` · carte imprimée, étape 2 | « Elle retombe seule — 3 à 5 minutes » | « Elle finit par redescendre, même sans fumer » | L3-Q1 §1 [9] ; Q1 §3 |
| 24 | `VagueCraving.tsx` · carte imprimée, étape 3 et rubriques | « Pendant ce temps : » · « Mes parades — cochez vos préférées » · « En parler — Tabac Info Service » · « 39 89 » | **Inchangé** | — |
| 25 | `VagueCraving.tsx` · carte imprimée, consigne « Différer » (`FICHE_D_CONSIGNES`) | « Attendez encore un peu, l'envie va redescendre. » | « Attendez encore un peu : l'envie finit par redescendre. » | L3-Q1 §1 [9] |
| 26 | `VagueCraving.tsx` · carte imprimée, consignes « Détourner », « Détendre », « Eau » | « Occupez vos mains ou votre tête quelques minutes. » · « Respirez calmement, en suivant le cercle. » · « Buvez un verre d'eau, lentement. » | **Inchangé** | — |
| 27 | `VagueCraving.tsx` · carte imprimée, pied (refrain du thème) | « C'est la fumée qui rend malade. C'est le manque qui fait fumer. Et le manque, ça se traite. » | **Inchangé ici** : le refrain est commun à tout le thème tabac (accueil, une douzaine de modules et de fiches) ; il ne se corrige pas depuis le 4D. Mais il dit « la fumée » sans « surtout » (Q2 §1) et « le manque qui fait fumer » sans les habitudes (Q1 §1) : traité à part, plus tard, avec sa propre relecture (G1 n° 9 ; En attente, point n° 9). | Q1 §1 ; Q2 §1 |
| 28 | `docs/contenu-modules-tabac.md` l. 278-281 (outil n° 1) | « une envie de fumer est une vague de 3 à 5 minutes qui redescend toujours, qu'on fume ou non. […] (minuteur réel 180 s…) » | « une envie de fumer monte, atteint un pic, puis finit par redescendre, même sans fumer, même si elle peut revenir. […] (minuteur d'exercice de 180 s…) » | Suit le code, une fois le texte validé |
| 29 | `docs/contenu-modules-tabac.md` l. 303 | « L'outil « 4D » (n° 1) garde sa durée « 3 à 5 minutes » : traité à part. » | « L'outil « 4D » (n° 1) ne donne plus de durée à l'envie : texte validé à la G1 du 2026-12-12 (`docs/patient/L4-apprendre.md` §C). » | G1 n° 8 |
| 30 | `docs/contenu-modules-tabac.md` l. 364-365 | « `done` (« La vague est passée » — réservé à la fin réelle du décompte) » | « `done` (« Fin de l'exercice. » — à la fin réelle du décompte) » | Ligne 18 |
| 31 | `docs/contenu-modules-tabac.md` l. 526 | « vague réelle de 3 min (idle/active/done) inchangée » | « exercice de 3 min (idle/active/done) » | Ligne 11 |

**Surfaces voisines qui portent la même affirmation**, relevées par recherche dans `src/` et `docs/`,
hors du tableau ci-dessus parce qu'elles ne sont pas l'outil. Tranché (G1 n° 10, option a) : **toutes
changent, dans le même geste que le 4D** (S9) :

| Où | Texte actuel | Texte validé | Source |
| --- | --- | --- | --- |
| `src/features/tabac/idees-recues/data.ts`, `vf-vague` (consultation), `explication` | « Une envie est une vague de quelques minutes : elle monte, culmine, puis retombe d'elle-même — qu'on fume ou non. Les techniques des 4D aident à la laisser passer, et les vagues s'espacent avec le temps. » | « Une envie monte, atteint un pic, puis finit par redescendre, même sans fumer, même si elle peut revenir. Les techniques des 4D aident à la laisser passer, et les envies deviennent en général moins fréquentes avec le temps. » | L3-Q1 §1 [9] ; Q1 §3 |
| `src/patient/compagnon/fiches.ts`, `fiche-envies-soir`, dernière phrase | « En attendant, une envie monte, culmine puis retombe d'elle-même. » | « En attendant, une envie monte, atteint un pic, puis finit par redescendre, même si elle peut revenir. » | L3-Q1 §1 [9] |
| `docs/BRIEF_TABAC.md` l. 87 et l. 128 | « L'envie est une vague qui retombe seule » · « ② elle retombe seule en 3 à 5 min » | « L'envie est une vague qui finit par redescendre » · « ② elle finit par redescendre, même sans fumer » (mots de la ligne 23) | L3-Q1 §1 [9] ; Q1 §3 |
| `docs/BRIEF_TABAC.md` l. 199 (relevée en S5, absente de la liste relue) | info-bulle proposée, jamais câblée (aucune occurrence dans `src/`) : « La plupart des envies retombent en quelques minutes, qu'on fume ou non — chaque vague surmontée affaiblit la suivante. » | Aucun texte de remplacement : la ligne est à marquer « écartée (G1 du 2026-12-12, L4 §C) », elle donne une durée et affirme ce que L3-Q1 §1 [16] ne soutient pas. **à revalider** (ajout de S5, en application de G1 n° 10) | L3-Q1 §1 [9][16] |
| `src/features/tabac/plan-arret/livretSections.tsx` | imprime `consigneFiche` (ligne 6) | Rien à changer : suit la ligne 6 | — |

### Ce qui ne s'affiche pas

- Aucune durée d'envie (« 2 à 3 minutes », « 3 à 5 minutes », « quelques minutes » appliqué à
  l'envie) ; le minuteur se présente comme la durée de l'exercice, jamais comme celle de l'envie.
- Aucune promesse que l'envie ne revienne pas, qu'elle revienne « plus faible », ou que « vous
  constaterez qu'elle passe » ; aucune phrase « chaque envie traversée affaiblit la suivante »
  (L3-Q1 §1 [16]).
- « La vague est passée » à la fin du décompte : la fin de l'exercice n'est pas la fin de l'envie.
- Aucun chiffre d'efficacité des 4D (aucun n'existe pour l'outil tel quel).

---

## D. Dossier 3 — « Ce que l'arrêt répare »

Titre définitif (tranché, G1 n° 5 : option b, à la place du titre de travail « Risques et
bénéfices » ; « répare » est gardé, ici et à l'écran D5 : peu engageant et plus motivant). Revers
accepté : le titre ne dit pas que le dossier parle aussi des risques. C'est le dossier qui peut faire fuir : il ne dit
un risque qu'en le faisant suivre, sur l'écran suivant, de ce que l'arrêt répare et de la façon d'y
arriver (Q3 synthèse [1-3]).

### Ce que disent les sources

- **Présenter le risque** : en fréquences naturelles (« X sur 100 ») avec un pictogramme de 100
  personnes, jamais en risque relatif seul, jamais en mots seuls (« très risqué ») ; les messages de
  peur n'agissent que si la personne se sent capable d'agir, d'où l'écran de ressources qui suit
  toujours (Q3 §1 [5][19-22]). À éviter : « Fumer tue. Vous êtes en danger », les photos chocs
  (Q3 §1 [23, 26]).
- **Cadrer par les gains** (« arrêter protège ») plutôt que par les pertes : avantage modeste et
  souvent bref ; aucune donnée pour « j'ai arrêté » (Q3 §2 [6-7][30]).
- **Bénéfices** : à tout âge, même après des années de tabac (Q3 §3 [16-18] ; INCa F49 « S'arrêter de
  fumer est toujours bénéfique pour la santé ») ; le cœur parmi les premiers ; les poumons s'abîment
  moins vite, la fonction perdue ne revient pas entièrement (Q3 §3 [16][34]) ; souffle, énergie, peau,
  humeur, argent, entourage (F41, F50, F51). Une tentative non aboutie n'aggrave pas la santé mentale
  (Q3 §3 [36]).
- **Ampleur** : « jusqu'à la moitié » des personnes qui fument toute leur vie meurent d'une maladie due
  au tabac — affichable en fréquence naturelle, toujours suivi des bénéfices (Q3 chiffres [5, 15,
  18]) ; la HAS écrit « tue un fumeur sur deux » (F24). Affiché (G1 n° 11) ; sa forme sur l'écran D2
  est en attente (point n° 1). Les chiffres nationaux (plus de 68 000 décès
  en 2023, F40) et les parts de cancers (F23, F24, F38, divergentes entre elles) ne sont pas
  retenus : ils ne disent rien de plus à la personne.
- **La diminution** (règle de L3, `docs/decisions/2026-12-10-app-patient-l3-tenir-cadrage-clos.md` :
  aucun jalon de santé, jamais de pourcentage ni de risque chiffré pour une réduction) : réduire
  d'abord donne les mêmes taux d'arrêt qu'arrêter d'un coup (Q3 §4 [3] ; E24 « Les deux méthodes
  sont efficaces ») ; la réduction « n'entraine pas l'annulation des risques » (F44 ; D1 p. 37) ; on
  tend à tirer plus fort sur les cigarettes restantes (F44, F48 ; Q3 §4 [39]) ; pour le cœur, même
  quelques cigarettes par jour gardent une grande part du risque (Q3 §4 [2][41]) ; **aucun essai ne
  montre un bénéfice de santé à long terme de la seule diminution** (Q3 §4 [14]). Le rapport donne
  aussi « Fumer beaucoup moins semble baisser le risque de cancer du poumon, mais moins qu'on ne
  l'imagine » (données de cohortes, Q3 §4 [1][39]) : c'est un bénéfice de santé partiel attribué à
  la diminution, que la règle de L3 écarte ; tranché (G1 n° 13) : **pas à l'écran**, pour personne.
- **Les jalons datés de l'arrêt** existent déjà (`src/content/tabac/jalons.ts`, corrigés le
  2026-12-11, relecture clinique en attente) et ne se montrent qu'à « j'ai arrêté » (règle de L3).
  Le dossier n'en réécrit aucun : il y renvoie (écran D5).

### Les écrans — texte validé (G1 du 2026-12-12)

**D1 — Ce que fait le tabac**
- « Le tabac abîme presque tout le corps, surtout le cœur, les vaisseaux et les poumons, et il cause
  de nombreux cancers. » [Q3 §1 [17-18] ; F9, F23, F38]
- « Ce qui rend malade, c'est surtout la fumée du tabac qui brûle, pas la nicotine. » [Q3 §1 [18] ;
  F16, F23]
- « Arrêter fait baisser ces risques. » [Q3 §1 [5][17-18] ; F49]
- *Illustration* : une silhouette dont le cœur, les vaisseaux et les poumons se voilent de gris l'un
  après l'autre ; au mot « arrêter », la couleur revient doucement, organe par organe.
- *Objectifs* : les trois.

**D2 — Sur 100 personnes** (le chiffre s'affiche, G1 n° 11 ; **la première phrase, le titre et
l'illustration sont en attente**, point n° 1 : « jusqu'à la moitié » ne se dessine pas sur 100
silhouettes)
- *En attente* — texte de S4, à ne pas coder en l'état : « Sur 100 personnes qui fument toute leur
  vie, jusqu'à la moitié mourront d'une maladie due au tabac. » [Q3 §1 [18-19] ; Q3 chiffres [5, 15,
  18] ; F24]. Les deux issues posées par la relecture sont écrites en tête du doc (point n° 1).
- « Ce n'est pas joué d'avance : arrêter, à tout âge, fait baisser ce risque. » [Q3 §3 [16-18] ; F49]
- *Illustration* (dépend du point n° 1) : un pictogramme de 100 petites silhouettes, dont une partie
  s'estompe ; une flèche sort de la grille vers l'écran suivant. Aucune animation qui chiffrerait le
  gain de l'arrêt.
- *Objectifs* : les trois. L'écran ne parle pas de la personne : c'est une fréquence de population,
  aussitôt suivie de ce que l'arrêt répare.

**D3 — Il n'est jamais trop tard**
- « Il n'est jamais trop tard : arrêter fait du bien à tout âge, même après des années de tabac. »
  [Q3 §3 [16, 18] ; F49]
- « Le cœur est l'un des premiers à en profiter. » [Q3 §3 [16] ; Q3 chiffres]
- « Les poumons s'abîment moins vite dès l'arrêt. » [Q3 §3 [34]]
- *Illustration* : le cœur de la silhouette reprend ses couleurs le premier, puis les poumons, plus
  lentement.
- *Objectifs* : les trois (le texte parle de l'arrêt ; rien n'est attribué à la réduction).

**D4 — Ce qui revient**
- « Arrêter, c'est aussi retrouver du souffle, du goût, et garder l'argent pour autre chose. » [Q3 §2
  [30] ; F41, F50, F51]
- « Beaucoup de gens se sentent moins stressés et moins anxieux quelques mois après l'arrêt. » [Q3 §3
  [35, 37] ; F50, F51]
- « Et votre entourage n'est plus exposé à la fumée. » [F51]
- *Illustration* : une respiration qui s'élargit, une pièce qui tombe dans une tirelire, une pièce de
  maison où l'air s'éclaircit.
- *Objectifs* : les trois.

**D5 — Le corps répare, peu à peu**
- « Après l'arrêt, le corps répare peu à peu : certains effets se voient en quelques heures, d'autres
  en quelques années. » [Q3 §3 [16][33] ; `JALONS_ARRET`]
- « Plus l'arrêt dure, plus le corps en profite. » [Q4 §4 [9, 21]]
- « Au bout de quelques années, le risque se rapproche de celui de quelqu'un qui n'a jamais fumé,
  surtout pour le cœur. » [Q3 §3 [16]]
- *Illustration* : un chemin dont les repères s'allument l'un après l'autre, sans heure ni date
  écrite.
- *Objectifs* : les trois pour le texte. Pour « j'ai arrêté » seulement, un bouton ouvre la frise
  des jalons déjà validée (L3) ; pour « je prépare » et « je diminue », pas de bouton (la frise ne
  leur est pas montrée, règle de L3).

**D6 — Et si je diminue ?**
- « Fumer moins, c'est souvent un vrai pas vers l'arrêt : réduire d'abord marche aussi bien
  qu'arrêter d'un coup. » [Q3 §4 [3, 46] ; E24 ; D1 p. 37]
- « Mais réduire n'annule pas les risques : pour le cœur, même quelques cigarettes par jour en
  gardent une grande partie, et c'est l'arrêt complet qui les fait vraiment baisser. » [F44 ; D1
  p. 37 ; Q3 §4 [2, 41] ; F46]
- « Et l'on a tendance à tirer plus fort sur les cigarettes qui restent, et à avaler presque autant de
  fumée qu'avant. » [F44, F48 ; Q3 §4 [39]] — **à revalider**. La relecture G1 demandait de vérifier
  « presque autant » sur F44 et F48 avant de le garder (la compensation est en général partielle).
  Vérifié en S5 sur le relevé de S2 : F44 écrit que le fumeur « avale quasiment autant de fumée
  qu'avant », F48 « vous compensez la réduction et avalez quasiment autant de fumée qu'avant ». La
  phrase est donc gardée (la source française prime). **Écart** : le rapport Q3 décrit une
  compensation partielle — « Attention à tirer plus fort sur chaque cigarette : cela reprend une
  partie du bénéfice. » (Q3 §4, formulations soutenues [39]) : voir En attente, point n° 6. Les
  citations de F44 et F48 restent à revérifier au navigateur (point n° 8).
- *Illustration* : un escalier qui descend vers une porte marquée « arrêt » ; la silhouette descend
  les marches, et la couleur des organes ne change qu'une fois la porte passée.
- *Objectifs* : les trois. Aucune phrase n'attribue un bénéfice de santé à la diminution ; le
  bénéfice dit est celui d'une étape vers l'arrêt (Q3 §4 [3] ; Q1 « Transpositions » [43]). La
  phrase du rapport sur le cancer du poumon n'y figure pas (G1 n° 13).

**D7 — Vous n'êtes pas seul(e)**
- « Avec un traitement et un accompagnement, les chances augmentent nettement. » [Q4 §5 [7, 13] ; Q1
  §1 [1-2]]
- « Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un
  médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89. »
  [L3-aj G1 n° 8 ; D1 p. 22, p. 29]
- *Illustration* : le chemin à deux rampes du dossier 1 (écran A7), en écho.
- *Objectifs* : les trois. C'est l'écran de ressources que le rapport demande après tout message de
  risque (Q3 §1 [5], §5 [51]).

### Ce qui ne s'affiche pas

- Aucun chiffre de risque individuel, aucun pronostic (« votre risque », « à votre âge »).
- Les années de vie gagnées selon l'âge à l'arrêt, les risques relatifs et rapports de risque, « 62 %
  de cigarettes en moins pour 27 % de risque en moins », « la moitié de l'excès de risque », les taux
  d'abstinence des essais (Q3 chiffres).
- « Comme si vous n'aviez jamais fumé », « des poumons comme neufs », « votre risque d'infarctus est
  divisé par deux » (Q3 §3).
- « Fumer tue. Vous êtes en danger » ; les photos chocs ; « le tabac vous vole des années de vie »
  (Q3 §1, §2).
- Pour qui diminue : aucun bénéfice de santé, aucun pourcentage, aucun jalon (règle de L3) ; « fumer
  deux fois moins, c'est deux fois moins de risques » ; « cinq cigarettes par jour, c'est
  raisonnable » (Q3 §4).
- Les jalons datés réécrits dans le dossier : ils restent dans `jalons.ts`, mot pour mot.
- Les chiffres nationaux (décès par an, parts de cancers) : divergents entre sources, et sans rien
  dire à la personne.

---

## E. L'exercice des valeurs — clos (G1 n° 2)

Reporté depuis L1 « devant le dossier sur les risques » (`docs/patient/BRIEF.md`). **Tranché (G1
n° 2, option c) : l'exercice est clos.** Il n'entre ni dans le dossier 3 ni ailleurs dans l'app ;
aucune session du plan ne le code (S14 s'en tient au dossier 4). Revers accepté : une piste demandée
depuis L1 se referme ; elle ne se rouvrirait qu'avec une collecte nouvelle, si un essai en app la
soutenait un jour. Ce qui suit garde la preuve qui a fondé la décision.

### Ce que disent les sources

- **En laboratoire**, l'auto-affirmation (rappeler à soi une valeur qui compte avant un message
  menaçant) a un effet faible mais régulier sur l'acceptation du message, l'intention et le
  comportement (méta-analyses d'Epton et de Sweeney ; Q3 §5 [8][50]). Elle demande une menace réelle,
  des ressources juste après, et un bon moment (Q3 §5 [51]).
- **Dans le tabac**, résultats mitigés : bénéfice chez de gros fumeurs ou chez ceux qui s'identifient
  fortement comme fumeurs ; **effet inverse chez les fumeurs occasionnels** (réactions défensives),
  ce qui touche la population « je diminue » (Q3 §5 [52-55]).
- **En ligne et en app, sans soignant** : un essai sur mobile (603 fumeurs) n'a trouvé aucune version
  efficace ni faisable, et l'exercice a **réduit** l'intention d'arrêter et la perception du risque ;
  un essai dans une app publique d'arrêt (7 899 utilisateurs) : aucun effet sur l'arrêt ; un
  programme par SMS : aucun effet (Q3 §5 [9-10][56]).
- **Formes étudiées** : un essai d'environ 10 minutes sur une valeur choisie dans une liste ; un
  questionnaire de gentillesse ; une phrase unique à compléter (Armitage) ; un questionnaire sur
  valeurs et qualités (Q3 §5 [10][53]).
- **Niveau de preuve pour ce qu'on ferait ici** : **aucun effet démontré dans une app utilisée
  seule ; un signal défavorable** dans l'essai sur mobile. Le rapport conclut que l'exercice « ne
  devrait pas être un pilier du dossier » (Q3 synthèse).

### Pourquoi il est clos

La seule preuve dans le format de cette app (en ligne, en app, par SMS) est nulle ou défavorable, et
la population « je diminue » est celle chez qui l'effet s'est inversé. La forme envisagée en S4
(un geste avant l'écran D2, une liste de valeurs) et sa liste « sans source » tombent avec lui (G1
n° 6).

---

## F. Dossier 4 — « Un écart, et après ? »

Titre définitif (tranché, G1 n° 5 : option b, à la place du titre de travail « Faux pas et
rechute ») : il garde le mot « écart » de l'app et évite « rechute », qui sonne comme une fin.
Revers accepté : il quitte le vocabulaire de la HAS, expliqué une fois à l'écran F1. C'est le
dossier qui peut banaliser la cigarette : il tient deux messages distincts, « votre chemin compte » (la personne, ce qu'elle a
appris) et « cette cigarette n'est pas anodine » (le produit) (Q4 synthèse, §4).

### Ce que disent les sources

- **Définitions** (D1 p. 6) : le faux pas est une « prise isolée de tabac chez un sujet abstinent » ;
  la rechute, une « reprise non souhaitée de l'usage quotidien ». Dans l'app, le mot déjà en place
  est **« écart »** (fiche « Un écart après l'arrêt », phrase validée en G1 n° 4 de L3) : il reste le
  mot de l'écran, pour ne pas faire deux discours, et l'écran F1 explique une fois que les soignants
  disent « faux pas » (validé avec le titre, G1 n° 5).
- **Fréquence** : le faux pas est la norme ; « la plupart des personnes qui arrêtent fument au moins
  une fois pendant leur tentative » est affichable sans pourcentage (Q4 §1 [4][17]) ; Tabac Info
  Service : « il arrive très souvent que l'on rechute » (F57).
- **Ce qu'il faut viser** : le « c'est foutu » (global, stable) et la chute de confiance, pas la
  responsabilité personnelle ; **« ce n'est pas votre faute » n'est pas soutenu** (s'attribuer la
  responsabilité était plutôt protecteur ; Q4 §2 [4-5][10]). La HAS demande de « contrer le sentiment
  de culpabilité » et de « dédramatiser » (D1 p. 33, AE).
- **Après une cigarette** : se reprendre tout de suite (observationnel ; Q4 §3 [5] ; F59 « Dès que
  possible arrêtez de nouveau ») ; **garder son traitement** (la preuve la plus solide ; Q4 §3 [3-4] ;
  D1 p. 22 et p. 33 « une dépendance physique mal substituée ») ; demander de l'aide, 39 89 (Q4 §3 ;
  F52-F57, F60) ; analyser la situation sans se juger (plausible, **sans effet préventif démontré**,
  Q4 §3 [1][6-7]).
- **Ne pas banaliser** : il n'existe pas de petite dose sans risque pour le cœur (Q4 §4 [8-9] ; F39
  « Une seule cigarette par jour est déjà nocive » ; F24) ; ne pas écrire « les bénéfices sont
  conservés » (Q4 §4 [21]) ; répéter les écarts « mettrait votre sevrage en danger » (F54).
- **Tentatives** : les estimations vont de 6 à 142 selon la méthode, **non affichables** ; les chances
  **diminuent** d'une tentative observée à l'autre, donc « chaque échec rapproche du succès » n'est
  pas soutenu (Q4 §5 [25] ; Santé publique France F62). Formulations soutenues : « La plupart des
  ex-fumeurs ont essayé plusieurs fois avant d'y arriver » (Q4 §5 [13, 25]) ; ameli écrit
  « Plusieurs tentatives sont parfois nécessaires » (F61). **Divergence** : « la plupart » (rapport,
  données surtout américaines) contre « parfois » (ameli) ; tranché (G1 n° 15) : la source française
  prime, ses mots sont à l'écran (F6).
- **Pour « je diminue »** : le cadre faux pas / rechute ne s'applique pas ; une cigarette est son
  comportement attendu ; message : « réduire peut être un pas vers l'arrêt » (Q4 « Transpositions »,
  §4 [21-23]).
- **Cohérence avec ce qui est validé** (lecture seule) : la phrase après une cigarette notée,
  `ECART_SUITE` (`src/patient/compagnon/regles.ts`, G1 n° 4) : « Un écart n'efface pas le chemin
  fait : vos repères restent. Ce qui compte maintenant, c'est la prochaine envie. » ; la fiche
  `fiche-apres-cigarette` (`src/patient/compagnon/fiches.ts`) : « En général, on ne s'arrête pas
  après une cigarette : ni la tentative, ni les substituts. On garde ses substituts et on continue.
  Fumer sous substitut signale le plus souvent un manque, pas une faute. Si les écarts se répètent,
  faites le point avec un soignant. » Les écrans F2 et F4 reprennent leurs mots.

### Les écrans — texte validé (G1 du 2026-12-12)

**F0 — Si vous diminuez** (montré seulement à « je diminue », avant F1)
- « Ce dossier parle de ce qui peut arriver pendant une tentative d'arrêt. » [sans source — phrase
  de présentation du dossier, gardée (G1 n° 6)]
- « Si vous diminuez, une cigarette n'est pas un écart : c'est le chemin que vous avez choisi pour
  l'instant. » [Q4 « Transpositions »]
- « Réduire peut être un pas vers l'arrêt. » [Q4 §4 [21-23] ; D1 p. 37 ; F46]
- *Illustration* : l'escalier du dossier 3 (écran D6), vu de loin, la porte « arrêt » au bout.

**F1 — C'est fréquent**
- « La plupart des personnes qui arrêtent fument au moins une fois pendant leur tentative. » [Q4 §1
  [4][17] ; F57]
- « Les premiers jours et les premières semaines sont les plus difficiles. » [Q4 §1 [2][18-20]]
- « Un écart — les soignants disent un « faux pas » —, c'est un moment, pas la fin de votre
  tentative. » [Q4 §2 [4-5] ; D1 p. 6 ; F53 « ne remet pas du tout en cause votre arrêt »]
- *Illustration* : une ligne de pas réguliers ; l'un d'eux est gris ; la ligne continue après lui.
- *Objectifs* : « je prépare » et « j'ai arrêté » (pour qui prépare, au futur ; la phrase reste
  vraie). Pour « je diminue » : précédé de F0.

**F2 — Deux choses vraies à la fois**
- « Un écart n'efface pas le chemin fait : ce que vous avez appris et les jours tenus restent. »
  [`ECART_SUITE`, G1 n° 4 ; Q4 §4 [17, 19] ; D1 p. 33 (AE)]
- « Mais il n'existe pas de petite dose sans risque pour le cœur : le but reste de ne plus fumer du
  tout. » [Q4 §4 [8-9] ; F39 ; F24]
- « Plus l'arrêt dure, plus le corps en profite. » [Q4 §4 [9, 21]]
- *Illustration* : deux plateaux côte à côte, sans balance entre eux : à gauche, les pas déjà faits
  restent allumés ; à droite, une cigarette seule, barrée d'un trait fin.
- *Objectifs* : « je prépare » et « j'ai arrêté ». Pour « je diminue » : la deuxième phrase vaut
  (aucune dose sans risque), la première parle d'un arrêt ; F0 a posé le cadre.

**F3 — Repartir tout de suite**
- « C'est fréquent, et on peut repartir tout de suite. » [Q4 §2 [3, 17] ; F59 « Dès que possible
  arrêtez de nouveau »]
- « Vous avez déjà tenu : vous savez donc le faire. » [Q4 §2 [4, 19]]
- « Ne soyez pas trop dur avec vous-même. » [F59]
- *Illustration* : une silhouette rate une marche, se rattrape, et continue de monter l'escalier
  (image de Tabac Info Service, F58 : « Vous avez raté une marche ? Ce n'est pas pour cela que vous
  n'allez pas monter l'escalier. »).
- *Objectifs* : « je prépare » et « j'ai arrêté ».

**F4 — Garder son traitement**
- « Si vous utilisez des substituts, gardez-les : une cigarette n'est pas une raison de les
  arrêter. » [Q4 §3 [3-4] ; `fiche-apres-cigarette` ; `IDEES_FAUSSES` n° 3]
- « Fumer sous substitut signale le plus souvent un manque, pas une faute. » [D1 p. 22 ;
  `fiche-apres-cigarette`, mot pour mot]
- « Si les envies sont fortes, parlez-en à votre pharmacien, médecin, sage-femme ou infirmier : le
  traitement peut souvent être adapté. » [Q4 §3 ; D1 p. 33 « une dépendance physique mal substituée »]
- *Illustration* : un patch reste en place sur un bras pendant qu'une petite flamme d'envie s'éteint ;
  une bulle de dialogue s'ouvre vers une croix de pharmacie.
- *Objectifs* : les trois (pour qui diminue, fumer sous substitut est attendu ; la phrase reste
  vraie).

**F5 — Ce qui s'est passé**
- « Qu'est-ce qui s'est passé à ce moment-là ? » [Q4 §2 [4, 10] ; D1 p. 33 (AE) « repérer les
  conditions » ; F55, F56]
- « Que ferez-vous la prochaine fois ? » [Q4 §2 [4, 10] ; F57 « ajuster votre stratégie »]
- « Il ne s'agit pas de se juger, seulement de préparer la prochaine fois. » [Q4 §3 [1][6-7] ; D1
  p. 33]
- *Illustration* : une loupe passe sur une petite scène (une tasse, des amis, une heure tardive), puis
  une carte « si… alors… » se pose à côté.
- *Objectifs* : « je prépare » et « j'ai arrêté ». Le texte ne promet pas que cette analyse empêche
  une rechute (Q4 §3 [6-7]).

**F6 — Plusieurs tentatives**
- « Plusieurs tentatives sont parfois nécessaires avant d'arrêter pour de bon. » [F61 ; Q4 §5 [13,
  25] ; Q1 §6 — formulation tranchée : G1 n° 15]
- « Chaque tentative apprend quelque chose sur ses déclencheurs et sur ce qui aide. » [Q4 §5 [19,
  25] ; D1 p. 33 ; F57]
- « Beaucoup de personnes qui ont fumé ont fini par arrêter. » [Q4 §5 [13, 18]]
- *Illustration* : plusieurs petits chemins côte à côte ; chacun, en s'arrêtant, dépose une pierre
  claire dans un même sac. Aucun chemin n'est dessiné « plus près » du but que le précédent (ce
  serait l'idée non soutenue « chaque échec rapproche du succès »).
- *Objectifs* : « je prépare » et « j'ai arrêté » ; pour « je diminue », la phrase reste vraie.

**F7 — De l'aide, tout de suite**
- « Après un écart ou une reprise, Tabac Info Service répond au 39 89, sans surtaxe. » [F60 ; F52-F57]
- « Avec un traitement et un accompagnement, les chances augmentent nettement. » [Q4 §5 [7, 13]]
- *Illustration* : un téléphone dont l'écran affiche 39 89 ; une main se tend depuis l'écran.
- *Objectifs* : les trois.

**Relecture contre les textes validés** : F2 reprend « Un écart n'efface pas le chemin fait » de
`ECART_SUITE` (G1 n° 4) ; F4 reprend la fiche sur l'écart (garder ses substituts, « un manque, pas
une faute », un soignant si cela se répète, ici « si les envies sont fortes ») ; F3 et la fiche
disent tous deux qu'on continue. Aucun écran ne dit « retour à zéro », ni ne dit l'inverse d'un de
ces textes. Une différence de mots demeure : la fiche dit « Si les écarts se répètent, faites le
point avec un soignant », F4 « Si les envies sont fortes, parlez-en… » ; les deux sont vraies et
portent sur deux moments (après plusieurs écarts / au moment des envies) — signalé, pas corrigé.

**Surfaces voisines qui disent l'inverse** (tranché, G1 n° 10 : elles changent, dans le même geste
que le 4D ; qui l'applique : En attente, point n° 6 bis) :
- `src/features/tabac/idees-recues/data.ts`, `vf-tentatives` (consultation) : « Chaque tentative
  n'est pas un échec : c'est un entraînement qui augmente les chances de la suivante. » —
  contredit par Q4 §5 [25] et F62 (les chances diminuent d'une tentative observée à l'autre).
  Texte validé : « Chaque tentative n'est pas un échec : elle apprend quelque chose sur ses
  déclencheurs et sur ce qui aide. » [Q4 §5 [19, 25] ; D1 p. 33].
- `src/content/tabac/modulation.ts`, `IDEES_FAUSSES` n° 5 : « Beaucoup de personnes arrêtent après
  plusieurs tentatives. » est « partiellement soutenue » (S2 §5, le « beaucoup » non chiffré, F62
  nuance). Texte validé : « Plusieurs tentatives sont parfois nécessaires, et beaucoup de personnes
  qui ont fumé ont fini par arrêter. » [F61 ; Q4 §5 [13, 18]] ; la phrase suivante (« Chaque essai
  apprend quelque chose… ») reste.

### Ce qui ne s'affiche pas

- Le seuil de 5 cigarettes du standard de Russell, ni aucun seuil (Q4 §1 [16]).
- Les pourcentages de rechute, de reprise de l'abstinence, de réussite par tentative ; les nombres de
  tentatives (6, 30, 142) (Q4 chiffres).
- « Ce n'est pas votre faute » (non soutenu, Q4 §2) ; « retour à zéro », « vous avez tout gâché »,
  « une seule cigarette et tout est perdu » (Q4 §2 ; Q3 §4).
- « Une de temps en temps, ça va », « une cigarette, ce n'est rien », « les bénéfices pour votre
  santé sont conservés » (Q4 §4).
- « Chaque échec vous rapproche du succès », « vous réussirez à la prochaine » (Q4 §5).
- L'analyse de la situation présentée comme une méthode qui empêche la rechute (Q4 §3).
- Les risques relatifs par traitement (ils orienteraient vers un produit ; Q4 §3).

---

## G. Les quiz

### Ce que dit le rapport Q4 §6, en tête

- **Se tester aide à retenir** mieux que relire : effet robuste (222 études en classe), confirmé en
  formation des soignants ; **jamais étudié dans le tabac ni dans une app de sevrage**, et retenir ne
  garantit pas un changement de comportement (Q4 §6 [27-32]).
- **Le retour correctif est indispensable** : sans correction, une mauvaise réponse (« une cigarette
  de temps en temps est sans risque ») peut être retenue comme vraie. Chaque réponse, juste ou non,
  reçoit une explication d'une ou deux phrases (Q4 §6 [29][31][33]). La cardiologie européenne
  propose de réessayer jusqu'à la bonne réponse (ESC 2026 ; Q4 §6 [34]).
- **Pas de note** : pour un public qui a souvent vécu l'arrêt comme un échec, un score global risque
  de rejouer cet échec ; ce qui se défend : un retour question par question, et le quiz qu'on peut
  refaire (Q4 §6 [35]).
- **Pas un examen** : facultatif, sans chronomètre, des questions en situation (« Karim fume une
  cigarette à une fête : que peut-il faire ensuite ? »), jamais « faux » ni « échec » mais « Pas tout
  à fait : … », et le quiz reproposé quelques jours plus tard (Q4 §6 [36]).

### Règles des quiz, puis les 16 questions — **non relues en G1** (En attente, point n° 5)

La relecture du 2026-12-12 n'a pas répondu en propre au détail des quiz : tout ce qui suit, règles
comprises, reste dans l'état de S4, à valider avant d'être codé. Seuls changent les titres des
dossiers (G1 n° 5) et la règle sur l'écran B6, devenue sans objet.

- 4 questions par dossier ; 2 à 4 choix ; **une seule bonne réponse** (marquée ✔ ici, jamais à
  l'écran avant le choix).
- **Un retour écrit pour chaque choix**, sourcé comme un écran : « Oui : … » pour la bonne réponse,
  « Pas tout à fait : … » pour les autres. Aucun « faux », « erreur », « bravo », aucune note, aucun
  total.
- Après un choix qui n'est pas le bon, son retour s'affiche et la personne peut choisir à nouveau
  (ESC, Q4 §6 [34]) ; forme tranchée sur la maquette : « Forme arrêtée », §3.
- **Une question porte sur le contenu, jamais sur la personne** : des situations avec un prénom, ou
  une question sur ce que dit le dossier. Les prénoms ne disent ni âge, ni métier, ni situation
  familiale.
- Aucune question ne porte sur l'écran B6 (écrites avant que G1 n° 1 le tranche ; rien n'a été
  ajouté depuis).

### Quiz du dossier 1 — « Pourquoi c'est si dur »

**1.1** « Sophie trouve l'arrêt difficile et se dit qu'elle manque de volonté. Qu'est-ce qui est le
plus juste ? »
- ✔ « C'est surtout la dépendance à la nicotine qui rend l'arrêt difficile, et elle diminue avec le
  temps et avec de l'aide. » → « Oui : la difficulté vient d'une vraie dépendance, pas d'un manque de
  volonté. Et cette dépendance diminue avec le temps et avec de l'aide. » [Q1 §6 [35-37]]
- « Il lui suffit de vouloir plus fort. » → « Pas tout à fait : la volonté compte, mais la nicotine
  crée une vraie dépendance. Une aide pour le manque, associée à un accompagnement, augmente nettement
  les chances. » [Q1 §1 [1-2], §6 [35] ; `IDEES_FAUSSES` n° 4]
- « Certaines personnes sont trop dépendantes pour arrêter. » → « Pas tout à fait : la dépendance
  n'est pas une fatalité. Elle diminue avec le temps et avec de l'aide. » [Q1 §6 [35][37-38]]

**1.2** « Luc a arrêté de fumer il y a deux jours. Il est irritable, dort mal et a plus faim. Qu'est-ce
que c'est, le plus probablement ? »
- ✔ « Des signes de manque. » → « Oui : ce sont des signes de manque fréquents. Ils montrent que le
  corps se réadapte, et ils diminuent nettement au fil des semaines. » [Q1 §3 [1][10, 22, 24] ; D1 p. 31]
- « Le signe que l'arrêt n'est pas fait pour lui. » → « Pas tout à fait : ces signes sont attendus au
  début. Il existe des aides contre le manque : un pharmacien ou un médecin peut conseiller. » [Q1 §3
  [25-26]]
- « Une maladie qui commence. » → « Pas tout à fait : irritabilité, sommeil perturbé et faim sont des
  signes de manque fréquents. Si un signe inquiète ou dure, un pharmacien ou un médecin peut faire le
  point. » [Q1 §3 [1][10] ; D1 p. 31 ; `fiche-faire-le-point`]

**1.3** « Nadia boit toujours son café avec une cigarette. Ce matin, l'envie arrive dès la première
gorgée. Pourquoi ? »
- ✔ « Son cerveau a associé le café à la cigarette. » → « Oui : à force de répéter ce moment, le
  cerveau l'a associé à la cigarette, et l'envie surgit automatiquement. » [Q1 §4 [7, 27]]
- « L'envie vient de nulle part. » → « Pas tout à fait : elle vient d'un moment que le cerveau a
  appris à associer à la cigarette. Repérer ces moments aide à prévoir quoi faire à la place. » [Q1 §4
  [6-7, 27]]
- « Elle devrait boire des cafés exprès pour s'y habituer. » → « Pas tout à fait : s'exposer exprès à
  ses déclencheurs n'a pas montré d'efficacité. Mieux vaut prévoir quoi faire à la place, ou changer
  un détail du rituel. » [Q1 §4 [30] ; `fiche-situations`]

**1.4** « Que calme surtout la cigarette ? »
- ✔ « La tension créée par le manque de nicotine entre deux cigarettes. » → « Oui : c'est surtout
  cette tension-là qu'elle soulage. » [Q1 §5 [7, 12]]
- « Tout le stress de la vie. » → « Pas tout à fait : elle calme surtout la tension due au manque. En
  moyenne, les personnes qui ont arrêté se sentent moins stressées que celles qui continuent. » [Q1 §5
  [7, 12, 32]]
- « Rien du tout, c'est une illusion. » → « Pas tout à fait : le soulagement est réel, mais il porte
  surtout sur le manque que la cigarette précédente a créé. » [Q1 §5 [7, 12]]

### Quiz du dossier 2 — « Nicotine et fumée »

**2.1** « Dans une cigarette, qu'est-ce qui rend surtout malade ? »
- ✔ « La fumée. » → « Oui : goudrons, monoxyde de carbone, particules et des milliers de substances,
  dont de nombreuses cancérigènes. » [Q2 §1 ; F9, F23]
- « La nicotine. » → « Pas tout à fait : la nicotine rend dépendant, mais elle n'est pas cancérigène.
  Ce qui rend surtout malade, c'est la fumée. » [Q2 §1 ; F16, F23, F9]

**2.2** « Pourquoi la cigarette accroche-t-elle plus que les substituts ? »
- ✔ « Elle envoie la nicotine au cerveau en quelques secondes. » → « Oui : c'est l'une des raisons
  pour lesquelles elle accroche autant. Les substituts la libèrent lentement, ce qui explique qu'ils
  accrochent beaucoup moins. » [Q2 §3 [1, 25] ; F25, F37]
- « Les substituts n'accrochent pas du tout. » → « Pas tout à fait : ils accrochent beaucoup moins.
  Il arrive de les garder plus longtemps que prévu, ce qui est beaucoup moins risqué que de reprendre
  la cigarette. » [Q2 §3, §5 ; F36, F37]

**2.3** « Les substituts nicotiniques… »
- ✔ « … sont beaucoup moins risqués que de fumer. » → « Oui : ils apportent la nicotine sans la
  fumée. » [Q2 §1 ; D1 p. 22, p. 37]
- « … sont aussi dangereux que la cigarette. » → « Pas tout à fait : même utilisés longtemps, ils
  n'ont pas montré de danger : ils sont moins nocifs que de continuer à fumer. » [D1 p. 22, p. 37 ;
  F24 ; `IDEES_FAUSSES` n° 1]
- « … n'ont aucun effet sur le corps. » → « Pas tout à fait : la nicotine accélère le cœur et fait
  monter la tension, et elle est dangereuse pour un enfant qui l'avale : on garde patchs et gommes
  hors de sa portée. Les substituts restent beaucoup moins risqués que de fumer. » [Q2 §1 [11]]

**2.4** « Que permet d'associer un patch et une forme à prendre au moment d'une envie (gomme,
pastille…) ? »
- ✔ « Cela augmente les chances de réussir son arrêt. » → « Oui : par rapport à un seul produit, et
  la forme à prendre aide à calmer les envies soudaines. » [Q2 §4 [8][26, 28] ; D1 p. 22]
- « Cela garantit l'arrêt. » → « Pas tout à fait : cela augmente les chances, sans rien garantir.
  Un accompagnement compte aussi beaucoup. » [Q2 §4 ; Q2 §2 [9]]
- « Cela efface les habitudes liées à la cigarette. » → « Pas tout à fait : les substituts agissent
  sur le manque. Les habitudes se travaillent à côté : repérer ses moments à risque et prévoir quoi
  faire à la place. » [Q2 §2 [9] ; Q1 §4 [6]]

### Quiz du dossier 3 — « Ce que l'arrêt répare »

**3.1** « Arrêter de fumer après des années de tabac… »
- ✔ « … fait du bien, à tout âge. » → « Oui : il n'est jamais trop tard, même après des années de
  tabac. » [Q3 §3 [16, 18] ; F49]
- « … ne sert plus à grand-chose. » → « Pas tout à fait : arrêter fait du bien à tout âge, même après
  des années de tabac. » [Q3 §3 [16, 18] ; F49]

**3.2** « Après l'arrêt, que se passe-t-il pour le cœur et les poumons ? »
- ✔ « Le cœur est l'un des premiers à en profiter, et les poumons s'abîment moins vite. » → « Oui :
  et plus l'arrêt dure, plus le corps en profite. » [Q3 §3 [16][34] ; Q4 §4 [9, 21]]
- « Les poumons redeviennent comme neufs en quelques semaines. » → « Pas tout à fait : les poumons
  s'abîment moins vite dès l'arrêt, mais ce qui a été perdu ne revient pas entièrement. » [Q3 §3 [34]]
- « Rien ne change avant des années. » → « Pas tout à fait : certains effets se voient en quelques
  heures, d'autres en quelques années ; le cœur est l'un des premiers à en profiter. » [Q3 §3 [16][33]]

**3.3** « Marc fume beaucoup moins qu'avant. Qu'est-ce qui est juste ? »
- ✔ « C'est un vrai pas vers l'arrêt, mais réduire n'annule pas les risques. » → « Oui : réduire
  d'abord marche aussi bien qu'arrêter d'un coup. Pour le cœur, même quelques cigarettes par jour
  gardent une grande partie du risque. » [Q3 §4 [2-3][41] ; F44]
- « Son risque a baissé d'autant. » → « Pas tout à fait : réduire n'annule pas les risques, et l'on a
  tendance à tirer plus fort sur les cigarettes qui restent. C'est l'arrêt complet qui fait vraiment
  baisser le risque. » [F44, F48 ; Q3 §4 [2, 39, 41]]
- « Ça ne sert à rien. » → « Pas tout à fait : comme étape vers l'arrêt, réduire d'abord marche aussi
  bien qu'arrêter d'un coup. » [Q3 §4 [3, 46] ; E24]

**3.4** « Quelques mois après l'arrêt, comment se sentent en moyenne les personnes qui ont arrêté ? »
- ✔ « Moins stressées et moins anxieuses. » → « Oui, en moyenne. Les premiers jours peuvent être plus
  tendus ; ensuite, cela passe. » [Q3 §3 [35, 37] ; Q1 §5 [23, 31] ; F50]
- « Plus stressées, pour toujours. » → « Pas tout à fait : les premiers jours peuvent être plus
  tendus, puis, en moyenne, le stress et l'anxiété diminuent. » [Q1 §5 [23, 31, 32] ; Q3 §3 [35]]

### Quiz du dossier 4 — « Un écart, et après ? »

**4.1** « Karim a arrêté il y a trois semaines. Il fume une cigarette à une fête. Que peut-il faire
ensuite ? »
- ✔ « Repartir tout de suite. » → « Oui : un écart n'efface pas le chemin fait. Ce que Karim a appris
  et les jours tenus restent. » [Q4 §2 [5], §4 [17, 19] ; `ECART_SUITE` ; F59]
- « Se dire que c'est fichu et reprendre comme avant. » → « Pas tout à fait : un écart, c'est un
  moment, pas la fin de la tentative. On peut repartir tout de suite. » [Q4 §2 [3-5] ; F53]
- « Se dire qu'une de temps en temps, ça va. » → « Pas tout à fait : il n'existe pas de petite dose
  sans risque pour le cœur. Le but reste de ne plus fumer du tout. » [Q4 §4 [8-9] ; F39]

**4.2** « Karim utilise des substituts. Après cette cigarette, que fait-il de son traitement ? »
- ✔ « Il le garde. » → « Oui : une cigarette n'est pas une raison d'arrêter ses substituts. Si les
  envies sont fortes, un pharmacien, un médecin, une sage-femme ou un infirmier peut souvent adapter
  le traitement. » [Q4 §3 [3-4] ; `fiche-apres-cigarette` ; D1 p. 33]
- « Il l'arrête, puisqu'il a fumé. » → « Pas tout à fait : fumer sous substitut signale le plus
  souvent un manque, pas une faute. On garde ses substituts et on continue. » [D1 p. 22 ;
  `fiche-apres-cigarette`]

**4.3** « Combien de tentatives faut-il pour arrêter de fumer ? »
- ✔ « Il n'y a pas de nombre : plusieurs tentatives sont parfois nécessaires. » → « Oui : et chaque
  tentative apprend quelque chose sur ses déclencheurs et sur ce qui aide. » [F61 ; Q4 §5 [19, 25]]
- « Un nombre précis, le même pour tout le monde. » → « Pas tout à fait : il n'existe pas de nombre
  fixe ; les estimations varient beaucoup selon la façon de compter. Beaucoup de personnes qui ont
  fumé ont fini par arrêter. » [Q4 §5 [13, 25] ; S2 §4b] (Le nombre « 30 » du rapport n'est pas mis en
  distracteur : même corrigé, il serait affiché.)
- « Chaque échec rapproche forcément de la réussite. » → « Pas tout à fait : ce n'est pas
  automatique. Ce qui aide, c'est ce que chaque tentative apprend, et un traitement avec un
  accompagnement augmente nettement les chances. » [Q4 §5 [7, 13, 25] ; F62]

**4.4** « Après un écart, à quoi sert de se demander ce qui s'est passé ? »
- ✔ « À préparer la prochaine fois, sans se juger. » → « Oui : repérer le moment et décider de ce
  qu'on fera la prochaine fois. » [Q4 §2 [4, 10] ; D1 p. 33 (AE)]
- « À trouver un coupable. » → « Pas tout à fait : il ne s'agit pas de se juger. Repérer ce qui s'est
  passé aide à décider quoi faire la prochaine fois. » [D1 p. 33 (AE) « contrer le sentiment de
  culpabilité » ; Q4 §2 [4, 10]]

---

## H. Ce que le quiz retient — tranché sur la maquette : « dossier lu »

Hors des arbitrages de la G1, décidé sur la maquette des dossiers (planche 4) le 2026-12-12 :
**variante B, « le dossier est marqué “Lu”, sans réponses gardées »** (l'issue 2 posée ici en S4).
Forme codable, fichiers et sessions : « Forme arrêtée », §5 — elle seule se code.

- **Écartée : rien n'est retenu** (issue 1). Revers qui l'a fait écarter : l'app ne saurait jamais
  ce qui a été lu, et la carte comme « Pour vous » reproposeraient sans fin un dossier déjà lu.
- **Écartée : un point pour le compagnon** (issue 3). Revers : un point se gagne en touchant
  « Suivant » jusqu'au bout puis en répondant au hasard. Aucun geste, aucun point, aucune victoire
  liés aux dossiers ; `src/patient/progression/` ne change pas.
- **Non retenu avec l'issue 2** : le rappel du quiz « quelques jours plus tard » (piste de S4) — non
  dessiné, il demanderait un délai qu'aucune source ne donne. Aucun rappel n'est codé.

---

## I. Les suggestions : quelle réponse fait proposer quel dossier

**Ce que la table est** : du contenu, pas du code. Lier une réponse à une lecture mise en avant,
c'est dire quelque chose de la personne ; chaque ligne a donc été relue (G1 du 2026-12-12).

**Contraintes** (rappel) :
- Les entrées des règles du compagnon sont une **liste fermée** (`src/patient/compagnon/regles.ts`,
  en-tête) : réponses de L1, confiance de « Mes motivations », heure des saisies du carnet sur sept
  jours, et l'exception `ecart-apres-arret` (objectif, date d'arrêt, jour d'une saisie). **Une seule
  entrée nouvelle est admise** (G1 n° 14, option b) : « dossier déjà lu », et seulement si le quiz
  retient quelque chose (§H, issue 2 ou 3). **L'issue 2 est retenue (§H) : l'entrée existe.**
  L'objectif hors de l'exception et toute règle sur `cds-4` sont écartés.
- **L'app ne dit jamais pourquoi elle propose** (`docs/patient/BRIEF.md`) : aucune phrase « parce que
  vous… » sous un dossier mis en avant. « Mon profil » reste l'exception déjà en place pour les
  outils, **sans les dossiers** (G1 n° 4).
- **Rien n'est retiré** : les quatre dossiers restent lisibles par tous dans Comprendre ; une règle ne
  fait que mettre en avant.
- Une règle fait remonter un contenu générique, jamais un constat sur la personne (`L2-agir.md` §G).

### Ce qui existe aujourd'hui (inchangé, pour mémoire)

| Déclencheur existant | Ce qu'il propose | Où |
| --- | --- | --- |
| `carnet-matin` (tranche « matin » seule en tête des saisies) | `fiche-envies-matin` | `regles.ts` |
| `carnet-soir` (« après-midi » ou « soir » en tête) | `fiche-envies-soir` | `regles.ts` |
| `premiere-cigarette-tot` (`cds-3` ≤ 30 min) | `fiche-envies-matin` | `regles.ts` |
| `horn-habitude` (observation `horn-habitude-acquise`) | `fiche-situations` | `regles.ts` |
| `confiance-basse` (confiance ≤ 3 sur 10) | `fiche-confiance` | `regles.ts` |
| `ecart-apres-arret` (« j'ai arrêté » + cigarette notée après la date d'arrêt) | `fiche-apres-cigarette` | `regles.ts` |
| Observations de L1 (`moteur.ts`) : `horn-plaisir-du-geste`, `horn-anxiete-soutien`, `horn-besoin-absolu`, `horn-habitude-acquise`, `delai-premiere-cigarette` | les outils liés (`outil-mains-bouche`, `outil-respiration`, `outil-substituts`, `outil-routine`, `outil-substituts`), après les fiches | `moteur.ts`, `regles.ts` (`proposer`) |

### Lignes des dossiers — validées (G1 du 2026-12-12)

Toutes utilisent des déclencheurs **qui existent déjà** (identifiants de `moteur.ts` ou de
`regles.ts`) : aucune entrée nouvelle.

| # | Déclencheur (existant) | Dossier mis en avant | Justification sourcée |
| --- | --- | --- | --- |
| Sug-1 | `delai-premiere-cigarette` / `premiere-cigarette-tot` (`cds-3` ≤ 30 min) | Dossier 2 — « Nicotine et fumée » | Le délai avant la première cigarette du matin est l'un des deux repères de la dépendance pharmacologique (Q1 §1 [6]) ; le dossier 2 explique le manque, la vitesse et les substituts (écrans B4-B7). |
| Sug-2 | `horn-besoin-absolu` (« pour ne pas être en manque ») | Dossier 2 — « Nicotine et fumée » | Fumer pour ne pas être en manque relève du versant nicotine (Q1 §2 [1][12]) ; le dossier dit ce que les substituts font au manque (Q2 §2 [9]). |
| Sug-3 | `horn-habitude-acquise` / `horn-habitude` | Dossier 1 — « Pourquoi c'est si dur » | Écran A5 : les habitudes apprises et les déclencheurs (Q1 §4 [7, 27]). |
| Sug-4 | `horn-plaisir-du-geste` | Dossier 1 — « Pourquoi c'est si dur » | Le geste, le goût, la sensation deviennent des signaux appris (Q1 §4 [7][12]) ; écran A5. |
| Sug-5 | `horn-anxiete-soutien` (« quand vous êtes tendu(e) ou contrarié(e) ») | Dossier 1 — « Pourquoi c'est si dur » | Écran A6 : la cigarette calme surtout la tension due au manque (Q1 §5 [7, 12]). |
| Sug-6 | `horn-relaxation` (« pour vous détendre ») | Dossier 1 — « Pourquoi c'est si dur » | Même écran A6 (Q1 §5 [7, 12]). Aucun outil n'est lié à cette observation aujourd'hui (pas d'outil sourcé, L1) ; un dossier n'est pas un outil, et celui-ci est sourcé pour ce point. |
| Sug-7 | `confiance-basse` (confiance ≤ 3 sur 10) | Dossier 1 — « Pourquoi c'est si dur » | Croire la dépendance modifiable va avec plus de confiance (Q1 §6 [37]) ; écran A1 (« elle diminue avec le temps et avec de l'aide »). La fiche `fiche-confiance` passe avant le dossier dans l'ordre ; carte pleine, elle peut en sortir (règles d'application ci-dessous) et reste dans Comprendre. |
| Sug-8 | `ecart-apres-arret` (exception existante, mêmes entrées) | Dossier 4 — « Un écart, et après ? » | Après un écart, se reprendre vite et garder son traitement (Q4 §3 [3-5]) ; la fiche sur l'écart passe avant le dossier dans l'ordre ; carte pleine, elle peut en sortir (règles d'application ci-dessous) et reste dans Comprendre. |
| — | `horn-stimulation` | aucun | Aucun dossier ne traite la stimulation ; L1 n'y a lié aucun outil sourcé. |
| — | `restitution-cds-1`, `restitution-cds-2`, `restitution-qmat-1` à `-4` | aucun | Ces observations sont des miroirs « sans interprétation » (`moteur.ts`) : leur lier un dossier serait les interpréter. |
| — | aucun déclencheur | Dossier 3 — « Ce que l'arrêt répare » | Le dossier n'est mis en avant pour personne : pousser les risques vers une personne en particulier, c'est dire quelque chose d'elle, et un message de risque n'agit que si la personne se sent capable d'agir (Q3 §1 [5]). Il reste dans Comprendre. |

### Règles d'application (G1 n° 3, n° 4, n° 14) — à coder sans interpréter

La place réservée (G1 n° 3, option c) est **confirmée sur la maquette le 2026-12-12** (planche 6,
cas de `fiche-confiance` montré) : ces règles s'appliquent telles quelles. Où elles s'affichent :
« Forme arrêtée », §7.

- **Plafond de la carte « À lire aujourd'hui »** : 3 éléments (`MAX_PROPOSITIONS`, inchangé), **dont
  au plus un dossier**.
- **Ordre des propositions** sur la carte :
  1. les fiches que les règles font remonter, dans l'ordre de `REGLES_COMPAGNON` (inchangé) ;
  2. puis les outils liés à une observation de L1 (inchangé) ;
  3. **si au moins une ligne Sug-1 à Sug-8 s'applique** : la liste des fiches et outils est coupée à
     **2 éléments**, puis **un seul dossier** s'ajoute à la fin — le premier déclenché dans l'ordre
     de la table (Sug-1, Sug-2, … Sug-8), sans doublon. S'il y a moins de 2 fiches et outils, le
     dossier vient juste après eux. Une ligne dont le dossier est **déjà lu** ne s'applique pas
     (voir « Dossier déjà lu » ci-dessous) : si tous les dossiers déclenchés sont lus, la carte est
     celle du point 4, sans coupe — la place ne se réserve que pour un dossier à proposer (G1 n° 3 :
     « devient un dossier quand une règle en désigne un »).
  4. Si aucune ligne ne s'applique, la carte est celle d'aujourd'hui (fiches puis outils, 3 au plus).
- **Cas montré à la relecture** : première cigarette dans la demi-heure après le réveil (`cds-3`
  ≤ 30) + habitude acquise au Horn + confiance ≤ 3 → `fiche-envies-matin`, `fiche-situations`, puis
  le dossier 2 (Sug-1, premier de la table) ; `fiche-confiance` sort de la carte (elle reste dans
  Comprendre). C'est le cas montré sur la maquette (planche 6), et confirmé. Le test de S15 sur ce
  profil l'affirme (aucun dossier lu).
- **Ordre entre dossiers**, partout où plusieurs sont mis en avant (carte, Comprendre) : celui de la
  table, Sug-1 d'abord, sans doublon.
- **Comprendre** : les dossiers déclenchés y sont mis en avant, dans l'ordre de la table ; les quatre
  restent listés pour tous. Forme tranchée sur la maquette : un bloc « Pour vous » en tête de
  Comprendre (« Forme arrêtée », §7).
- **Mon profil** : inchangé. Aucun dossier n'y apparaît, pas de « Lire : <dossier> » sous une
  observation (G1 n° 4, option b) ; les dossiers passent par Comprendre et la carte. Revers accepté :
  Mon profil relie les outils, pas les dossiers.
- **Dossier déjà lu** (G1 n° 14, option b) : **retenu** — la maquette a retenu l'issue 2 du §H. Un
  dossier lu n'est plus mis en avant (ni sur la carte, ni dans « Pour vous » de Comprendre) et reste
  listé ; c'est la seule entrée ajoutée à la liste fermée de `regles.ts` (lecture de l'état de
  `src/patient/dossiers/etat.ts`, « Forme arrêtée », §5). Elle sert aussi au bloc « Pour vous » de
  Comprendre.

### Entrées et règles écartées (G1 n° 14)

| Déclencheur | Dossier | Ce que ce serait | Pourquoi c'est écarté |
| --- | --- | --- | --- |
| Objectif « je diminue » | Dossier 3 (écran D6) | **Entrée nouvelle** (l'objectif hors de l'exception `ecart-apres-arret`) | La règle de L3 a voulu une seule règle selon l'objectif ; et un dossier de risques poussé à qui diminue risque l'effet défensif que le rapport décrit chez les fumeurs occasionnels (Q3 §5 [52]). |
| Objectif « j'ai arrêté » | Dossier 4 | **Entrée nouvelle** | Mettre en avant le dossier sur l'écart à qui n'en a pas fait anticipe un échec ; la ligne Sug-8 le fait après un écart noté. |
| `cds-4` « Pour vous, arrêter définitivement de fumer serait : » → « Impossible » ou « Très difficile » | Dossier 1 | **Règle nouvelle** sur une entrée existante (réponse de L1) | Le rapport signale le risque de fatalisme (« trop dépendant pour arrêter », Q1 §6 [35]), mais `cds-4` n'a aujourd'hui aucune règle, et le seuil de réponse serait sans source. |
| `cds-8` « Je suis prisonnier(ère) des cigarettes. », `cds-12` « Je fume malgré les risques… », `qmat-2`, `qmat-4` | — | Règles nouvelles | Lier ces réponses à un dossier, c'est leur donner un sens (diagnostic, reproche ou motivation à corriger). |

---

## J. Ce qui ne s'affiche jamais (L4)

Sur le modèle de L3, pour les quatre dossiers, leurs quiz et les suggestions :

- **Aucune dose** : ni milligrammes, ni dosage de patch ou de forme orale, ni nicotine par cigarette,
  ni conseil de quantité ; le réglage se renvoie à un professionnel.
- **Aucun pronostic** : ni « votre risque », ni années de vie gagnées, ni chances de réussite d'une
  personne, ni pourcentage de rechute.
- **Aucune catégorie de personne** : ni « gros fumeur », « fumeur occasionnel », « femme enceinte »,
  « personne âgée » à l'écran ; un prénom dans un quiz ne dit ni âge, ni métier, ni famille.
- **Aucune durée d'une envie** (« 2 à 3 », « 3 à 5 minutes ») ; aucune durée fixe du manque ; aucun
  délai de retour des récepteurs.
- **Aucun score de quiz commenté** : ni note, ni total, ni « bravo », ni « faux », ni classement.
- **Aucun « pourquoi » d'une suggestion** (« parce que vous fumez tôt le matin… ») ; Mon profil
  n'affiche aucun dossier (G1 n° 4).
- **Aucune marque** de substitut.
- **Aucun bénéfice de santé, aucun pourcentage, aucun jalon pour la diminution** (règle de L3).
- **Aucun seuil** de cigarettes (Russell ou autre), aucun nombre de tentatives.
- **« Sans danger »** pour la nicotine ; **« le patch sature vos récepteurs »** (B6-c écartée, G1
  n° 1) ; **« apaise la dépendance »**.
- **Aucun risque relatif** ni rapport de risque, aucun chiffre d'essai ou d'imagerie.
- **Aucune photo choc**, aucune menace sans l'écran de ressources qui la suit.
- **Aucune balance décisionnelle** (R9).

---

## Z. Synthèse de la gate G1

Les quinze arbitrages posés en S4 sont tous tranchés le 2026-12-12 : la réponse à chacun, ce qu'elle
écarte et son revers sont en fin de doc (« Décisions tranchées ») ; ce qui reste ouvert est en tête
(« En attente »).

### Les phrases « sans source » (G1 n° 6)

| # | Où | Phrase | Décision |
| --- | --- | --- | --- |
| 1 | A2 | « Toutes les trois se travaillent. » | Gardée : reformulation d'une phrase soutenue pour deux composantes (Q1 §1 [1, 9]). |
| 2 | §C, ligne 4 (champ `proposition` de `outils.ts`) | « Si l'envie revient, recommencez, ou essayez un autre D. » | Gardée : consigne d'usage, n'avance aucun fait. |
| 3 | §C, ligne 19 (fin de l'exercice) | « Si l'envie est encore là, vous pouvez recommencer. » | Gardée : consigne d'usage. |
| 4 | §E | La liste des valeurs | Tombée avec l'exercice des valeurs (G1 n° 2). |
| 5 | F0 | « Ce dossier parle de ce qui peut arriver pendant une tentative d'arrêt. » | Gardée : phrase de présentation. |

### Chiffres non affichables (tous écrans)

- **Q1** : délais de retour des récepteurs (21 jours, 6-12 semaines, 2-3 mois de F5) ; durées précises
  du manque ; taux de rechute (8 jours, 10 % à un an) ; « 30 tentatives » ; pourcentages de dopamine ;
  tailles d'effet en santé mentale ; 8,6 % contre 15,2 % ; 70 % des fumeurs qui veulent arrêter ;
  78 %, 60 %, 35 %.
- **Q2** : nicotine par cigarette ; occupation des récepteurs (50 %, 88 %, 95 %) ; RR cardiovasculaires
  (1,81, 1,38) ; « moins de 10 % » ; 31 % de la Lung Health Study ; RR 1,25, 1,27, 1,55 ; 13 % contre
  16 % ; délais précis d'arrivée (7 à 30 s, 6 à 8 h…).
- **Q3** : années de vie gagnées ; 62 % / 27 % ; « la moitié de l'excès de risque » ; RR et HR ; taux
  des essais (23 % contre 13 %…) ; heures de la frise minute par minute.
- **Q4** : 5 cigarettes du standard de Russell ; 31 % contre 12 % ; « plus de 50 % rechutent » ; 6,
  30, 142 tentatives ; 3 à 5 % ; RR par traitement ; « 60 % d'anciens fumeurs ».
- **Sources françaises** : 68 000 et 75 000 décès ; parts de cancers (20 %, 25 %, 81 %, 85-90 %) ;
  « réduite de 20 à 25 ans » ; « 47 % » ; « 1 230 € ».

### Qualité de la preuve, une ligne par dossier

- **Dossier 1** : mécanismes solides (dépendance, conditionnement, émotions), modèle à trois
  composantes pédagogique ; le message « pas un manque de volonté » jamais testé en essai.
- **Dossier 2** : nicotine non cancérigène et fumée nocive, solide et concordant ; vitesse, modérée et
  indirecte ; combinaison, certitude élevée pour l'arrêt ; saturation des récepteurs sous patch, non
  démontrée.
- **Dossier 3** : risques et bénéfices de l'arrêt, solides ; cadrage par les gains, avantage modeste ;
  diminution, aucun bénéfice de santé à long terme démontré ; exercice des valeurs, nul en app.
- **Dossier 4** : faux pas fréquent et lié à la rechute, solide ; garder son traitement, la preuve la
  plus forte ; « n'efface pas le chemin fait », jamais testé ; analyse de la situation, sans effet
  préventif démontré.
- **Quiz** : effet de test robuste hors tabac ; jamais testé dans une app de sevrage.
- **« 4D »** : avis d'experts ; activité physique brève, preuve élevée pour l'effet immédiat ; aucune
  durée d'envie établie.

### Ce qui reste à chercher (aucune nouvelle requête posée : chaque point attend ton accord)

1. **Outil HAS « Les TNS en pratique »** : contrôler sur le PDF la phrase « une nicotinémie relativement
   constante » (restitution d'un agent, S2 §2c). B6-b est retenue (G1 n° 1) : si la phrase n'y est
   pas, l'écran tient sur Q2 §2 [26] seul.
2. **Tabac Info Service F14** : rouvrir au navigateur la page qui rattacherait infarctus et AVC à la
   nicotine (attribution ambiguë), et F26 (« sans les stimuler » ou « sans stimuler fortement »).
3. **Société francophone de tabacologie** : site injoignable pendant S2 ; sa position sur les trois
   composantes et sur les récepteurs reste inconnue.
4. **Nombre de tentatives en France** : le document de Santé publique France de 2013 (« en moyenne
   quatre tentatives ») n'a pas été lu (S2) ; aucun chiffre ne serait de toute façon affiché.

---

## Décisions tranchées (gate G1, 2026-12-12)

Réponses de Thibault aux quinze arbitrages de S4, dictées dans la conversation d'orchestration de
P11 le 2026-12-12, déposées dans ce doc (commit `f59f220`) puis reportées dans les sections par S5.
Chacune remplace la recommandation de S4 quand elle diffère ; ici, la réponse, ce qu'elle écarte, et
où elle est reportée.

1. **La saturation continue des récepteurs (écran B6)** : **(b)**, variante B6-b, à-coups contre
   continu. Écartées : B6-a (sans contraste) et B6-c (récepteurs occupés en continu, non démontré
   chez l'humain sous patch). La phrase HAS « une nicotinémie relativement constante » reste à
   contrôler sur le PDF ; si elle n'y est pas, B6-b tient sur Q2 §2 [26]. Revers accepté : ni le mot
   « récepteurs » ni l'idée de saturation ne sont à l'écran. → §B (B6), §J ; En attente, point n° 7.
2. **L'exercice des valeurs** : **(c)**, clos. Écartés : le garder dans ce plan (a), le reporter
   (b). Revers accepté : une piste demandée depuis L1 se referme. → §E, brief (« Ce qu'elle ne fait
   pas »).
3. **La place des dossiers dans « À lire aujourd'hui »** : **(c)**, une place réservée (le dernier
   élément de la carte, le 3e quand elle est pleine, devient un dossier quand une règle en désigne
   un), **non figée** : à juger sur
   la maquette (S6), en montrant le cas où le dossier chasse `fiche-confiance` chez une personne à
   confiance basse. Écartés : dossiers avant les fiches (a), après les fiches (b), plafond à 4 (d).
   Revers à voir sur la maquette : une fiche validée sort de la carte. → §I (règles d'application) ;
   En attente, point n° 3.
4. **« Mon profil »** : **(b)**, non étendu : aucun dossier sous les observations. Écartée :
   « Lire : <dossier> » sous l'observation (a). Revers accepté : Mon profil relie les outils, pas
   les dossiers. → §I, §J.
5. **Titres et mot de la 3e composante** : dossier 1 **« Pourquoi c'est si dur »** (a) ; dossier 2
   **« Nicotine et fumée »** (a) ; dossier 3 **« Ce que l'arrêt répare »** (b) ; dossier 4 **« Un
   écart, et après ? »** (b) ; composante : **« les habitudes »**. « Répare » est gardé (titre du
   dossier 3 et écran D5) : peu engageant et plus motivant. Revers acceptés : le titre 3 ne dit pas
   que le dossier parle aussi des risques ; le titre 4 quitte le vocabulaire de la HAS (expliqué à
   l'écran F1). → §A, §B, §D, §F, §G, §I.
6. **Phrases « sans source »** : gardées, n° 1, 2, 3 et 5 ; la n° 4 (liste des valeurs) tombe avec
   la réponse n° 2. → §A (A2), §C (lignes 4 et 19), §F (F0), §Z.
7. **La phrase de `IDEES_FAUSSES` sur la forme continue** : **(b)**, remplacée par le texte du §B
   (la combinaison passe à l'écran B7). Écartées : la garder (a), seulement l'amputer (c). Revers
   accepté : un texte de L2 encore « à revalider » change. → §B ; code : S13.
8. **Le texte du « 4D »** : **(a)**, le tableau du §C en bloc, app et consultation, carte imprimée
   comprise. Écartées : seulement retirer les durées (b), inchangé (c). → §C ; code : S9.
9. **Le refrain du thème** : **(c)**, traité à part, plus tard, avec sa propre relecture ; **à
   inscrire dans `TASKS.md`** (non fait en S5 : voir En attente, point n° 9). Revers accepté :
   pendant un temps, le dossier 2 dit « surtout la fumée » et le refrain « la fumée ». → §C (ligne 27).
10. **Les surfaces voisines** : **(a)**, toutes, dans le même geste que le 4D (`vf-vague`,
    `vf-tentatives`, `IDEES_FAUSSES` n° 5, `fiche-envies-soir`, `docs/BRIEF_TABAC.md`). Écartées :
    seulement deux d'entre elles (b), aucune (c). → §C, §F ; qui l'applique : En attente, point
    n° 6 bis.
11. **Les trois chiffres** : **(a)**, les trois s'affichent, **avec une correction de forme sur D2** :
    « jusqu'à la moitié » ne se dessine pas sur un pictogramme de 100 silhouettes. Soit écrire
    « environ une sur deux » (la HAS écrit « un fumeur sur deux », F24), soit renoncer au
    pictogramme : à trancher avant la maquette. → §0, §A (A5), §B (B2), §D (D2) ; En attente,
    point n° 1.
12. **Message de sécurité** : **(b) étendu** : le lien vers la section de sécurité de L2 part de A3
    et A6, **et aussi du dossier 2** (écran B5 ou B7), où jouent la grossesse et l'infarctus ou l'AVC
    récent. Écartés : rien dans les dossiers (a), un écran A8 (c). → §A (« Le lien de sécurité »,
    A3, A6), §B (B5, B7) ; En attente, point n° 2.
13. **La phrase sur le cancer du poumon pour qui diminue** : **(a)**, pas à l'écran. Revers
    accepté : qui diminue n'entend que ce que la réduction ne fait pas pour sa santé. → §D (D6).
14. **Entrées nouvelles pour les suggestions** : **(b)**, « dossier déjà lu » seulement, si l'issue
    2 ou 3 du §H est retenue. Écartés : l'objectif hors de l'exception `ecart-apres-arret`, une
    règle sur `cds-4`. → §H, §I.
15. **Combien de tentatives (écran F6)** : **(a)**, « Plusieurs tentatives sont parfois
    nécessaires » (ameli F61). Revers accepté : « parfois » normalise moins l'échec que les rapports.
    → §F (F6), quiz 4.3.

### Hors arbitrages (même relecture)

- **B3** : la phrase « Elle a tout de même des effets : elle accélère le cœur et fait monter la
  tension. » est à rattacher à « beaucoup moins que fumer » (elle ne doit pas, lue seule, détourner
  du patch). → réécrite en B3, **à revalider**.
- **D6** : « avaler presque autant de fumée qu'avant » est à vérifier sur F44 et F48 avant de garder
  « presque autant » (la compensation est en général partielle). → vérifié sur le relevé de S2
  (« quasiment autant », F44 et F48), gardé, écart avec le rapport Q3 noté sous la phrase, **à
  revalider** (En attente, point n° 6).
- **Quiz** : le détail des 16 questions n'a pas fait l'objet d'une réponse propre. → §G marqué
  « non relu » ; En attente, point n° 5.
- Les citations françaises reprises mot pour mot restent à revérifier au navigateur. → En attente,
  point n° 8.

## Forme arrêtée — maquette des dossiers, choix du 2026-12-12

Maquette `design/maquettes/L4-dossiers.html` (lien en tête du doc). Choix de Thibault à l'arrêt de
la vague 4 du plan P11, **sans aucune remarque**, ni par planche ni générale ; le texte copié depuis
la maquette est dans le commit `3ff6dcf`. En une ligne : planche 1, A (boutons « Précédent /
Suivant », illustration en tête ; lien de sécurité du dossier 2 en B7) · planche 2, B (aplats doux)
· planche 3, A (une question par écran) · planche 4, B (« dossier lu ») · planche 5, B (les quatre
dossiers visibles dès le sommaire) · planche 6, A (« Pour vous » en tête de Comprendre ; place
réservée confirmée).

Ce qui suit se code tel quel. Les mots d'interface que la maquette montrait comme « exemple » sur les
variantes retenues sont repris mot pour mot (choisis sans remarque). Ceux que la combinaison des
choix oblige à changer — la maquette dessinait les planches 3, 4 et 6 sur la planche 5 en A — sont
marqués **ajusté**, et se jugent à l'écran (S16, N2). Les textes des écrans et du quiz restent ceux
des sections A à G, avec leurs points ouverts (En attente, n° 1, 5, 6 et 10).

### 1. Un écran de dossier — planche 1, A : boutons « Précédent / Suivant », illustration en tête

- **Plein écran** : pendant le dossier et son quiz, la barre des quatre espaces disparaît ; elle
  revient sur l'écran de fin (§4).
- **De haut en bas** : une ligne de tête — le retour « ‹ Comprendre » (**ajusté** : la planche
  écrivait « ‹ Dossiers », qui supposait l'écran de liste écarté au §6) et le compteur « 6 sur 8 »
  (écran courant sur écrans montrés) ; une barre de progression ; l'illustration (§2) ; le titre de
  l'écran ; le texte, un paragraphe par phrase ; le lien de sécurité s'il y en a un ; les deux
  boutons.
- **Les deux boutons**, en bas, fixes, toujours visibles : « Précédent » (contour), à gauche, absent
  du premier écran ; « Suivant » (plein), à droite, qui devient « Terminer » au dernier écran.
  Avancer et revenir se font par ces boutons : pas de balayage.
- **Un texte plus long que l'écran défile** sous les boutons, qui ne bougent pas ; il n'est jamais
  coupé ni raccourci. Écrans concernés et ce qui reste à juger : En attente, point n° 10.
- **Le lien de sécurité** : une ligne sous le texte, un petit pictogramme (un bouclier marqué « ! »)
  puis le libellé « Quand demander conseil avant d'ajuster seul. » (**à revalider**, En attente
  point n° 6). Il ouvre la section « Les limites » de « Bien utiliser mes substituts » (id `limites`
  de `SECTIONS_PROTOCOLE`, `src/content/tabac/modulation.ts` ; dans la navigation de l'app, la cible
  `section` de Comprendre). Il part de **B7 seul** (B7, pas B5 ; A3 et A6 ne le portent plus depuis le
  2026-12-23, voir §A).
- **Deux écrans qui dépendent de l'objectif déclaré** (texte validé, rappelé ici parce que le lecteur
  doit le savoir) : **F0** n'est montré qu'à « je diminue » ; le **bouton de D5** vers la frise des
  jalons n'est montré qu'à « j'ai arrêté ». Le lecteur lit l'objectif (`useObjectif`,
  `src/patient/objectif/`) pour ces deux cas, et seulement pour eux ; objectif non déclaré : ni F0, ni
  bouton. Le compteur ne compte que les écrans montrés. Le bouton de D5 mène à Mon parcours, où la
  frise est affichée ; son libellé n'est écrit nulle part (ni au texte validé, ni sur la maquette,
  qui ne dessine pas D5) : S13 reprend le titre de la frise, « Mes repères » (`TITRE_FRISE`,
  `src/patient/objectif/textes.ts`), et le signale au bilan.

### 2. L'illustration — planche 2, B : aplats doux, dans la veine du compagnon

- Des **surfaces pleines, sans contour ni dégradé**, aux teintes douces de l'app (ses variables CSS,
  celles du compagnon). Une courbe se dessine comme une surface (« le niveau »), pas comme un trait.
- **Animation lente, en boucle** (cycle de 9 s sur la maquette). Sous « réduire les animations »
  (`prefers-reduced-motion`), une **image fixe qui dit la même chose**.
- Les deux écrans animés sur la maquette servent de modèle : **B6**, deux tracés — la cigarette en
  dents de scie, une flamme d'envie à chaque creux ; le patch en ligne douce, des flammes plus
  petites et plus rares, **jamais absentes** — et **aucun récepteur dessiné** ; **B2**, un vaisseau,
  des globules qui portent des bulles d'oxygène, la fumée qui arrive et des points gris qui prennent
  la place de certaines bulles. Les autres écrans suivent leur idée d'illustration (sections A à F),
  dans ce style.

### 3. Le quiz — planche 3, A : une question par écran

- **Déroulé d'un dossier** : écrans (F0 compris s'il est montré) → dernier écran, « Terminer » →
  proposition du quiz → « Commencer » : questions 1 à 4, puis fin du dossier (§4) ; ou « Plus tard » :
  fin du dossier directement (**ajusté** : la destination de « Plus tard » n'est pas dessinée). Un
  dossier sans quiz passe du dernier écran à la fin.
- **La proposition**, plein écran : retour « ‹ <titre du dossier> », titre « Un quiz, si vous
  voulez », texte « Quatre questions sur ce que dit le dossier. Pas de note : chaque réponse a son
  explication, et vous pouvez choisir à nouveau. », bouton « Commencer » (plein), lien « Plus tard ».
- **Une question**, plein écran : retour « ‹ <titre du dossier> », compteur « Question 3 sur 4 »,
  barre de progression, l'énoncé, puis les choix en gros boutons, l'un sous l'autre.
- **Un choix qui n'est pas le bon** : il se grise, sans croix ni rouge ; son retour (« Pas tout à
  fait : … ») s'affiche juste sous lui, suivi de « Vous pouvez choisir une autre réponse. » ; les
  autres choix restent à toucher.
- **Le bon choix** : son retour (« Oui : … ») s'affiche juste sous lui, les choix restants se
  grisent, et le bouton « Question suivante » apparaît ; on passe quand on veut. À la dernière
  question, ce bouton mène à la fin du dossier et s'appelle « Terminer » (**ajusté** : la planche ne
  dessinait que la question 3).
- Ni note, ni total, ni « bravo », ni « faux » ; aucune réponse n'est gardée (§5) ; refaire le quiz
  est toujours possible (§4).

### 4. La fin d'un dossier

- Écran « Fin du dossier », **avec** la barre des quatre espaces : le texte « « <titre> » est marqué
  « Lu » dans les dossiers : vous pouvez y revenir quand vous voulez. » ; le bouton « Retour aux
  dossiers » (plein), qui ramène à Comprendre (**ajusté** : il n'y a pas d'écran « Dossiers » à part,
  §6) ; le bouton « Faire le quiz » (contour), qui ouvre la première question, devenu « Refaire le quiz »
  une fois le quiz mené jusqu'à « Terminer » **pendant la séance** (mémoire seule : après un rechargement,
  « Faire le quiz » ; rien sur l'appareil — décision du 2026-12-23, point 16) ; puis l'intertitre
  « Les autres dossiers » et les trois autres, titre et chevron, chacun ouvre son dossier.

### 5. Ce que l'app retient — planche 4, B : le dossier est marqué « Lu », sans réponses gardées

**Branche retenue : « dossier lu »** (§H). Les deux autres ne se codent pas.

- **Clé** `etp.patient.dossiers`, **forme** `{ "lus": { "<idDossier>": "AAAA-MM-JJ" } }` : pour chaque
  dossier lu, le jour local de sa **première** lecture (format jour civil, comme `jourLocal` de
  `src/patient/progression/gestes.ts`) ; le relire ne change pas la date.
- **« Lu »** = la personne est arrivée au **dernier écran** du dossier (celui qui porte « Terminer »),
  quiz fait ou non : la marque s'écrit à l'affichage de cet écran.
- **Rien d'autre n'est gardé** : ni réponse ni état du quiz, ni écran en cours. Un dossier lu le
  reste : l'app ne remet jamais « non lu » d'elle-même ; seules une restauration et « Tout effacer »
  changent la liste.
- **Versionnée, sauvegardée, restaurée, effacée avec le reste** : la clé est sous le préfixe `etp.`
  (`PREFIXE_DONNEES_PATIENT`) ; elle part donc dans le fichier de « Mes données », est remplacée par
  une restauration, effacée par « Tout effacer ». La version est celle, globale, des données
  (`etp.patient.version`), sans version propre à la clé, comme `etp.patient.compagnon` ; clé neuve
  et absente = aucun dossier lu : **aucune migration**, `VERSION_COURANTE` (`src/patient/lib/donnees.ts`)
  reste à 1.
- **Lecture normalisée** : donnée absente ou abîmée, date invalide, identifiant de dossier inconnu →
  ignorés sans erreur. **Stockage indisponible** : l'app marche, rien n'est retenu, aucun message
  bloquant.
- **Ce qui se voit** : le mot « Lu », discret, sous le titre de la tuile du dossier dans Comprendre
  (§6) — jamais « 1 sur 4 », ni compteur, ni coche de progression : rien à compléter ; la phrase de
  l'écran de fin (§4) ; un dossier lu n'est plus mis en avant, ni dans « Pour vous » de Comprendre ni
  sur la carte « À lire aujourd'hui » (§7, §I), et reste à sa place parmi les tuiles.
- **Pas de rappel** du quiz quelques jours plus tard (§H) : la date est gardée, aucun rappel n'est
  codé.
- **Ni point, ni geste, ni victoire** : `src/patient/progression/` (`gestes.ts`, `points.ts`,
  `victoires.ts`) ne change pas.
- **Fichiers et sessions propriétaires** :
  - **S10** — `src/patient/dossiers/etat.ts` (créer : clé, normalisation, lecture, écriture, marquer
    lu), `src/patient/dossiers/etat.test.ts` (créer), `src/patient/dossiers/useDossiersLus.ts`
    (créer), `src/patient/lib/donnees.test.ts` (cas ajouté : la clé exportée, réimportée et effacée
    avec le reste, après avoir été écrite) ; aucun fichier de `src/patient/progression/`.
  - **S12** — le lecteur écrit la marque à l'affichage du dernier écran ; la tuile affiche « Lu » ;
    l'écran de fin (§4).
  - **S15** — l'entrée `dossiersLus` des règles de suggestion (§I, « Dossier déjà lu »), lue dans
    `etat.ts`.

### 6. Les dossiers dans Comprendre — planche 5, B : les quatre dossiers visibles dès le sommaire

- Le sommaire garde ses trois entrées, inchangées (« Mes substituts », « Bien utiliser mes
  substituts », « Les fiches ») ; dessous, l'intertitre « Les dossiers » et **les quatre dossiers en
  tuiles, deux par rangée**, chacune avec sa vignette et son titre ; puis la question sur la
  dépendance, inchangée.
- **Pas d'entrée « Dossiers » ni d'écran de liste à part** : une tuile ouvre directement le dossier ;
  le retour du lecteur et « Retour aux dossiers » ramènent à Comprendre. Le composant de liste prévu
  par S12 (`ListeDossiers.tsx`) rend donc cette grille dans le sommaire, pas un écran.
- Ordre des tuiles : celui de `DOSSIERS` (dossiers 1 à 4). Tous lisibles par tous, sans verrou.
- **Une vignette par dossier**, dans le style du §2 ; pistes de la maquette : un fil qui boucle (1),
  une clé et un nuage gris (2), un cœur (3), un escalier (4). Le dossier porte donc un identifiant
  d'illustration pour sa vignette, comme ses écrans.
- Revers acceptés : le sommaire double de longueur et la question passe sous le bord de l'écran ;
  avec « Pour vous » en tête (§7), un dossier proposé apparaît deux fois sur le même écran — ce
  doublon est voulu : rien n'est retiré de la grille.

### 7. Où apparaissent les suggestions — planche 6, A : un bloc « Pour vous » en tête de Comprendre

- **Comprendre** : tout en haut, au-dessus des trois entrées, un bloc titré « Pour vous » qui liste
  les dossiers mis en avant (vignette, titre, chevron), dans l'ordre de la table du §I (Sug-1
  d'abord, sans doublon), **sans les dossiers lus**. Aucune phrase sous le titre ni sous un dossier
  (la phrase de sélection du bloc de Mes outils n'est pas reprise). Rien à proposer → pas de bloc.
- **Le bloc ne montre que des dossiers** : la table validée du §I ne lie aucune fiche à une
  observation ; aucune règle de fiche ne s'ajoute pour Comprendre.
- **La carte « À lire aujourd'hui »** : la place réservée est **confirmée** ; les règles
  d'application du §I s'appliquent telles quelles (au plus un dossier, toujours en dernier ; cas
  montré : `fiche-envies-matin`, `fiche-situations`, puis « Nicotine et fumée », `fiche-confiance`
  sortie de la carte et toujours dans Comprendre). Un dossier y figure par son titre suivi de
  l'étiquette « Dossier » ; pas d'accroche, pas de phrase qui dise pourquoi.
- **Mon profil** : inchangé, aucun dossier (G1 n° 4).

### 8. Ce que les types de S10 doivent porter, en plus de leur point de départ

Déduit des §1 à §7, pour que S12 à S15 n'aient rien à deviner :

- **Pas d'accroche** : aucun écran n'en montre (tuiles, « Pour vous », carte : le titre seul) et le
  texte validé n'en a écrit aucune. Le champ `accroche` du point de départ de S10 ne se crée pas.
- **Une vignette par dossier** : un identifiant d'illustration (§6).
- **Par écran, en option** : un lien pris dans une liste fermée — « sécurité » (B7 seul depuis le
  2026-12-23) ou
  « frise » (D5) — et une restriction aux objectifs pour lesquels l'écran ou son lien est montré
  (F0 : « je diminue » ; lien de D5 : « j'ai arrêté »). Les trois valeurs sont celles de `OBJECTIFS`
  (`'prepare'`, `'diminue'`, `'arrete'`), recopiées dans le type de contenu : `src/content/`
  n'importe rien de `src/patient/`.
- **Le lecteur de S12 code les deux liens et la restriction**, même si le dossier 1 n'use que le lien
  de sécurité : S13 et S14 ne touchent pas au lecteur.
- **Le quiz** (`quiz.ts`) : une question à la fois ; un mauvais choix est écarté et montre son
  retour, les autres restent ouverts ; le bon choix montre son retour et ouvre la suite ; aucune
  note calculée. **La lecture** (`lecture.ts`) : écrans montrés, proposition du quiz, questions, fin
  (§3).
- **L'exercice des valeurs** est clos (§E, G1 n° 2) : S14, T2 est sans objet.
