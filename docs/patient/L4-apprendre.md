# L4 « Apprendre » — doc d'autorité : les quatre dossiers, leurs quiz, le texte du « 4D », les suggestions

> **Statut : à relire à la gate G1** (arrêt de la vague 2 du plan P11). Rien n'y est tranché : chaque
> choix est posé en arbitrage numéroté (§Z), avec ses options, ma recommandation et son revers. Aucun
> texte de ce fichier ne part au code avant ta relecture.
>
> Rédigé le 2026-12-12 (plan P11, session S4). Étape 4 du circuit `recherche-preuve-etp` : la source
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
> divergent** ; chaque divergence est dite là où elle joue. Tout ce qui est de ma plume est marqué
> **[proposition]** ; les phrases entre guillemets proposées pour l'app sont toutes des propositions.
> **sans source** = une phrase d'écran qu'aucune source ne porte : chacune est listée à l'arbitrage
> n° 6. **[seuil inventé]** = un nombre sans source (aucun dans ce doc à ce jour).
>
> Ce doc décide **les mots et leur découpage en écrans**. La forme (nombre de planches, mise en page,
> animation) se décide dans la maquette (S6, S7) : une idée d'illustration écrite ici est une piste
> pour elle, pas une consigne.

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
  73 000 bouffées par an », « environ 7 000 substances », « jusqu'à la moitié ») : leur affichage est
  l'arbitrage n° 11. Un chiffre faux ne s'affiche pas non plus comme mauvaise réponse d'un quiz. Le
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

Titre de travail (décision du 2026-12-12) ; titre définitif : arbitrage n° 5.

### Ce que disent les sources

- **Les trois composantes** : Tabac Info Service parle de « triple dépendance » (F5) et la décrit en
  physique, psychologique et comportementale (F1, F3) ; ameli de même (F8, F9). La HAS ne les nomme
  pas (S2 §1a). Le rapport Q1 garde le fond (trois courants de recherche solides : pharmacodépendance,
  conditionnement, soulagement des émotions) mais avertit que les catégories se recouvrent, et qu'il
  faut éviter « trois dépendances bien séparées » (Q1 §1 [7][10]).
- **Le mot de la troisième composante** : la décision du 2026-12-12 dit « gestes » ; les pages disent
  « comportementale » (habitude de fumer en faisant une certaine action, F3 ; « cigarette réflexe »,
  « rituel quotidien », F8). Je propose **« les habitudes »**, plus large que les gestes (le café, la
  pause, le lieu) et compris sans explication **[proposition]** — arbitrage n° 5.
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
  recopie pas : son renvoi depuis le dossier est l'arbitrage n° 12.

### Les écrans **[proposition]**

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
  et habitudes apprises (Q1 §1 [1, 9]) ; l'étendre aux trois est ma reformulation]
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
  automatique. » [Q1 §4 [6] ; Q1 chiffres — affichage : arbitrage n° 11]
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

Titre de travail ; titre définitif : arbitrage n° 5. Ce dossier porte ta demande propre (la
saturation continue des récepteurs, écran B6).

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
  comme affichable ; je retiens cette forme, qui tient avec les deux jeux de chiffres (arbitrage
  n° 11). « Le CO bouche les artères » est inexact (Q2 §1).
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
  dossier s'en tient au renvoi général (écran B7, qui nomme la sage-femme), et la question d'un
  message de sécurité propre est posée avec celle du dossier 1 (arbitrage n° 12).
- **Les récepteurs** : voir l'en-tête de B6.

### Les écrans **[proposition]**

**B1 — Deux rôles différents**
- « La nicotine rend dépendant. » [Q2 §1 ; F13, F21, F23]
- « Ce qui rend surtout malade, c'est la fumée : goudrons, monoxyde de carbone, particules et des
  milliers de substances, dont de nombreuses cancérigènes. » [Q2 §1 ; F9, F15, F23]
- *Illustration* : une cigarette se dédouble ; une petite clé (la nicotine) file vers le contour d'un
  cerveau, un nuage gris (la fumée) descend vers les poumons et le cœur.
- *Objectifs* : les trois.

**B2 — Ce que fait la fumée**
- « Quand le tabac brûle, il produit environ 7 000 substances, dont des dizaines sont cancérigènes. »
  [Q2 chiffres ; F9, F23 — affichage : arbitrage n° 11]
- « Le monoxyde de carbone prend la place de l'oxygène dans le sang. » [Q2 §1 [11, 18] ; F14]
- « C'est surtout elle qui abîme le cœur, les vaisseaux et les poumons, et qui cause des cancers. »
  [Q3 §1 [17-18] ; F9, F38]
- *Illustration* : dans un vaisseau, des globules rouges portent des bulles d'oxygène ; à l'arrivée
  de la fumée, des points gris prennent la place de certaines bulles.
- *Objectifs* : les trois.

**B3 — La nicotine n'est pas anodine pour autant**
- « La nicotine n'est pas cancérigène. » [F16, F23, F9 ; Q1 §2 [21]]
- « Elle a tout de même des effets : elle accélère le cœur et fait monter la tension. » [Q2 §1 [11]]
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
- *Objectifs* : les trois.

**B6 — Le patch, en continu** (écran des récepteurs — arbitrage n° 1)

**En tête, ce que le rapport Q2 dit de ta demande.** Il ne la contredit pas sur le fond, il la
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

Conséquence, selon la règle du plan : l'imagerie, l'animal et l'hypothèse sont écrits ici, **pas à
l'écran**. Trois formulations, de la plus prudente à la plus proche de ta demande :

