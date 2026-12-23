# L3 « Tenir » — complément au doc d'autorité : les huit ajouts du 2026-12-11

> **Statut : validé à la gate G1 le 2026-12-11** : les 15 arbitrages de §Z sont tranchés, réponses en
> fin de doc (« Décisions tranchées »). Une réponse qui diffère de la recommandation la remplace
> partout dans le doc (arbitrage n° 3 : écologie). Reste à faire avant affichage : la relecture des
> jalons corrigés (arbitrage n° 9, textes écrits en P7/S5, §R). Le 3114 est vérifié (P7/S5, §Z
> « Ce qui reste à chercher », point 1).
>
> Rédigé le 2026-12-11 (plan P6, session S4). Complète `docs/patient/L3-tenir.md` (validé à la G1 du
> 2026-12-11) **sans en réécrire une phrase** : ce qui y est tranché reste tranché ; ce fichier traite
> les huit ajouts de la décision du 2026-12-11, l'approfondissement de « Surfer sur l'envie », les deux
> outils candidats, et les points que le doc principal laissait « à chercher ».
>
> Sources :
> - **Rapport Q1** : `docs/evidence-tabac/2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q1.md`
>   (contenus nouveaux, neuf sections). **Rapport Q2** : `…-q2.md` (questions ouvertes du doc
>   principal). Prompts à côté : `…-prompt-openevidence-app-patient-L3-ajouts.md`. Rapports bruts,
>   non retouchés.
> - **Sources web** : `docs/evidence-tabac/2026-12-11-sources-documentaires-L3-ajouts.md` (relevé de
>   S2, documents numérotés E1 à E27, lus le 2026-12-11 ; [O] = ouvert en entier, [E] = extrait).
> - **FR** : `docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md` (D1 = recommandation
>   HAS d'octobre 2014).
> - Décisions qui font foi : `docs/decisions/2026-12-11-app-patient-idees-transposees-de-kwit.md`
>   (« la décision ») et `docs/decisions/2026-12-10-app-patient-l3-tenir-cadrage-clos.md`.
>
> Convention de citation : « Q1 §3 [16] » = rapport Q1, section 3, référence n° 16 de ce rapport ;
> « Q2 §1 [7] » = rapport Q2, section 1 ; « Q2 synthèse [11] » = paragraphe d'ouverture du rapport Q2
> (voir §1, constat n° 9) ; « E24 » = document E24 du relevé de S2 ; « FR D1 p. 29 (B) » = fichier FR,
> document D1, page 29, grade HAS. **Les sources françaises priment sur les rapports quand elles
> divergent.** Tout ce qui est de ma plume est marqué **[proposition]** ; les phrases entre guillemets
> proposées pour l'app sont toutes des propositions. **[seuil inventé]** = un nombre sans source.
>
> Ce doc décide **les mots**. La forme des écrans se décide dans la maquette écrite en parallèle
> (`design/maquettes/L3-tenir-ajouts.html`, P6/S5) : un texte qui y figure est un exemple, celui d'ici
> l'emporte.

## 0. Contraintes arrêtées (non rediscutées ici)

**Les huit ajouts, tels que la décision les écrit** :

1. **Les envies traversées comptent comme des victoires.** Mon parcours affiche leur nombre (« 9 envies
   traversées »). Valable pour les trois objectifs.
2. **L'envie se mesure avant et après l'outil** : un curseur avant, le même après (« 6 → 3 »).
3. **Les victoires sont rangées par familles**, et une victoire récompense un geste (une envie
   traversée, un outil essayé, une journée sans tabac déclarée, de l'argent mis de côté), pas le seul
   temps qui passe. **La famille « écologie » est gardée** : chacun de ses chiffres passe par le circuit
   de preuve et la G1 ; rien ne s'affiche sans source.
4. **Ses propres raisons au moment de l'envie** : le raccourci « envie » montre une des raisons notées
   dans Mes motivations — ses mots, pas des slogans.
5. **Une phrase après l'épisode** (« ce que j'ai remarqué… »), avec un début de phrase proposé.
6. **Des niveaux et des points**, gagnés par des actes (outil essayé, envie traversée, point du jour),
   qui **ne se perdent jamais**, y compris après une cigarette.
7. **La personne choisit les indicateurs de sa page d'accueil.** La liste proposée dépend de l'objectif
   déclaré : qui diminue ne se voit proposer ni jalon de santé ni pourcentage.
8. **Un point du jour, facultatif** (humeur, confiance). On peut le passer sans conséquence ; aucun jour
   « manqué » n'est signalé.

Plus : « Surfer sur l'envie » à approfondir (nommer l'émotion ou la sensation, la laisser être, sans
agir) ; deux outils candidats (psychologie positive quotidienne, auto-compassion après un écart), que
la G1 écrit ou non.

**Les trois critères de réussite** (Thibault, décision) : la personne **revient** d'elle-même pendant
les semaines difficiles ; elle **se sent plus capable** ; elle **reste** dans l'app après un faux pas.
Chaque proposition ci-dessous dit lequel elle sert.

**Les acquis de `L3-tenir.md` §0 qui s'appliquent** : pas de jalon de santé ni de pourcentage pour qui
diminue ou prépare (n° 4, 5) ; jamais de compteur remis à zéro sous les yeux de la personne (n° 6) ;
rien de verrouillé, aucune dose, aucune marque, aucun constat sur la personne (n° 8) ; changer
d'objectif n'efface rien (n° 6).

**Ce que la décision reporte ou écarte, rappelé comme interdit et non rouvert ici** : le contexte de la
cigarette notée, les rappels à heure choisie et les widgets, l'invitation d'un proche (reportés) ; le
« temps de vie regagné », la nicotine absorbée en mg, les séries de jours consécutifs, la jauge
« énergie » qui baisse, la communauté, le module BPCO et l'IMC (écartés).

**Interdits de contenu, sous leur forme opérationnelle** — chaque phrase proposée ci-dessous a été
relue contre cette liste :

- aucune victoire, aucun niveau, aucun texte ne **promet l'arrêt** ou ne s'en réclame : la
  gamification se justifie par l'usage et le maintien après un écart (décision, « Ce que disent les
  études ») ;
- aucune **série de jours consécutifs**, aucun point ou niveau **perdu**, aucun jour **« manqué »**,
  aucune jauge qui baisse ;
- pour « je diminue » et « je prépare » : aucun jalon de santé, aucun pourcentage, aucun bénéfice santé
  de la réduction ;
- aucun « temps de vie regagné », aucune nicotine en mg, aucune dose, aucune marque, aucun constat sur
  la personne (« vous allez mieux », « votre envie baisse »).

## 1. Ce qui affaiblit la preuve, à lire avant le reste

### En tête : ce que les sources disent contre des ajouts déjà tranchés (non retirés ici)

Aucun ajout n'est retiré : c'est à toi de dégeler ou non. Chaque point dit ce qu'il touche et ce que
j'en fais dans la suite.

| # | Ce que dit la source | Ajout touché | Ce que j'en fais |
| --- | --- | --- | --- |
| A | **Résister à une envie n'augmente pas le sentiment de capacité.** Dans le suivi en temps réel de Shiffman, avoir résisté à une tentation ne modifiait pas ce sentiment, même chez ceux qui restaient abstinents ; l'idée qu'une envie traversée affaiblit la suivante « reste théorique » (Q1 §1 [16], Q1 §3 [16]). | 1 (envies traversées), et le critère « se sentir plus capable » | Le compteur est gardé (décision) ; il ne promet rien sur la capacité ni sur la suite. Son sous-titre parle d'entraînement (§J). |
| B | **Le rapport conseille de présenter chaque envie comme un entraînement plutôt qu'une victoire** (Q1 §3, garde-fous ; jugement du rapport, sans étude). | 1 et 3 | Arbitrage n° 10 : « victoire » (décision) ou « entraînement » (rapport). |
| C | **L'effet de l'acceptation ne passe pas plus par les sensations et les émotions que par les pensées** : « les données ne permettent pas de dire » cela ; la médiation porte sur l'acceptation des signaux internes dans leur ensemble (Q1 §1 [2][14]). La décision écrivait l'inverse (« pas par celle des pensées », Bricker 2021). L'étape « nommer l'émotion déclenchante » n'a jamais été testée isolément (Q1 §1). | « Surfer sur l'envie » (orientation de la décision) | La proposition garde les trois cibles — sensations, émotions, pensées tenues à distance (« j'ai la pensée que… ») —, comme le conseille le rapport (§P). |
| D | **Aucune institution française lue n'écrit de chiffre « écologie » par cigarette, par paquet ou par fumeur** ; les deux chiffres « par cigarette » de l'OMS (3,7 L d'eau, 14 g de CO2) retombent exactement sur ses totaux mondiaux de 2014 divisés par le nombre de cigarettes : ce ne sont pas des mesures indépendantes (sources web, §6b, §6c). | 3 (famille « écologie ») | Chaque chiffre est posé un par un en arbitrage, ceux qui viennent d'une division à part (§L, arbitrage n° 3). |
| E | **Prudence avec les points et niveaux chez les personnes déprimées ou très autocritiques** (Q1 §8 ; jugement du rapport : « aucune étude ne désigne une population pour laquelle la ludification est déconseillée »). Dans les apps de santé mentale, la ludification n'améliore ni l'efficacité ni l'adhésion (Q1 §8 [29-30]). | 6 (niveaux et points) | Garde-fous du rapport repris (§M) ; possibilité de masquer points et niveaux (arbitrage n° 13). |
| F | **Mesurer très souvent son état a un coût** : six mesures par jour contre une ont été associées à moins d'envie et d'anxiété, mais aussi à **moins d'affects positifs**, sans effet sur l'arrêt (Q1 §2 [17], Q1 §7 [17]). | 2 (curseur) et 8 (point du jour) | À la dose prévue (une mesure par épisode, un point du jour au plus), l'effet n'est pas mesuré. Curseur et point du jour restent facultatifs, un appui pour passer (§J, §O). |

### Le reste

| # | Constat | Conséquence pour les ajouts |
| --- | --- | --- |
| 1 | **Aucune mécanique ludique testée seule dans le sevrage n'a montré d'effet sur l'arrêt.** Le jeu Inner Dragon ajouté à une app augmente l'usage (quelques jours de plus) sans changer l'abstinence (Q1 §8 [6]) ; Take a Break double l'arrêt vérifié à 6 mois, mais combinait SMS, quiz, défi d'abstinence, app et échantillons de substituts : l'effet propre du jeu n'est pas isolable (Q1 §8 [27-28]). Même constat dans la décision (Rajani 2023, Imran 2025, Das 2025). | Points, niveaux, victoires se justifient par l'usage et par le maintien après un écart, jamais par l'arrêt (§0). Aucun chiffre d'essai affiché. |
| 2 | **Le seul cœur bien étayé pour une app utilisée seule est l'acceptation de l'envie** (iCanQuit, 2 415 adultes, app autonome, suivi à 12 mois ; Q1 §1 [1-2]). Limites : participants qui voulaient arrêter, abstinence déclarée. | Le contenu de « Surfer sur l'envie » (§P) compte plus que l'habillage (§J à §O). |
| 3 | **Les essais du « surf de l'envie » proprement dit sont des essais de laboratoire** (une séance de 11 min ; 6 min de respiration), chez des étudiants qui n'étaient pas en train d'arrêter, suivis 7 jours : moins de cigarettes, **sans baisse de l'envie** (Q1 §1 [9]). Le rapport les dit transposables à « je diminue » à très court terme, pas à l'arrêt. **Référence mal appariée** : les deux essais sont cités sous [9], une revue sur les adolescents. | L'envie peut ne pas baisser avec l'outil : c'est attendu, et l'app doit le dire (§J). |
| 4 | **Durée de l'exercice** : aucune étude ne compare des durées ; les exercices testés duraient 6 à 11 minutes ; une version de 1 à 3 minutes « plausible, mais non évaluée » (Q1 §1 [9]). | Le minuteur de 3 minutes est gardé, dit tel quel (§P). |
| 5 | **Auto-compassion** : un seul essai sur le tabac (imagerie face aux envies, 3 semaines, fumeurs qui n'arrêtaient pas) ; la revue de référence note des échantillons à 95 % féminins et des interventions toutes différentes (Q1 §5 [3][22]). **Rien n'a été testé après un écart.** | §Q : preuve faible, dite telle quelle. |
| 6 | **Psychologie positive** : le grand essai de 2026 chez 271 fumeurs quotidiens est **négatif** ; les données encourageantes viennent d'un pilote avec conseiller et substituts, et de fumeurs non quotidiens (Q1 §6 [4-5][23-24]). Transposition aux fumeurs quotidiens : « non défendable comme aide à l'arrêt ». | §Q : recommandation « ne s'écrit pas ». |
| 7 | **Point du jour** : aucun effet de l'auto-observation sur l'arrêt ; données limitées sur un risque propre chez une personne déprimée (Q1 §7 [10][17][19]). Les sources sur la conduite d'une app devant une détresse sont des revues d'apps de prévention du suicide, hors tabac (Q1 §7 [25-26]). | §O : une seule conduite, fixe, sans évaluation du risque. |
| 8 | **Suivi par un professionnel** : seul élément de la liste dont l'effet sur l'arrêt est solidement établi (USPSTF 2021, Cochrane ; Q1 §9 [7-8][31-32]). Effet obtenu avec un contact humain : l'app ne fait que le recommander. | §R : la formulation du renvoi peut dire « augmente les chances ». |
| 9 | **Le rapport Q2 est tronqué de fait** : sa section 1 s'arrête au milieu de la dernière ligne du tableau (« gain de 10 ans si l'arrêt a ») ; les sections 2 à 5 annoncées (« voir plus bas », « détail au point 5 ») n'existent pas. Le CLI a rendu le code 0 ; le bilan de S3 note les sous-questions 3, 4 et 5 « sans réponse dédiée ». Les points médicaments, entourage, tabac à rouler et SFT ne reposent que sur **le paragraphe d'ouverture** du rapport (« Q2 synthèse »). | §R : ces points sont marqués « synthèse seule » ; la question reste ouverte en §Z. |
| 10 | **Références hors de France ou d'autres populations** : médicaments (notices américaines, recommandation britannique, Q2 synthèse [8-10]) ; motivation et récompense (apps de fitness, Q1 §8 [29]) ; prévention du suicide (revues d'apps, Q1 §7 [25-26]) ; mécanismes de l'écart (modèle de laboratoire et cohortes anciennes, Q1 §5 [19-21]). | Aucune de ces références n'est à recopier dans l'app. Les numéros d'aide (§O) sont à vérifier sur une source officielle française (§Z, « Ce qui reste à chercher »). |
| 11 | **Compter les envies traversées** : la décision cite une étude sans groupe témoin associant ce compte à l'arrêt (Zeng 2016) ; le rapport écrit qu'« aucune étude n'a testé ce compteur » (Q1 §3). Les deux disent la même chose sur le fond : pas d'effet propre démontré. | §J : aucun texte ne dit que compter aide à arrêter. |

## J. L'envie mesurée avant et après l'outil (ajout 2) et les envies traversées (ajout 1)

Critères servis : **revenir** (une trace qui reste) et **rester après un faux pas** (une envie qui n'a
pas été traversée ne retire rien).

### Ce que disent les sources

- **Le curseur avant et après n'a jamais été évalué au sein d'un exercice** (Q1 §2 [11][17]). Dans
  Craving to Quit, le bras « mesures seules » a fait aussi bien que l'app de pleine conscience (Q1 §2
  [11]).
