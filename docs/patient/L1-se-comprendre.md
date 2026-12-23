# L1 « Se comprendre » — doc d'autorité (app patient sevrage)

> **Statut : brouillon soumis à la gate G1 (relecture clinique de Thibault). Aucun code, aucun plan
> avant validation.** Rédigé le 2026-12-09 à partir de trois rapports OpenEvidence bruts, non retouchés.
> **Mise à jour du 2026-12-09 (soir)** : Thibault a rendu ses arbitrages sur la première version (voir §G) ;
> les textes d'origine des items et les barèmes ont été retrouvés en ligne et sont versés dans
> `docs/patient/L1-banque-items.md`. Les arbitrages et les sources primaires prennent le pas sur les
> rapports OpenEvidence quand ils divergent (écarts signalés in situ).
> Rapports :
> - `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L1-q1.md` (**Q1** — CDS, écran A)
> - `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L1-q2.md` (**Q2** — Horn et Q-MAT, écrans B et C)
> - `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L1-q3.md` (**Q3** — profil, motivations, reprise partielle, écrans D, E, F)
>
> Cadrage des écrans A à F : `docs/evidence-tabac/2026-12-09-prompt-openevidence-app-patient-L1.md`.
> Décision de départ : `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`
> (point ouvert n° 1 et ses précisions). Droits : `docs/patient/droits-questionnaires.md`.
>
> Convention de citation : « Q1 §2 [3] » = rapport Q1, section 2, référence n° 3 **de ce rapport**
> (les numérotations de références diffèrent d'un rapport à l'autre). Les rapports sont des **sources
> probantes brutes** ; ce document en tire des propositions de conception. Ce qui est de ma plume (non
> sourcé) est marqué **[proposition]**.

## 0 bis. Les résultats se disent en mots (décision du 2026-12-22)

`docs/decisions/2026-12-22-app-patient-corrections-audit.md`, « Textes », point 17. **Cette section
remplace** ce que §0 (n° 3 et 4), §A, §B, §D, §F et §G disent de l'affichage des scores et du libellé de
l'item 0–100 ; le reste du document tient.

- **Plus aucun score à l'écran**, même quand la personne a passé le questionnaire en entier. Le score du
  CDS-12 et les six sous-scores du Horn restent calculables à partir des réponses gardées sur l'appareil ;
  le format de ces réponses n'a pas changé.