| Variante | Texte de l'écran | Ce qui la soutient | Illustration |
| --- | --- | --- | --- |
| **B6-a** — sans récepteurs | « Le patch diffuse de la nicotine en continu : cela diminue le manque et l'envie de fumer. » [Q2 §2 [9]] · « Avec un patch, une cigarette fumée en cas d'écart procure souvent moins de satisfaction. » [Q2 §2 [26]] · « Il agit sur le manque ; les habitudes, elles, se travaillent à côté. » [Q2 §2 [9]] | Les deux formulations « soutenues » du rapport, mot pour mot, et sa réserve sur les automatismes. Uniquement des essais chez l'humain. | Une jauge de nicotine reste stable sous un patch ; la courbe d'envie, à côté, s'abaisse. |
| **B6-b** — à-coups contre continu | « La cigarette apporte la nicotine par à-coups : un pic, puis une baisse, et le manque revient. » [Q1 §2 [1][12] ; F25] · « Le patch l'apporte lentement et en continu : le niveau reste stable, sans pics. » [Q2 §2 [26], §3 ; fiche `fiche-envies-soir`, déjà dans l'app] · « Cela diminue le manque et l'envie de fumer. » [Q2 §2 [9]] | Le pic et la baisse : établis chez l'humain (Q1 §2) ; la nicotine lente à pics bas : essais (Q2 §2 [26]) ; l'effet sur le manque : essais (Q2 §2 [9]). Le « cycle » pic → manque → envie n'est écrit par aucune page française comme tel (S2 §5) : il se reconstitue de deux constats établis. La HAS écrit que le patch donne « une nicotinémie relativement constante » (outil HAS « Les TNS en pratique », restitution de l'agent à contrôler sur le PDF, S2 §2c). Aucun récepteur à l'écran. | Deux tracés : celui de la cigarette en dents de scie, celui du patch en ligne douce ; à chaque creux de la dent de scie, une flamme d'envie s'allume ; sous la ligne douce, les flammes sont plus petites et plus rares (jamais absentes : le patch diminue l'envie, il ne la supprime pas). |
| **B6-c** — les récepteurs occupés en continu (au plus près de ta demande) | « La nicotine du patch occupe en continu une partie des serrures du cerveau : elles ne passent plus sans cesse du plein au vide, et le manque s'apaise. » | Imagerie chez des fumeurs qui fument (pas sous patch) [19-22] ; inférence pour le patch [19] ; hypothèse pour le lien avec le manque [25]. **Rien de cela n'est démontré chez l'humain sous patch** ; la phrase est proche de « le patch sature vos récepteurs », que le rapport déconseille. **Non affichable selon la règle du plan** : la retenir serait une exception que tu poses toi-même. | Une rangée de serrures, toutes à demi éclairées en permanence sous le patch, contre un clignotement plein / vide sous la cigarette. |

*Objectifs* : les trois variantes valent pour les trois objectifs ; pour « je diminue », le gain du
patch sur l'arrêt n'est pas démontré dans la stratégie « réduire pour arrêter » (Q2 §4) — aucune des
trois variantes ne promet d'effet sur la réduction.

**B7 — Associer deux formes**
- « Associer un patch et une forme à prendre au moment d'une envie (gomme, pastille…) augmente les
  chances de réussir son arrêt par rapport à un seul produit. » [Q2 §4 [8] ; D1 p. 22 ; F33, F35]
- « La forme à prendre aide à calmer les envies soudaines. » [Q2 §4 [26, 28] ; F33, F35]
- « Le choix et le réglage se font avec un pharmacien, un médecin, une sage-femme ou un infirmier. »
  [Q4 §3 ; L3-aj G1 n° 8]
- *Illustration* : la ligne douce du patch, et par-dessus, au moment où une flamme d'envie surgit,
  une petite pastille qui l'éteint.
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

### La phrase de `IDEES_FAUSSES` sur la forme continue (arbitrage n° 7)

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

**La phrase n'est donc pas confirmée.** Remplacement proposé **[proposition]** :

> « Cela arrive rarement, et c'est beaucoup moins risqué que de reprendre la cigarette. Même utilisés
> longtemps, les substituts n'ont pas montré de danger : ils sont moins nocifs que de continuer à
> fumer. Ils libèrent la nicotine lentement, sans les à-coups de la cigarette, ce qui explique qu'ils
> accrochent beaucoup moins. »

Sources : [F36, F37 ; Q2 §5] · [D1 p. 22, p. 37 ; F24] · [Q2 §3 ; F25, F37]. La phrase sur la
combinaison sort de cette idée fausse, qui parle de dépendance aux substituts : elle a sa place dans
le dossier (écran B7), dans les mots du rapport (« augmente les chances de réussir son arrêt », « aide
à calmer les envies soudaines »). Les autres options sont posées à l'arbitrage n° 7.

### Ce qui ne s'affiche pas

- « La nicotine est sans danger », « ne fait rien au cœur », « ce n'est que la fumée » (Q2 §1).
- « Le patch sature / bloque vos récepteurs », « désactive l'addiction », « supprime l'effet de la
  cigarette » (Q2 §2) ; « apaise la dépendance » (Q2 §4) ; sauf si tu retiens B6-c (arbitrage n° 1).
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
(`plans/extensions-tabac/X2.md`). **Chaque ligne ci-dessous est une demande en ce sens**, comme pour
« Surfer sur l'envie » (L3-aj §P) ; une fois validée, elle vaut pour les deux, une seule fois.

### Ce que disent les sources

- **Aucune étude n'établit une durée fixe d'une envie** (L3-Q1 §1 [9]) ; « 3 à 5 minutes » circule
  largement sans donnée solide (Q1 §3) et n'est dans aucune page française ouverte ; Tabac Info
  Service écrit « 2 à 3 minutes », sans source (F55 ; S2 « Non trouvé »).
- **Formulation déjà validée** pour « Surfer sur l'envie » (G1 du 2026-12-11) : « Une envie monte,
  atteint un pic, puis finit par redescendre, même si elle peut revenir. » Le rapport Q1 ajoute :
  « une envie forte finit par redescendre, même sans fumer » (Q1 §3).
- **D'où vient le texte actuel** : de la formulation suggérée par SEV (« L'envie dure 2 à 3 minutes,
  je peux attendre. Chronométrez si besoin : vous constaterez que l'envie passe réellement »). C'est
  une proposition de présentation du rapport, pas une donnée.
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

### Le texte actuel en regard de la proposition **[proposition]**

Toutes les chaînes affichées de l'outil, relevées par lecture du fichier ; « inchangé » est une
proposition aussi.

| # | Champ ou chaîne | Texte actuel (mot pour mot) | Texte proposé | Source |
| --- | --- | --- | --- | --- |
| 1 | `outils.ts` · `titre` | « Laisser passer la vague — les 4D » | **Inchangé** | La vague reste l'image de « Surfer » (L3-aj §P). |
| 2 | `outils.ts` · `accroche` | « L'envie monte, culmine, puis retombe d'elle-même en quelques minutes. » | « L'envie monte, atteint un pic, puis finit par redescendre, même si elle peut revenir. » | L3-Q1 §1 [9] ; formulation de « Surfer » validée (G1 2026-12-11) |
| 3 | `outils.ts` · `principe` | « Une envie de fumer est une vague de 3 à 5 minutes : elle redescend toujours, qu'on fume ou non. Les 4D — Différer, Détourner l'attention, se Détendre, boire De l'eau — aident à tenir pendant le pic. » | « Une envie de fumer monte, atteint un pic, puis finit par redescendre, même sans fumer, même si elle peut revenir. Les 4D — Différer, Détourner l'attention, se Détendre, boire De l'eau — aident à tenir pendant ce temps. » | L3-Q1 §1 [9] ; Q1 §3 ; SEV (4D : avis d'experts) |
| 4 | `outils.ts` · `proposition` | « Quand l'envie arrive, ne luttez pas de front : regardez l'heure, et tenez quelques minutes avec un des 4D. Chronométrez si besoin : vous constaterez que l'envie passe réellement. » | « Quand l'envie arrive, ne luttez pas de front : choisissez un des 4D et laissez passer le pic avec lui. Si l'envie revient, recommencez, ou essayez un autre D. » | Retire une promesse de SEV qui n'est pas une donnée ; L3-Q1 §1 [9][15]. La seconde phrase est une consigne d'usage : **sans source** (arbitrage n° 6). |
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
| 19 | `VagueCraving.tsx` · fin, texte | « Elle reviendra peut-être, un peu plus tard ou plus faible. À chaque fois, elle redescend. » | « Si l'envie est encore là, vous pouvez recommencer. Elle peut revenir plus tard : à chaque fois, elle finit par redescendre. » | « Plus faible » est une promesse (le rapport dit « moins fréquentes », Q1 §3) ; L3-Q1 §1 [9]. Première phrase : consigne d'usage, **sans source** (arbitrage n° 6). |
| 20 | `VagueCraving.tsx` · fin, bouton | « Recommencer » | **Inchangé** | — |
| 21 | `VagueCraving.tsx` · bouton et aparté | « Préparer ma carte » · « En parler — Tabac Info Service 39 89. » | **Inchangé** | — |
| 22 | `VagueCraving.tsx` · carte imprimée, étape 1 | « L'envie monte » | **Inchangé** | — |
| 23 | `VagueCraving.tsx` · carte imprimée, étape 2 | « Elle retombe seule — 3 à 5 minutes » | « Elle finit par redescendre, même sans fumer » | L3-Q1 §1 [9] ; Q1 §3 |
| 24 | `VagueCraving.tsx` · carte imprimée, étape 3 et rubriques | « Pendant ce temps : » · « Mes parades — cochez vos préférées » · « En parler — Tabac Info Service » · « 39 89 » | **Inchangé** | — |
| 25 | `VagueCraving.tsx` · carte imprimée, consigne « Différer » (`FICHE_D_CONSIGNES`) | « Attendez encore un peu, l'envie va redescendre. » | « Attendez encore un peu : l'envie finit par redescendre. » | L3-Q1 §1 [9] |
| 26 | `VagueCraving.tsx` · carte imprimée, consignes « Détourner », « Détendre », « Eau » | « Occupez vos mains ou votre tête quelques minutes. » · « Respirez calmement, en suivant le cercle. » · « Buvez un verre d'eau, lentement. » | **Inchangé** | — |
| 27 | `VagueCraving.tsx` · carte imprimée, pied (refrain du thème) | « C'est la fumée qui rend malade. C'est le manque qui fait fumer. Et le manque, ça se traite. » | **Inchangé ici** : le refrain est commun à tout le thème tabac (accueil, une douzaine de modules et de fiches) ; il ne se corrige pas depuis le 4D. Mais il dit « la fumée » sans « surtout » (Q2 §1) et « le manque qui fait fumer » sans les habitudes (Q1 §1) : signalé, arbitrage n° 9. | Q1 §1 ; Q2 §1 |
| 28 | `docs/contenu-modules-tabac.md` l. 278-281 (outil n° 1) | « une envie de fumer est une vague de 3 à 5 minutes qui redescend toujours, qu'on fume ou non. […] (minuteur réel 180 s…) » | « une envie de fumer monte, atteint un pic, puis finit par redescendre, même sans fumer, même si elle peut revenir. […] (minuteur d'exercice de 180 s…) » | Suit le code, une fois le texte validé |
| 29 | `docs/contenu-modules-tabac.md` l. 303 | « L'outil « 4D » (n° 1) garde sa durée « 3 à 5 minutes » : traité à part. » | À remplacer par la décision prise sur ce tableau (arbitrage n° 8) | — |
| 30 | `docs/contenu-modules-tabac.md` l. 364-365 | « `done` (« La vague est passée » — réservé à la fin réelle du décompte) » | « `done` (« Fin de l'exercice. » — à la fin réelle du décompte) » | Ligne 18 |
| 31 | `docs/contenu-modules-tabac.md` l. 526 | « vague réelle de 3 min (idle/active/done) inchangée » | « exercice de 3 min (idle/active/done) » | Ligne 11 |

**Surfaces voisines qui portent la même affirmation**, relevées par recherche dans `src/` et `docs/`,
hors du tableau ci-dessus parce qu'elles ne sont pas l'outil (arbitrage n° 10) :

| Où | Texte actuel | Proposition | Source |
| --- | --- | --- | --- |
| `src/features/tabac/idees-recues/data.ts`, `vf-vague` (consultation), `explication` | « Une envie est une vague de quelques minutes : elle monte, culmine, puis retombe d'elle-même — qu'on fume ou non. Les techniques des 4D aident à la laisser passer, et les vagues s'espacent avec le temps. » | « Une envie monte, atteint un pic, puis finit par redescendre, même sans fumer, même si elle peut revenir. Les techniques des 4D aident à la laisser passer, et les envies deviennent en général moins fréquentes avec le temps. » | L3-Q1 §1 [9] ; Q1 §3 |
| `src/patient/compagnon/fiches.ts`, `fiche-envies-soir`, dernière phrase | « En attendant, une envie monte, culmine puis retombe d'elle-même. » | « En attendant, une envie monte, atteint un pic, puis finit par redescendre, même si elle peut revenir. » | L3-Q1 §1 [9] |
| `docs/BRIEF_TABAC.md` l. 87 et l. 128 | « L'envie est une vague qui retombe seule » · « ② elle retombe seule en 3 à 5 min » | Suivre le texte retenu (« elle finit par redescendre, même sans fumer ») | — |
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

## D. Dossier 3 — « Risques et bénéfices »

Titre de travail ; titre définitif : arbitrage n° 5. C'est le dossier qui peut faire fuir : il ne dit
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
  18]) ; la HAS écrit « tue un fumeur sur deux » (F24). Les chiffres nationaux (plus de 68 000 décès
  en 2023, F40) et les parts de cancers (F23, F24, F38, divergentes entre elles) ne sont pas
  retenus : ils ne disent rien de plus à la personne.