- **Risque de découragement** : jamais mesuré, « mais réel sur le plan logique » : les exercices
  efficaces réduisent souvent les cigarettes **sans réduire l'envie** ; un curseur qui ne baisse pas
  pourrait être lu comme un échec alors que l'objectif est atteint (Q1 §2 [9]).
- **Le rapport propose** : curseur facultatif, et un message systématique quel que soit le résultat
  (« L'envie n'a pas baissé ? C'est fréquent. Le but n'est pas de la faire disparaître, mais de la
  laisser être là sans fumer. ») ; en option, mesurer plutôt « à quel point j'ai pu laisser l'envie être
  là », cohérent avec le mécanisme, non testé (Q1 §2 [2]).
- **Compter les envies traversées** : aucune étude n'a testé ce compteur ; résister n'augmente pas le
  sentiment de capacité (Q1 §3 [16], constat A).
- **Risques nommés** : un compteur remis à zéro après un écart ; un nombre d'envies qui augmente, lu
  comme « je suis de plus en plus dépendant » (Q1 §3).
- **Garde-fous du rapport** : compteur cumulatif, jamais remis à zéro ; chaque envie présentée comme un
  entraînement ; pour « je diminue », une envie traversée compte même si la journée n'est pas sans
  tabac (Q1 §3).
- **Phrases à ne pas afficher** : « une envie redescend seule en 2 à 3 minutes » et « chaque envie
  traversée affaiblit la suivante » ne sont pas étayées (Q1 §1 [9][16]). Formulations honnêtes : « Une
  envie monte, atteint un pic puis finit par redescendre, même si elle peut revenir. » ; « Chaque fois,
  vous vous entraînez à laisser passer une envie sans y obéir. » (Q1 §1).

### Ce que j'en retiens **[proposition]**

**1. Le curseur avant**, au moment où la personne ouvre un outil depuis le raccourci « J'ai une envie
de fumer » :
- Question : « Votre envie, en ce moment ? »
- Échelle de 0 à 10, bornes écrites : « 0 · pas d'envie » et « 10 · très forte ». Aucun réglage par
  défaut (comme les échelles de Mes motivations).
- **Amendé le 2026-12-20 (G1 de Thibault le même jour, sur la maquette
  `design/maquettes/pensee-sur-le-moment.html`, planche 5 ; décision
  `docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md`)** : la question devient
  « Votre envie de fumer, en ce moment ? (facultatif) » ; elle remplace aussi le libellé affiché
  jusque-là sur l'exercice (« Votre envie, là ? (si vous voulez) »). Sous les cases des deux bouts,
  deux mots : « aucune » sous le 0, « très forte » sous le 10 (le chiffre est déjà écrit dans la
  case). Les mêmes deux mots reviennent sous l'échelle de fin, « Et maintenant ? ».
- Sous le curseur, un lien : « Passer ». Passer ne change rien à la suite : l'outil s'ouvre, l'envie
  traversée compte de la même façon.

**2. Le curseur après**, à la fin de l'outil (ou quand la personne le quitte) :
- Question : « Et maintenant ? » Même échelle, mêmes bornes, même « Passer ».
- Affichage : les deux chiffres, et rien d'autre sur eux : « 6 → 3 ». Ni « bravo », ni « votre envie a
  baissé » (constat sur la personne), ni couleur selon le sens.
- **Une seule phrase, la même quel que soit le résultat** (arbitrage n° 6, option a) : « Le but n'est
  pas que l'envie disparaisse : c'est de la laisser être là sans lui obéir. » (Q1 §2, Q1 §1 [9])
- Si l'un des deux curseurs a été passé : pas de flèche, pas de phrase sur l'envie.

**3. Ce qui compte comme une envie traversée** :
- **Ajout du 2026-12-18 (G1 de Thibault le même jour, hors plan)** : juste au-dessus de la question,
  toujours visible, que les curseurs aient été remplis ou passés, une phrase sur les pensées : « Penser
  à la cigarette est normal, même souvent : inutile de chercher à ne plus y penser, remarquez
  simplement la pensée, puis revenez à ce que vous faisiez. » Appui : chasser une pensée l'expose au
  rebond, l'accepter est la transposition la moins fragile (`L3-regarder.md` points 10 et 11) ; geste
  de l'observation des pensées de la pleine conscience, sans la nommer (pas de bénéfice net montré sur
  l'arrêt, même doc point 10). Piste venue de la lecture d'Allen Carr (chapitres 33 et 42).
- Juste après le curseur (ou à sa place s'il est passé), une question : « Cette envie, vous l'avez
  laissée passer sans fumer ? » Deux réponses : « Oui » · « Pas cette fois ».
- « Oui » → le compteur gagne un, et la phrase : « C'est noté. Chaque fois, vous vous entraînez à
  laisser passer une envie sans y obéir. » (Q1 §1 [16])
- « Pas cette fois » → rien n'est retiré ; la phrase : « C'est noté. Ce que vous venez d'essayer
  compte aussi : vous pourrez le refaire à la prochaine envie. » L'outil essayé compte comme tel (§L,
  §M). Aucune invitation à noter une cigarette, aucune fiche sur l'écart ici (la règle du compagnon de
  `L3-tenir.md` §G reste la seule à la proposer).
- Une envie se déclare aussi **sans outil**, depuis Mon parcours : « J'ai laissé passer une envie ».
  Même compteur, même phrase.
- Pour « je diminue » : une envie traversée compte même un jour où la personne a fumé (Q1 §3). Rien ne
  le dit à l'écran ; c'est une règle de comptage.

**4. Le compteur, dans Mon parcours** (et sur l'accueil si la personne le choisit, §N) :
- « 9 envies traversées » (exemple de la décision). Sous-titre fixe : « Autant de fois où vous vous
  êtes entraîné(e) à laisser passer une envie. » (arbitrage n° 10)
- Il ne baisse jamais, ne se remet jamais à zéro, ne se compare à rien (ni « cette semaine », ni
  « record »).

### Ce qui ne s'affiche pas

- « L'envie redescend seule en 2 à 3 minutes », ni aucune durée d'envie (Q1 §1 [9]) ; « chaque envie
  traversée affaiblit la suivante » (Q1 §1 [16]).
- Aucun commentaire sur le sens du curseur (« elle a baissé », « elle a monté ») ; aucune moyenne des
  envies, aucune courbe de l'intensité dans le temps.
- Aucun nombre d'envies par jour ou par semaine : le total seul, cumulé (risque « je suis de plus en
  plus dépendant », Q1 §3).
- Aucune phrase qui relie le compteur à l'arrêt ou à la capacité (« vous devenez plus fort »).

## K. Ses propres raisons au moment de l'envie (ajout 4) et la phrase après l'épisode (ajout 5)

Critères servis : **se sentir plus capable** (ses mots, ce qui l'a aidée) et **revenir** (une trace
écrite à relire).

### Ce que disent les sources

- **Relire ses raisons au moment de l'envie** : aucune étude n'a isolé ce geste (Q1 §4). Appuis
  indirects : l'ACT, efficace dans iCanQuit, motive par les valeurs de la personne plutôt que par la
  logique (Q1 §4 [1]) — appui fragile, puisque la décision note que l'effet d'iCanQuit ne passe pas
  par le travail sur les valeurs (Bricker 2021) ; un entraînement bref à penser aux conséquences à long terme a réduit la
  consommation dans deux petits pilotes, suivis un mois (Q1 §4 [15]).
- **Formulations** : les raisons dans les mots de la personne, tournées vers ce qui compte pour elle
  plutôt que vers la peur ou la culpabilité (Q1 §4).
- **La phrase après l'épisode** : aucune étude spécifique ; une meilleure conscience de l'instant est
  associée à moins d'envie et d'affects négatifs, mais c'est une corrélation (Q1 §4 [18]). Formulation
  descriptive et sans jugement ; éviter « pourquoi ai-je craqué » (Q1 §4).
- **Ce qui existe déjà** : Mes motivations garde les raisons cochées et écrites (`raisons`, dans
  `src/patient/motivations/motivations.ts`) ; le titre du bloc est « Mes raisons ».

### Ce que j'en retiens **[proposition]**

**1. Une raison au moment de l'envie**, en tête de l'écran ouvert par le raccourci « J'ai une envie de
fumer », au-dessus des situations :
- Libellé : « Vous avez noté : » puis la raison telle quelle, entre guillemets (« Pour courir avec mes
  enfants »). « Noté » vaut pour une raison cochée comme pour une raison écrite.
- Un lien : « Une autre de mes raisons » fait défiler la suivante, dans l'ordre de la liste. Aucune
  raison n'est ajoutée par l'app, aucune n'est reformulée.
- **Aucune raison notée** : le bloc ne s'affiche pas, aucun slogan ne le remplace. En bas de l'écran,
  une ligne discrète : « Noter mes raisons », qui ouvre Mes motivations. Au moment d'une envie, l'app
  ne demande rien de plus.

**2. La phrase après l'épisode**, à la fin du même parcours (après la question de l'envie traversée,
§J point 3), facultative :
- Titre : « Ce que j'ai remarqué » ; sous-titre : « Une phrase, si vous voulez. Personne d'autre ne la
  lira. »
- Trois débuts de phrase au choix, un appui les place dans le champ : « Dans mon corps, j'ai senti… » ·
  « Ce qui m'a aidé(e)… » · « La prochaine fois, je… ». (Q1 §4)
- Bouton « Garder » ; lien « Pas maintenant ». Rien n'est dit si la personne passe.
- Ces phrases se relisent dans Mon parcours, sous le titre « Ce que j'ai remarqué », la plus récente
  en tête, avec leur date ; chacune se modifie ou s'efface.
- Le même écran sert après « Oui » et après « Pas cette fois » : remarquer ce qui s'est passé vaut dans
  les deux cas.

### Ce qui ne s'affiche pas

- Aucune raison écrite par l'app (« Pensez à vos poumons »), aucune raison tournée vers la peur.
- Aucun début de phrase qui juge : « Pourquoi ai-je craqué… », « J'aurais dû… » (Q1 §4).
- Aucune lecture de ces phrases par le compagnon ou par une règle : elles restent à la personne.

## L. Les victoires par familles (ajout 3)

Critères servis : **revenir** et **se sentir plus capable** (des gestes qui s'accumulent) ; **rester
après un faux pas** (rien ne se perd).

### Ce que disent les sources

- **Garde-fous du rapport** : récompenser la pratique (exercices faits, envies notées), **jamais une
  série de jours sans tabac** ; aucune perte, pénalité ou remise à zéro ; pas de récompense aléatoire ;
  pas de classement (Q1 §8).
- **Une série rompue fait baisser l'usage ensuite** (Silverman 2022, hors tabac, cité par la décision) ;
  après un faux pas, c'est la baisse de confiance qui accélère le suivant (Q1 §5 [21] ; Kirchner 2012,
  décision).
- **Aucune étude sur des familles de victoires** dans le sevrage : leur découpage est du **jugement**.
- **La maquette L3 déjà validée** prévoit que « les défis réussis rejoignent « Mes victoires » »
  (`design/maquettes/L3-tenir.html`, planche 3).
