# « Mes motivations » guidé — doc d'autorité du parcours, de la carte « Mes raisons » et des deux nouveaux premiers pas

> **Texte proposé — en attente de la relecture de Thibault (G1).** Rien de ce document ne part en
> maquette ni au code avant ta réponse : S4 dessine sur ces textes, S5 et S7 les recopient mot pour mot
> une fois validés.
>
> Rédigé le 2026-12-15 (plan P17, session S3), étape 4 du circuit `recherche-preuve-etp`. Aucune
> requête OpenEvidence n'est posée ici : la preuve est celle que S1 a déposée, citée sans retouche.
>
> **Sources** : rapport OpenEvidence `docs/evidence-tabac/2026-12-15-rapport-openevidence-app-patient-motivations-guidees.md`
> (« OE-M », prompt à côté : `…-prompt-openevidence-app-patient-motivations-guidees.md`) · rapport
> `…-2026-12-15-rapport-openevidence-app-patient-craintes-liste.md` (« OE-C », pour le seul pas des
> craintes) · preuve déjà au dossier : `docs/patient/L1-se-comprendre.md` §E, `docs/patient/L3-tenir-ajouts.md`
> §K · textes déjà validés : `docs/patient/premier-lancement.md` (§0, §B, P3 du §A).
>
> **Convention de citation** : « OE-M §2 [5] » = rapport OE-M, section 2, référence 5 de ce rapport.
> « M4 » = constat n° 4 de ce document (section « Ce que disent les sources »). **sans source** =
> phrase d'interface ou consigne, qui n'avance aucun fait de santé. Toute phrase entre guillemets
> destinée à l'app est du **texte proposé** : elle se recopiera mot pour mot une fois validée.
>
> Décision de départ : `docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`
> (§1, §3, « Règles à tenir »). Le module des craintes a son propre doc (`docs/patient/craintes.md`,
> P17/S2) ; ici ne figure que son **premier pas**.

## En trois lignes

- **Ce que ça change pour toi** : « Mes motivations » s'ouvre sur un parcours en trois temps — « Ce qui compte
  pour vous » (des pistes par domaine, un champ libre d'abord), « Avec vos mots » (deux questions pour
  rendre une raison concrète), « Le plus important » (une à trois raisons en tête) — et produit une
  carte « Mes raisons ». Deux premiers pas s'ajoutent (« Écrire mes raisons » pour les trois objectifs,
  « Répondre à ce qui m'inquiète » pour préparer et diminuer), et les trois phrases d'entrée ne disent
  plus « trois ».
- **Ce que dit la preuve, sans lisser** : aucun des trois temps n'a été évalué sur l'arrêt, ni seul ni
  en application ; le contenu « pourquoi arrêter » a une preuve faible à très faible. **La preuve
  d'effet que le plan disait pouvoir trouver n'existe pas** (risque déclaré du plan : non réfuté). Le
  module se présente comme un temps de réflexion ; il ne promet rien.
- **Ce que tu rends à cet arrêt** : la relecture des textes (§A à §F), une réponse à dix arbitrages, et
  tes corrections éventuelles sur les suggestions par domaine (§A2), le point le plus discutable.

## Ce qui est déjà validé et ne change pas

- Les **deux échelles** (importance, confiance), leurs questions, leurs relances « Pourquoi pas n − 1
  plutôt que n ? » et « Qu'est-ce qui aiderait à passer à n + 1 ? », la zone de réponse et la question
  Q-MAT répartie (`src/patient/motivations/MesMotivations.tsx`, `motivations.ts`).
- Les **six raisons** de la liste actuelle, partagées avec la consultation (`MOTIVATION_SEED`,
  `src/features/tabac/motivation/data.ts`) : « Ma santé », « Mes proches », « Le budget », « Le goût /
  l'odorat », « Mon souffle / ma forme », « Ma liberté ». Elles restent, mot pour mot ; chacune est
  rangée sous un domaine (§A2), les suggestions s'y **ajoutent** côté app.
- L'**écran actuel** reste, comme vue pour modifier (décision, §1).
- Au moment de l'envie, le principe validé de L3 (`L3-tenir-ajouts.md` §K) : les raisons dans les mots
  de la personne, aucune reformulée par l'app, aucune tournée vers la peur ; « Noter mes raisons » quand
  il n'y en a aucune.
- Les **trois premiers pas** de chaque objectif, leurs titres, textes et cibles (`premier-lancement.md`
  §B, validés le 2026-12-13) : inchangés. Seules les phrases d'entrée sont réécrites (§F3).

## Ce qui affaiblit la preuve, dit d'emblée

1. **Aucun des trois temps (explorer, préciser, garder l'essentiel) n'a été évalué sur l'arrêt du
   tabac**, ni seul ni en auto-administration. Tout ce qui suit repose sur des corrélations, de petites
   expériences de laboratoire ou en ligne, et des méta-analyses sur d'autres comportements (OE-M,
   ouverture [1-8]).
2. **Le contenu « pourquoi arrêter » a une preuve faible à très faible** dans la méta-analyse en
   réseau Cochrane ; les composantes motivationnelles en général, un bénéfice possible mais modeste,
   certitude modérée (OE-M, ouverture [9-10]). Ce qui a fait ses preuves, c'est l'accompagnement et
   les substituts (USPSTF, grade A ; OE-M §6 [11][40]).
3. **Ce qui était déjà au dossier tient** : entretien motivationnel incertain même par un intervenant,
   non démontré en auto-administration ; affirmation des valeurs sans effet sur l'arrêt en application
   (Seaman 2021) ; dans iCanQuit, l'effet ne passe pas par le travail sur les valeurs (Bricker 2021) ;
   relire ses raisons au moment de l'envie : jamais isolé (L1 §E ; L3-tenir-ajouts §K ; OE-M ouverture).