- **La diminution** (règle de L3, `docs/decisions/2026-12-10-app-patient-l3-tenir-cadrage-clos.md` :
  aucun jalon de santé, jamais de pourcentage ni de risque chiffré pour une réduction) : réduire
  d'abord donne les mêmes taux d'arrêt qu'arrêter d'un coup (Q3 §4 [3] ; E24 « Les deux méthodes
  sont efficaces ») ; la réduction « n'entraine pas l'annulation des risques » (F44 ; D1 p. 37) ; on
  tend à tirer plus fort sur les cigarettes restantes (F44, F48 ; Q3 §4 [39]) ; pour le cœur, même
  quelques cigarettes par jour gardent une grande part du risque (Q3 §4 [2][41]) ; **aucun essai ne
  montre un bénéfice de santé à long terme de la seule diminution** (Q3 §4 [14]). Le rapport propose
  aussi « Fumer beaucoup moins semble baisser le risque de cancer du poumon, mais moins qu'on ne
  l'imagine » (données de cohortes, Q3 §4 [1][39]) : c'est un bénéfice de santé partiel attribué à
  la diminution, que la règle de L3 écarte ; je ne le mets pas à l'écran et le pose en arbitrage
  (n° 13).
- **Les jalons datés de l'arrêt** existent déjà (`src/content/tabac/jalons.ts`, corrigés le
  2026-12-11, relecture clinique en attente) et ne se montrent qu'à « j'ai arrêté » (règle de L3).
  Le dossier n'en réécrit aucun : il y renvoie (écran D5).