- **Écologie** : voir plus bas, chiffre par chiffre (sources web §6).

### Ce que j'en retiens **[proposition]**

**Règles communes** :
- Une victoire nomme un geste, au passé ou en nombre, sans exclamation ni « bravo » : « 10 envies
  traversées », « Premier défi relevé ».
- Les victoires se cumulent et ne se perdent jamais, quel que soit l'objectif et après tout changement
  d'objectif. Une victoire obtenue reste affichée même si l'objectif ne la propose plus.
- Une nouvelle victoire s'annonce une fois, par une carte discrète sur Aujourd'hui (« Nouvelle
  victoire : 10 envies traversées »), qui se ferme d'un appui. Le détail est dans Mon parcours, « Mes
  victoires » (nom déjà dessiné, planche 3).
- Les seuils sont **[seuil inventé]** : ils servent à ce que la première victoire vienne vite et que
  les suivantes s'espacent.

**Les familles** (noms à trancher, arbitrage n° 2) :

| Famille | Geste récompensé | Victoires proposées | Objectifs |
| --- | --- | --- | --- |
| **Envies traversées** | une envie déclarée traversée (§J) | 1 · 5 · 10 · 25 · 50 · 100 envies traversées (« Première envie traversée », puis « 5 envies traversées »…) | les trois |
| **Outils essayés** | un outil ouvert et mené au bout (minuteur fini, plan écrit, phrase choisie…) | « Premier outil essayé » ; puis 3, 5, 8 outils **différents** essayés ; « Un outil essayé 10 fois » | les trois |
| **Défis relevés** | un défi marqué « Je l'ai fait » (planche 3) | « Premier défi relevé » ; puis 3, 5, 10 défis relevés | les trois (défis de chaque objectif, `L3-tenir.md` §F) |
| **Journées sans tabac** | une journée sans tabac **déclarée** (cumul, jamais une suite) | 1 · 3 · 7 · 15 · 30 journées sans tabac notées | « je diminue », « je prépare » (si le suivi est activé) |
| **Se récompenser** | de l'argent mis de côté, déclaré dans la tirelire | « Première somme mise de côté » ; « Ma récompense est à portée » quand la somme atteint celle que la personne s'est fixée | les trois |
| **Écologie** | des cigarettes en moins, calculées depuis les chiffres déclarés | voir ci-dessous et arbitrage n° 3 | les trois |

- **Libellés des journées sans tabac** : « 7 journées sans tabac notées », jamais « une semaine sans
  tabac » (qui laisserait croire à une suite de jours, et félicite le temps passé).
- **Pour « j'ai arrêté »** : aucune victoire de durée (« 1 mois sans fumer ») — la décision veut des
  victoires de gestes, pas du « seul temps qui passe » ; la durée depuis l'arrêt et la frise des
  jalons la montrent déjà (arbitrage n° 11).
- **Se récompenser** suppose que la tirelire permette de déclarer une somme mise de côté (aujourd'hui
  elle calcule et garde une récompense choisie) : au plan du code.

**La famille « écologie », chiffre par chiffre.** Seuls les chiffres qui ont une ligne dans le relevé
de S2 sont considérés, avec leur unité d'origine. Aucun ne vient du rapport OpenEvidence.

| # | Chiffre et source | Unité d'origine | Faiblesse | Proposition |
| --- | --- | --- | --- | --- |
| É1 | « jusqu'à 500 litres d'eau » pollués par un mégot jeté au sol (ministère chargé de l'écologie, E14 ; repris par MILDECA, E16) | par mégot, « jusqu'à » | un plafond, pas une moyenne ; ne vaut que pour un mégot jeté dans la nature ; l'OMS retient une hypothèse de 100 L (fourchette 30 à 1 000 L, E12) | **Affichable comme information générale**, jamais multiplié : « Un mégot jeté par terre peut polluer jusqu'à 500 litres d'eau. » |
| É2 | « un mégot peut mettre plus de dix ans pour se dégrader » (ministère, E15) | par mégot | sources divergentes : « environ 10 ans » (Tabac Info Service, E17), « plus de 12 ans » (MILDECA, E16) ; « plus de dix ans » est compatible avec les trois | **Affichable comme information générale** : « Un mégot peut mettre plus de dix ans à se dégrader. » |
| É3 | « 23,5 milliards de mégots » jetés chaque année en France (ministère, E14) | France, par an | divergence avec « plus de 23 milliards » (même source) ; total national, sans lien avec un geste | **Non retenu** : un total ne récompense aucun geste. |
| É4 | Totaux mondiaux de l'OMS : 22 milliards de tonnes d'eau, 84 (ou 80) millions de tonnes de CO2, 600 millions d'arbres, 200 000 hectares, 4 500 milliards de filtres (E12, E13 ; repris par E16, E17) | monde, par an | totaux sans lien avec un geste ; CO2 à 80 ou 84 selon la page ; filtres à 4 500 ou « plus de 400 » milliards selon la source (E13 contre E17) | **Non retenus.** |

**À part, parce qu'ils viennent d'une division d'un total** (consigne du plan) :

| # | Chiffre et source | Unité d'origine | Faiblesse | Proposition |
| --- | --- | --- | --- | --- |
| É5 | « about 3.7 litres (L) of water » par cigarette, sur tout son cycle de vie (OMS, E12 p. 2, d'après Zafeiridou 2018) | par cigarette | l'OMS l'écrit, mais il est égal à son total mondial d'eau de 2014 divisé par 6 000 milliards de cigarettes (sources web §6c) ; l'OMS dit l'estimation « likely an underestimate » ; aucune source française ne le reprend | **Arbitrage** : (a) un cumul personnel « environ N litres d'eau », N = cigarettes en moins × 3,7 **[calcul, pas une source]** ; (b) une phrase générale « Selon l'OMS, produire une cigarette demande environ 3,7 litres d'eau. » ; (c) rien. Je recommande **(c)**. |
| É6 | « Approximately 14 grams of CO2 » par cigarette, sur tout son cycle de vie (OMS, E12 p. 1) | par cigarette | même construction que É5 (84 millions de tonnes ÷ 6 000 milliards, §6c) ; aucune source française | Mêmes options que É5 ; je recommande **(c)**. |
| É7 | « one tree is needed to make 300 cigarettes » (OMS, E12 p. 3) | par cigarette (1 arbre pour 300) | sans référence attachée ; incompatible avec les 600 millions d'arbres du même émetteur (un facteur 30 d'écart, §6c) | **Non retenu.** |
| É8 | « 1,4 millions de litres d'eau » pour un paquet par jour pendant 50 ans (MILDECA, E16) | par fumeur, sur 50 ans | dérivé des 3,7 L (§6c) ; renvoie à un article de presse non ouvert | **Non retenu.** |

**Ce que deviennent les victoires « écologie »** si É5 et É6 ne sont pas retenus (ma recommandation) :
- La victoire compte des cigarettes en moins, calculées comme les économies en euros (`L3-tenir.md`
  §B point 1 et §D point 5) : depuis la date d'arrêt et le chiffre du départ pour « j'ai arrêté » ;
  depuis la différence entre le départ et la semaine pour « je diminue ». Paliers : 100 · 500 · 1 000 ·
  5 000 cigarettes en moins **[seuil inventé]**.
- Libellé : « 500 cigarettes en moins : autant de mégots en moins. » (et non « qui ne finiront pas
  dans la nature » : tout le monde ne jette pas ses mégots par terre). Puis, en petit, l'une des deux informations générales É1 ou É2, avec sa source (« Ministère chargé de
  l'écologie »).
- **« Je diminue »** : la victoire n'apparaît que si le chiffre de la semaine est plus bas que celui du
  départ (même règle que les économies, G1 n° 5) ; c'est un comportement, jamais un bénéfice santé.
- **Si aucun chiffre n'est retenu**, la famille reste sous cette forme qualitative (des cigarettes en
  moins, autant de mégots en moins), ou elle se fond dans une autre famille : arbitrage n° 3.

### Ce qui ne s'affiche pas

- Aucune victoire de série (« 7 jours d'affilée »), aucune victoire perdue ou « à refaire ».
- Aucune victoire qui se réclame de l'arrêt (« Sur la voie de l'arrêt », « Presque non-fumeur »).
- Pour « je diminue » et « je prépare » : aucune victoire de santé (« Vos poumons vous disent merci »),
  aucun pourcentage (« − 40 % »).
- Aucun chiffre écologique multiplié par le nombre de cigarettes sans ta validation chiffre par
  chiffre ; aucun total mondial ; aucun équivalent « en voitures » ou « en vols ».
- Aucune victoire à découvrir au hasard, aucun classement.

## M. Niveaux et points (ajout 6)

Critère servi : **revenir** (le seul effet documenté du jeu est sur l'usage, Q1 §8 [6]). Le barème
est laissé à Thibault, sur maquette (décision, point ouvert n° 4) : rien ci-dessous n'est décidé.

### Ce que disent les sources

- **Effets connus** : plus d'usage, pas d'effet démontré sur l'abstinence (Q1 §8 [6][27-28], constat
  n° 1).
- **Risques** : motivation dépendante de la récompense, données contradictoires (une étude sur des
  apps de fitness montre au contraire un renforcement de la motivation propre ; Q1 §8 [29-30]) ;
  intérêt qui retombe et effet d'une perte de série : « pas d'étude dans le tabac » (Q1 §8).
- **Garde-fous recommandés par le rapport** : récompenser la pratique, jamais une série de jours sans
  tabac ; aucune perte, pénalité ou remise à zéro ; pas de récompense aléatoire ; possibilité de
  désactiver ; pas de classement (Q1 §8).
- **Populations** : aucune où c'est déconseillé selon une étude ; prudence chez les personnes
  déprimées ou très autocritiques, et en cas de problème de jeu d'argent si des mécanismes aléatoires
  étaient envisagés (Q1 §8, constat E).

### Ce que j'en retiens **[proposition]**

**Le garde-fou, sous sa forme opérationnelle** : **aucune action de l'app ne retire un point ni ne fait
descendre un niveau — ni noter une cigarette, ni changer d'objectif, ni passer le point du jour, ni
« Pas cette fois » après une envie, ni restaurer une sauvegarde plus récente.** Seul « tout effacer »
(Mes données) remet tout à zéro, à la demande de la personne et après confirmation, comme pour le reste
de ses données.

**Ce qui rapporte, dans les trois barèmes** : une envie traversée · un outil mené au bout · un défi
relevé · le point du jour répondu · une journée sans tabac déclarée (« je diminue », « je prépare ») ·
une somme mise de côté. **Noter une cigarette ne rapporte rien et ne retire rien** : le carnet reste
neutre, comme il l'est aujourd'hui (`L3-tenir.md` §G point 3).

**Un plafond par jour pour les envies** (dans les trois barèmes) : au plus 3 envies traversées
rapportent des points chaque jour **[seuil inventé]** ; au-delà, elles comptent dans le compteur et les
victoires, sans point. Sans ce plafond, avoir plus d'envies rapporterait plus de points : le jeu
récompenserait l'envie elle-même (risque « je suis de plus en plus dépendant », Q1 §3).

| Barème | Ce qui rapporte | Niveaux | Passage de niveau |
| --- | --- | --- | --- |
| **A — un geste, un point** | chaque geste ci-dessus : 1 point ; point du jour : 1 point, une fois par jour | des seuils qui s'espacent : niveau 2 à 5 points, 3 à 15, 4 à 30, 5 à 50, 6 à 80, 7 à 120, puis tous les 50 points **[seuil inventé]** ; pas de dernier niveau | une carte, une fois : « Niveau 4 » et la phrase « 30 gestes pour vous depuis le début. » ; une barre vers le niveau suivant, qui ne se vide jamais |
| **B — pondéré** | envie traversée et défi relevé : 3 points ; outil mené au bout : 2 ; point du jour, journée déclarée, somme mise de côté : 1 | dix niveaux nommés, seuils de 10 à 500 points **[seuil inventé]** | une carte avec le nom du niveau ; au dixième, les points continuent sans niveau |
| **C — sans chiffre de points** | les mêmes gestes, comptés mais jamais affichés en points | quelques paliers nommés, franchis tous les 10 gestes **[seuil inventé]** | une carte avec le nom du palier ; aucun total de points à l'écran |

**Recommandation : A**, niveaux désignés par leur numéro seul.
- Pourquoi : le plus simple à comprendre et à expliquer ; aucun geste ne « vaut » plus qu'un autre
  (une envie traversée n'est pas plus méritoire qu'un point du jour pour qui va mal) ; pas de dernier
  niveau, donc pas de fin de jeu ; des noms de niveaux risqueraient de se lire comme une progression
  vers l'arrêt (« Ex-fumeur en herbe »), ce qui est interdit.
- **Revers** : moins ludique que B ; des numéros nus sont froids ; le seuil de chaque niveau est
  inventé ; et comme tout barème, il n'a aucune preuve d'effet sur l'arrêt.
- Revers de B : la pondération est arbitraire et dit implicitement ce qui « compte » ; des noms à
  écrire et à relire. Revers de C : des paliers sans chiffre laissent mal voir ce qui rapporte.

**Masquer points et niveaux** : un réglage dans Mon parcours, « Afficher mes points et niveaux »,
activé par défaut (garde-fou du rapport, Q1 §8 ; arbitrage n° 13). Masqués, les points continuent de
s'accumuler en silence et réapparaissent si on les réaffiche.