4. **Le seul essai clinique d'un exercice proche, fait seul** (pensée épisodique future, n = 60, en plus
   du suivi habituel) **n'a pas montré d'effet sur l'arrêt**, et les personnes faisaient peu les
   exercices (OE-M §2 [25]).
5. **Les données de fréquence des domaines sont anglaises** (Smoking Toolkit Study, 2016-2017) :
   transposition à la France non vérifiée (OE-M §1 [16]). Odeur, sport, image de soi et liberté n'y
   figurent pas comme tels.
6. **Les risques (lassitude, culpabilité, réactance) sont documentés pour des messages venant
   d'autrui**, pas pour ses propres raisons relues (OE-M §4, §6 [33-37]).
7. **Ni la Société francophone de tabacologie ni Santé publique France / Tabac Info Service n'ont été
   analysées** dans le rapport ; aucune recommandation nommée ne porte sur un travail guidé et
   auto-administré sur ses raisons (OE-M, « Recommandations nommées »).

## 0. Règles appliquées à chaque texte

- **Pas de balance décisionnelle** (R9) : seules les raisons d'arrêter ou de fumer moins sont
  explorées ; jamais « ce que le tabac m'apporte », jamais d'avantages en regard d'inconvénients,
  aucun compte.
- **Aucune promesse** : ni « vos raisons vous feront tenir », ni « vous aide à arrêter », ni « ce
  module marche » (décision, « Règles à tenir » ; OE-M §6, formulations à éviter).
- **Effet nocebo** (remarque de Thibault, `premier-lancement.md`, « Ce qui affaiblit la preuve »,
  n° 1) : l'app ne pose ni l'absence d'effet du module, ni une promesse ; la limite se dit par
  l'orientation vers les aides qui ont fait leurs preuves (P3, reprise au §E). Ce document, lui, dit
  la faiblesse en clair, pour toi.
- **Ton non injonctif** : ni « il faut », ni « vous devez » ; « si vous le souhaitez », « avec vos
  mots », « il n'y a pas de bonne ou de mauvaise raison » (OE-M §6, formulations à privilégier).
  Chaque écran se passe.
- **Ni image de maladie, ni peur, ni honte** : aucune suggestion tournée vers la maladie ou la mort ;
  pas de « ne plus avoir honte » (la honte est associée à davantage de faux pas, la fierté à moins ;
  OE-M §4 [36]).
- **`controleTextes.ts`** : aucune valeur en mg, aucun pourcentage, aucun risque relatif, aucune
  marque, aucun seuil de consommation, aucune tournure « votre / vos » suivie d'envie, cigarette, dose,
  patch, traitement, signes, symptômes, sommeil, manque, niveau.
- **Premiers pas** : en plus, les interdits de L3 (`premier-lancement.md` §0 ; test
  `premiersPas.test.ts` l. 113) — ni « bravo », « rechute », « échec », « d'affilée » ; pour « je
  prépare » et « je diminue », ni « risque », « santé », « poumon », « cœur », « traitement ».
- **Vouvoiement** dans les consignes ; **première personne** dans les raisons, les suggestions et les
  titres (« Ma santé », « Mes proches »), comme la liste actuelle.

---

## Ce que disent les sources

Constats numérotés. Ce qui n'est pas ici n'est pas sourcé.

**Explorer par domaines**

- **M1 · Domaines les plus cités comme déclencheurs de la dernière tentative** (Angleterre) : la santé
  future, un problème de santé actuel, le coût, une remarque des proches, le conseil d'un soignant ; la
  grossesse pour une petite part de l'ensemble. Le coût pèse davantage là où le prix est élevé (OE-M §1
  [16-17]). Chiffres non affichables.
- **M2 · Associés à la réussite (observationnel, motivation attribuée après coup)** : tentatives
  déclenchées par la santé (actuelle ou future) ou par le coût ; les motivations intrinsèques (santé,
  maîtrise de soi — proche de « liberté ») plus que les extrinsèques, avec un pouvoir prédictif faible.
  Le coût, classé « extrinsèque » chez Curry, est pourtant associé à la réussite en Angleterre :
  **aucun domaine ne peut être présenté comme meilleur** (OE-M §1 [1-3][18]).
- **M3 · Odeur, sport, liberté, image de soi** : non étudiés isolément ; l'image de soi négative n'est
  associée à la réussite que dans une étude pakistanaise, transposition hasardeuse (OE-M §1 [19]).
- **M4 · Une liste de domaines n'a jamais été comparée chez des fumeurs.** Le plus proche : rédiger ses
  propres arguments a augmenté l'intention et les tentatives à un mois (107 fumeurs, laboratoire) — par
  la **correspondance avec ses propres préoccupations**, non par le fait d'écrire. Une raison cochée
  parce qu'elle était proposée peut ne pas correspondre : **risque de réponses empruntées**, plausible,
  non mesuré (OE-M §1 [4]).
- **M5 · Facilité de récupération** : demander beaucoup d'exemples difficiles à trouver diminue le
  jugement d'importance (méta-analyse, autres sujets que le tabac). **Exiger une raison par domaine
  pourrait être contre-productif** (OE-M §1 [20-21]).
- **M6 · Forme défendable** (conception, non validée) : les domaines comme **pistes facultatives**
  (« certaines personnes pensent à… »), **sans formulations toutes faites**, un **champ libre en
  premier** ou à côté, et le droit de ne retenir qu'un domaine. Le guide américain (5 R) demande une
  pertinence personnelle « aussi spécifique que possible » — consensus d'experts, pour un face-à-face
  (OE-M §1 [22]).