### Les écrans **[proposition]**

**D1 — Ce que fait le tabac**
- « Le tabac abîme presque tout le corps, surtout le cœur, les vaisseaux et les poumons, et il cause
  de nombreux cancers. » [Q3 §1 [17-18] ; F9, F23, F38]
- « Ce qui rend malade, c'est surtout la fumée du tabac qui brûle, pas la nicotine. » [Q3 §1 [18] ;
  F16, F23]
- « Arrêter fait baisser ces risques. » [Q3 §1 [5][17-18] ; F49]
- *Illustration* : une silhouette dont le cœur, les vaisseaux et les poumons se voilent de gris l'un
  après l'autre ; au mot « arrêter », la couleur revient doucement, organe par organe.
- *Objectifs* : les trois.

**D2 — Sur 100 personnes** (affichage du chiffre : arbitrage n° 11 ; si l'exercice des valeurs est
retenu, il se place juste avant cet écran, §E)
- « Sur 100 personnes qui fument toute leur vie, jusqu'à la moitié mourront d'une maladie due au
  tabac. » [Q3 §1 [18-19] ; Q3 chiffres [5, 15, 18] ; F24]
- « Ce n'est pas joué d'avance : arrêter, à tout âge, fait baisser ce risque. » [Q3 §3 [16-18] ; F49]
- *Illustration* : un pictogramme de 100 petites silhouettes, dont une partie s'estompe ; une flèche
  sort de la grille vers l'écran suivant. Aucune animation qui chiffrerait le gain de l'arrêt.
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
  fumée qu'avant. » [F44, F48 ; Q3 §4 [39]]
- *Illustration* : un escalier qui descend vers une porte marquée « arrêt » ; la silhouette descend
  les marches, et la couleur des organes ne change qu'une fois la porte passée.
- *Objectifs* : les trois. Aucune phrase n'attribue un bénéfice de santé à la diminution ; le
  bénéfice dit est celui d'une étape vers l'arrêt (Q3 §4 [3] ; Q1 « Transpositions » [43]). La
  phrase du rapport sur le cancer du poumon est l'arbitrage n° 13.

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

## E. L'exercice des valeurs (arbitrage n° 2)

Reporté depuis L1 « devant le dossier sur les risques » (`docs/patient/BRIEF.md`). **Rien n'est
acquis ici** : la forme ci-dessous est ce que serait l'exercice s'il était retenu.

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

### Sa forme, s'il était retenu **[proposition]**

D'après les conditions que le rapport pose s'il est conservé (Q3 §5) :

- **Facultatif et très court** : un seul geste, choisir une valeur dans une courte liste, sans rien
  écrire. Un bouton « Passer » visible autant que la liste.
- **Placé juste avant l'écran D2** (« Sur 100 personnes »), et suivi, après D2, de D3 à D7 (ce que
  l'arrêt répare, puis les ressources).
- **Pas proposé à « j'ai arrêté »**, qui n'a pas de message de menace à recevoir (Q3 §5).
- **Aucun effet attribué**, ni à l'écran ni dans le quiz.
- **Rien n'est gardé** : la valeur choisie n'est pas enregistrée et ne nourrit aucune règle
  **[proposition]** (ce serait sinon une entrée nouvelle du compagnon, arbitrage n° 14).
- Texte : « Avant de continuer, choisissez ce qui compte le plus pour vous. » [Q3 §5] ; liste :
  « Mes proches », « Ma liberté », « Mon travail ou mes projets », « Aider les autres », « Apprendre
  et découvrir », « Ce qui me fait rire » [**sans source** : la composition de la liste n'est pas
  donnée par le rapport ; elle évite volontairement les raisons d'arrêter déjà présentes dans « Mes
  motivations » (« Ma santé », « Le budget »…), pour ne pas faire deux fois le même geste].
- *Illustration* : six pastilles posées comme des cailloux ; celle qu'on touche s'éclaire et glisse
  vers le haut de l'écran, où elle reste discrètement pendant l'écran D2.

### Ce que je recommande, et son revers

Posé en arbitrage n° 2 (§Z) : **le garder dans ce plan, le reporter, ou le clore**. Ma
recommandation est de **le clore** : la seule preuve dans le format de cette app est nulle ou
défavorable, et la population « je diminue » est celle chez qui l'effet s'est inversé. **Revers** :
c'est une piste demandée depuis L1 qu'on referme ; et si un essai futur en app la soutenait, il
faudrait la rouvrir avec une collecte nouvelle.

---

## F. Dossier 4 — « Faux pas et rechute »

Titre de travail ; titre définitif : arbitrage n° 5. C'est le dossier qui peut banaliser la
cigarette : il tient deux messages distincts, « votre chemin compte » (la personne, ce qu'elle a
appris) et « cette cigarette n'est pas anodine » (le produit) (Q4 synthèse, §4).

### Ce que disent les sources

- **Définitions** (D1 p. 6) : le faux pas est une « prise isolée de tabac chez un sujet abstinent » ;
  la rechute, une « reprise non souhaitée de l'usage quotidien ». Dans l'app, le mot déjà en place
  est **« écart »** (fiche « Un écart après l'arrêt », phrase validée en G1 n° 4) : je le garde à
  l'écran pour ne pas faire deux discours, et j'explique une fois que les soignants disent « faux
  pas » **[proposition]**.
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
  données surtout américaines) contre « parfois » (ameli) ; la source française prime : je prends
  ses mots à l'écran, l'autre option est l'arbitrage n° 15.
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

### Les écrans **[proposition]**

**F0 — Si vous diminuez** (montré seulement à « je diminue », avant F1)
- « Ce dossier parle de ce qui peut arriver pendant une tentative d'arrêt. » [sans source — phrase
  de présentation du dossier]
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
  25] ; Q1 §6 — formulation : arbitrage n° 15]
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