### Ce qui ne s'affiche pas

- Aucun point perdu, aucun niveau qui redescend, aucune pénalité, aucune barre qui se vide.
- Aucun point pour une suite de jours ; aucun bonus « reviens demain » ; aucun point au hasard
  (coffre, roue, tirage).
- Aucun nom de niveau qui évoque l'arrêt, la santé ou un statut (« Non-fumeur », « Champion »).
- Aucun classement, aucune comparaison avec d'autres personnes (de toute façon impossible hors ligne).
- Aucun point pour avoir noté une cigarette, ni pour l'avoir évitée en tant que telle : les points
  récompensent un acte de la personne pour elle-même.

## N. Les indicateurs de l'accueil (ajout 7)

Critère servi : **revenir** (ce qui lui parle, dès l'ouverture).

### Ce que disent les sources

- **Aucune étude** sur le choix des indicateurs d'une app de sevrage : la liste ci-dessous est du
  **jugement**, bornée par les interdits.
- **Pour qui diminue** : ni jalon de santé ni pourcentage (décision du 2026-12-10, rapport du
  2026-12-10 §5-6, `L3-tenir.md` §B) ; les économies en euros sont permises, calculées depuis le
  chiffre déclaré et seulement quand il a baissé (G1 n° 5).
- **Ce qui existe déjà** : la carte de l'objectif laisse un repère sur Aujourd'hui une fois l'objectif
  choisi (choix de maquette du 2026-12-11, `docs/patient/BRIEF.md`, planche 1) ; sans objectif, l'app
  se comporte comme aujourd'hui (décision du 2026-12-10).

### Ce que j'en retiens **[proposition]**

**Les indicateurs proposés, par objectif** :

| Indicateur | Libellé sur l'accueil (exemple) | J'ai arrêté | Je diminue | Je prépare |
| --- | --- | --- | --- | --- |
| Durée depuis l'arrêt | « 12 jours depuis mon arrêt » | oui (repère par défaut) | — | — |
| Prochain repère de la frise | « Prochain repère dans 2 jours » | oui | **jamais** | **jamais** |
| Mes deux chiffres | « 15 au départ · 9 cette semaine » | — | oui (repère par défaut) | si le suivi est activé |
| Journées sans tabac notées | « 4 journées sans tabac » | — | oui | si le suivi est activé |
| Ma date d'arrêt | « Mon arrêt : le 20 décembre, dans 9 jours » | — | — | oui (repère par défaut) |
| Euros non dépensés | « 132 € non dépensés » | oui | oui, seulement si le chiffre a baissé | arbitrage n° 12 |
| Envies traversées | « 9 envies traversées » | oui | oui | oui |
| Mon défi en cours | le libellé du défi | oui | oui | oui |
| Une de mes raisons | « Vous avez noté : « … » » | oui | oui | oui |
| Mon niveau | « Niveau 4 » | oui, si points affichés | oui, si points affichés | oui, si points affichés |
| Dernière victoire | « 10 envies traversées » | oui | oui | oui |

- **Au plus trois indicateurs** à la fois **[seuil inventé]**, pour que l'accueil reste lisible et que
  les deux gestes (envie, cigarette notée) restent en haut.
- Écran de choix, depuis Mon parcours et depuis un lien sous les indicateurs : titre « Ce que je veux
  voir en ouvrant l'app » ; sous-titre « Choisissez jusqu'à trois repères. Vous pourrez changer
  quand vous voulez. »
- **Changer d'objectif** : un indicateur que le nouvel objectif ne propose pas disparaît de l'accueil
  sans un mot, et revient si l'objectif d'avant revient ; le repère par défaut du nouvel objectif
  prend la place libre. Rien n'est effacé.

**Ce que montre l'accueil tant que la personne n'a rien choisi** :
- **Sans objectif** : l'accueil d'aujourd'hui, inchangé (les deux gestes, la carte de l'objectif, le
  compagnon, la question) ; aucun indicateur, pas même les envies traversées, qui restent visibles
  dans Mon parcours. C'est la règle de la décision du 2026-12-10 : sans réponse, l'app se comporte
  comme aujourd'hui.
- **Objectif choisi, aucun indicateur choisi** : le seul repère par défaut de l'objectif (durée, deux
  chiffres ou date), et le lien « Choisir mes repères ».

### Ce qui ne s'affiche pas

- Pour « je diminue » et « je prépare » : aucun jalon, aucun « prochain repère », aucun pourcentage,
  aucun bénéfice santé, même proposé dans la liste et non choisi.
- Aucun indicateur qui baisse (« cigarettes cette semaine » qui monte en rouge, « jours depuis la
  dernière cigarette ») ; aucun nombre de cigarettes notées au carnet sur l'accueil.
- Aucun « temps de vie regagné », aucune nicotine en mg (écartés).

## O. Le point du jour (ajout 8)