- **CDS-12 : « Ce qui pèse le plus pour vous »** — les réponses aux points les plus hauts après recodage,
  trois au plus, les ex æquo départagés par l'ordre du questionnaire. Une réponse qui va contre la phrase
  (« Plutôt pas d'accord », « Plutôt facile »…) n'est jamais citée : la liste peut donc être plus courte.
- **Horn : « Ce que la cigarette vous apporte surtout »** — les deux dimensions au sous-score le plus haut,
  en mots, sans leur intitulé d'origine, sans « sur 15 » ni repère de brochure (« plus de 10 »). Une
  dimension répondue « Jamais » partout n'est pas citée. « Pas une prédiction » et « situations à
  explorer » restent. À l'écran, « Questionnaire de Horn » remplace « Test de Horn ».
- **Rien ne se détache** (toutes les réponses égales) : une phrase neutre, pas de liste arbitraire.
- **Conditions de validité du CDS non remplies** : pas de résultat du tout, comme avant.
- **« Mon profil »** rappelle ces mêmes mots sous un questionnaire déjà passé.
- **Délai avant la première cigarette** : dit comme le repère le plus parlant, sous la question (§2).
- **Question 0–100** : réécrite, curseur sans valeur posée d'avance (`L1-banque-items.md` §1).

Les formulations vivent dans `src/patient/tests/moteur.ts` (`EN_MOTS_CDS`, `EN_MOTS_HORN`), tirées du
libellé de chaque question ; elles sont **neuves et non relues** (`docs/patient/VALIDATION.md`, bloc P22/S4).

## 0. Contraintes de conception arrêtées (non rediscutées ici)

1. Les questions des tests sont **réparties dans l'app** ET un test peut être **passé en entier** dans
   une section dédiée. Les deux voies alimentent **le même moteur** : une réponse par item, d'où
   qu'elle vienne.
2. Le **profil et les suggestions se fondent sur les réponses, jamais sur le score**.
3. Le **score global n'est affiché que si la personne a choisi de faire le test sous sa forme de test**.
4. Les questions issues d'un test **gardent leur formulation d'origine** (voir §F : c'est aussi ce que
   dit la littérature, Q3 §6c [40]).
5. **Fagerström abandonné** ; **balance décisionnelle toujours écartée (R9)** ; **aucun conseil de dose**.
6. Tests retenus : **CDS, Horn, Q-MAT**. Importance/confiance 0–10 et leurs relances : acquis du
   module 7 (validé le 2026-07-08), non redemandés.

## 1. Ce qui bloque ou affaiblit, à lire avant tout le reste

À signaler plutôt qu'à lisser :

| # | Constat | Conséquence pour L1 |
| --- | --- | --- |
| 1 | ~~Barème de recodage du CDS « de mémoire » (Q1 §1).~~ **Levé le 2026-12-09** : vérifié sur Etter 2003, Table 5 (version française). Le recodage d'OpenEvidence est **exact** ; la composition du CDS-5 (items 1 à 5) est **exacte** ; ses libellés d'items sont **approximatifs** (« assez facile » au lieu de « plutôt facile »). | Le texte et le recodage de `docs/patient/L1-banque-items.md` §1 font foi. |
| 2 | ~~Formulations d'origine absentes des rapports.~~ **Levé** : textes versés dans `docs/patient/L1-banque-items.md` (CDS-12 : Etter 2003 ; Horn : annexe HAS 2014 / Tabac Info Service ; Q-MAT : document SPLF 2023). | **Reste** : relecture visuelle des PDF avant codage ; texte intégral de l'article Q-MAT de 2004 non obtenu (§C). |
| 3 | **Q-MAT : bornes.** Le jeu **≤ 6 / 7–13 / > 13** est celui du document émis par le groupe d'auteurs (SPLF) ; un autre jeu (< 6 / 7–12 / > 12) apparaît dans une étude marocaine. **Non tranchable sur le texte de 2004** (résumé seul consulté, sans bornes). Le document SPLF dit lui-même que ces bornes viennent « de la seule expérience des experts » et que la valeur prédictive est « en cours d'étude ». | Aucune borne Q-MAT n'est affichée ni utilisée (décision G1 n° 5). Voir §C. |
| 4 | **Horn français à 18 items : aucune validation psychométrique publiée trouvée** (Q2 §1) ; la version circulant en France est un texte INPES / Tabac Info Service (annexe HAS 2014), sans traducteur ni validation identifiés. La version française validée est la MRSS (Berlin 2003), autre outil, population lourdement dépendante. | Horn présenté comme aide à la réflexion uniquement (§B). |
| 5 | **Aucun essai n'a isolé l'effet d'un score restitué au patient** ni comparé des formulations de restitution (Q3 §1, §2). | Les consignes de formulation (§D) sont des principes de communication, pas des résultats d'essai. |
| 6 | **Q3 est le rapport le plus dense (7 sous-questions)** : sa ligne « Profil de Horn » du tableau d'ouverture n'a pas de référence (colonne vide). | Le contenu sur le Horn repose sur Q2, pas sur Q3. |

## 2. Moteur commun (écran F — reprise partielle)

Source : Q3 §6. **[proposition]** pour la structure ; les faits sont sourcés.

### Faits sourcés

- **Un score validé n'existe que si tous les items sont posés dans leur formulation d'origine** (décision
  du 2026-12-09, corroborée par Q3 §6c : ISPOR classe toute modification du libellé d'un item ou de ses
  réponses comme « substantielle », exigeant une nouvelle évaluation psychométrique [Q3 réf. 40]).
- **Les seuils d'un score total ne s'appliquent pas à une somme partielle** (Q3 §6d).
- **Items espacés dans le temps : aucune donnée.** Additionner des items recueillis alors que la
  consommation change « donne un score sans validité » (Q3 §6b). C'est le point qui justifie que le
  score ne soit calculé que sur un passage d'un seul tenant.
- **Papier → écran** : équivalence globale quand la migration est fidèle (corrélation poolée ≈ 0,88–0,90).
  **Curseur à la place de cases** : invariance selon certaines études, écarts selon d'autres ; les seuils
  d'un score catégoriel ne se transposent pas à un curseur continu, **sauf l'item 0–100 du CDS, déjà
  continu** (Q3 §6b [42-44]). Ordre des items : effets possibles, généralement faibles (Q3 §6b [45-46]).
- **Gestion des items manquants** : aucune règle publiée pour le Fagerström, et les gros fumeurs sautent
  davantage d'items (Q3 §6d). Pour le CDS, **non documenté** dans les rapports.

### Valeur propre des items isolés (ce que la reprise partielle autorise à tirer d'une seule réponse)

| Item | Valeur démontrée | Source |
| --- | --- | --- |
| Délai de la première cigarette | **Meilleur indicateur isolé** ; porte une grande part de la validité prédictive du Fagerström ; seul indicateur de dépendance à prédire l'abstinence sous traitement dans une étude | Q3 §6a [9-10][12] |
| Cigarettes par jour | Indicateur plus faible ; peu pertinent quand la consommation baisse | Q3 §6a [12] |
| Dépendance perçue 0–100 (item 1 du CDS) | **Prédiction contradictoire** (ITC : dépendance perçue forte → moins de tentatives et de réussites ; Etter : CDS plus élevé → arrêt un peu mieux prédit). À restituer comme miroir, sans interprétation | Q3 §6a [5][17][37] ; Q1 §3 |
| Intention à 4 semaines / 6 mois (items du Q-MAT) | **Aucune validation propre publiée.** Des mesures analogues (MTSS, AUC 0,67, en anglais) prédisent les tentatives, pas la réussite chez ceux qui demandent de l'aide | Q3 §6a [18][38-39] ; Q2 §6 |

### Structure du moteur **[proposition]**

- Une **banque d'items** : identifiant stable, test d'origine, texte d'origine, mode de réponse d'origine,
  dimension(s) de restitution.
- Une **réponse par item** avec date ; refaire un item remplace ou ajoute une mesure (choix technique de
  L1, pas médical).
- Un **mode « passer le test en entier »** : suite complète des items d'un test, **dans l'ordre et les
  modalités d'origine**, en une session. **Seul ce mode ouvre le calcul et l'affichage d'un score.**
  Des réponses éparses, même complètes, n'en produisent jamais.
- Les **réponses éparses alimentent le profil** (contrainte 2). Une réponse issue du mode test les
  alimente de la même façon.
- **Arbitrages rendus (Thibault, 2026-12-09)** : (a) **pas de préremplissage** en mode test : le
  passage se fait d'un seul tenant, sur des réponses fraîches et datées. (b) **Item manquant en mode
  test : score non calculé**, sans imputation (aucune source ne permet d'en fixer une).

## A. Auto-test « ma dépendance » (CDS-12, CDS-5)

Source principale : Q1. Compléments : Q3 §1, §3, §5, §6.

### Ce que disent les sources

- **Le CDS est un indice continu, sans seuil validé** : aucune borne faible / modérée / forte publiée
  par les auteurs ; seulement des scores de référence (CDS-12 : 47,7 ± 10,2 consultants de tabacologie
  en France ; 44,4 ± 8,4 patients psychiatriques à Genève ; 43,3 ± 11,6 visiteurs d'un site francophone ;
  36,9 ± 12,3 population générale genevoise) (Q1 §2 [2]). **Les paliers affichés par certains sites sont
  des conventions dont l'origine n'est pas traçable** (Q1 §2 [9]).
- **Étendue** : CDS-12 de 12 à 60, CDS-5 de 5 à 25, chaque item de 1 à 5 (Q1 §1 — **recodage vérifié**
  sur Etter 2003, Table 5 : voir `L1-banque-items.md` §1).
- **Prédiction de l'arrêt : nulle ou paradoxale**, ≤ 2 % de la variance de l'abstinence à 31 jours pour
  toutes les échelles testées (Q1 §3 [3-4]). **Un score élevé ne doit jamais être présenté comme un
  pronostic d'échec.**
- **Le CDS ne mesure pas la tolérance** (écart volontaire avec DSM/CIM) : ce n'est pas un équivalent
  diagnostique (Q1 §5).
- **Version française = version d'origine** (développé en français, en ligne, Genève ; 3 009 fumeurs), pas
  une traduction de l'anglais. **Données françaises** : 370 consultants de tabacologie (alpha > 0,87,
  unidimensionnel). **Pas d'échantillon représentatif de la population générale française** ; les
  échantillons en ligne sont des volontaires souvent motivés (Q1 §6 [1-2]).
- **CDS-5** : fidélité plus faible (alpha 0,77, « marginale » en trouble de l'usage de substances, 0,62
  chez la femme enceinte), perd les items de perte de contrôle, de temps consacré et de persistance malgré
  les risques (Q1 §4 [3][12-13]).
- **Paliers qui circulent : leur origine est maintenant retracée** (Q1 §2 disait ne pas pouvoir la retracer).
  Ce sont les paliers de **Stop-tabac.ch** (site d'Etter, © 2016), repris par le RESPADD et par Tabac Info
  Service pro : ≤ 24 « dépendance modérée » ; 25 à 44 « moyenne » ; ≥ 45 « forte ». **Ils ne figurent pas
  dans l'article de 2003**, qui ne donne aucun seuil et conclut que les scores de dépendance ne prédisent
  pas l'abstinence. C'est une convention d'un site, non une validation (`L1-banque-items.md` §1).
- **Aucune des recommandations demandées ne retient le CDS** : HAS 2014 s'appuie sur le Fagerström
  (6 items ou 2 items) ; aucune position de la SFT n'est documentée ; la guideline 2008 et l'USPSTF 2021
  n'imposent aucune mesure formelle ; l'ACC privilégie le HSI (Q1 §6 [5-7][17]).

### Recommandation d'origine (OpenEvidence) → ce que je retiens

| Recommandation OE (Q1) | Retenue ? |
| --- | --- |
| CDS-12 plutôt que CDS-5 pour un écran qui oriente vers des contenus (Q1 §4) | **Décidé (Thibault, 2026-12-09) : CDS-12 seul, pas de CDS-5.** |
| Retour qualitatif par dimension (craving, automatismes, perte de contrôle, ambivalence) : **oui** | **Oui.** La correspondance items → composantes vient d'Etter 2003, Table 3 (`L1-banque-items.md` §1) ; ses composantes sont celles du DSM-IV/CIM-10 (compulsion, sevrage, perte de contrôle, désir persistant, temps consacré, abandon d'activités, persistance malgré les dommages). Les libellés « craving / automatismes / ambivalence » d'OpenEvidence ne sont **pas** ceux de l'article ; à reformuler en G1 pour le patient. **Lecture de la Table 3 à confirmer visuellement.** |
| Score brut 12–60 avec phrase neutre (« plus le score est élevé, plus la cigarette tient de place ») : **possible** | **Décidé : score affiché en mode test seulement**, avec phrase neutre (« plus le score est élevé, plus la cigarette tient de place », relue et validée en G1). |
| Paliers faible / modérée / forte : seulement comme repères de conception, **sans le mot « dépendance »** ni prétention diagnostique | **Non affichés.** Ni les paliers de Stop-tabac.ch (≤ 24 / 25–44 / ≥ 45, convention de site non validée), ni d'autres. Un éventuel usage interne (ordonner des contenus) reposerait sur les réponses, pas sur le score (contrainte 2). |
| Comparaison à la population : **non** ; pronostic : **non** ; « dépendant / non dépendant » : **non** ; lien vers un dosage de substitut : **non** | **Oui, tous exclus.** |
| Évolution dans le temps : **possible avec prudence** (« tendance »), sans seuil de changement | **Reporté** : aucune différence minimale cliniquement importante n'est établie ; voir §D, refaire un test. |
| Message rassurant si score bas chez un fumeur occasionnel : **non** | **Oui, exclu** (Q1 §3 [6]). |

### Transpositions hasardeuses (Q1)

- **Fumeur occasionnel / non quotidien** : les items « cigarettes par jour » et « délai au réveil » sont mal
  adaptés ; aucune validation spécifique en France (Q1 §3).
- **Cigarette électronique** : versions adaptées existent mais **pas de validation psychométrique complète,
  ni de version française**. **Tabac à rouler** : aucune donnée. **Sous substitut nicotinique** : aucune
  validation ; la baisse de consommation peut baisser le score sans baisse réelle de dépendance (Q1 §5).
  **Décidé (Thibault, 2026-12-09)** : une question de **conditions de validité** avant le test
  (« fumez-vous des cigarettes manufacturées, tous les jours ? »), qui conduit, sinon, à restituer *sans
  score*. Sa formulation est de nous : elle n'est pas une formulation d'origine d'un test, elle est à
  rédiger et à relire en G1.
  > **Amendé le 2026-12-23** (`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 16). La
  > question devient « Fumez-vous des cigarettes, manufacturées ou roulées, tous les jours ? », et la phrase
  > « sans résultat » : « Ce questionnaire a été conçu pour les personnes qui fument chaque jour des
  > cigarettes. Ce n'est pas votre cas : il ne donne donc pas de résultat. » Calcul inchangé.
  > **Ce que l'étude dit** : Etter, 2003 recrutait des « fumeurs de cigarettes », sans condition vue sur le
  > type de cigarette. **Ce qu'elle ne dit pas** : aucune donnée propre aux cigarettes roulées n'est au dépôt
  > (Q1 §5, ci-dessus) ; rien ne dit que le questionnaire y a été validé, ni qu'il ne l'a pas été. Le
  > résultat n'affirme donc rien de particulier pour elles.
- **Usage clinique → auto-passation** : le CDS a été conçu pour l'auto-passation sur internet : **ce n'est
  pas ici une transposition hasardeuse** (Q1 synthèse).

### Chiffres utiles au calibrage, non affichables au patient

Scores de référence par échantillon, alpha de Cronbach, AUC (0,72 CDS-12 / 0,64 FTND face au MINI),
OR 1,20–1,34, part de variance ≤ 2 %. **Aucun n'est affiché.**

### Non trouvé par OpenEvidence

- Seuils d'interprétation validés : **aucun**.
- Différence minimale cliniquement importante : **aucune**.
- Validation française chez le fumeur occasionnel, en cigarette électronique, en tabac à rouler, sous
  substitut : **aucune**.
- Position de la SFT sur le CDS : **aucune publiée** (à dire comme tel : « non trouvée », pas « aucune »).

## B. Auto-test « pourquoi je fume » (test de Horn)

Source principale : Q2 §1 à §4. Compléments : Q3 (tableau d'ouverture, « Transpositions »).

### Ce que disent les sources

- **Dimensions** : Q2 §1 donne celles de la Reasons for Smoking Scale de Horn et Waingrow (23 items,
  6 facteurs : manipulation, plaisir, habitude, stimulation, tension/relaxation, dépendance). **La version
  française à 18 items qui circule (HAS 2014 / Tabac Info Service) a d'autres intitulés**, retrouvés en
  ligne : **Stimulation, Plaisir du geste, Relaxation, Anxiété-soutien, Besoin absolu, Habitude acquise**
  (`L1-banque-items.md` §2). Ce sont ceux de l'app.
- **Barème** : 18 items notés de 1 (jamais) à 5 (toujours), 3 items par dimension, sous-score de 3 à 15
  (**vérifié** sur l'annexe HAS). Convention relayée par la Fédération Addiction, LoireAdd et SRAE :
  « plus de 10 sur une ligne = une raison qui pousse à fumer, une base de travail pour dire où agir en
  priorité ». La borne « ≤ 7 = faible » donnée par OpenEvidence **n'a été retrouvée dans aucune source
  française**. **La borne 10 est une convention de brochure, sans dérivation empirique publiée** (Q2 §1).
- **Qualité psychométrique faible** : six facteurs instables (confirmatoire échoué chez des étudiants :
  RMSEA 0,123, CFI 0,793) ; fidélités de 0,615 à 0,912 (étudiants), 0,53 à 0,76 dans la MRSS française ;
  face à l'auto-observation de 164 fumeurs, seul le facteur « sédatif / réduction de la tension » est
  soutenu (Q2 §2 [1-2][8][10]).
- **Pas de validité prédictive** pour le Horn 18 items. Dans la MRSS française, seul le score
  habitude/automatisme prédit l'échec (OR 1,44) (Q2 §2 [9]).
- **Aucune preuve qu'adapter les stratégies d'arrêt au « type de fumeur » améliore l'arrêt.** Analogue le
  plus proche : l'adaptation au stade de changement n'est ni plus ni moins efficace (RR 1,00 counseling ;
  0,93 auto-assistance) (Q2 §3 [3][11]).
- Ce qui est solide : le counseling efficace inclut identification des situations à risque, stratégies
  d'adaptation (anticiper les déclencheurs, gérer le stress et l'humeur, modifier les routines) (Q2 §3 [12]).

### Recommandation d'origine (OE) → ce que je retiens

| Recommandation OE (Q2) | Retenue ? |
| --- | --- |
| « Aide à la réflexion » défendable **à condition** : pas de « type » attribué, **pas de chiffres affichés**, résultat formulé comme « situations à explorer » | **Partiellement suivi — écart assumé.** **Décidé (Thibault, 2026-12-09) : en mode test, les 6 sous-scores (3 à 15) sont affichés**, contre la recommandation d'OpenEvidence (Q2 §2, tableau : « Non — seuils de convention, structure instable »). Garde-fous que je propose de conserver : **jamais de « type de fumeur »**, mention « ce classement n'est pas une prédiction », formulation « situations à explorer » ; la borne de 10 de la brochure est **présentée comme repère de brochure**, non comme seuil ; **aucun sous-score hors mode test** (réponses éparses : par situation seulement). |
| Utiliser les réponses pour **ordonner** les outils, **jamais en masquer aucun** ; mention « ce classement n'est pas une prédiction » | **Oui.** Correspondances proposées par OE : tension élevée → gestion du stress ; manipulation → gestes de remplacement ; habitude → modification des routines. À valider en G1 comme pistes d'ordonnancement. |
| Ne pas afficher « habitude/dépendance élevée → moins de chances » (seul lien prédictif) ; préférer « un traitement aide » | **Oui.** |

### Transpositions hasardeuses (Q2)

- **Horn 18 items = version américaine de 1969 traduite, sans validation française publiée** ; les
  validations disponibles portent sur des populations cliniques ou étudiantes (Q2 §1, « Transpositions »).
- **MRSS française** (alternative validée en français) : validée chez 330 fumeurs candidats à un programme
  d'arrêt, ≥ 15 cigarettes/j, FTND moyen 6,2, en contexte clinique ; deux items ne saturent aucun facteur ;
  fidélité modeste (Q2 §4 [8-9]). **Non adoptée** : 21 items de plus, mauvaise transposabilité.
- **WISDM-68 / B-WISDM** : meilleure assise, **aucune validation française** (Q2 §4).

### Chiffres non affichables

RMSEA, CFI, alphas, OR 1,44, borne « faible ≤ 7 » (introuvable). **Affichables en mode test** : les six
sous-scores 3–15 (décision du 2026-12-09, ci-dessus).

### Non trouvé par OpenEvidence

- **Validation psychométrique du Horn français à 18 items : aucune.**
- **Essai randomisé d'appariement stratégie/profil : aucun.**
- Origine des bornes 11/7 : non retracée.

### Limite de la présente synthèse

Le **choix du Horn est déjà arrêté** par Thibault. Q2 montre que ce test est le moins étayé des trois.
**Ce n'est pas une raison de le retirer** (usage comme aide à la réflexion, défendable), mais c'est une
raison de ne lui faire porter **aucune** suggestion forte. **Nom** : « test de Horn » est **gardé dans la
section dédiée (mode test)** (décision du 2026-12-09) ; dans les écrans où les questions sont réparties,
elles sont posées sans nommer le test.

## C. Auto-test « ma motivation » (Q-MAT)

Source principale : Q2 §5 à §8. Compléments : Q3 §6a, §6d.

### Ce que disent les sources

- **Barème (« usuel », 0–20, 4 items)** : « fumerez-vous toujours dans 6 mois ? » 0 / 2 / 4 / 8 ; « envie
  d'arrêter ? » 0 à 3 ; « fumerez-vous toujours dans 4 semaines ? » 0 / 2 / 4 / 6 ; « pas content(e) de
  fumer ? » 0 à 3 (Q2 §5). **Barème vérifié exact** sur le document SPLF 2023 (`L1-banque-items.md` §3).
- **Bornes : lequel des deux jeux est celui de la publication ?** OpenEvidence ne pouvait pas le dire
  (article de 2004 non indexé). **Recherche en ligne du 2026-12-09** : le jeu **≤ 6 / 7–13 / > 13** est
  celui du **document émis par le groupe d'auteurs** (SPLF 2023, sous l'égide de Légeron et Lagrue), repris
  par une étude parisienne qui cite Aubin 2004 ; l'autre jeu (**< 6 / 7–12 / > 12**) apparaît dans une
  étude marocaine citant aussi Aubin 2004. (Le jeu « < 6 / 6–12 / > 12 » évoqué dans le cadrage n'a été
  retrouvé sous cette forme nulle part ; la variante trouvée est « 7–12 ».) **Réponse : le jeu SPLF est le
  plus probablement celui de la publication, mais non confirmé sur son texte** (le résumé de 2004, seul
  consulté, ne donne aucune borne). Le document SPLF précise lui-même que les bornes viennent de
  « la seule expérience des experts » et que la valeur prédictive est « en cours d'étude » : **ce ne
  sont pas des seuils étalonnés sur un critère externe**. **Conséquence : aucune borne n'est affichée ni
  utilisée.**
- **Ce que l'article de 2004 a validé** (résumé) : 261 fumeurs, 30 centres de tabacologie, corrélation de
  Spearman 0,75 avec la motivation jugée par l'investigateur (échelle visuelle analogique), sensibilité au
  changement faible mais significative (p = 0,04). Les quatre items ont été retenus parmi sept par
  régression multiple.
- **Valeur prédictive : non établie** depuis 2004 ; la seule validation récente est arabe (2026,
  197 étudiants tunisiens, alpha 0,84, test-retest 0,83, 2 facteurs), sans seuils ni prédiction (Q2 §5,
  §6 [19]). La motivation prédit les tentatives, **pas l'abstinence** (Q2 §6 [4-5]).
- **Restitution d'une motivation « insuffisante »** : **aucune étude** sur l'effet de l'affichage d'un score
  de motivation bas en auto-passation (découragement, réactance). Les principes convergent : ne pas
  restreindre l'aide aux fumeurs « prêts » ; 5 R pour le fumeur non prêt (Q2 §7 [3][6][20-21]).
- **HAS 2014 / SFT** : aucune position donnant un seuil ou une valeur pronostique au Q-MAT n'est
  documentée. **Ne pas écrire « recommandé par la HAS »** (Q2 §7).

### Recommandation d'origine (OE) → ce que je retiens

| Recommandation OE (Q2 §7-8, tableau) | Retenue ? |
| --- | --- |
| **Ne pas afficher de score ni d'étiquette** ; restituer les réponses elles-mêmes (« envie d'arrêter : un peu ») ; ouvrir l'accès à tous les contenus, avec des contenus 5 R pour qui ne se projette pas à court terme | **Décidé (Thibault, 2026-12-09) : score Q-MAT total jamais affiché, même en mode test** ; détail réponse par réponse, accès à tous les contenus. Écart assumé avec la lettre de la contrainte 3 (le score global n'est affiché que si la personne a choisi le test), justifié par : bornes non étalonnées, valeur pronostique absente, restitution à une personne seule. |
| Réponses Q-MAT item par item sans total : « possible » | **Oui**, c'est la forme proposée. |
| Curseurs importance/confiance sans palier, suivis de questions ouvertes, plus cohérents avec l'objectif éducatif que le Q-MAT | **Oui, déjà en place** (module 7). Le Q-MAT vient **en plus**, pas à la place. |

### Chiffres non affichables

Tout total, tout palier, tout AUC/OR de motivation.

### Non trouvé par OpenEvidence

Origine des bornes (§ ci-dessus) ; valeur prédictive ; effet de la restitution d'une motivation basse ;
validation française chez le fumeur tout-venant ; validation des items isolés (intention à 4 semaines et
à 6 mois).

## D. Page « mon profil » expliquée

Source principale : Q3 §1 à §3, §5, tableau d'ouverture. Compléments : Q1, Q2.

### Ce que dit la preuve sur le retour personnalisé

- **Face à l'absence d'intervention** : faible bénéfice (RR 1,34 imprimé personnalisé ; RR 1,15 internet
  interactif et personnalisé, certitude faible ; RR 1,69 en complément d'un soutien comportemental,
  certitude modérée). **Face à un contenu non personnalisé de même contact : pas de bénéfice démontré**
  (RR 1,07 imprimé, 1,10 internet, IC 0,99–1,22) (Q3 §1 [1-3]). La personnalisation est **confondue avec la
  quantité de contact**.
- **Applications** : pas de gain démontré face à un soutien de moindre intensité (RR 1,00, IC 0,66–1,52,
  Cochrane 2019) ; méta-analyses plus récentes plus favorables mais très hétérogènes ; guideline VA 2026 :
  certitude très faible. USPSTF 2015 : données mixtes pour les programmes informatiques et mobiles
  (Q3 §1 [4][20-22][24]).
- **Aucun essai n'a isolé l'effet propre d'un score restitué.** La HAS 2014 et la SFT ne fixent pas de
  règle de restitution pour l'auto-passation (Q3 §1).

→ **Ce que L1 peut donc honnêtement dire à Thibault** : le profil est un **choix de conception raisonnable**
(« orienter vers des contenus »), pas une intervention dont l'efficacité propre est démontrée. **Ne rien
promettre** dans l'app ou dans la communication sur un « effet du profil ».

### Formulation de la restitution (Q3 §2 — principes, pas résultats d'essai)

- **À faire** : attribuer la dépendance au **produit** (« la nicotine crée une dépendance ») plutôt qu'à la
  personne ; faire suivre tout constat de difficulté d'une **solution concrète** ; présenter une
  motivation basse comme **fréquente et évolutive** ; rappeler les bénéfices et qu'il n'est jamais trop
  tard.
- **À proscrire** : « vous êtes accro / très dépendant », « vous n'êtes pas motivé / pas prêt » ;
  pronostic chiffré ou implicite (« vos chances sont faibles ») ; message de peur sans moyen d'agir ;
  « vous devriez prendre X mg » ; vocabulaire diagnostique (« trouble », « addiction sévère »).
- **Sourcé** : langage soutenant l'autonomie (offrir des choix, suggérer plutôt qu'ordonner) ; stigmatisation
  réduisant l'intention de chercher un accompagnement (Q3 §2 [26-27]). **Non sourcé directement** : la
  liste des formulations à proscrire est une synthèse d'OE à partir de principes, **sans essai comparatif**.

### Ce qu'une dépendance élevée autorise à dire (Q3 §3)

Dit sans prescrire : les substituts nicotiniques et l'accompagnement augmentent les chances d'arrêt ; les
combiner fait mieux que chacun seul ; en France, TSN remboursés sur prescription (prescripteurs : médecin,
sage-femme, infirmier, kinésithérapeute, chirurgien-dentiste), pharmacien conseil ; Tabac info service.
**Point de conception d'OE, que je reprends** : le message « une aide peut vous être utile » **s'affiche
quel que soit le profil** ; le réserver aux scores élevés laisserait croire aux autres qu'ils n'en ont
pas besoin.

**Limite avec un conseil de dose** : toute traduction d'un palier en dosage, forme galénique ou
association (« patch 21 mg », « patch + gomme ») est un conseil de dose, **interdit**. Autorisé :
« parlez-en à un professionnel, qui adaptera le dosage à votre consommation ». **Renvoi systématique vers
un professionnel** en cas de grossesse, maladie cardiovasculaire récente, traitement psychiatrique.

> **À vérifier en G1** : la liste française des prescripteurs et du remboursement est une affirmation
> d'OE, **non sourcée dans le rapport** (aucune référence attachée à ces lignes). Je ne l'ai pas
> contrôlée ; à confronter à votre connaissance avant tout affichage.

### Ce qu'on peut montrer / ne pas montrer (arbitrage, tous écrans)

| Élément | Décision proposée | Origine |
| --- | --- | --- |
| Délai de la première cigarette | Oui, repère qualitatif (« votre corps réclame vite la nicotine le matin : envies fortes possibles, des aides les atténuent ») | Q3 tableau [9-12] |
| Cigarettes par jour | Oui, donnée de suivi | Q3 tableau [12] |
| Dépendance perçue 0–100 | Oui, comme miroir (« vous estimez… »), sans interprétation | Q3 tableau [5][17] |
| Score CDS-12 | **En mode test seulement**, avec phrase neutre, sans palier | contrainte 3 ; Q1 |
| Score Fagerström / HSI chiffré | Non (outil abandonné) | décision ; Q3 tableau |
| Horn : sous-scores | **En mode test seulement** (décision du 2026-12-09), jamais hors mode test | Q2 (écart assumé, §B) |
| Horn : « type de fumeur » | **Jamais** | Q2 |
| Q-MAT : total et palier | **Jamais**, même en mode test (décision du 2026-12-09, §C) | Q2 |
| Probabilité de réussite, comparaison à la population, « dépendant / non dépendant » | **Jamais** | Q1, Q2, Q3 |

### Suggestions fondées sur les réponses, jamais sur le score

**[proposition]** Le profil est une **liste d'observations tirées de réponses** (« vous fumez surtout quand
vous êtes tendu(e) », « votre première cigarette suit le réveil de peu ») reliées à des **outils et
contenus déjà existants**, **classés mais jamais masqués** (Q2 §3). La table réponse → contenu reste à
écrire ; ses seules correspondances sourcées sont celles du Horn (§B). Le reste relève de la relecture
clinique.

### Refaire un test / évolution dans le temps (Q3 §5)

- Sourcé : le CDS baisse chez ceux qui passent à une consommation occasionnelle (Q1 §3 [1]) ; chez les
  fumeurs initialement non prêts, l'allongement du délai de la première cigarette et la hausse de
  l'efficacité personnelle prédisaient une tentative d'arrêt (Q3 §5 [11]).
- **Aucun essai ne montre qu'afficher l'évolution d'un score améliore l'arrêt.** Aucune différence
  minimale cliniquement importante : **« votre score a baissé de X points » n'a pas de base** (Q1 §3).
- **Pendant l'abstinence**, les items « cigarettes par jour » et « délai » perdent leur sens ; mieux vaut
  suivre envies, symptômes de manque, confiance (Q3 §5).
- **Risque du faux pas** : une remontée de score peut nourrir l'effet de violation de l'abstinence.
  **Plausible, non étudié** (Q3 §5).
- **Décidé (Thibault, 2026-12-09)** pour L1 : **aucune courbe de score**, ni de dépendance ni de
  motivation ; refaire un test est possible, la nouvelle passation remplace l'ancienne dans le profil,
  sans comparaison affichée. Évolution à rouvrir en L3 (jalons) avec ses propres sources.

## E. Outil « mes motivations » (raisons, valeurs, importance/confiance)

Source principale : Q3 §4, §7. Compléments : Q2 §8. **Balance décisionnelle : écartée (R9).**

### Ce que dit la preuve

- **Importance/confiance 0–10** : acquis du module 7. Q2 §8 : leur intérêt tient à la **question qui
  suit** (« pourquoi pas 0 ? », « qu'est-ce qui ferait monter d'un point ? ») plus qu'au chiffre ; la
  confiance (auto-efficacité) prédit l'arrêt (OR 4,73 chez des étudiants ; capacité perçue à gérer stress
  et humeur sans fumer prédit l'abstinence à 12 mois en ligne d'aide) (Q2 §8 [23-24]). **Deux curseurs non
  chiffrés** suivis de questions ouvertes sont proposés par OE.
- **Affirmation des valeurs** (Q3 §4) : effet **faible mais reproductible** en général (Epton 2015 :
  d = 0,17 acceptation du message, 0,14 intention, 0,32 comportement ; Sweeney et Moyer : 0,26 et 0,27 ;
  **l'effet sur l'intention ne prédit pas l'effet sur le comportement**). **Tabac, en conditions
  réelles : aucun effet** (essai Seaman 2021, application, n = 7 899, ni l'induction ni les notifications
  n'ont modifié l'arrêt ; suivi très incomplet, 647 répondants à 1 mois ; pilote Smokefree TXT : 17
  personnes ont complété l'exercice) (Q3 §4 [32-33]).
  **Effets inverses documentés** : davantage de défense chez les fumeurs occasionnels et les personnes très
  orientées vers le présent (Q3 §4 [35-36]). **Aucun effet démontré à 6 mois.**
- **Forme la mieux étayée** : classer ses valeurs, puis écrire brièvement pourquoi la valeur choisie
  compte, **juste avant un message menaçant** ; le type d'induction ne modère pas l'effet. **L'exercice
  n'a de raison d'être que s'il précède un contenu sur les risques** (Q3 §4 [31]).
- **Entretien motivationnel auto-administré** : l'effet de l'EM **par un intervenant** est lui-même
  incertain (Cochrane 2019 : RR 1,24, IC 0,91–1,69, certitude faible ; USPSTF : preuves insuffisantes) ;
  **la transposition vers l'auto-administration n'est pas démontrée** ; les outils « inspirés » de l'EM
  sont plausibles mais **non validés isolément pour l'arrêt** (Q3 §7).

### Ce que j'en retiens (point 3 : **décidé** par Thibault le 2026-12-09 ; le reste = **[proposition]**)

1. **Honnêteté d'abord** : l'outil « mes motivations » est un **outil de réflexion à efficacité propre non
   démontrée**. Aucune formulation du type « prouvé pour vous aider à arrêter ».
2. **Importance/confiance** (déjà validés) : conserver tels quels.
3. **Valeurs** : exercice **facultatif**, placé **juste avant** un contenu sur les risques ou les
   bénéfices, **jamais seul et jamais en entrée** de l'app. **Écart à signaler** : le cadrage de L1 prévoit
   un outil « raisons, valeurs, importance/confiance » *autonome* ; la preuve dit que les valeurs n'ont
   d'intérêt qu'en amont d'un message sur le risque. **Décidé : l'exercice est lié à un contenu aval**
   (et facultatif), pas autonome.
4. **Fumeur occasionnel** : OE signale un risque de défense accrue ; **à prendre en compte dans la
   proposition de l'exercice** (ne pas le proposer d'office).
5. **Balance décisionnelle** : OE la cite dans les outils « inspirés » de l'EM (Q3 §7) ; **toujours
   écartée (R9)**, rien n'en est repris.

### Non trouvé par OpenEvidence

Effet de l'affirmation des valeurs sur l'**arrêt** à 6 mois ; efficacité de l'EM auto-administré isolé ;
validation d'importance/confiance comme outil autonome.

## F. Questions des tests réparties dans l'app (reprise partielle)

Voir §2 (moteur commun) pour les faits et la structure. Synthèse des **règles de conception** :

1. Un item posé hors mode test **garde son texte et son mode de réponse d'origine**. Aucune
   reformulation : même un « petit » changement de libellé est « substantiel » (Q3 §6c [40]).
2. **Aucun score, aucun palier, aucun total** à partir d'items éparpillés (Q3 §6d ; décision du
   2026-12-09). Repères **par réponse** seulement.
3. **Le curseur** n'est permis que là où l'item d'origine est déjà continu (**item 0–100 du CDS**) ; pour
   les autres, **conserver les cases** (Q3 §6b).
4. **Un sous-ensemble ne se présente jamais comme le test entier** : l'interface doit éviter toute phrase
   du type « votre niveau de dépendance est… » à partir de quelques items (Q3 §6d).
5. **Item par item**, ne tirer que ce que la littérature autorise (§2, tableau) : le délai de la première
   cigarette est le seul à porter un repère qualitatif solide ; l'intention à 4 semaines / 6 mois **ne
   porte aucune validité propre publiée**.
6. **Traduction ou adaptation d'un item = hors périmètre** (exige une adaptation transculturelle
   validée) ; **le CDS est le mieux placé** (développé en français) ; le Horn et le Q-MAT sont déjà en
   français mais **sans validation française complète** (§B, §C).

## G. Synthèse pour la gate G1

### Arbitrages rendus par Thibault le 2026-12-09

| # | Point | Décision |
| --- | --- | --- |
| 4 | Score CDS-12 | Affiché **en mode test seulement**, phrase neutre, **sans palier** |
| 5 | Score Q-MAT total | **Jamais affiché**, même en mode test ; réponses une à une |
| 6 | Sous-scores du Horn | **Affichés en mode test** (contre l'avis d'OpenEvidence ; garde-fous au §B) |
| 7 | CDS-5 | **Non proposé** ; CDS-12 seul |
| 8 | Conditions de validité avant le CDS | **Oui**, une question préalable ; sinon restitution sans score |
| 9 | Outil « valeurs » | **Facultatif, lié à un contenu aval**, non proposé d'office aux fumeurs occasionnels |
| 10 | Évolution dans le temps | **Aucune courbe** en L1 |
| 11 | Mode test | **Pas de préremplissage** ; item manquant = score non calculé |
| 12 | Nom « test de Horn » | **Gardé en mode test** ; pas nommé là où les questions sont réparties |
| 13 à 18 | Phrase neutre du CDS, correspondances Horn → outils, messages d'aide, message « une aide peut vous être utile », formulations à proscrire, correspondance items → composantes | **Validés tels que rédigés** |

### Arbitrages rendus au découpage du plan (Thibault, 2026-12-09)

- **Libellés du CDS-12** : reprise Stop-tabac.ch 2016, avec marques du féminin (`L1-banque-items.md` §1).
- **Questions réparties** : une carte sur **Aujourd'hui** (une question à la fois, passable) **et** des
  questions posées en contexte (raisons de fumer dans Mes outils, dépendance dans Comprendre, motivation
  dans « Mes motivations »).
- **Emplacements** : **Mon parcours** reçoit « Mon profil », qui donne accès aux tests entiers ;
  **Mes outils** reçoit « Mes motivations ».
- **Exercice des valeurs : reporté à L4**, devant le dossier sur les risques. L1 livre les raisons et
  les échelles importance/confiance.
- **Textes nouveaux** (restitutions, question de validité, intitulés) : rédigés dans les sessions,
  marqués `// à revalider (Thibault)`, relus à l'écran en fin de plan.

### Ce qui reste ouvert (aucun n'est bloquant pour le plan L1)

1. **Relecture visuelle des PDF et tableaux** avant codage : la Table 3 d'Etter (items → composantes) et
   l'annexe HAS du Horn ont été lues par extraction de texte ; la borne « > 10 » du Horn est tirée des
   reprises (Fédération Addiction, LoireAdd, SRAE), pas du texte HAS récupéré.
2. **Article Q-MAT de 2004** (*Alcoologie et Addictologie* 26 : 311-316) : texte intégral non obtenu ; le
   jeu de bornes de la publication reste « probablement SPLF », non confirmé. Sans incidence, aucune
   borne n'étant affichée.
3. ~~Libellés du CDS~~ : tranché, reprise Stop-tabac.ch 2016.
4. **Formulations nouvelles à rédiger** (non issues d'un test) : question de conditions de validité
   (§A), intitulés patient des composantes du CDS (§A), textes des restitutions (§D).
5. **Messages d'aide** (prescripteurs, remboursement) : validés par Thibault, mais restent **sans
   référence** dans le rapport Q3 ; à sourcer (HAS, Assurance maladie) avant affichage si possible.

### Choix de conception que je n'ai pas à faire

Aucun conseil de dose, aucune mention de Fagerström/HSI, balance décisionnelle exclue : respectés dans tout
le document.

### Qualité de la preuve, en une ligne par écran

| Écran | Solidité |
| --- | --- |
| A — CDS | Outil bien étudié, **barème et textes vérifiés sur la source (Etter 2003)** ; pas de seuil validé ; pas de valeur prédictive ; sourcé sur le contenu des items, pas sur l'effet |
| B — Horn | **Faible** (structure instable, pas de validation française, pas de prédiction) ; défendable comme aide à la réflexion seulement |
| C — Q-MAT | **Faible** (bornes d'experts non étalonnées, jeu de la publication non confirmé, pas de valeur prédictive) ; barème et textes vérifiés sur le document SPLF |
| D — Profil | Retour personnalisé : bénéfice **faible face à rien, nul à contact égal** ; formulation = principes de communication, sans essai |
| E — Motivations | Importance/confiance : acquis. Valeurs : **effet faible, nul en conditions réelles sur le tabac**. EM auto-administré : **non démontré** |
| F — Reprise partielle | Règles solides sur la **validité d'un score** (rien de calculable sur éparpillé) ; **aucune donnée** sur items espacés dans le temps |