**Surfaces voisines qui disent l'inverse** (arbitrage n° 10) :
- `src/features/tabac/idees-recues/data.ts`, `vf-tentatives` (consultation) : « Chaque tentative
  n'est pas un échec : c'est un entraînement qui augmente les chances de la suivante. » —
  contredit par Q4 §5 [25] et F62 (les chances diminuent d'une tentative observée à l'autre).
  Proposition : « Chaque tentative n'est pas un échec : elle apprend quelque chose sur ses
  déclencheurs et sur ce qui aide. » [Q4 §5 [19, 25] ; D1 p. 33].
- `src/content/tabac/modulation.ts`, `IDEES_FAUSSES` n° 5 : « Beaucoup de personnes arrêtent après
  plusieurs tentatives. » est « partiellement soutenue » (S2 §5, le « beaucoup » non chiffré, F62
  nuance). Proposition : « Plusieurs tentatives sont parfois nécessaires, et beaucoup de personnes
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
  de rejouer cet échec ; option défendable : un retour question par question, et le quiz qu'on peut
  refaire (Q4 §6 [35]).
- **Pas un examen** : facultatif, sans chronomètre, des questions en situation (« Karim fume une
  cigarette à une fête : que peut-il faire ensuite ? »), jamais « faux » ni « échec » mais « Pas tout
  à fait : … », et le quiz reproposé quelques jours plus tard (Q4 §6 [36]).

### Règles des quiz **[proposition]**

- 4 questions par dossier ; 2 à 4 choix ; **une seule bonne réponse** (marquée ✔ ici, jamais à
  l'écran avant le choix).
- **Un retour écrit pour chaque choix**, sourcé comme un écran : « Oui : … » pour la bonne réponse,
  « Pas tout à fait : … » pour les autres. Aucun « faux », « erreur », « bravo », aucune note, aucun
  total.
- Après un choix qui n'est pas le bon, son retour s'affiche et la personne peut choisir à nouveau
  (ESC, Q4 §6 [34]) ; la forme se décide sur la maquette (S6).
- **Une question porte sur le contenu, jamais sur la personne** : des situations avec un prénom, ou
  une question sur ce que dit le dossier. Les prénoms ne disent ni âge, ni métier, ni situation
  familiale.
- Aucune question ne porte sur l'écran B6 tant que l'arbitrage n° 1 n'est pas tranché.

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

### Quiz du dossier 3 — « Risques et bénéfices »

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

### Quiz du dossier 4 — « Faux pas et rechute »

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

## H. Ce que le quiz retient (non décidé ici)

À trancher sur la maquette des dossiers (S6). Rien ne quitte l'appareil dans les trois cas. Ce que
chaque issue changerait au texte :

| Issue | Ce que l'app garde | Ce qui change au texte |
| --- | --- | --- |
| **1. Rien** | Aucune trace du quiz ni du dossier | Le quiz n'est proposé qu'à la fin du dossier ; il ne peut pas être « reproposé quelques jours plus tard » (Q4 §6), faute de date ; aucun mot dans Mon parcours ni dans Comprendre. Les suggestions ne peuvent pas éviter un dossier déjà lu (arbitrage n° 14). |
| **2. « Dossier lu »** | Pour chaque dossier, le fait qu'il a été ouvert jusqu'au bout (et sa date, si le quiz doit être reproposé) | Dans Comprendre, un mot discret sous le titre (« Lu ») **[proposition]** ; un rappel possible du quiz quelques jours après (« Le quiz du dossier vous attend, si vous voulez. ») **[proposition]**, dont le délai serait un [seuil inventé] à fixer ; une règle de suggestion pourrait ne plus proposer un dossier lu (entrée nouvelle, arbitrage n° 14). Jamais « 2 dossiers sur 4 » présenté comme une progression à compléter. |
| **3. Des points pour le compagnon** | Un point par quiz **terminé**, quelles que soient les réponses (barème de L3 : un geste, un point, G1 n° 1) | Une ligne dans Mon parcours, dans la famille de victoires la plus proche (« Outils essayés », ou une famille « Dossiers parcourus » **[proposition]**) ; le texte dit ce qui est compté (« quiz terminé »), jamais une réussite. Jamais de point par bonne réponse : ce serait une note. Revers à dire : un point pousse à cliquer vite sans lire. |

---

## I. Les suggestions : quelle réponse fait proposer quel dossier

**Ce que la table est** : du contenu, pas du code. Lier une réponse à une lecture proposée, c'est dire
quelque chose de la personne ; chaque ligne est donc une proposition à relire.

**Contraintes** (rappel) :
- Les entrées des règles du compagnon sont une **liste fermée** (`src/patient/compagnon/regles.ts`,
  en-tête) : réponses de L1, confiance de « Mes motivations », heure des saisies du carnet sur sept
  jours, et l'exception `ecart-apres-arret` (objectif, date d'arrêt, jour d'une saisie). **Toute
  entrée nouvelle** (« dossier déjà lu », l'objectif hors de cette exception) est l'arbitrage n° 14.
- **L'app ne dit jamais pourquoi elle propose** (`docs/patient/BRIEF.md`) : aucune phrase « parce que
  vous… » sous un dossier proposé. « Mon profil » est l'exception déjà en place pour les outils
  (arbitrage n° 4).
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

### Lignes proposées pour les dossiers **[proposition]**

Toutes utilisent des déclencheurs **qui existent déjà** (identifiants de `moteur.ts` ou de
`regles.ts`) : aucune entrée nouvelle.

| # | Déclencheur (existant) | Dossier proposé | Justification sourcée |
| --- | --- | --- | --- |
| Sug-1 | `delai-premiere-cigarette` / `premiere-cigarette-tot` (`cds-3` ≤ 30 min) | Dossier 2 — « Nicotine et fumée » | Le délai avant la première cigarette du matin est l'un des deux repères de la dépendance pharmacologique (Q1 §1 [6]) ; le dossier 2 explique le manque, la vitesse et les substituts (écrans B4-B7). |
| Sug-2 | `horn-besoin-absolu` (« pour ne pas être en manque ») | Dossier 2 — « Nicotine et fumée » | Fumer pour ne pas être en manque relève du versant nicotine (Q1 §2 [1][12]) ; le dossier dit ce que les substituts font au manque (Q2 §2 [9]). |
| Sug-3 | `horn-habitude-acquise` / `horn-habitude` | Dossier 1 — « Pourquoi c'est si dur » | Écran A5 : les habitudes apprises et les déclencheurs (Q1 §4 [7, 27]). |
| Sug-4 | `horn-plaisir-du-geste` | Dossier 1 — « Pourquoi c'est si dur » | Le geste, le goût, la sensation deviennent des signaux appris (Q1 §4 [7][12]) ; écran A5. |
| Sug-5 | `horn-anxiete-soutien` (« quand vous êtes tendu(e) ou contrarié(e) ») | Dossier 1 — « Pourquoi c'est si dur » | Écran A6 : la cigarette calme surtout la tension due au manque (Q1 §5 [7, 12]). |
| Sug-6 | `horn-relaxation` (« pour vous détendre ») | Dossier 1 — « Pourquoi c'est si dur » | Même écran A6 (Q1 §5 [7, 12]). Aucun outil n'est lié à cette observation aujourd'hui (pas d'outil sourcé, L1) ; un dossier n'est pas un outil, et celui-ci est sourcé pour ce point. |
| Sug-7 | `confiance-basse` (confiance ≤ 3 sur 10) | Dossier 1 — « Pourquoi c'est si dur » | Croire la dépendance modifiable va avec plus de confiance (Q1 §6 [37]) ; écran A1 (« elle diminue avec le temps et avec de l'aide »). La fiche `fiche-confiance` reste proposée en premier. |
| Sug-8 | `ecart-apres-arret` (exception existante, mêmes entrées) | Dossier 4 — « Faux pas et rechute » | Après un écart, se reprendre vite et garder son traitement (Q4 §3 [3-5]) ; la fiche sur l'écart reste proposée en premier. |
| — | `horn-stimulation` | aucun | Aucun dossier ne traite la stimulation ; L1 n'y a lié aucun outil sourcé. |
| — | `restitution-cds-1`, `restitution-cds-2`, `restitution-qmat-1` à `-4` | aucun | Ces observations sont des miroirs « sans interprétation » (`moteur.ts`) : leur lier un dossier serait les interpréter. |
| — | aucun déclencheur | Dossier 3 — « Risques et bénéfices » | Le dossier n'est proposé à personne : pousser les risques vers une personne en particulier, c'est dire quelque chose d'elle, et un message de risque n'agit que si la personne se sent capable d'agir (Q3 §1 [5]). Il reste dans Comprendre. |