Critère servi : **revenir** (un geste d'une seconde) — sans preuve d'effet sur l'arrêt (Q1 §7).

### Ce que disent les sources

- **Auto-observation** : aucun effet sur l'arrêt ; l'affect négatif et les symptômes dépressifs du
  début de l'arrêt prédisent la rechute ; données limitées sur un risque propre à l'observation de
  l'humeur chez une personne déprimée (Q1 §7 [10][17][19]). Mesures très fréquentes : moins d'affects
  positifs (constat F).
- **Conduite d'une app hors ligne** : elle ne peut ni alerter ni évaluer un risque suicidaire avec une
  seule question ; elle affiche des ressources fixes, consultables sans réseau, puisqu'un appel reste
  possible ; faciliter l'accès à une aide en situation de crise est la stratégie la mieux étayée dans
  les apps de prévention du suicide (Q1 §7 [25-26]).
- **Ce que le rapport propose** devant une humeur très basse : message non alarmiste, conseil de
  consulter son médecin traitant rapidement, surtout si cela dure ou si un traitement d'aide à l'arrêt
  a été commencé ; idées de mort ou détresse aiguë : le **3114** (numéro national de prévention du
  suicide, gratuit, 24 h/24), ou le **15** / **112** en cas de danger immédiat ; Tabac Info Service au
  39 89 pour le sevrage (Q1 §7). **Le 3114 n'apparaît dans aucune source française du dépôt** : à
  vérifier sur une page officielle avant le code (§Z).
- **HAS** : « En cas d'apparition ou d'aggravation de troubles dépressifs, il est recommandé de mettre
  en place une prise en charge spécifique de la dépression. » (FR D1 p. 46 (AE)) ; les troubles de
  l'humeur figurent parmi les signes de sous-dosage en substituts (FR D1 p. 22 (B)).
- **Ce qui existe déjà** : le 15 et le 112 dans les signes d'urgence de L2
  (`src/content/tabac/modulation.ts`, `SIGNES_URGENCE`) ; le 39 89 dans plusieurs écrans.

### Ce que j'en retiens **[proposition]**

**1. La carte**, sur Aujourd'hui, une fois par jour, sous les gestes et la carte de l'objectif :
- Titre : « Le point du jour ». Sous-titre : « Deux questions, si vous voulez. »
- « Comment vous sentez-vous aujourd'hui ? » — cinq réponses : « Très mal » · « Pas très bien » ·
  « Comme ci, comme ça » · « Bien » · « Très bien ».
- « Aujourd'hui, vous sentez-vous capable de faire face à vos envies ? » — cinq réponses : « Pas du
  tout » · « Un peu » · « Moyennement » · « Assez » · « Tout à fait ». La question vaut pour les trois
  objectifs et pour qui n'en a pas choisi.
- Une réponse à une seule des deux questions suffit.
- Après la réponse : « C'est noté. » Rien d'autre, quelle que soit la réponse, sauf l'humeur la plus
  basse (point 3).

**2. Passer** :
- Un lien sur la carte : « Pas aujourd'hui ». La carte disparaît jusqu'au lendemain, sans un mot.
- Si la personne ne fait rien, la carte disparaît d'elle-même à la fin de la journée. Le lendemain,
  une carte neuve, identique, sans allusion à la veille.

**3. L'humeur la plus basse (« Très mal »)** — conduite fixe, la même à chaque fois, sans évaluation :
- Message : « Arrêter ou diminuer peut rendre l'humeur plus fragile pendant un temps. Si vous vous
  sentez très mal, ou depuis plusieurs jours, parlez-en à votre médecin. »
  **Remplacé le 2026-12-23** par : « Vous n'allez pas bien, et cela compte. Quand on arrête de fumer, l'humeur
  peut baisser un temps, mais ce n'est pas forcément la seule cause. Parlez-en à un médecin, sans attendre que
  ça dure. » (`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 5 ; les numéros
  qui suivent ne changent pas).
- Dessous, toujours visible : « Si vous avez des idées de mort : appelez le 3114, gratuit, jour et
  nuit. En cas de danger immédiat : le 15 ou le 112. » Les numéros s'appellent d'un appui.
- Une ligne de plus : « Pour parler de votre tabac : Tabac Info Service, 39 89. »
- Le message ne dit jamais « vous semblez déprimé(e) », « vous allez mal depuis trois jours » ou
  « votre humeur baisse » (constats sur la personne). Il ne lit pas les jours précédents.
- Les mêmes numéros (3114, 15, 112, 39 89) figurent en permanence dans « À propos » (arbitrage n° 7).

**4. Ce que l'app garde** : la réponse du jour seulement, pour ne pas reposer la carte ; elle est
remplacée le lendemain (arbitrage n° 15). Le nombre de points du jour répondus est compté pour les
points (§M), sans date.

### Ce qui ne s'affiche pas

- Aucun jour « manqué », aucun calendrier à trous, aucun « 4 jours sur 7 », aucune série.
- Aucune courbe de l'humeur ou de la confiance dans le temps (même règle que les scores de L1).
- Aucune réaction qui juge la réponse (« bravo », « courage ! », « attention »), aucune fiche proposée
  « parce que » la confiance est basse.
- Aucun lien entre l'humeur et la dose de substituts dans ce message (arbitrage n° 7, option c
  écartée dans ma recommandation).

## P. « Surfer sur l'envie » approfondi

Critère servi : **se sentir plus capable**. C'est le contenu le mieux étayé de tout ce complément
(constat n° 2).

**L'outil est partagé avec la consultation** (`src/content/tabac/outils.ts`, `outil-surfer`) et son
fichier interdit de reformuler `principe` / `proposition` / `consigneFiche` « sans repasser par le
plan » ; ses invites minutées vivent dans
`src/features/tabac/boite-a-outils/outils-interactifs/data/minuteurs.ts`, qui demande d'en garder le
sens. **Chaque changement ci-dessous est une demande en ce sens**, comme au §H du doc principal
(arbitrage n° 5). Une fois validé, il vaut pour les deux, une seule fois (G1 n° 1).

### Ce que disent les sources

- **Étapes étayées** : « remarquer l'envie, la situer dans le corps, la laisser être sans agir »
  correspond au protocole ACT, qui vise l'acceptation des sensations physiques, des émotions **et des
  pensées** (Q1 §1 [12-13]). « Nommer l'émotion déclenchante » n'a jamais été testé isolément. Pour les
  pensées : une prise de distance (« j'ai la pensée que… ») plutôt qu'un débat (Q1 §1 [2][14]).
- **Formulations à éviter** : « chassez cette pensée », « ne pensez plus à la cigarette » ; la
  diversion n'est pas à bannir (une distraction brève a réduit la consommation dans des pilotes) :
  seulement le « à tout prix » ; proposer « vous pouvez aussi faire autre chose pendant que l'envie est
  là » (Q1 §1 [1][15]).
- **Non étayé, à ne pas afficher** : « une envie redescend seule en 2 à 3 minutes » (Q1 §1 [9]) ;
  « chaque envie traversée affaiblit la suivante » (Q1 §1 [16]).
- **Affichable** : « Laisser l'envie être là sans lui obéir aide à ne pas fumer » (Q1, tableau final
  [1-2]) ; « Elle monte, atteint un pic, puis redescend » (Q1 §1 [9]).
- **Durée** : 3 minutes plausibles, non évaluées (constat n° 4).
- **Ce que dit déjà le texte actuel** : « affaiblit peu à peu le lien entre la situation et la
  cigarette » s'approche d'un résultat de Craving to Quit (« affaibli le lien entre envie et
  cigarettes »), obtenu dans un essai sans effet sur l'abstinence (Q1 §1 [11]).

### Le texte actuel en regard de la proposition **[proposition]**

| Champ | Texte actuel (mot pour mot) | Proposition | Motif |
| --- | --- | --- | --- |
| `accroche` | « Observer l'envie sans lutter ni céder — elle s'épuise d'elle-même. » | « Laisser l'envie être là, sans lui obéir ni la chasser. » | « S'épuise d'elle-même » laisse entendre qu'elle ne revient pas (Q1 §1 [9]). |
| `principe` | « Observer l'envie comme une vague qu'on regarde passer, sans la juger, affaiblit peu à peu le lien entre la situation et la cigarette. » | « Une envie monte, atteint un pic, puis finit par redescendre, même si elle peut revenir. La laisser être là, sans lui obéir et sans chercher à la chasser, aide à ne pas fumer. » | Mécanisme étayé par iCanQuit (Q1 §1 [1-2]) à la place d'un effet non démontré sur l'arrêt (Q1 §1 [11]). |
| `proposition` | « Quand l'envie arrive, dites-vous : “Je ressens une envie. Elle est là. Je la laisse passer.” Observez ce qui se passe dans le corps — gorge serrée, mains agitées — sans réagir. En 2 à 3 minutes, elle redescend seule. Chaque envie surfée sans fumer affaiblit la suivante. » | « Quand l'envie arrive, arrêtez-vous un instant et dites-vous : “Je ressens une envie. Elle est là.” Nommez ce qui vient avec elle : de la tension, de l'ennui, de la colère, de la fatigue… Cherchez où elle se loge dans le corps — gorge serrée, mains agitées, poitrine — et laissez-la là, sans lutter et sans lui obéir. Si une pensée insiste, dites-vous : “j'ai la pensée que…”, sans discuter avec elle. Vous pouvez aussi faire autre chose pendant qu'elle est là. Chaque fois, vous vous entraînez à laisser passer une envie sans y obéir. » | Retire les deux phrases non étayées (Q1 §1 [9][16]) ; ajoute émotion, pensée tenue à distance, diversion permise (Q1 §1 [2][14][15]). |
| `consigneFiche` | « J'observe l'envie comme une vague : elle monte, elle redescend seule. » | « Je nomme l'envie, je la sens dans le corps, je la laisse être là sans fumer. » | Même motif que l'accroche. |
| `preuve` | `experts` (« Recommandé par les experts du sevrage », devenu « … en tabacologie », G1 n° 13) | **Inchangé** | L'acceptation est démontrée dans un programme complet (iCanQuit), pas l'exercice de 3 minutes seul (constats n° 2 et 3). |
| invites du minuteur (`minuteurs.ts`), à 0, 45, 90 et 135 s | « « Je ressens une envie. Elle est là. Je la laisse passer. » » · « Où la sentez-vous dans le corps ? Gorge serrée, mains agitées… » · « Observez ce qui se passe, sans lutter ni céder. » · « Laissez-la monter, puis redescendre d'elle-même. » | Cinq invites, à 0, 30, 70, 110 et 150 s : « « Je ressens une envie. Elle est là. Je n'ai pas besoin de lui obéir. » » · « Qu'est-ce qui vient avec elle ? Tension, ennui, colère, fatigue… Nommez-le, simplement. » · « Où la sentez-vous dans le corps ? Gorge serrée, mains agitées, poitrine… » · « Si une pensée insiste, dites-vous : « j'ai la pensée que… ». Inutile de discuter avec elle. » · « Laissez l'envie être là. Elle monte, puis finit par redescendre, même si elle peut revenir. » | Les trois cibles de l'ACT, dans l'ordre émotion → corps → pensée → laisser être (Q1 §1 [2][12-14]). |
| clôture du minuteur | « Chaque envie surfée sans fumer affaiblit la suivante. » | « Chaque fois, vous vous entraînez à laisser passer une envie sans y obéir. » | Non étayé (Q1 §1 [16]) ; alternative du rapport. |
| durée du minuteur | 180 s | **Inchangée** (3 min) | Plausible, non évaluée ; les exercices testés duraient 6 à 11 min (Q1 §1 [9]). |

Dans l'app patient, les curseurs avant et après (§J) s'ajoutent autour de cet outil comme de tout outil
ouvert depuis le raccourci « envie » ; en consultation, rien ne change hors du texte.

**Signalé en passant, hors du périmètre demandé** : l'outil « Laisser passer la vague — les 4D »
(`outil-vague-4d`, partagé aussi) porte la même affirmation de durée fixe : « Une envie de fumer est
une vague de 3 à 5 minutes : elle redescend toujours, qu'on fume ou non » et, sur la fiche imprimée,
« l'envie passe en 3 à 5 min ». Le rapport dit qu'aucune étude n'établit une durée fixe (Q1 §1 [9]).
Je ne propose pas de texte ici ; la question est posée dans l'arbitrage n° 5.

### Ce qui ne s'affiche pas

- Aucune durée d'envie (« 2 à 3 minutes », « 3 à 5 minutes ») ; aucune promesse que l'envie ne revienne
  pas ou s'affaiblisse.
- Aucune consigne d'évitement : « chassez cette pensée », « ne pensez plus à la cigarette »,
  « distrayez-vous à tout prix ».
- Aucun chiffre d'iCanQuit (odds ratio, pourcentages) ni des essais de laboratoire.

## Q. Les deux outils candidats

La décision les met « à passer par le circuit de preuve avant toute décision de les écrire » ; c'est la
G1 qui dit s'ils s'écrivent (arbitrage n° 4).

### Q1. Un exercice quotidien de psychologie positive (trois bonnes choses, moment agréable)

**Ce que disent les sources**
- Fumeurs quotidiens : un pilote encourageant, **avec un conseiller et des substituts** (Q1 §6 [23]) ;
  le grand essai randomisé de 2026 (271 fumeurs quotidiens) est **négatif**, environ le même taux
  d'abstinence dans les deux bras ; les participants n'utilisaient pas davantage les stratégies
  proposées (Q1 §6 [24]).
- Fumeurs non quotidiens (Smiling Instead of Smoking, l'app citée par la décision) : un pilote sans
  groupe témoin (30 personnes) et un essai dont le critère principal était le sentiment de capacité,
  pas l'arrêt, avec un appel d'accueil (Q1 §6 [4-5]).
- Transposition aux fumeurs quotidiens : « non défendable comme aide à l'arrêt » ; gardable comme
  proposition de bien-être, sans promesse d'effet sur l'arrêt (Q1 §6 [24]).

**Recommandation [proposition] : ne s'écrit pas dans L3.** La seule donnée robuste chez les fumeurs
quotidiens est négative, et L3 porte déjà huit ajouts. **Revers** : on se prive d'un exercice agréable,
qui pourrait servir le critère « revenir » ; si tu le veux quand même, il s'écrit comme « Un moment
pour prendre soin de soi » (Q1, tableau final), sans aucune phrase sur le tabac ni sur l'arrêt.

### Q2. Un exercice d'auto-compassion après un écart

**Ce que disent les sources**
- **L'exercice lui-même n'a jamais été testé après un écart** ; le seul essai sur le tabac portait sur
  les envies (constat n° 5 ; Q1 §5 [3][22]).
- **Ce que l'on sait de l'écart** : une cigarette augmente le risque de fumer dans les 24 heures,
  davantage en cas de faible sentiment de capacité ou de symptômes dépressifs (Q1 §5 [19]) ; la
  culpabilité immédiate ne prédit pas la rechute, mais l'envie d'« abandonner » prédit un second écart
  plus rapide, et **un geste de réparation immédiat** réduit le risque d'un nouvel écart le jour même
  (Q1 §5 [20]) ; quand la confiance baisse après chaque écart, la progression s'accélère ; s'attribuer
  l'écart à soi-même protégeait ; les patchs ralentissaient la progression (Q1 §5 [21]).
- **Formulations à éviter** : « vous avez tout gâché », « retour à zéro », « ce n'est pas grave »
  (faux au vu de [19]), et un discours qui attribue l'écart aux seules circonstances (Q1 §5 [19][21]).
- **Ce qui existe déjà** : le plan de secours (`outil-faux-pas`, partagé) contient déjà le geste de
  réparation (jeter le paquet), l'appel, la relecture de ses raisons, la consigne de garder ses
  substituts et « sans se blâmer » ; la phrase de la planche 4, pour qui a arrêté : « C'est noté. Un
  écart n'efface pas le chemin fait : vos repères restent. » (`L3-tenir.md` §G).

**Recommandation [proposition] : ne s'écrit pas comme un outil à part ; une phrase s'ajoute à
l'existant.** Le contenu que le rapport propose (reconnaître sans dramatiser, rappeler que l'écart
arrive à beaucoup, geste de réparation, reprendre son plan) est déjà, presque mot pour mot, dans le
plan de secours et dans la phrase de la planche 4. Seule manque la fin du message proposé par le
rapport (Q1 §5) : la phrase de la planche 4 deviendrait « C'est noté. Un écart n'efface pas le chemin
fait : vos repères restent. Ce qui compte maintenant, c'est la prochaine envie. » **Revers** : pas
d'exercice dédié pour les personnes très autocritiques, chez qui l'effet de l'imagerie était le plus net
(Q1 §5 [3]) ; et la phrase de la planche 4 est un texte validé (G1, variante A) que l'on rouvre.

## R. Suites du doc principal

### Ce qui reste à chercher, confronté ligne à ligne aux sources nouvelles

| # (`L3-tenir.md` §Z) | Question | Ce qu'en disent S2 et le rapport Q2 | État |
| --- | --- | --- | --- |
| 1 | Page « bénéfices de l'arrêt » de Tabac Info Service et sa source OMS | Page ouverte (E1, mise à jour le 5 octobre 2026) : **six échéances vagues, aucune source citée**, pas d'OMS. Les dix échéances du code viennent d'une autre page du même émetteur, non datée (E2). Aucun document de l'OMS ne porte les dix échéances ; un communiqué OMS Europe de 2018 en couvre une partie (E5). Voir le tableau des jalons ci-dessous. | **Levé** — arbitrage n° 9 |
| 2 | Délai de l'AVC après l'arrêt | Q2 : « de 2 à 15 ans selon les cohortes », « 5 ans » est « trop précis » (Q2 synthèse et §1 [1-2][6-7]) ; OMS Europe : « entre 5 et 15 ans » (E5) ; Santé Canada : 5 ans (E10) ; **Tabac Info Service, ameli et le RESPADD écrivent 1 an** (E1, E2, E6, E11). Aucune source ne confirme « 5 ans » à elle seule. | **Levé** — arbitrage n° 9 |
| 3 | Diminution et médicaments à réévaluer | « Toute réduction franche du tabac fumé (pas seulement l'arrêt) peut faire monter les taux de clozapine, d'olanzapine ou de théophylline » ; inviter à prévenir le prescripteur avant de changer sa consommation, sans parler de dose (Q2 synthèse [8-10]). **Synthèse seule** (constat n° 9), références américaines et britannique. Source française connue : une fiche régionale, lue en extrait, qui parle d'« initiation d'un sevrage » (FR D19 [E]). | **Levé en partie** — arbitrage n° 14 |
| 4 | Préparer un arrêt avec l'entourage | Les interventions qui cherchent à renforcer le soutien du conjoint **n'augmentent pas l'arrêt à long terme** (Q2 synthèse [11], Cochrane ; synthèse seule). Tabac Info Service conseille de prévenir ses proches (« Ils feront attention à ne pas vous proposer de cigarette »), « sans obligation » (E24, conseil sans étude citée). HAS : rien dans les pages relues (S2 §5). | **Levé** : le défi « Prévenir l'entourage » (gardé, G1 n° 12) a désormais une source française de conseil (E24) et une revue qui ne montre pas d'effet d'un soutien renforcé. Libellé inchangé. |
| 5 | Position de la SFT sur la réduction et sa durée | **Non trouvée** (S2 §4 ; site de la SFT injoignable) ; Q2 : « ne peut pas être confirmée ici », section 5 absente. | **Reste à chercher** |
| 6 | Tabac à rouler et compensation | « Le tabac à rouler n'est pas moins dangereux que la cigarette manufacturée » (Q2 synthèse [12-13]) ; la question « une roulée se compte-t-elle comme une cigarette ? » n'a pas de réponse (section 4 absente). La consigne de `L3-tenir.md` §A (« Comptez les roulées comme les autres ») n'est contredite par rien. | **Levé en partie** ; aucune phrase nouvelle proposée |
| 7 | Actualisation de la recommandation HAS | **Non publiée** à la date de lecture ; la note de cadrage de 2023 prévoyait novembre 2024 ; un document HAS d'octobre 2026 en parle au futur ; elle couvrira la place de la réduction et les outils numériques (E20 à E22). La HAS 2014 reste la référence. | **Levé** (rien à changer ; à surveiller) |
| 8 | Pages Tabac Info Service lues en extrait (D14, D15) | Rouvertes en entier (E18, E19) : « il n'est pas dangereux de fumer en étant patché » et « les patchs se posent la veille » confirmés ; E19 ajoute que les poser « plusieurs jours avant, c'est possible » et E18 qu'on peut mettre des patchs « dès que possible » quand on diminue. | **Levé**. Les phrases validées de `L3-tenir.md` §B et §C restent justes ; « commencer avant la date » reste non proposé (réponse d'un tabacologue à un usager, non datée ; HAS muette). |

### Les jalons : le code face à Tabac Info Service et au rapport Q2 (arbitrage n° 9)

Rappel : la frise ne s'affiche qu'à qui a arrêté ; ses textes sont ceux de la consultation, à garder
mot pour mot sauf décision contraire (G1 n° 11). « E1 » = page actuelle de Tabac Info Service ; « E2 » =
sa page ancienne à dix échéances ; verdicts de S2 (sources web §1).

| Échéance | Face à E1 · E2 | Rapport Q2 §1 | Proposition |
| --- | --- | --- | --- |
| 20 minutes | absent · proche | nuancé : la fréquence cardiaque baisse « dans les heures qui suivent » ; aucune étude ne fait de « 20 min » un repère ([1][15]) | **Inchangé** (repris par ameli E6 et OMS Europe E5) |
| 8 heures | proche · identique | confirmé, ordre de grandeur ([3]) | **Inchangé** |
| 24 heures | absent · proche | CO « plutôt 24 à 48 h » ; mucus non étayé à 24 h ; **infarctus non étayé** ([16-19]) | **À corriger** : retirer « Le risque d'infarctus commence déjà à baisser » (seuls E2 et Santé Canada l'écrivent ; Q2 : aucune donnée) |
| 48 heures | proche · identique | **non étayé à 48 h** ; odorat amélioré mesuré à 45 jours ([20-21]) | **À corriger** : E1 écrit « Quelques jours : […] vous retrouvez peu à peu votre goût et votre odorat » ; le code pourrait dire « peu à peu » au lieu de « s'améliorent », et retirer « les terminaisons nerveuses du goût commencent à repousser » |
| 72 heures | proche · proche | **non étayé, voire contre-intuitif** : le manque culmine dans les premiers jours (fatigue, irritabilité) | **À corriger** : retirer « l'énergie augmente » (E1 place « plus d'énergie » à « quelques semaines ») ; garder « Respirer devient plus facile » (E1 : « vous respirez mieux ») |
| 2 semaines à 3 mois | différent · différent | confirmé, petites études ([2][6][17]) | **Inchangé** (OMS Europe E5 : « la circulation sanguine s'améliore » à 2-12 semaines) |
| 1 à 9 mois | proche · proche | nuancé : la toux peut augmenter de façon transitoire le premier mois ([14][18][22]) | **Inchangé** (le jalon commence à un mois) |
| 1 an | identique · identique | confirmé, « environ », par rapport à qui continue ([1-2][4]) | **Inchangé** |
| 5 ans | différent · différent | AVC : 2 à 15 ans ; cancers tête et cou, œsophage : divisés par deux « vers 5 à 10 ans » ([1-2][6-7][23]) | **À corriger** : « rejoint celui d'une personne n'ayant jamais fumé » à 5 ans n'est confirmé par aucune source (OMS : 5 à 15 ans ; TIS : 1 an) ; « de moitié » pour bouche, gorge, œsophage n'est écrit que par Santé Canada |
| 10 à 15 ans | différent · différent | poumon : environ divisé par deux à 10 ans ; cœur au niveau d'un non-fumeur entre 8 et 15 ans, plus de 20 ans chez les gros fumeurs ; espérance de vie : réponse tronquée | **À discuter** : « rejoignent ceux des personnes n'ayant jamais fumé » est plus fort que E1 (« se rapproche ») ; la maladie cardiaque n'est écrite qu'à 15 ans (OMS E5, Santé Canada) |

Je ne propose pas de texte de remplacement : les jalons sont un texte de la consultation, et réécrire
quatre à six jalons est un geste à part, avec sa propre relecture. L'arbitrage n° 9 pose le principe.

### Les jalons corrigés : avant / après / source (P7/S5, 2026-12-11)

Le geste à part de l'arbitrage n° 9. Règle suivie : **retirer plutôt qu'inventer** — quand le
tableau ci-dessus dit quoi enlever, on enlève, sans rien ajouter ; pour 5 ans et 10 à 15 ans, une
proposition qui ne dit rien de plus fort que la source institutionnelle la plus prudente du relevé
(OMS Europe, E5 ; « se rapproche » de E1), et une alternative. Aucune requête nouvelle : chaque
affirmation gardée cite E1, E2, E5 ou le rapport Q2 §1 (ameli, E6, est cité en appoint). Aucun
chiffre du rapport Q2 ne s'affiche. Les cinq jalons « Inchangé » n'ont pas bougé d'un caractère.
Le texte « après » est celui du code (`src/content/tabac/jalons.ts`), lu par la consultation et par
l'app patient ; relecture clinique de Thibault : `docs/patient/VALIDATION.md`, « Jalons corrigés ».

| Échéance | Avant (mot pour mot) | Après (dans le code) | Source de chaque affirmation gardée | Retiré, et pourquoi | Signalé pour la relecture |
| --- | --- | --- | --- | --- | --- |
| 24 heures | « Le monoxyde de carbone est totalement éliminé. Les poumons commencent à évacuer le mucus et les résidus de fumée. Le risque d'infarctus commence déjà à baisser. » | « Le monoxyde de carbone est totalement éliminé. Les poumons commencent à évacuer le mucus et les résidus de fumée. » | CO : E5 (« en 12 heures, le taux de monoxyde de carbone dans le sang revient à un niveau normal ») ; E6 (« 24 heures après avoir fumé votre dernière cigarette, le monoxyde de carbone est complètement éliminé de votre corps ») ; Q2 §1 [16-19] : nuancé, « plutôt 24 à 48 h ». Mucus : E2 à 24 heures (« Les poumons commencent à éliminer le mucus et les résidus de fumée ») ; E6. | « Le risque d'infarctus commence déjà à baisser » : Q2 §1, « Aucune donnée sur le risque d'infarctus à 24 h » ; seuls E2 et Santé Canada (E10) l'écrivent. | Q2 §1 documente le dégagement du mucus « à 1 mois, pas à 24 h ». Gardé parce que le tableau ne le retire pas et que E2 et E6 l'écrivent à 24 h. Option : le retirer (le jalon devient « Le monoxyde de carbone est totalement éliminé. »). |
| 48 heures | « Le goût et l'odorat s'améliorent : les terminaisons nerveuses du goût commencent à repousser. » | « Le goût et l'odorat reviennent peu à peu. » | E1 (« Quelques jours : vous respirez mieux, vous retrouvez peu à peu votre goût et votre odorat. ») ; E2 (goût et odorat à 48 heures). | « s'améliorent » (remplacé par « peu à peu », mot de E1) et « les terminaisons nerveuses du goût commencent à repousser » : Q2 §1, non étayé à 48 h, odorat amélioré mesuré à 45 jours [20-21] ; absent de E1. | L'échéance reste « 48 heures » ; E1 écrit « quelques jours ». |
| 72 heures | « Respirer devient plus facile : les bronches se relâchent, l'énergie augmente. » | « Respirer devient plus facile : les bronches se relâchent. » | E1 (« vous respirez mieux », à « Quelques jours ») ; E2 (« Respirer devient plus facile. Les bronches commencent à se relâcher »). | « l'énergie augmente » : Q2 §1, « Aucune donnée. Le sevrage nicotinique culmine justement dans les premiers jours (fatigue, irritabilité) » ; E1 place « plus d'énergie » à « Quelques semaines ». | Q2 §1 n'a aucune donnée sur les bronches à 72 h ; E2 écrit « commencent à se relâcher », plus prudent que « se relâchent ». Options : « … les bronches commencent à se relâcher » (E2), ou retirer la seconde moitié. |
| 5 ans | « Le risque d'accident vasculaire cérébral rejoint celui d'une personne n'ayant jamais fumé. Le risque de cancers de la bouche, de la gorge et de l'œsophage diminue de moitié. » | **Proposition**, `// à revalider (Thibault)` : « Le risque d'accident vasculaire cérébral se rapproche de celui d'une personne n'ayant jamais fumé. Le risque de cancers de la bouche, de la gorge et de l'œsophage diminue. » | AVC : E5 (« entre 5 et 15 ans après avoir cessé de fumer, le risque d'accident vasculaire cérébral est réduit à celui d'un non-fumeur ») : à 5 ans, « se rapproche » ne dit pas plus que la borne basse ; « se rapproche » est le mot de E1. Cancers : Q2 §1 [1-2][6-7][23], risque divisé par deux « vers 5 à 10 ans » pour la tête et le cou et l'œsophage, « Qualitatif seulement ». | « rejoint » à 5 ans : aucune source ne le confirme (OMS E5 : 5 à 15 ans ; TIS E1, E2 : 1 an ; Q2 : 2 à 15 ans selon les cohortes). « de moitié » pour les cancers : écrit seulement par Santé Canada (E10) ; Q2 : qualitatif seulement. | Choix entre proposition et alternative (tableau suivant). |
| 10 à 15 ans | « Le risque de cancer du poumon diminue de moitié. Le risque de maladie cardiaque et l'espérance de vie rejoignent ceux des personnes n'ayant jamais fumé. » | **Proposition**, `// à revalider (Thibault)` : « Le risque de cancer du poumon diminue de moitié. Le risque de maladie cardiaque et l'espérance de vie se rapprochent de ceux des personnes n'ayant jamais fumé. » | Poumon : E5 (« 10 ans après avoir cessé de fumer, votre risque de cancer du poumon équivaut environ à la moitié de celui d'un fumeur ») ; Q2 §1 (« environ divisé par deux à 10 ans »). Cœur : E5 (« 15 ans après avoir cessé de fumer, le risque de maladie coronarienne équivaut à celui d'une personne qui n'a jamais fumé ») : à 10 ans, « se rapproche » ne dit pas plus. Espérance de vie : E1 (« Dix ans : […] Peu à peu, votre espérance de vie se rapproche de celle des personnes n'ayant jamais fumé. »). | « rejoignent » : plus fort que E1 ; la maladie cardiaque n'est au niveau d'un non-fumeur qu'à 15 ans (E5). | Choix entre proposition et alternative. Et « de moitié » pour le poumon : E5 et Q2 écrivent « environ », Q2 ajoute « toujours supérieur à celui d'un non-fumeur » ; gardé (phrase non visée par le tableau) ; option : « diminue environ de moitié ». |

**5 ans et 10 à 15 ans : proposition ou alternative** (aucune réponse unique : 1 an selon les pages
françaises, 5 à 15 ans selon OMS Europe, 2 à 15 ans selon les cohortes du rapport Q2). Tant que tu
n'as pas choisi, le code affiche la proposition.

| Échéance | Proposition (dans le code) | Alternative | Source de l'alternative | Ce qui les sépare |
| --- | --- | --- | --- | --- |
| 5 ans | « Le risque d'accident vasculaire cérébral se rapproche de celui d'une personne n'ayant jamais fumé. Le risque de cancers de la bouche, de la gorge et de l'œsophage diminue. » | « Entre 5 et 15 ans après l'arrêt, le risque d'accident vasculaire cérébral rejoint celui d'une personne n'ayant jamais fumé. Le risque de cancers de la bouche, de la gorge et de l'œsophage diminue. » | E5, presque mot pour mot (« entre 5 et 15 ans après avoir cessé de fumer, le risque d'accident vasculaire cérébral est réduit à celui d'un non-fumeur ») ; cancers : Q2 §1. | L'alternative dit ce que dit l'OMS, fourchette comprise : plus précise, mais elle affiche une fourchette sous une échéance « 5 ans », dont la borne haute dépasse le jalon suivant. La proposition reste vraie à 5 ans sans chiffre de plus, mais ne dit pas quand le risque rejoint celui d'un non-fumeur. Aucune des deux ne reprend les pages françaises (E1, E2, E6, RESPADD E11 : AVC « à 1 an ») : plus fortes que l'OMS, et le jalon « 1 an » est « Inchangé ». |
| 10 à 15 ans | « Le risque de cancer du poumon diminue de moitié. Le risque de maladie cardiaque et l'espérance de vie se rapprochent de ceux des personnes n'ayant jamais fumé. » | « Le risque de cancer du poumon diminue de moitié. À 15 ans, le risque de maladie coronarienne rejoint celui d'une personne n'ayant jamais fumé. L'espérance de vie se rapproche peu à peu de celle des personnes n'ayant jamais fumé. » | E5 (poumon à 10 ans ; maladie coronarienne au niveau d'un non-fumeur à 15 ans) ; E1 (espérance de vie). | L'alternative écrit « rejoint » là où une source l'écrit, à son échéance (15 ans, borne haute du jalon), et sépare cœur et espérance de vie ; elle est plus longue (trois phrases) et dit « maladie coronarienne », terme moins courant. La proposition tient en deux phrases, sans dire quand le cœur rejoint le niveau d'un non-fumeur. |

**Relevés, sans modification** (hors du périmètre de ce geste) :
- Textes par zone de la consultation (`textesParZone`, `src/features/tabac/benefices-arret/data.ts`) :
  seuls deux existent (jambes et peau, jalon « 2 semaines à 3 mois », inchangé) ; **aucun ne répète
  une affirmation retirée**. Les autres zones retombent sur le texte commun : leur panneau de détail
  montre donc les textes corrigés. Le texte « jambes » garde « le risque vasculaire diminue », sans
  source (déjà marqué « source non trouvée » dans le code).
- La maquette `design/maquettes/L3-tenir.html` (planche de la frise) porte encore l'ancien texte de
  72 heures (« l'énergie augmente ») : un exemple de maquette, pas un texte affiché ; celui du code
  l'emporte.

### La formulation du renvoi vers un professionnel (réponse G1 n° 3, restée ouverte)

**Ce que disent les sources, pour l'arrêt et sa préparation**
- HAS 2014 : « L'aide par un professionnel (médecin, infirmier, psychologue, etc.) est toujours
  efficace. Un fumeur recevant de l'aide et voulant arrêter aura plus de chances d'y parvenir que celui
  voulant arrêter sans aide. » (FR D1 p. 29, **sans grade imprimé** sur ces lignes) ; « La prise en
  charge comporte un accompagnement par un professionnel de santé » (FR D1 p. 7, message clé n° 2 (A)) ;
  « Chaque patient désireux de faire une tentative d'arrêt doit être encouragé […] à être accompagné
  dans sa démarche. » (FR D1 p. 30 (B)) (sources web §5).
- HAS, page patient-professionnel : « Un fumeur aura plus de chances d'arrêter s'il est accompagné par
  un professionnel » (E23).
- Tabac Info Service : « si vous êtes suivi et aidé par un professionnel de santé vous avez encore
  plus de chances de réussir votre arrêt ! » ; l'accompagnement aide « avant ou pendant votre arrêt »
  (E24).
- Rapport Q1 : « augmente les chances » est étayé et préférable à « peut aider », trop faible ; chiffres
  à ne pas afficher (Q1 §9 [7-8][31-32]).
- **Non affichables** : le « 70 % de chances en plus » de Tabac Info Service (E24, sans source ni
  définition), le « 80 % » du RESPADD (E11, chiffre de seconde main), les risques relatifs du rapport.

**Ce que j'en retiens [proposition]** — « un suivi peut aider », solution de repli de la G1, n'est pas
nécessaire : la HAS et Tabac Info Service écrivent « plus de chances ». Pour « je prépare un arrêt » et
« j'ai arrêté », au choix de l'objectif (`L3-tenir.md` §A point 7) :

« Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un
médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89. »

- « Augmente les chances » (HAS, E23, Q1 §9) au lieu de « renforce les chances de succès » : même sens,
  mots de la source.
- Le 39 89 est ajouté : Tabac Info Service propose « un suivi téléphonique » (E18) et l'app le cite déjà
  ailleurs.
- La phrase pour « je diminue » reste celle de `L3-tenir.md` §B point 4 (HAS, FR D1 p. 37 (B)), déjà
  tranchée.
- Revers : « réussir son arrêt » sonne un peu comme un enjeu pour qui a déjà arrêté ; l'alternative est
  « … augmente les chances d'arrêter et de ne pas reprendre » (Q1 §9), plus longue et appuyée sur le
  rapport seul (arbitrage n° 8).

## S. Ce que l'app devra retenir sur le téléphone

Pour le plan du code, en clair. Tout reste sur l'appareil (`localStorage`, clés `etp.*`) ; **rien ne
quitte le téléphone** ; aucune de ces données n'est lue par un serveur, il n'y en a pas. Aujourd'hui,
« tout effacer » (Mes données) supprime **toutes** les clés qui commencent par `etp.`, et la sauvegarde
les exporte toutes (`src/patient/lib/storage.ts`, `donnees.ts`) : une donnée nouvelle rangée sous ce
préfixe est donc effacée et sauvegardée sans rien ajouter. Les données de L3 déjà prévues par le doc
principal (objectif, dates, chiffres déclarés, journées sans tabac, défis) ne sont pas reprises ici.

**Ce qui existe déjà et que les ajouts lisent** : les raisons de Mes motivations
(`etp.patient.motivations`) ; le carnet (`etp.patient.carnetConso`) ; ce que la personne a écrit dans
les outils (`etp.tabac.<outil>`, dont la tirelire et son prix du paquet).

| Donnée nouvelle | Ce qui est gardé **[proposition]** | Ce que « tout effacer » en fait |
| --- | --- | --- |
| Intensité de l'envie avant et après (ajout 2) | **Rien** : les deux chiffres ne servent qu'à l'écran de fin d'épisode, puis sont oubliés | — |
| Envies traversées (ajout 1) | un compteur (nombre total) ; la date du jour et le nombre du jour, pour le plafond de points (§M) | effacé |
| Outils essayés (ajouts 3, 6) | la liste des outils déjà menés au bout, avec le nombre de fois pour chacun | effacé |
| Phrases « Ce que j'ai remarqué » (ajout 5) | le texte et sa date, chaque phrase modifiable et effaçable une à une | effacées |
| Raison montrée (ajout 4) | rien de nouveau (lecture de Mes motivations) ; au plus la position de la dernière raison montrée | effacée |
| Point du jour (ajout 8) | la réponse du jour seulement (date, humeur, confiance), remplacée le lendemain ; le nombre de points du jour répondus, sans dates | effacés |
| Points et niveau (ajout 6) | ce qui permet de les retrouver (total, ou calcul depuis les compteurs : au plan du code) ; le dernier niveau annoncé, pour n'annoncer un passage qu'une fois ; le réglage « afficher mes points » | effacés |
| Victoires (ajout 3) | les victoires déjà annoncées, pour ne les annoncer qu'une fois (les victoires elles-mêmes se déduisent des compteurs) | effacées |
| Sommes mises de côté (ajout 3, « se récompenser ») | le total déclaré dans la tirelire | effacé |
| Indicateurs de l'accueil (ajout 7) | la liste des indicateurs choisis | effacée ; l'accueil revient au repère par défaut |
| Écologie (ajout 3) | **rien** : calculée depuis les chiffres déclarés | — |

Deux points pour le plan du code, sans arbitrage : le magasin porte un numéro de version
(`VERSION_COURANTE`, aujourd'hui 1), à faire monter avec une migration si une donnée existante change
de forme ; restaurer une sauvegarde **remplace** tout, points compris — c'est le geste de la personne,
pas une perte infligée par l'app (§M).

## T. Comment on saura si ça marche

L'app ne collecte rien : aucun chiffre d'usage n'existera (décision, point ouvert n° 5). Les trois
critères ne se verront que par ce que disent les patients et les soignants. **[proposition]**

- **En consultation, trois questions orales** posées par le soignant à un patient qui utilise l'app,
  une par critère : « Ces dernières semaines, êtes-vous revenu(e) dans l'app quand c'était difficile ? »
  (revenir) · « Diriez-vous qu'elle vous aide à vous sentir capable de faire face à vos envies ? »
  (capacité) · « Après une cigarette, avez-vous continué à l'ouvrir ? » (rester). Réponses notées par
  le soignant, sans nom, sur une feuille commune.
- **Quelques entretiens libres** avec des patients volontaires, quatre à huit semaines après la
  première ouverture **[seuil inventé]** : ce qu'ils regardent sur l'accueil, ce que leur font les
  points, une victoire ou un curseur qui n'a pas baissé.
- **Un retour des soignants** qui remettent l'app, une fois par trimestre : ce que les patients en
  disent spontanément, ce qui les a gênés.
- Où le consigner : `docs/patient/VALIDATION.md` pour les retours qui demandent un jugement, une note
  datée par vague de retours. Aucun écran de l'app ne demande d'avis, aucun envoi.
- Revers : peu de retours, biaisés vers les patients qui reviennent en consultation ; c'est le prix de
  « rien ne quitte le téléphone ».

## Z. Synthèse pour la gate G1

### Arbitrages demandés

Chaque arbitrage a ses options ; ma recommandation est en gras, avec son revers.

| # | Point | Options | Recommandation et revers |
| --- | --- | --- | --- |
| 1 | **Barème des niveaux et des points** (§M) | (a) un geste, un point, niveaux numérotés à seuils croissants ; (b) pondéré, dix niveaux nommés ; (c) paliers nommés, sans total de points affiché | **(a)**, avec le plafond de 3 envies par jour : simple, aucun geste ne vaut plus qu'un autre, pas de nom qui évoque l'arrêt. Revers : peu ludique, numéros froids, seuils inventés, et aucune preuve d'effet sur l'arrêt quel que soit le barème. |
| 2 | **Familles de victoires et leurs noms** (§L) | (a) six familles : Envies traversées, Outils essayés, Défis relevés, Journées sans tabac, Se récompenser, Écologie ; (b) les quatre gestes de la décision seulement (envies, outils, journées, argent), sans « Défis relevés » ni écologie à part ; (c) d'autres noms | **(a)**, libellés sans exclamation ni « bravo » : la maquette validée fait déjà rejoindre les défis réussis à « Mes victoires ». Revers : six familles, c'est beaucoup d'écrans pour un lot déjà gros ; et « Se récompenser » demande que la tirelire sache recevoir une somme mise de côté. |
| 3 | **Chiffres « écologie », un par un, et sort de la famille** (§L) | É1 « jusqu'à 500 L par mégot jeté » : afficher en information générale / non ; É2 « plus de dix ans pour se dégrader » : idem ; É5 3,7 L et É6 14 g par cigarette (OMS, divisions d'un total) : (a) cumul personnel calculé, (b) phrase générale attribuée à l'OMS, (c) rien ; É3, É4, É7, É8 : non retenus. Si rien n'est retenu : famille qualitative (« des cigarettes en moins, autant de mégots en moins ») ou fondue dans une autre | **É1 et É2 oui, en information générale ; É5 et É6 (c) ; famille gardée, qualitative.** Revers : la famille n'a aucun chiffre personnel, donc peu de « poids » ; É1 est un plafond (« jusqu'à ») qui ne vaut que pour un mégot jeté par terre. |
| 4 | **Les deux outils candidats** (§Q) | Psychologie positive : (a) s'écrit, (b) ne s'écrit pas, (c) s'écrit comme moment de bien-être sans lien au tabac. Auto-compassion : (a) outil à part, (b) une phrase ajoutée à la phrase de la planche 4, (c) rien | **Psychologie positive (b) ; auto-compassion (b)** : « … Ce qui compte maintenant, c'est la prochaine envie. » Revers : rien pour les personnes très autocritiques au-delà de cette phrase ; la phrase de la planche 4, validée, est rouverte. |
| 5 | **Texte de « Surfer sur l'envie »**, partagé avec la consultation (§P) | (a) les changements du tableau §P en bloc ; (b) seulement retirer les deux phrases non étayées (« 2 à 3 minutes », « affaiblit la suivante »), sans ajouter les étapes ; (c) inchangé. Et, signalé : la même durée fixe dans « Laisser passer la vague — les 4D » (« 3 à 5 minutes ») : à traiter dans le même geste, ou à part | **(a)** ; pour les 4D, à traiter à part, avec sa propre proposition. Revers : la consultation change de texte, et l'outil perd encore un peu de son statut de transcription ; deux outils voisins diront un temps des choses différentes sur la durée d'une envie. |
| 6 | **Ce que l'app dit quand l'envie n'a pas baissé** (§J) | (a) une seule phrase, la même quel que soit le résultat (« Le but n'est pas que l'envie disparaisse : c'est de la laisser être là sans lui obéir. ») ; (b) une phrase propre au cas « pas baissé » (« L'envie n'a pas baissé ? C'est fréquent… », Q1 §2) ; (c) mesurer « à quel point j'ai pu laisser l'envie être là » au lieu de l'intensité | **(a)** : l'app ne commente pas les chiffres de la personne (même règle que G1 n° 7), et la phrase vaut dans tous les cas. Revers : quand l'envie a baissé, la phrase tempère ; (c) serait plus fidèle au mécanisme, mais ce n'est plus le « 6 → 3 » de la décision, et c'est non testé. |
| 7 | **Conduite devant une humeur très basse** (§O) | (a) message fixe + 3114, 15, 112 et 39 89 au choix « Très mal » ; (b) (a) plus les mêmes numéros en permanence dans « À propos » ; (c) (b) plus une ligne « une humeur triste peut aussi être un signe de manque de nicotine » vers le protocole de L2 | **(b)** : les ressources de crise accessibles sans condition sont la stratégie la mieux étayée (Q1 §7 [25]). Revers : l'app de tabac affiche un numéro de prévention du suicide, ce qui peut surprendre ; (c) serait juste (FR D1 p. 22 (B)) mais mêlerait détresse et réglage de dose. **Le 3114 est à vérifier sur une source officielle avant le code.** |
| 8 | **Formulation du renvoi vers un professionnel**, pour l'arrêt et la préparation (§R) | (a) « Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89. » ; (b) « … augmente les chances d'arrêter et de ne pas reprendre » ; (c) « un suivi peut aider » (repli de la G1) | **(a)** : mots de la HAS et de Tabac Info Service. Revers : « réussir son arrêt » peut sonner comme un enjeu pour qui a déjà arrêté ; (b) répond à cela, mais repose sur le rapport seul. |
| 9 | **Jalons dont le texte diffère** de Tabac Info Service et que le rapport Q2 ne confirme pas (§R) | (a) mot pour mot, comme tranché en G1 n° 11 ; (b) corriger, une fois pour la consultation et l'app, les jalons non étayés (24 h : infarctus ; 48 h : « s'améliorent » et terminaisons nerveuses ; 72 h : énergie ; 5 ans : AVC et « de moitié » ; 10-15 ans : « rejoignent ») ; (c) n'afficher dans l'app patient que les jalons confirmés | **(b)**, dans un geste à part avec sa propre relecture des textes : la lecture de la source, que la G1 n° 11 attendait, montre que la page actuelle ne porte plus ces dix échéances et que le rapport n'étaye pas cinq d'entre eux. Revers : on touche un texte validé de la consultation ; l'AVC n'a pas de bonne réponse unique (1 an selon les pages françaises, 5 à 15 ans selon l'OMS, 2 à 15 selon les cohortes). |
| 10 | **Le mot « victoire » pour une envie traversée** (§J, constat B) | (a) « 9 envies traversées » rangé dans « Mes victoires », sous-titre « Autant de fois où vous vous êtes entraîné(e) à laisser passer une envie. » ; (b) « 9 entraînements » ; (c) « victoire » sans sous-titre | **(a)** : la décision dit « victoire », le rapport dit « entraînement » ; le sous-titre porte le second. Revers : le mot « victoire » reste, que le rapport déconseille sans étude à l'appui. |
| 11 | **Victoires de durée pour « j'ai arrêté »** (§L) | (a) aucune : la durée et la frise la montrent déjà ; (b) quelques victoires de durée (1 semaine, 1 mois, 3 mois depuis l'arrêt), jamais remises à zéro | **(a)** : la décision veut des gestes, « pas le seul temps qui passe ». Revers : qui a arrêté a moins de victoires à gagner que qui diminue (pas de journées déclarées). |
| 12 | **Économies en euros pour « je prépare un arrêt »** quand le chiffre hebdomadaire est activé (question laissée par `L3-tenir.md` §D point 5) | (a) oui, même règle que pour qui diminue ; (b) non, seulement après l'arrêt | **(a)**, puisque c'est le même chiffre déclaré et la même règle (seulement s'il a baissé). Revers : un chiffre de plus sur un écran qui parle surtout de la date. |
| 13 | **Pouvoir masquer points et niveaux** (§M) | (a) un réglage « Afficher mes points et niveaux », activé par défaut ; (b) désactivé par défaut ; (c) pas de réglage | **(a)** : garde-fou du rapport (Q1 §8), utile aux personnes que le jeu met mal à l'aise. Revers : un réglage de plus, et l'accueil diffère selon les personnes. |
| 14 | **Médicaments et diminution** (§R ; `modulation.ts` l. 132, « dans les jours qui suivent l'arrêt », validé inchangé en G1 n° 13) | (a) inchangé ; (b) ajouter « ou si vous fumez nettement moins » à la consigne, pour tous ; (c) une phrase propre à « je diminue » | **(b)** : le rapport dit que toute réduction franche peut faire monter les taux (Q2 synthèse [8-10]), et la phrase reste vraie pour qui arrête. Revers : appuyé sur une synthèse sans section détaillée et des sources non françaises ; « nettement » est un seuil flou ; on rouvre une ligne validée. |
| 15 | **Historique du point du jour** (§O, §S) | (a) seule la réponse du jour est gardée ; (b) un historique, jamais affiché ; (c) un historique consultable par la personne, sans courbe | **(a)** : sans historique, pas de jour « manqué » possible ni de constat sur plusieurs jours. Revers : la personne ne peut pas relire ses humeurs passées, et aucune règle future ne pourra s'en servir. |

### Chiffres non affichables (tous écrans)

- **Rapport Q1** : odds ratio 1,49 et 1,47 ; 24 % contre 17 % ; − 26 % contre − 11 % ; 6 et 11 minutes ;
  9,8 % contre 12,1 % ; six mesures par jour contre une ; « environ 70 % de risque de rechute en plus » ;
  « multiplie par 2,5 » ; 3,4 jours d'usage ; risques relatifs 1,48, 1,88, 1,25, 1,76 ; 11,4 % contre
  7,7 % ; « 10 à 20 % » ; « environ 30 % » ; 19 à 21 % ; odds ratio 2,75 ; 95 % féminins ; tailles
  d'échantillons.
- **Rapport Q2** : 6,5 % et 1 % de carboxyhémoglobine ; 3 ppm, 40 heures, 14 jours ; 45 jours, 15 ans
  pour l'odorat ; 63 % et 85 % ; HR 0,475 ; « 2 à 15 ans » ; « 8 à 15 ans », « plus de 20 ans ».
- **Sources web** : « 70 % de chances en plus » (E24) ; « 80 % » (E11) ; « plus de 50 % » (extrait non
  vérifié) ; « plus de neuf fois sur dix » (E25) ; tous les totaux écologiques mondiaux et nationaux ;
  3,7 L et 14 g par cigarette, 1 arbre pour 300, 1,4 million de litres (sauf décision contraire en
  arbitrage n° 3).
- **Affichables** : les chiffres que la personne donne ou produit elle-même (curseur, envies traversées,
  outils, défis, journées déclarées, points, niveaux, sommes, euros calculés), et les numéros
  d'aide (39 89, 15, 112 ; 3114 après vérification).

### Qualité de la preuve, une ligne par ajout

| Ajout | Solidité |
| --- | --- |
| 1 — Envies traversées | **Faible** : aucun essai du compteur ; résister ne change pas le sentiment de capacité (Shiffman) ; garde-fous du rapport = jugement |
| 2 — Curseur avant / après | **Aucune étude** du curseur dans un exercice ; risque de découragement logique, non mesuré |
| 3 — Victoires par familles | **Jugement** pour les familles ; garde-fous (pas de série, pas de perte) cohérents avec Silverman et Kirchner ; écologie : deux chiffres institutionnels français généraux, aucun par cigarette en France |
| 4 — Ses raisons au moment de l'envie | **Indirecte** : ACT et valeurs (iCanQuit), deux petits pilotes |
| 5 — Phrase après l'épisode | **Aucune étude** spécifique ; corrélation seulement |
| 6 — Niveaux et points | **Usage seulement** : plus d'usage, aucun effet sur l'arrêt ; risques peu étudiés |
| 7 — Indicateurs de l'accueil | **Jugement** entier, borné par les interdits sourcés de la décision du 2026-12-10 |
| 8 — Point du jour | **Aucun effet** de l'auto-observation sur l'arrêt ; conduite devant la détresse = revues d'apps hors tabac |
| « Surfer sur l'envie » | **La meilleure du lot** : acceptation démontrée dans une app autonome (iCanQuit, 12 mois) ; l'exercice court lui-même, en laboratoire seulement |
| Psychologie positive | **Négative** chez les fumeurs quotidiens (essai de 2026) |
| Auto-compassion après un écart | **Non testée** après un écart ; données solides sur la dynamique de l'écart (geste de réparation, confiance) |
| Renvoi vers un professionnel | **Solide** (USPSTF, Cochrane, HAS) |

### Ce qui reste à chercher (aucune nouvelle requête posée : chaque question attend ton accord)

1. **Le 3114** : vérifier sur une page officielle française (ministère de la Santé ou site du numéro)
   le numéro, sa gratuité et ses horaires, avant qu'il soit écrit dans l'app. Recherche documentaire.
   **Levé** (P7/S5, 2026-12-11) : `docs/evidence-tabac/2026-12-11-sources-officielles-numeros-aide.md`.
   Le 3114 est vérifié sur son site (gratuit, 24 h/24, 7 j/7) ; le 15 et le 112 sur Service-Public.fr,
   source de repli hors des sites prévus (gratuits, 24 h/24) ; le 39 89 sur Tabac Info Service
   (service gratuit, appel au prix d'un appel local hors forfait illimité, du lundi au samedi de
   8 h à 20 h). Citations issues d'une extraction automatique, à revérifier mot à mot avant d'en
   recopier une.
2. **Médicaments et diminution** : « Les RCP français de la clozapine, de l'olanzapine et de la
   théophylline disent-ils qu'une réduction de la consommation de tabac, sans arrêt, peut modifier les
   taux, et faut-il prévenir le prescripteur ? » (le rapport Q2 n'a qu'une synthèse, sources non
   françaises).
3. **Position de la SFT** sur la réduction sous substituts sans intention d'arrêt et sur sa durée :
   toujours non trouvée (site injoignable le 2026-12-11).
4. **Tabac à rouler** : « Faut-il compter une roulée comme une cigarette dans un repère de suivi
   déclaré ? » (section absente du rapport Q2).
5. **Écologie** : une source institutionnelle française qui écrirait un chiffre par cigarette ou par
   paquet ; la page de l'ADEME (refusée à la lecture automatique, « 500 litres » connu par un extrait).
6. **Source du « 70 % »** de Tabac Info Service (E24) et **grade de la ligne « 4.2 »** de la HAS 2014
   p. 21 (à lire sur le PDF) : seulement si tu veux un jour un chiffre ou un grade, ce que ce
   complément ne propose pas.
7. **Délai de l'AVC** : si l'arbitrage n° 9 retient une correction, une source française récente qui
   tranche entre « 1 an » (pages françaises grand public) et « 5 à 15 ans » (OMS Europe).

## Décisions tranchées (gate G1, 2026-12-11)

Réponses de Thibault aux arbitrages de la section Z, données en session le 2026-12-11. Chacune
remplace la recommandation du doc quand elle diffère.

1. **Barème des niveaux et des points** : tranché sur maquette (`design/maquettes/L3-tenir-ajouts.html`,
   planche 4, variante A, `docs/patient/BRIEF.md`) et non parmi les trois barèmes de §M. Envie
   traversée, journée sans tabac déclarée, défi fait : 5 points ; outil essayé hors envie : 2 ; point
   du jour, phrase « ce que j'ai remarqué » : 1 ; cigarette notée : 0. Niveaux à 0, 25, 75, 175 et
   350 points, **sans limite de niveau** au-delà du cinquième. Les niveaux sont ceux du compagnon ; ce
   qu'un passage débloque n'est pas cadré : le plan du code affiche les niveaux sans déblocage.
2. **Familles de victoires** : les six familles (option a).
3. **Écologie** : **cumul personnel calculé** (option a pour É5 et É6, contre la recommandation) :
   « environ N litres d'eau » (cigarettes en moins × 3,7 L) et « environ N kg de CO2 » (× 14 g),
   attribués à l'OMS ; plus les deux informations générales du ministère, É1 et É2. É3, É4, É7, É8 :
   non retenus. Revers accepté : deux chiffres issus d'une division d'un total mondial, sans source
   française. Pour « je diminue » et « je prépare », même règle que les économies : seulement quand le
   chiffre a baissé, et c'est un comportement converti, jamais un bénéfice santé.
4. **Outils candidats** : aucun outil nouveau ; la phrase de la planche 4 devient « C'est noté. Un
   écart n'efface pas le chemin fait : vos repères restent. Ce qui compte maintenant, c'est la
   prochaine envie. » (psychologie positive b, auto-compassion b). **Complété le 2026-12-23** (décision
   « corrections avant la CPTS », point 19 ; `textes-p23.md`, points 5 et 6) : la phrase s'affiche en haut
   de l'écran d'arrivée, avec « Ouvrir mon plan de secours ». Elle reste dite une fois par jour (le jour de
   la cigarette) ; les suivantes du même jour ont une version courte : « C'est noté. Vous pouvez encore
   choisir ce que vous faites de la prochaine envie. », même bouton, sans le lien vers la fiche.
5. **« Surfer sur l'envie »** : les changements du tableau §P en bloc (option a) ; l'outil « 4D » est
   traité à part, plus tard.
6. **Envie qui n'a pas baissé** : une seule phrase, la même quel que soit le résultat (option a).
7. **Humeur très basse** : message fixe, et les numéros (3114, 15, 112, 39 89) aussi en permanence
   dans « À propos » (option b). Le 3114 se vérifie sur une page officielle avant d'être écrit.
8. **Renvoi vers un professionnel** : « Être accompagné par un professionnel augmente les chances de
   réussir son arrêt : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou
   appelez Tabac Info Service au 39 89. » (option a).
9. **Jalons** : corriger une fois, pour la consultation et l'app, les jalons non étayés, dans un geste
   à part avec relecture des textes par Thibault (option b). Remplace la réponse n° 11 de
   `L3-tenir.md`.
10. **Le mot « victoire »** : gardé, avec le sous-titre « Autant de fois où vous vous êtes entraîné(e)
    à laisser passer une envie. » (option a).
11. **Victoires de durée pour « j'ai arrêté »** : aucune (option a).
12. **Économies en euros pour « je prépare un arrêt »** : oui, même règle que pour qui diminue
    (option a).
13. **Masquer points et niveaux** : un réglage, affichés par défaut (option a).
14. **Médicaments et diminution** : ajouter « ou si vous fumez nettement moins » à la consigne, pour
    tous (option b). Consigne réécrite le 2026-12-23, ces mots gardés : `L2-agir.md` §E.
15. **Historique du point du jour** : seule la réponse du jour est gardée (option a). Conséquence sur
    le choix de maquette (planche 5, variante A) : la ligne repliée sur Aujourd'hui est gardée ; la
    « liste des réponses dans Mon parcours » ne se code pas, faute d'historique.

Compléments du 2026-12-11 (session de plan P7), réponses de Thibault :
- **Niveaux après le cinquième** : un niveau tous les 250 points (6 à 600, 7 à 850…).
- **Plafond des envies** : au plus 3 envies traversées par jour rapportent des points ; au-delà elles
  comptent au compteur et pour les victoires, sans point.
- **Somme mise de côté** : 1 point par dépôt (ajout au barème de la planche 4-A).
- **Jalons à fourchette** (« 2 semaines à 3 mois ») : montrés comme atteints au **début** de la
  fourchette.
- **Journées sans tabac** : la carte de la semaine ne demande que le chiffre par jour (maquette des
  états, planche 3-A) ; la seconde question de `L3-tenir.md` §B point 2 (« combien de journées
  entières ») ne se code pas. Une journée se déclare depuis Mon parcours, une date à la fois.
- **Chiffres des économies et de l'écologie** : aucun montant, aucune cigarette en moins, aucun litre
  sans chiffres donnés par la personne (cigarettes par jour, prix du paquet) ; jamais les valeurs par
  défaut de la tirelire. La question se pose dans Mon parcours ; son texte est à relire (N2).
- **« Outil mené au bout »** : c'est la personne qui le dit, par un bouton « J'ai terminé » à la
  sortie de l'outil dans l'app patient ; le simple retour ne compte pas. Les outils partagés avec la
  consultation ne changent pas.