**Préciser avec ses mots**

- **M7 · Aucune étude n'a comparé une raison concrète à une raison générale sur l'arrêt.** Indices :
  imaginer précisément un moment futur réduit la dévalorisation du futur, l'envie et la consommation à
  court terme (laboratoire, en ligne, volontaires, quelques jours à quelques semaines) ; le seul essai
  clinique fait seul est négatif (« Ce qui affaiblit la preuve », n° 4) ; l'imagerie mentale a des effets faibles, plus
  marqués avec des consignes détaillées (autres comportements). **Preuve faible** (OE-M §2 [5-7][23-25]).
- **M8 · Cadrage en gain** (« ce que je gagne ») : petit avantage sur le cadrage en perte, qui
  disparaît à trois mois sur une ligne d'aide (OE-M §2 [28-29]). **Proximité dans le temps** : les
  fumeurs situent les bénéfices de l'arrêt à quelques mois, les méfaits à des décennies ; une raison
  proche est plausiblement plus présente à l'esprit (étude transversale ; OE-M §2 [30]).
- **M9 · Personnalisation** : mieux qu'aucun matériel ; face à un matériel non personnalisé à contacts
  égaux, pas de différence démontrée (OE-M §2 [10][31]).
- **M10 · Questions de précision cohérentes avec ces données** (consignes de conception, non
  validées) : « Dans quelle situation précise y pensez-vous ? Où, avec qui, à quel moment ? » ;
  « Qu'est-ce que vous verriez, sentiriez ou feriez, concrètement ? » ; « Dans combien de temps, à peu
  près ? » ; à la première personne, plutôt en gain ; une formulation en perte acceptée si c'est la
  sienne, sans images de maladie (OE-M §2).

**Garder l'essentiel, et la carte**

- **M11 · Combien de raisons mettre en avant : aucune donnée sur le tabac.** Arguments indirects :
  relation en U inversé pour le nombre de comportements visés (transposition hasardeuse) ; peu de
  raisons faciles à trouver sont jugées plus importantes ; beaucoup d'arguments dans un message
  extérieur, sans bénéfice net. « Deux ou trois » est un choix de conception raisonnable, non démontré ;
  option défendable : **en choisir de 1 à 3, sans classer les autres, qui restent accessibles** (OE-M
  §3 [8][20][32]).
- **M12 · Une raison ou toutes à l'envie : aucune donnée.** Option défendable : les 1 à 3 choisies
  d'abord, la carte complète en un geste. Faire tourner la raison montrée pourrait limiter la
  lassitude, non étudié (OE-M §4).
- **M13 · Forme** : **ses propres mots**, l'option la mieux fondée (M4) ; texte court ; **photo non
  étudiée** (argument théorique seulement) (OE-M §4, « Sous quelle forme ? » [4][26]).
- **M14 · Risques, documentés de façon indirecte** : lassitude devant des messages trop familiers sur
  la santé, cadrés en perte (plus forte chez les plus dépendants) ; **culpabilité et honte associées à
  davantage de faux pas, fierté à moins** ; effet de la culpabilité après un faux pas incohérent ;
  messages très chargés en émotion associés à une moindre réduction (OE-M §4 [33-38]). Tous portent sur
  des messages d'autrui, pas sur ses propres raisons.

**Selon l'objectif**

- **M15 · Qui diminue** : aucune donnée sur le travail des raisons. Adaptations : accepter des raisons
  de réduire ; **ne jamais laisser entendre que réduire apporte les mêmes bénéfices qu'arrêter** ;
  laisser ouverte, sans pression, la porte vers l'arrêt ; les substituts peuvent accompagner la
  réduction (OE-M §5 [39]).
- **M16 · Qui a arrêté** : l'accompagnement comportemental de prévention de la reprise n'a pas montré
  d'effet (certitude modérée), avec un désaccord ancien sur l'auto-assistance après un arrêt sans aide ;
  adaptations plausibles, non démontrées : passer de « pourquoi arrêter » à **« ce que j'ai gagné
  depuis »**, pour s'appuyer sur la fierté ; un message non culpabilisant en cas de faux pas (OE-M §5
  [36][39-41]).

**Présenter le module**

- **M17 · Formulations à éviter** : « il faut », « vous devez » ; « pensez à vos enfants » imposé ; les
  images de maladie ; « vos raisons vous aideront à tenir » ; « si vous avez fumé, vos raisons
  n'étaient pas assez fortes » ; les compteurs d'échecs. **À privilégier** : « si vous le souhaitez »,
  « avec vos mots », « il n'y a pas de bonne ou de mauvaise raison », « avoir fumé ne veut pas dire que
  vos raisons ne comptent plus » (OE-M §6 ; avis, pas résultats d'essai).
- **M18 · Présentation honnête proposée par le rapport** : « Ce module vous aide à réfléchir à ce qui
  compte pour vous et à le garder sous la main. Son effet sur l'arrêt n'a pas été démontré. Les aides
  dont l'efficacité est prouvée sont… » (OE-M §6). **Elle heurte deux règles du projet** : la remarque
  nocebo (ne pas poser l'absence d'effet) et le mot « traitements ». Voir §E et l'arbitrage 8.

**Ce qui n'est pas étayé, dit comme tel** : qu'une liste de domaines aide ; qu'une raison concrète
motive plus qu'une générale, pour l'arrêt ; un nombre de raisons à mettre en avant ; l'effet de relire
sa carte à l'envie ; la photo ; que ce module, ou une de ses parties, aide à arrêter ou à ne pas
reprendre.

---

## A. Premier temps : explorer (« Ce qui compte pour vous »)

Un écran. **Le champ libre vient en premier** (M6), les domaines ensuite, comme des pistes qui
s'ouvrent au toucher ; aucun domaine n'est obligatoire (M5).

### A1. Les textes de l'écran

| Repère | Texte proposé | Appui |
| --- | --- | --- |
| A-titre | « Ce qui compte pour vous » | sans source (intertitre) |
| A-question | « Pourquoi fumer moins ou arrêter, pour vous ? Il n'y a pas de bonne ou de mauvaise raison. » | OE-M §6, formulation à privilégier (2e phrase) ; M15 (« fumer moins » d'abord : accepte les raisons de réduire) |
| A-question, « J'ai arrêté » | « Pourquoi avoir arrêté, et qu'y gagnez-vous depuis ? Il n'y a pas de bonne ou de mauvaise raison. » | M16 (« ce que j'ai gagné depuis », plausible, non démontré) ; OE-M §6 — **arbitrage 3** |
| A-champ (indication dans le champ) | « Avec mes mots… » | sans source ; OE-M §6 (« avec vos mots ») |
| A-pistes | « Ou partez d'une piste : certaines personnes pensent à… » | M6 (formulation du rapport, « certaines personnes pensent à… ») |
| A-une-seule | « Une seule raison suffit. » | M5 (ne pas exiger une raison par domaine) ; M6 (un seul domaine permis) |