**Ordre entre dossiers**, si plusieurs sont déclenchés : celui de la table (Sug-1 avant Sug-3…), sans
doublon **[proposition]**. Leur place parmi les fiches et les outils est l'arbitrage n° 3.

### Lignes envisagées, non proposées : entrée nouvelle ou règle nouvelle (arbitrage n° 14)

| Déclencheur | Dossier | Ce que ce serait | Pourquoi je ne le propose pas |
| --- | --- | --- | --- |
| Objectif « je diminue » | Dossier 3 (écran D6) | **Entrée nouvelle** (l'objectif hors de l'exception `ecart-apres-arret`) | La règle de L3 a voulu une seule règle selon l'objectif ; et un dossier de risques poussé à qui diminue risque l'effet défensif que le rapport décrit chez les fumeurs occasionnels (Q3 §5 [52]). |
| Objectif « j'ai arrêté » | Dossier 4 | **Entrée nouvelle** | Proposer le dossier sur l'écart à qui n'en a pas fait anticipe un échec ; la règle Sug-8 le propose après un écart noté. |
| « Dossier déjà lu » | (tous : ne plus le proposer) | **Entrée nouvelle**, qui suppose l'issue 2 ou 3 du §H | Dépend de la décision sur ce que le quiz retient (S6). |
| `cds-4` « Pour vous, arrêter définitivement de fumer serait : » → « Impossible » ou « Très difficile » | Dossier 1 | **Règle nouvelle** sur une entrée existante (réponse de L1) | Le rapport signale le risque de fatalisme (« trop dépendant pour arrêter », Q1 §6 [35]) ; la ligne serait justifiée, mais `cds-4` n'a aujourd'hui aucune règle, et le seuil de réponse serait de ma plume. Je la pose plutôt que de l'écrire. |
| `cds-8` « Je suis prisonnier(ère) des cigarettes. », `cds-12` « Je fume malgré les risques… », `qmat-2`, `qmat-4` | — | Règles nouvelles | Lier ces réponses à un dossier, c'est leur donner un sens (diagnostic, reproche ou motivation à corriger) ; non proposé. |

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
- **Aucun « pourquoi » d'une suggestion** (« parce que vous fumez tôt le matin… ») ; Mon profil :
  arbitrage n° 4.
- **Aucune marque** de substitut.
- **Aucun bénéfice de santé, aucun pourcentage, aucun jalon pour la diminution** (règle de L3).
- **Aucun seuil** de cigarettes (Russell ou autre), aucun nombre de tentatives.
- **« Sans danger »** pour la nicotine ; **« le patch sature vos récepteurs »** (sauf B6-c retenue,
  arbitrage n° 1) ; **« apaise la dépendance »**.
- **Aucun risque relatif** ni rapport de risque, aucun chiffre d'essai ou d'imagerie.
- **Aucune photo choc**, aucune menace sans l'écran de ressources qui la suit.
- **Aucune balance décisionnelle** (R9).

---

## Z. Synthèse pour la gate G1

### Arbitrages demandés

Chaque arbitrage a ses options ; ma recommandation est en gras, avec son revers. **Aucun n'est
tranché** : le texte des sections A à J suit la recommandation là où il faut bien écrire quelque
chose, et change si ta réponse diffère.

