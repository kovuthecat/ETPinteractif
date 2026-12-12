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
> affichables ou non » ; « F23 » = page F23 du relevé de S2 ; « D1 p. 33 (AE) » = HAS 2014, page 33,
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
  est le même pour tous : un écran qui ne vaut pas pour un objectif est retiré, jamais réécrit en
  cachette.
- **Ni dose, ni pronostic, ni catégorie de personne, ni marque, ni durée fixe d'une envie**
  (`docs/patient/BRIEF.md`, « Ce qu'elle ne fait pas »). Une forme de substitut se nomme par son type
  (patch, gomme, pastille), jamais par sa marque.
- **Pas de chiffre** hors des trois que les rapports donnent comme affichables (« environ 73 000
  bouffées par an », « environ 7 000 substances », « jusqu'à la moitié ») : leur affichage est
  l'arbitrage n° 11.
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
- « Le monoxyde de carbone prend la place de l'oxygène dans le sang. » [F14]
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
| **B6-b** — à-coups contre continu | « La cigarette apporte la nicotine par à-coups : un pic, puis une baisse, et le manque revient. » [Q1 §2 [1][12] ; F25] · « Le patch l'apporte lentement et en continu : le niveau reste stable, sans pics. » [Q2 §2 [26], §3 ; fiche `fiche-envies-soir`, déjà dans l'app] · « Cela diminue le manque et l'envie de fumer. » [Q2 §2 [9]] | Le pic et la baisse : établis chez l'humain (Q1 §2) ; la nicotine lente à pics bas : essais (Q2 §2 [26]) ; l'effet sur le manque : essais (Q2 §2 [9]). Le « cycle » pic → manque → envie n'est écrit par aucune page française comme tel (S2 §5) : il se reconstitue de deux constats établis. La HAS écrit que le patch donne « une nicotinémie relativement constante » (outil HAS « Les TNS en pratique », restitution de l'agent à contrôler sur le PDF, S2 §2c). Aucun récepteur à l'écran. | Deux tracés : celui de la cigarette en dents de scie, celui du patch en ligne douce ; à chaque creux de la dent de scie, une petite flamme d'envie s'allume, absente sous la ligne douce. |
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
| 11 | `VagueCraving.tsx` · décompte (`CRAVING_DURATION = 180`, affiché « 3:00 » → « 0:00 ») | 180 s, présentées sous le titre « La vague est en train de redescendre » | **180 s inchangées**, présentées comme la durée de l'exercice (lignes 10, 12 et 18) ; le nom de la constante, non affiché, relève du code (signalé pour S8 : il dit « durée de l'envie ») | L3-aj §P ; L3-Q1 §1 [9] |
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