Mots d'interface : « Suivant », « Passer » (sans source). « Passer » mène à la suite : au temps suivant
s'il y a au moins une raison ; sinon à la carte, vide, les temps « préciser » et « le plus important »
n'ayant pas de sens sans raison.

> **Amendé le 2026-12-23** (`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 16).
> Avant, « Passer » sans raison fermait le module. La carte vide montre le titre du module, « Une seule
> raison suffit. » (A-une-seule), la phrase de §E et le lien « Repasser par les trois temps » ; « Retour »
> revient à ce premier temps. Aucune phrase neuve, aucune raison écrite. La carte vide ne paraît que par ce
> chemin : ouvrir le module sans raison notée montre toujours le premier temps.

### A2. Les domaines et leurs suggestions

Six domaines, puis « Autre chose » (qui renvoie au champ libre). Pour chacun : le nom du domaine, la
ou les raisons **déjà dans la liste actuelle** (inchangées, partagées avec la consultation), puis les
**suggestions ajoutées** côté app — deux ou trois, à la première personne, concrètes, tournées vers
ce que l'on gagne et vers un futur proche (M8), **qui se modifient avant d'être gardées** (décision ;
M4). Une suggestion n'est pas un fait : c'est un exemple de raison. Aucune n'affirme ce que l'arrêt
apporte ; celles qui y touchent (souffle, goût) reprennent le fond des raisons déjà validées.

| Domaine | Déjà dans la liste | Suggestions ajoutées | Appui |
| --- | --- | --- | --- |
| « Ma santé, ma forme » | « Ma santé » · « Mon souffle / ma forme » | « Monter les escaliers sans m'arrêter » · « Marcher ou faire du sport plus longtemps » · « Prendre soin de moi » | M1, M2 (santé, domaine le plus cité, associé à la réussite) ; exemple de la décision et du prompt (« monter les escaliers ») ; M8 (gain, futur proche) ; aucune image de maladie (M17) |
| « Mes proches » | « Mes proches » | « Que mes proches ne respirent plus ma fumée » · « Donner un autre exemple à mes enfants » · « Rester avec les autres au lieu de sortir fumer » | M1 (remarque des proches) ; la première reprend le fond de B2-3, validé (« Cela protège aussi vos proches de la fumée », `premier-lancement.md` §B2) ; M17 (une piste choisie, jamais « pensez à vos enfants » imposé) — **arbitrage 2** |
| « Mon budget » | « Le budget » | « Avoir plus d'argent à la fin du mois » · « Mettre de côté pour un projet » | M1, M2 (coût, cité et associé à la réussite) ; aucun prix ni montant affiché |
| « Ma liberté » | « Ma liberté » | « Ne plus organiser mes journées autour de la cigarette » · « Ne plus dépendre de la cigarette » | M2 (motivations intrinsèques, maîtrise de soi) ; M3 (non étudié comme tel) |
| « Mon quotidien, l'image de moi » | « Le goût / l'odorat » | « Ne plus sentir le tabac, sur moi ou chez moi » · « Être fier(e) de moi » | M3 (odeur, image de soi : non étudiés, fréquence inconnue) ; M14 (fierté associée à moins de faux pas — corrélation) |
| « L'écologie » | — | « Ne plus jeter mes mégots dans la nature » · « Ne plus polluer l'air de mon logement » | Ajouté à la demande de Thibault (G1, 2026-12-15) ; aucune étude sur ce domaine (M3, non étudié) : suggestions de conception, à modifier comme les autres |
| « Autre chose » | — | — (ouvre le champ libre) | M6 |

**Écartées des suggestions** :

- *« Ne plus avoir honte de fumer »* : la honte est associée à davantage de faux pas (M14) ; une
  suggestion ne doit pas la réveiller.
- *Toute suggestion tournée vers la maladie ou la mort* (« Éviter un cancer », « Vivre plus
  longtemps ») : images de maladie et peur, à éviter (M14, M17 ; L3-tenir-ajouts §K, « aucune raison
  tournée vers la peur »).
- *« Mon bébé à venir », « Ma grossesse »* : la grossesse est un motif réel mais minoritaire dans
  l'ensemble (M1), et la stigmatisation y est documentée (OE-M §6 [42]). Une personne concernée l'écrit
  dans le champ libre ; l'app ne la propose pas à tous — **arbitrage 2**.
- *« Sur le conseil de mon médecin »* : déclenche des tentatives, pas davantage de réussite (M2) ; et
  c'est un déclencheur, non une raison à soi.
- *Un domaine « sport » ou « odeur » à part* : non étudiés (M3) ; rangés dans « Ma santé, ma forme »
  et « Mon quotidien, l'image de moi ».
- *Toute suggestion qui dirait ce que le tabac apporte* : R9.

### A3. Pour qui diminue, pour qui a arrêté

- **Diminuer** : les mêmes domaines et suggestions. Aucun texte ne dit que fumer moins apporte ce que
  la suggestion décrit (M15) : la suggestion est une raison de la personne, non une promesse de
  l'app. La question A dit « fumer moins **ou** arrêter » : la porte reste ouverte, sans pression.
- **J'ai arrêté** : la question change (A-question, « J'ai arrêté »), les domaines non. **Arbitrage 3**.

---

## B. Deuxième temps : préciser (« Avec vos mots »)

Un écran par raison retenue, chacun passable (M7 : l'adhésion était le problème du seul essai fait
seul). La raison retenue s'affiche en tête, telle quelle ; dessous, la question et un champ.

| Repère | Texte proposé | Appui |
| --- | --- | --- |
| B-titre | « Avec vos mots » | OE-M §6 (« avec vos mots ») |
| B-question | « Qu'est-ce que ça changerait pour vous, concrètement ? » | décision §1 (« ce que ça changerait concrètement pour elle ») ; M10 |
| B-aide (deux pistes sous la question) | « Dans quelle situation y pensez-vous : où, avec qui, à quel moment ? » · « Qu'est-ce que vous verriez, sentiriez ou feriez ? » | M10 (consignes du rapport, reprises presque mot pour mot ; non validées) |
| B-exemple | « Par exemple, « Le budget » peut devenir « Partir une semaine en vacances l'été prochain ». » | M8 (gain, futur proche) ; exemple choisi hors santé pour n'induire aucune image de maladie (M17) |
| B-champ | « Avec mes mots… » | sans source |
| B-facultatif | « Si vous le souhaitez. Vous pouvez aussi garder la raison telle quelle. » | OE-M §6 (« si vous le souhaitez ») |

Mots d'interface : « Suivant », « Passer » (sans source).

**Écartée** : la troisième question du rapport, « Dans combien de temps, à peu près ? » (M10). Elle
pousse vers une date que la personne ne connaît pas, et ce qu'on gagne « dans combien de temps »
touche aux délais de bénéfice, que ce document n'a pas sourcés. Le futur proche est suggéré par
l'exemple (« l'été prochain »), sans être demandé. **Arbitrage 4.**

**Ce que fait l'app de la précision** (proposition pour S5) : elle est gardée **à côté** de la raison,
pas à sa place ; la carte montre la précision quand elle existe, sinon la raison (§D). Une raison
décochée puis recochée retrouve ce qu'on en avait écrit (choix rendu au cadrage du plan, index P17).

---

## C. Troisième temps : garder l'essentiel (« Le plus important »)

Un écran, montré seulement s'il y a au moins deux raisons ; avec une seule, elle est en tête d'office.

| Repère | Texte proposé | Appui |
| --- | --- | --- |
| C-titre | « Le plus important » | sans source (intertitre) |
| C-consigne | « Lesquelles comptent le plus pour vous aujourd'hui ? Elles viendront en tête de la carte. Les autres restent dessous. » | M11 (en choisir de 1 à 3, sans classer les autres, qui restent accessibles) ; « aujourd'hui » : les raisons peuvent changer, l'écran se rouvre |
| C-nombre (sous la consigne) | « Une, deux ou trois. » | M11 — **arbitrage 5** (nombre à confirmer sur maquette ; la consigne au-dessus ne dit aucun nombre et reste juste s'il change) |
| C-au-plus | « Trois au plus : retirez-en une pour en choisir une autre. » | sans source (accusé quand on en touche une quatrième ; suit le nombre retenu) |
| C-fin (bouton) | « Voir ma carte » | sans source |

Aucun classement de 1 à n, aucune note, aucun compte (R9 ; M11 : sans classer les autres).

---

## D. La carte « Mes raisons »

Ce que la personne relit, en entier, au moment de l'envie (où elle se tient : décision S4). En tête,
les raisons mises en avant ; dessous, les autres, plus petites. Chaque raison s'écrit **dans les mots
de la personne** : sa précision si elle en a écrit une, sinon la raison telle quelle (M13 ; §K de
L3-tenir-ajouts : aucune raison reformulée).

| Repère | Texte proposé | Appui |
| --- | --- | --- |
| D-titre | « Mes raisons » | titre du bloc actuel (`MesMotivations.tsx`), déjà validé en L3 §K |
| D-ligne (facultative, sous le titre) | « Ce qui compte pour moi, avec mes mots. » | OE-M §6 (« avec vos mots ») ; sans fait de santé — **arbitrage 6** |
| D-modifier (lien) | « Modifier » | sans source ; ouvre l'écran actuel (décision §1) |
| D-vide | aucune carte ; la ligne existante « Noter mes raisons » | L3-tenir-ajouts §K (aucun slogan ne remplace une raison absente) |

**Écartés de la carte** :

- *« Avoir fumé ne veut pas dire que mes raisons ne comptent plus »* (M17, formulation à privilégier,
  mise à la première personne) : juste et utile **après** une cigarette, déplacée au moment d'une
  envie, où elle évoque la cigarette avant qu'elle n'arrive. Gardée en réserve pour un écran d'après
  coup (hors de ce plan) — **arbitrage 6**.
- *Une photo* : non étudiée (M13), et une image se garde mal sur un appareil qu'on prête.
- *Une seule raison qui tourne* : c'est l'état actuel ; la décision demande la carte en entier (M12 :
  aucune donnée pour l'un ou l'autre).
- *Toute phrase d'effet* (« Vos raisons vous aideront à tenir ») : M17, décision.

---

## E. Présenter le module

Le module ne dit rien de son propre effet (règle nocebo) ; il oriente vers ce qui a fait ses preuves,
par une phrase **déjà validée**.

| Repère | Texte proposé | Où | Appui |
| --- | --- | --- | --- |
| E-intro | « Un moment pour mettre en mots ce qui compte pour vous, et le garder sous la main. Chaque écran peut se passer. » | en tête du premier écran, sous le titre « Mes motivations » | M18, reformulée sans « vous aide » ni constat d'effet ; « sous la main » : OE-M §6 ; « chaque écran peut se passer » : décision (« Règles à tenir ») |
| E-aides | « Ce qui a fait ses preuves pour arrêter, ce sont les substituts nicotiniques et l'accompagnement par un professionnel. » | sous la carte, au premier affichage après le parcours | **P3, texte validé** (`premier-lancement.md` §A, G1 du 2026-12-13), recopié mot pour mot ; OE-M ouverture (le module doit renvoyer vers les aides efficaces [11-13]) — **arbitrage 8** |

L'introduction ne compte pas les écrans : le temps B en a un par raison, et le temps C est sauté
quand il n'y a qu'une raison.

**Écartée** : la présentation du rapport (M18), pour « Son effet sur l'arrêt n'a pas été démontré »
(nocebo), « vous aide » et « traitements » (premier-lancement §0).

---

## F. Premiers pas

Deux pas s'ajoutent aux trois de chaque objectif (`premier-lancement.md` §B) : « Écrire mes raisons »
(trois objectifs) et « Répondre à ce qui m'inquiète » (« je prépare » et « je diminue » ; pas pour
« J'ai arrêté », décision §3). Même forme qu'un pas validé : un **titre** à la première personne, un
**texte** d'une à deux phrases, un **écran cible**, une **source**. S7 les reporte mot pour mot dans
`premier-lancement.md` §B, que `premiersPas.test.ts` lit.

### F1. « Mes motivations »

| Objectif | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| Je prépare un arrêt | « Écrire mes raisons » | « Pourquoi arrêter, pour vous ? Quelques mots suffisent, les vôtres : vous pourrez les relire au moment d'une envie. » | « Mes motivations », parcours guidé (S5) | M4, M13 (ses propres mots) ; M5 (peu suffit) ; décision §1 (la carte relue à l'envie) — sans promesse d'effet |
| Je diminue | « Écrire mes raisons » | « Pourquoi fumer moins, ou arrêter un jour, pour vous ? Avec vos mots : vous pourrez les relire au moment d'une envie. » | idem | M15 (raisons de réduire acceptées, porte ouverte sans pression) ; M13 |
| J'ai arrêté | « Écrire mes raisons » | « Ce qui a compté pour arrêter, et ce que vous y gagnez depuis, avec vos mots. Vous pourrez les relire au moment d'une envie. » | idem | M16 (« ce que j'ai gagné depuis », plausible, non démontré) ; M13 — **arbitrage 3** |

### F2. « Je dépasse mes craintes » (« je prépare » et « je diminue » seulement)

| Objectif | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| Je prépare un arrêt | « Répondre à ce qui m'inquiète » | « Beaucoup de personnes ont des craintes avant d'arrêter. Cochez celles qui vous parlent ou écrivez la vôtre : pour chacune, ce qu'on sait et ce qui aide. » | « Je dépasse mes craintes » (S6) | OE-C ouverture et §1 [1] (craintes fréquentes chez les fumeurs qui envisagent d'arrêter, France, cohorte FOCUS ; chiffres non affichables) ; OE-C « Formulations à recommander » (consigne qui normalise) ; décision §2 (cocher ou écrire ; ce qu'on sait, ce qui aide) |
| Je diminue | « Répondre à ce qui m'inquiète » | « Fumer moins, ou penser à arrêter, peut inquiéter. Cochez ce qui vous parle ou écrivez-le : pour chaque crainte, ce qu'on sait et ce qui aide. » | idem | idem ; sans fréquence affirmée (FOCUS porte sur qui envisage d'arrêter, pas sur qui diminue) |

Le titre dit « ce qui m'inquiète » et non « mes craintes » pour ne pas répéter le nom du module, qui
s'affiche juste dessous (« Je dépasse mes craintes › ») ; il ne nomme aucune crainte, et surtout pas
l'échec. **Arbitrage 7.** Le texte ne liste aucune crainte : la liste arrêtée est celle de
`docs/patient/craintes.md` (S2), relue à la même G1 ; le pas reste juste quelle qu'elle soit. Il ne
promet pas que la crainte passera (OE-C, « Formulations à éviter » : pas de promesse).

### F3. Les phrases d'entrée, réécrites

« Trois premiers pas… » et « Trois repères… » deviennent faux. La forme proposée **ne dit aucun
nombre** et reste juste à quatre comme à cinq pas (le nombre se tranche sur maquette, S4) ; les
variantes chiffrées suivent, si tu préfères un nombre.

| Objectif | Entrée actuelle (validée) | Entrée proposée (sans nombre) | Variante chiffrée |
| --- | --- | --- | --- |
| Je prépare un arrêt | « Trois premiers pas pour préparer votre arrêt, à faire à votre rythme. » | « Quelques premiers pas pour préparer votre arrêt, à faire à votre rythme. » | « Cinq premiers pas pour préparer votre arrêt, à faire à votre rythme. » |
| Je diminue | « Trois premiers pas pour fumer moins. Commencez par celui que vous vous sentez capable de réussir. » | « Quelques premiers pas pour fumer moins. Commencez par celui que vous vous sentez capable de réussir. » | « Cinq premiers pas pour fumer moins. Commencez par celui que vous vous sentez capable de réussir. » |
| J'ai arrêté | « Trois repères pour tenir, surtout dans les premières semaines. » | « Quelques repères pour tenir, surtout dans les premières semaines. » | « Quatre repères pour tenir, surtout dans les premières semaines. » |

Sources des entrées : inchangées (`premier-lancement.md` §B1 à §B3) ; seul le nombre change. **Arbitrage
9.**

### F4. Le rang des nouveaux pas

Proposition : **après les trois pas validés**, dans cet ordre — « Écrire mes raisons », puis
« Répondre à ce qui m'inquiète ». Les trois premiers gardent leur ordre et leurs numéros (tranché n° 5
du 2026-12-13) ; ce qui a fait ses preuves (la date, les aides) reste en tête (`premier-lancement.md`
§B, « Pourquoi cet ordre »), et les deux modules, de preuve faible, viennent après. **Arbitrage 10**
(à trancher avec la maquette).

### F5. Crible des pas, mot par mot (test `premiersPas.test.ts` l. 113 et `controlerTexte`)

- **Interdits de L3, dans les titres et textes de « je prépare » et « je diminue »** : ni « bravo »,
  « rechute », « échec », « d'affilée », ni « risque », « santé », « poumon », « cœur », « traitement ».
  Vérifié sur les quatre titres et quatre textes de F1 et F2 (aucun des mots, ni dans un mot plus
  long). Le pas des craintes dit « craintes » et « ce qui m'inquiète », jamais l'échec.
- **« J'ai arrêté »** (F1) : ni « bravo », « rechute », « échec », « d'affilée ».
- **Entrées (F3)** : mêmes interdits, tenus (le test ne les lit pas ; `premier-lancement.md` §0 les
  vise).
- **`controlerTexte`** : aucune valeur en mg, aucun « % » ni « pour cent », aucun « RR », aucune
  marque, aucun seuil ; aucune tournure « votre / vos » suivie d'un mot de la liste (« vos mots »,
  « votre arrêt », « les vôtres » ne sont pas dans la liste) ; ni « vous aide à arrêter », ni « cette
  application vous aide », ni « supprime l'envie ». « Au moment d'une envie » : article indéfini, pas
  une tournure d'observation.
- **Aucun libellé de défi repris** (`registreDefis.ts`) : aucun défi ne porte sur les raisons ni les
  craintes.
- **Rien qui suppose un soignant à côté**, aucune promesse : « vous pourrez les relire » décrit ce
  que l'app permet, pas un effet.

Ce crible est fait à la main et par une relecture des motifs ; S7 le rejouera par le test, une fois
les textes reportés dans `premier-lancement.md`.

---

## G. Ce qui ne s'affiche pas

- Toute promesse : « vos raisons vous feront tenir », « vous aideront à tenir », « ce module vous aide
  à arrêter », « vous ne reprendrez pas » (décision ; M17).
- Tout constat d'absence d'effet dans l'app (« son effet n'a pas été démontré ») : règle nocebo (§0).
  La faiblesse se dit ici, pour toi.
- « Ce que le tabac m'apporte », tout plus et moins, tout compte (R9).
- Tout domaine présenté comme meilleur (M2), tout chiffre de fréquence ou d'association (M1, M2).
- Toute raison écrite par l'app à la place de la personne, hors des suggestions qu'elle choisit et
  peut modifier ; toute reformulation de ce qu'elle a écrit (L3-tenir-ajouts §K).
- Images de maladie, peur, honte ; « pensez à vos enfants » ; « il faut », « vous devez » (M14, M17).
- Pour qui diminue, toute phrase qui laisse entendre que fumer moins apporte les gains d'un arrêt
  (M15).
- Après une cigarette : « vos raisons n'étaient pas assez fortes », tout compteur (M17).
- Un délai de bénéfice (« dans trois mois, vous respirerez mieux ») : non sourcé ici.

---

## Arbitrages

1. **Le parcours remplace-t-il l'écran actuel à l'ouverture, pour qui a déjà noté des raisons ?**
   - (a) **Non** : qui a déjà des raisons arrive sur sa carte, avec « Modifier » et un lien « Repasser
     par les trois temps » ; qui n'en a pas arrive sur le parcours.
   - (b) Oui, toujours le parcours, raisons déjà notées cochées.
   - **Recommandation : (a).** Rien de ce qui est noté n'est redemandé (décision, « Données »).
     *Revers* : la personne qui avait coché « Ma santé » il y a un mois ne verra pas d'elle-même la
     question « Avec vos mots » ; le lien la rend possible, pas proposée. Ce choix touche la forme : à
     confirmer sur la maquette (S4).

2. **Les suggestions par domaine (§A2) : lesquelles gardes-tu ?** C'est le point le plus discutable :
   la preuve (M4, M6) conseille des pistes **sans formulations toutes faites**, la décision demande des
   **suggestions** modifiables.
   - (a) **Les suggestions du tableau**, modifiables, avec le champ libre en premier et le temps
     « Avec vos mots » juste après, qui ramène aux mots de la personne.
   - (b) Les **domaines seuls**, sans suggestion : un domaine ouvert donne le champ libre, avec le nom
     du domaine en tête (« Mes proches : … »).
   - (c) (a), mais **sans les suggestions qui touchent aux enfants** (« Donner un autre exemple à mes
     enfants ») : la plus proche de « pensez à vos enfants », à éviter s'il est imposé (M17).
   - **Recommandation : (a).** C'est la décision, et le temps B corrige le risque d'emprunt que (b)
     évite. *Revers* : des raisons cochées « parce qu'elles étaient là » (M4, risque plausible non
     mesuré) ; trois suggestions sur treize écrites par moi, sans source de fréquence (domaines
     « liberté » et « quotidien », M3). Dis-moi aussi si « Mon bébé à venir » doit être proposé
     (écarté au §A2).

3. **Adapter le parcours à « J'ai arrêté »** (« ce que j'ai gagné depuis », M16) ?
   - (a) **Oui, la question du premier temps (A) et le texte du pas (F1) changent** ; domaines et
     suggestions identiques.
   - (b) Non, mêmes textes pour tous.
   - **Recommandation : (a).** *Revers* : adaptation plausible, non démontrée ; elle suppose que la
     personne a déjà gagné quelque chose, ce qui peut sonner faux dans les tout premiers jours.

4. **La question « Dans combien de temps, à peu près ? »** (M10), écartée au §B ?
   - (a) **Écartée** ; le futur proche n'est suggéré que par l'exemple.
   - (b) Ajoutée en troisième piste sous la question.
   - **Recommandation : (a).** *Revers* : on perd l'appui le plus net du rapport sur la proximité dans
     le temps (M8), au profit d'un écran plus court.

5. **Combien de raisons en tête de la carte ?** (M11, décision : « trois au départ »)
   - (a) **Une à trois**, au choix de la personne.
   - (b) Exactement trois (ou moins si elle en a moins).
   - (c) Une seule.
   - **Recommandation : (a)**, à confirmer sur maquette (S4). *Revers* : aucune donnée pour l'un ou
     l'autre ; (a) laisse le choix mais demande une décision de plus. Si le nombre change, seules
     C-nombre et C-au-plus changent.

6. **La ligne d'accompagnement de la carte** (§D) ?
   - (a) **« Ce qui compte pour moi, avec mes mots. »**
   - (b) Aucune ligne : le titre suffit.
   - (c) « Avoir fumé ne veut pas dire que mes raisons ne comptent plus. » (M17)
   - **Recommandation : (a) ou (b)**, selon la place sur maquette ; (c) est écartée de la carte
     (déplacée au moment d'une envie). *Revers* de (a) : une ligne de plus sur une carte voulue lisible
     d'un coup d'œil.

7. **Le titre du pas des craintes** (F2) ?
   - (a) **« Répondre à ce qui m'inquiète »**.
   - (b) « Dépasser mes craintes » (répète le nom du module, affiché juste dessous).
   - (c) « Ce qui m'inquiète dans l'arrêt ».
   - **Recommandation : (a).** *Revers* : « répondre » promet un peu plus que « regarder » ; la
     réponse vient de l'app (ce qu'on sait, ce qui aide) et de la personne (« ce que je ferai »).

8. **Où dire ce qui a fait ses preuves** (E-aides, P3 recopiée) ?
   - (a) **Sous la carte, au premier affichage après le parcours.**
   - (b) En bas du premier écran, sous l'introduction.
   - (c) Nulle part dans ce module (la présentation de l'app le dit déjà, écran 5).
   - (d) La présentation du rapport, avec « Son effet sur l'arrêt n'a pas été démontré » (M18).
   - **Recommandation : (a).** Le rapport demande que le module renvoie aux aides efficaces ; la
     règle nocebo écarte (d). *Revers* : la phrase ne se lit qu'une fois, en fin de parcours ; (b) la
     montrerait à chaque ouverture.

9. **Les phrases d'entrée** (F3) : sans nombre (« Quelques… »), ou chiffrées ?
   - (a) **Sans nombre** : justes quel que soit le choix sur maquette, et si un pas s'ajoute un jour.
   - (b) Chiffrées (« Cinq », « Quatre »), une fois le nombre tranché.
   - **Recommandation : (a).** *Revers* : « quelques » pour cinq pas sonne un peu vague ; la carte les
     numérote de toute façon.

10. **Le rang des deux nouveaux pas** (F4) ?
    - (a) **Après les trois validés** : raisons (4e), craintes (5e).
    - (b) Les craintes juste avant « Repérer mes moments difficiles » (pour « je prépare ») : la
      preuve la plus proche du module des craintes est « obstacle puis plan si… alors… » (OE-C
      ouverture [2-3]), et ce pas ouvre justement les plans si… alors….
    - (c) Les raisons en premier, avant la date.
    - **Recommandation : (a)**, à confirmer sur maquette avec la question « quatre ou cinq pas
      restent-ils lisibles ? ». *Revers* : en dernier, les deux modules sont moins vus ; (b) défait
      l'ordre tranché le 2026-12-13 (n° 5), (c) met en tête ce qui a la preuve la plus faible.

## Ce que tu rends à cet arrêt

1. **Les textes, validés mot pour mot ou corrigés** : §A1, §A2 (domaines et suggestions), §B, §C, §D,
   §E, et les **deux pas** de F1 et F2 avec les **trois entrées** de F3.
2. **Une réponse à chacun des dix arbitrages** ; les n° 1, 5, 6, 9 et 10 peuvent attendre la maquette
   (S4), les autres non (ils changent les textes que S4 dessine).
3. **Le constat de preuve** (« Ce qui affaiblit la preuve ») : à confirmer en clinicien, en
   particulier que la limite ne se dit **pas** dans l'app (règle nocebo) mais par P3 (§E).

S4 dessine sur les textes tels qu'ils sont à ta réponse ; S5 et S7 ne recopient que ce qui est validé.