| # | Point | Options | Recommandation et revers |
| --- | --- | --- | --- |
| 1 | **La saturation continue des récepteurs** (écran B6, ta demande) | (a) B6-a, sans récepteurs : les deux phrases soutenues du rapport ; (b) B6-b, à-coups contre continu : le niveau stable du patch et l'effet sur le manque, sans nommer les récepteurs ; (c) B6-c, les récepteurs occupés en continu (imagerie, inférence, hypothèse : exception à la règle du plan) | **(b)** : elle montre le contraste que tu veux faire voir (la cigarette par à-coups, le patch en continu) avec des constats établis chez l'humain. Revers : le mot « récepteurs » et l'idée de saturation ne sont pas à l'écran ; « niveau stable » s'appuie en partie sur une phrase de l'outil HAS à vérifier sur le PDF ; le cycle « pic, baisse, manque » est reconstitué de deux constats, aucune source française ne l'écrit tel quel. |
| 2 | **L'exercice des valeurs** (§E) | (a) dans ce plan, sous la forme du §E (facultatif, un geste, avant D2, pas pour « j'ai arrêté », rien de gardé) ; (b) reporté, hors de L4 ; (c) clos | **(c)** : nul ou défavorable dans le seul format comparable (app, en ligne, SMS), inversé chez les fumeurs occasionnels. Revers : une piste demandée depuis L1 se referme ; à rouvrir seulement si un essai en app la soutient un jour. |
| 3 | **La place des dossiers dans « À lire aujourd'hui »** (plafond de 3, fiches puis outils) | (a) dossiers avant les fiches ; (b) après les fiches, avant les outils ; (c) une place réservée : le 3e élément devient un dossier quand une règle en propose un ; (d) plafond porté à 4. **Cas concret** : première cigarette dans la demi-heure après le réveil (`cds-3` ≤ 30) + habitude acquise au Horn + confiance ≤ 3 → `fiche-envies-matin`, `fiche-situations`, `fiche-confiance` : la carte est pleine. Avec (b), cette personne ne voit jamais de dossier sur la carte ; avec (a), le dossier 2 (Sug-1) chasse `fiche-confiance` ; avec (c), `fiche-confiance` cède sa place au dossier 2 ; avec (d), quatre éléments | **(c)** : la carte garde deux fiches concrètes, et un dossier apparaît dès qu'une règle le désigne. Revers : une fiche validée est poussée hors de la carte (dans l'exemple, celle sur la confiance, alors que la règle Sug-7 vise aussi la confiance) ; et il faut un ordre entre dossiers (celui de la table du §I, de ma plume). |
| 4 | **« Mon profil »** (chaque observation, puis dessous « Essayer : <outil> ») | (a) exception assumée : « Lire : <dossier> » sous l'observation qui le déclenche, comme pour les outils ; (b) Mon profil non étendu : les dossiers passent par Comprendre et la carte | **(b)** : un dossier sous « Vous fumez votre première cigarette tôt après le réveil » se lit comme une explication de la personne (« Nicotine et fumée » pour vous), plus qu'un outil à essayer. Revers : l'endroit le plus naturel pour relier une réponse à une lecture est perdu, et Mon profil relie les outils mais pas les dossiers. |
| 5 | **Titres définitifs** et mot de la 3e composante | Dossier 1 : (a) « Pourquoi c'est si dur » ; (b) « Pas une question de volonté ». Dossier 2 : (a) « Nicotine et fumée » ; (b) « Ce qui accroche, ce qui abîme ». Dossier 3 : (a) « Risques et bénéfices » ; (b) « Ce que l'arrêt répare ». Dossier 4 : (a) « Faux pas et rechute » ; (b) « Un écart, et après ? ». Composante : « les habitudes » (pages françaises) ou « les gestes » (décision) | **1 (a), 2 (a), 3 (b), 4 (b), « les habitudes »** : 3 (b) suit le cadrage par les gains (Q3 §2) ; 4 (b) garde le mot « écart » de l'app et évite « rechute », qui sonne comme une fin. Revers : 3 (b) ne dit pas que le dossier parle aussi des risques ; 4 (b) quitte le vocabulaire de la HAS (expliqué une fois à l'écran F1). |
| 6 | **Phrases « sans source »** (liste ci-dessous) | Pour chacune : la garder, la reformuler, la retirer | Voir la liste : **garder** les consignes d'usage (n° 2, 3, 5), **garder** la n° 1 en la disant comme une reformulation, **décider** la n° 4 avec l'arbitrage n° 2 (elle tombe si l'exercice est clos). Revers : des phrases sans appui restent à l'écran, même si aucune n'avance un fait médical. |
| 7 | **La phrase de `IDEES_FAUSSES`** « une forme continue + une forme ponctuelle… s'apaise… et la dépendance avec lui » (§B) | (a) confirmée telle quelle ; (b) remplacée par le texte du §B (trois phrases, la combinaison passe au dossier, écran B7) ; (c) seulement retirer « casse ce cycle » et « s'apaise… et la dépendance avec lui », et garder la combinaison avec les mots du rapport (« augmente les chances de réussir son arrêt et aide à calmer les envies soudaines ») | **(b)** : la dernière phrase n'a aucune source et dit ce que le rapport déconseille (« apaise la dépendance ») ; la combinaison n'a rien à faire dans une idée fausse sur la dépendance aux substituts. Revers : on touche un texte de L2 encore « à revalider » ; la carte perd l'idée de combinaison, qu'il faut alors trouver dans le dossier 2. |
| 8 | **Le texte du « 4D »**, partagé avec la consultation (§C) | (a) le tableau du §C en bloc ; (b) seulement retirer les durées et la promesse (lignes 2, 3, 4, 6, 10, 18, 19, 23) ; (c) inchangé | **(a)** : les lignes restantes (titre en cours, carte « Différer ») tiennent au même défaut, et la revue au navigateur les a relevées (D15, D16). Revers : la consultation change de texte, la carte imprimée aussi, et le commentaire de `VagueCraving.tsx` qui fige les cartes (X2) tombe. |
| 9 | **Le refrain du thème** « C'est la fumée qui rend malade. C'est le manque qui fait fumer. Et le manque, ça se traite. » (accueil et une douzaine de modules et de fiches) | (a) inchangé ; (b) corrigé partout, par exemple « C'est surtout la fumée qui rend malade. C'est le manque et l'habitude qui font fumer. Et cela se traite. » [Q2 §1 ; Q1 §1] ; (c) traité à part, plus tard, avec sa propre relecture | **(c)** : c'est un texte de tout le thème, validé en son temps (X6), hors du périmètre de L4. Revers : pendant un temps, le dossier 2 dit « surtout la fumée » et le refrain, sur la même carte imprimée, dit « la fumée ». |
| 10 | **Les surfaces voisines** qui disent la même chose que le 4D ou l'inverse du dossier 4 : `vf-vague`, `vf-tentatives` (consultation), `IDEES_FAUSSES` n° 5, `fiche-envies-soir`, `docs/BRIEF_TABAC.md` (textes proposés en §C et §F) | (a) toutes, dans le même geste que le 4D ; (b) seulement `vf-tentatives` (contredite par F62) et `vf-vague` (même affirmation que le 4D) ; (c) aucune | **(a)** : sinon l'app et la consultation disent deux choses sur la durée d'une envie et sur les tentatives. Revers : le module « Idées reçues » de la consultation change, et `fiche-envies-soir` est encore « à revalider ». |
| 11 | **Les trois chiffres affichés** : « environ 73 000 bouffées par an » (A5), « environ 7 000 substances, dont des dizaines cancérigènes » (B2), « sur 100 personnes… jusqu'à la moitié » (D2) | (a) les trois ; (b) aucun, en mots seulement (« des dizaines de milliers de bouffées », « des milliers de substances », « une grande partie ») ; (c) les deux premiers, pas « jusqu'à la moitié » | **(a)** : chacun est donné affichable par son rapport, et D2 est toujours suivi de ce que l'arrêt répare. Revers : D2 est l'écran qui peut faire fuir ; « 7 000 » coexiste avec « 4 000 » dans des pages françaises récentes (F15, F22). |
| 12 | **Message de sécurité** (médicaments dont l'élimination change à l'arrêt, humeur très basse ; grossesse et infarctus ou AVC récent ; Q1 §5, Q2 §1) | (a) rien dans les dossiers (il est en L2) ; (b) un lien depuis les écrans A3 et A6 vers la section de L2 (`MEDICAMENTS_A_SIGNALER`, `SIGNES_URGENCE`) ; (c) un écran A8 : « Si vous prenez un traitement régulier, en particulier pour la santé mentale, prévenez votre médecin ou votre pharmacien que vous diminuez ou arrêtez. » [Q1 §5] et le 3114 | **(b)** : le message existe déjà, validé ou en cours de l'être, et le recopier ferait deux textes. Revers : un lien se voit moins qu'un écran ; le rapport le dit « indispensable sans soignant ». |
| 13 | **La phrase sur le cancer du poumon pour qui diminue** : « Fumer beaucoup moins semble baisser le risque de cancer du poumon, mais moins qu'on ne l'imagine. » (Q3 §4) | (a) pas à l'écran (D6 actuel) ; (b) à l'écran D6, pour tous ; (c) seulement pour « je diminue » | **(a)** : c'est un bénéfice de santé de la diminution, observationnel, que la règle de L3 écarte. Revers : qui diminue n'entend que ce que la réduction ne fait pas pour sa santé ; le rapport juge la phrase honnête et non démotivante. |
| 14 | **Entrées nouvelles pour les suggestions** (§I) : l'objectif hors de l'exception, « dossier déjà lu », et une règle nouvelle sur `cds-4` | (a) aucune : seules les lignes Sug-1 à Sug-8, sur des entrées existantes ; (b) (a) plus « dossier déjà lu », si l'issue 2 ou 3 du §H est retenue ; (c) (b) plus l'objectif et `cds-4` | **(b)** : ne plus proposer un dossier lu évite qu'il occupe la carte indéfiniment, et ne dit rien de plus de la personne. Revers : une entrée de plus dans une liste voulue fermée, et elle n'existe que si le quiz retient quelque chose. |
| 15 | **Combien de tentatives** (écran F6) | (a) « Plusieurs tentatives sont parfois nécessaires » (ameli F61) ; (b) « Il faut souvent plusieurs essais » (Q1 §6) ; (c) « La plupart des ex-fumeurs ont essayé plusieurs fois avant d'y arriver » (Q4 §5) | **(a)** : la source française prime. Revers : « parfois » normalise moins l'échec que les rapports, qui s'appuient surtout sur des données américaines. |

### Les phrases « sans source » (arbitrage n° 6)

| # | Où | Phrase | Recommandation |
| --- | --- | --- | --- |
| 1 | A2 | « Toutes les trois se travaillent. » | Garder : reformulation d'une phrase soutenue pour deux composantes (Q1 §1 [1, 9]). |
| 2 | §C, ligne 4 (`proposition`) | « Si l'envie revient, recommencez, ou essayez un autre D. » | Garder : consigne d'usage, n'avance aucun fait. |
| 3 | §C, ligne 19 (fin de l'exercice) | « Si l'envie est encore là, vous pouvez recommencer. » | Garder : consigne d'usage. |
| 4 | §E | La liste des valeurs (« Mes proches », « Ma liberté »…) | Suit l'arbitrage n° 2 : tombe si l'exercice est clos ou reporté. |
| 5 | F0 | « Ce dossier parle de ce qui peut arriver pendant une tentative d'arrêt. » | Garder : phrase de présentation. |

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
   constante » (restitution d'un agent, S2 §2c) avant d'en faire la source de B6-b.
2. **Tabac Info Service F14** : rouvrir au navigateur la page qui rattacherait infarctus et AVC à la
   nicotine (attribution ambiguë), et F26 (« sans les stimuler » ou « sans stimuler fortement »).
3. **Société francophone de tabacologie** : site injoignable pendant S2 ; sa position sur les trois
   composantes et sur les récepteurs reste inconnue.
4. **Nombre de tentatives en France** : le document de Santé publique France de 2013 (« en moyenne
   quatre tentatives ») n'a pas été lu (S2) ; aucun chiffre ne serait de toute façon affiché.

---

## Réponses de relecture — gate G1 du 2026-12-12 (Thibault)

> Dictées dans la conversation d'orchestration de P11 et déposées telles quelles : **à intégrer par
> S5**. Aucune section ci-dessus n'a encore été réécrite d'après elles.

### Les 15 arbitrages

| # | Décision |
| --- | --- |
| 1 | **(b)** B6-b, à-coups contre continu. La phrase HAS « une nicotinémie relativement constante » reste à contrôler sur le PDF ; si elle n'y est pas, B6-b tient sur Q2 §2 [26]. |
| 2 | **(c)** l'exercice des valeurs est clos. |
| 3 | **(c)** place réservée, **non figée** : à juger sur la maquette (S6), le cas où le dossier chasse `fiche-confiance` chez une personne à confiance basse étant à montrer. |
| 4 | **(b)** Mon profil non étendu. |
| 5 | **1 (a), 2 (a), 3 (b), 4 (b), « les habitudes »**. « Répare » est gardé (titre 3 (b) et écran D5) : peu engageant et plus motivant. |
| 6 | Garder les phrases sans source n° 1, 2, 3 et 5 ; la n° 4 tombe avec l'arbitrage n° 2. |
| 7 | **(b)** la phrase de `IDEES_FAUSSES` est remplacée par le texte du §B. |
| 8 | **(a)** le tableau du « 4D » en bloc. |
| 9 | **(c)** le refrain du thème est traité à part, plus tard : à inscrire dans `TASKS.md`. |
| 10 | **(a)** toutes les surfaces voisines, dans le même geste que le 4D. |
| 11 | **(a)** les trois chiffres, **avec une correction de forme sur D2** : « jusqu'à la moitié » ne se dessine pas sur un pictogramme de 100 silhouettes. Soit écrire « environ une sur deux » (la HAS écrit « un fumeur sur deux », F24), soit renoncer au pictogramme : à trancher avant la maquette. |
| 12 | **(b) étendu** : le lien vers la section de sécurité de L2 part de A3 et A6, **et aussi du dossier 2** (écran B5 ou B7), où jouent la grossesse et l'infarctus ou l'AVC récent. |
| 13 | **(a)** pas de phrase sur le cancer du poumon pour qui diminue. |
| 14 | **(b)** « dossier déjà lu » seulement, si l'issue 2 ou 3 du §H est retenue. |
| 15 | **(a)** « Plusieurs tentatives sont parfois nécessaires ». |

### Hors arbitrages

- **B3** : la phrase « Elle a tout de même des effets : elle accélère le cœur et fait monter la
  tension. » est à **rattacher à « beaucoup moins que fumer »** (elle ne doit pas, lue seule, détourner
  du patch).
- **D6** : « avaler presque autant de fumée qu'avant » est à vérifier sur F44 et F48 avant de garder
  « presque autant » (la compensation est en général partielle).
- **Quiz** : le détail des 16 questions n'a pas fait l'objet d'une réponse propre dans cette relecture.
- Les citations françaises reprises mot pour mot restent à revérifier au navigateur.
