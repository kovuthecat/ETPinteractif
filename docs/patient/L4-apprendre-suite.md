# Comprendre, suite — doc d'autorité des trois dossiers neufs : prise de poids, vapoteuse, méthodes dites alternatives

> **Statut : à relire (G1).** Aucun texte de ce doc n'est validé. Rien ne part au code avant ta
> relecture clinique : S16 (premier dossier) et S17 (les deux autres) recopient ces mots, mot pour
> mot, une fois tes réponses intégrées.
>
> Rédigé le 2026-12-13 (plan P12, session S13). Étape 4 du circuit `recherche-preuve-etp` : la source
> brute est déposée (P12/S8), ce doc la cite.
>
> **Ce que tu as à rendre à cette relecture** :
> 1. l'exactitude et le ton de chaque écran (sections A, B, C) ;
> 2. **les douze questions de quiz, en propre** (même section que leur dossier) — en L4, les quiz
>    n'avaient pas reçu de réponse propre et sont restés « non relus » ;
> 3. une réponse à chacun des **dix arbitrages** numérotés en fin de doc.
>
> **Les trois dossiers, dans l'ordre de la liste de Comprendre** (proposé, arbitrage n° 2) : après les
> quatre dossiers existants, qui ne bougent pas —
> 5. **« Et le poids ? »** (A, huit écrans) ;
> 6. **« La vapoteuse pour arrêter »** (B, huit écrans) ;
> 7. **« Hypnose, acupuncture et autres »** (C, sept écrans).
> C'est l'ordre de ta décision du 2026-12-13 (`docs/patient/comprendre-enrichi.md`, « Sujets
> retenus »). Titres et vignettes : proposés, arbitrage n° 1.
>
> **Sources** :
> - **Rapports OpenEvidence** (bruts, non retouchés, posés le 2026-12-13, P12/S8) :
>   `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-comprendre-suite-q1.md` (« Q1 »,
>   prise de poids), `…-q2.md` (« Q2 », vapoteuse), `…-q3.md` (« Q3 », méthodes alternatives). Prompt
>   à côté : `…-prompt-openevidence-app-patient-comprendre-suite.md`. Trois requêtes sur trois
>   accordées, aucune incomplète.
> - **Sources publiques relevées au navigateur** (P12/S8) :
>   `docs/evidence-tabac/2026-12-13-sources-documentaires-comprendre-suite.md` (« S1-a », « S1-b »,
>   « S1-c », « S2-a », « S2-b », « S3-a » : pages de Tabac Info Service et de la HAS, lues le
>   2026-12-13).
> - **Sources françaises déjà relevées** : `docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md`
>   (« D1 » = recommandation HAS d'octobre 2014, le même document que le « D1 » de
>   `L4-apprendre.md` ; « D5 » = avis du HCSP du 26 novembre 2021 sur la cigarette électronique ;
>   « D6 » = page ameli « prise en charge des substituts », 4 décembre 2025 — tous trois ouverts et lus,
>   [O]) ; `docs/evidence-tabac/2026-12-12-sources-documentaires-L4.md` (« F17 », Q/R de Tabac Info
>   Service) ; `docs/evidence-tabac/2026-12-11-sources-documentaires-L3-ajouts.md` (« E26 », position
>   commune SPLF-SFT du 22 octobre 2020).
> - **Textes déjà validés, repris mot pour mot** : `docs/patient/L4-apprendre.md` (« L4 A3 », « L4 F2 »…,
>   texte validé en G1 le 2026-12-12) ; la phrase de renvoi `RENVOI_ARRET`
>   (`src/patient/objectif/textes.ts`, validée en L3, G1 n° 8).
>
> **Convention de citation** : « Q1 §5 [4] » = rapport Q1, section 5, référence n° 4 de ce rapport ;
> « Q1 synthèse » = paragraphe d'ouverture du rapport ; « Q1 messages » = son tableau final
> « Messages : formulations soutenues, à éviter, chiffres affichables » (Q2, Q3 : leurs tableaux de
> chiffres, « Q2 chiffres », « Q3 chiffres ») ; « D1 p. 39 (AE) » = HAS 2014, page 39, accord
> d'experts. **Les sources françaises priment sur les rapports quand elles divergent** (convention de
> L4) ; la seule divergence qui touche un écran (vapoteuse, B3) est posée en arbitrage (n° 4) au lieu
> d'être tranchée. Une phrase marquée **« preuve à compléter »** s'appuie sur un document français que
> le rapport résume mais qui n'a pas été relevé au navigateur : elle attend ce relevé avant d'être
> codée. **Aucune phrase d'écran n'est « sans source ».**
>
> Ce doc décide **les mots et leur découpage en écrans**. La forme est celle des quatre premiers
> dossiers, déjà arrêtée (`L4-apprendre.md`, « Forme arrêtée ») : elle ne se rouvre pas ici. Une idée
> d'illustration est une piste pour le dessin, dans le style retenu (aplats doux, animation lente en
> boucle, image fixe sous « réduire les animations »).

## En trois lignes

- **Ce que ça change pour toi** : Comprendre passera de quatre à sept dossiers ; la personne y
  trouvera ce que l'app ne disait nulle part — le poids à l'arrêt, la vapoteuse, l'hypnose et
  l'acupuncture —, chaque fois écran par écran puis en quatre questions.
- **Ce que tu verras en relisant** : 23 écrans et 12 questions, chaque phrase avec sa source en
  regard ; deux phrases marquées « preuve à compléter » (repères nationaux de nutrition, non relevés
  au navigateur) ; dix arbitrages, dont un qui compte plus que les autres : sur l'efficacité de la
  vapoteuse, les études récentes et les avis français ne disent pas la même chose (n° 4).
- **Ce que je ne fais pas** : aucun chiffre de risque, aucune dose ni marque, aucun mot « grossesse »
  à l'écran (le contrôle des dossiers le refuse, et c'est une catégorie de personne) ; ce qui relève
  d'un avis individuel renvoie à un professionnel et au lien de sécurité déjà en place.

## Ce qui manque, dit d'emblée

- **Les trois rapports existent et sont complets** (aucun code 1). Le relevé public existe pour les
  trois sujets, mais **réduit à Tabac Info Service** : Santé publique France n'a rien donné (S8 :
  « Rien relevé »), et le **texte intégral de la HAS 2014 n'a pas été rouvert en S8**. Pour la
  vapoteuse, il était déjà relevé en L2 (D1 p. 38-39, D5) ; pour le poids, seule sa page 33 l'est
  (D1, « une prise de poids » parmi ce qu'il faut rechercher après un faux pas) ; pour les méthodes
  alternatives, **rien de la HAS n'est relevé** — aucun écran ne lui attribue donc rien.
- **Aucune donnée ne porte sur une app utilisée seule**, pour aucun des trois sujets : tous les essais
  sur le poids, sur la vapoteuse et sur les méthodes alternatives ont été menés avec un soignant ou un
  praticien (Q1 synthèse ; Q2 « Transpositions » ; Q3 « Points transversaux »).
- **Aucune donnée pour « je diminue »** : les trois rapports ne portent que sur l'arrêt complet (Q1
  dernier paragraphe ; Q2 « Transpositions » ; Q3 « Points transversaux »).
- **Repères nationaux de nutrition** (Manger Bouger, 2019) : résumés par le rapport Q1 §7, non
  relevés au navigateur — d'où les deux « preuve à compléter » (A5, A6).
- **Société francophone de tabacologie** : aucune position sur le poids ni sur les méthodes
  alternatives (Q1 §7, Q3 §5) ; sur la vapoteuse, une seule ligne relevée (E26, 2020).

## 0. Règles communes, reprises de L4 sans les rediscuter

Les règles du §0 de `L4-apprendre.md` valent ici telles quelles ; celles qui jouent le plus :

- **Un dossier = 6 à 8 écrans** ; un écran = un titre de quelques mots et **au plus trois phrases**,
  un paragraphe par phrase. Le titre reprend les mots du texte, sans rien avancer qu'il ne dise.
- **Vouvoiement, ton sans peur ni culpabilité**, pas de jargon. Aucune durée donnée à une envie ;
  aucun chiffre de risque individuel ; ni dose, ni marque, ni pronostic, ni catégorie de personne.
- **Le quiz** : quatre questions, deux à quatre choix, une seule bonne réponse (✔ ici, jamais à
  l'écran avant le choix), **un retour pour chaque choix** (« Oui : … » / « Pas tout à fait : … »),
  sourcé comme un écran ; aucun mot d'examen, aucune note, aucun total ; des situations avec un prénom
  qui ne dit ni âge, ni métier, ni situation familiale.
- **Les sujets à avis individuel** (maladie, traitement, et ce que la fiche « grossesse » à venir
  traitera) : le dossier dit ce qui vaut pour tous, puis renvoie nettement, **sur le modèle de
  `RENVOI_ARRET`** — la même liste de professionnels (« un médecin, une sage-femme, un infirmier ou
  un pharmacien ») et le 39 89 —, et porte le **lien de sécurité** existant (cible `securite` : la
  section « Les limites » de « Bien utiliser mes substituts », qui liste déjà la grossesse,
  l'allaitement, le problème cardiaque récent, les médicaments dont l'élimination change à l'arrêt —
  insuline comprise — et les signes d'urgence). Les nommer à l'écran parlerait d'une catégorie de
  personne ; le lien les porte sans que le dossier les nomme (même choix qu'en L4, écran B7).
- **Les trois objectifs** : chaque écran dit s'il vaut pour « je prépare un arrêt », « je diminue »,
  « j'ai arrêté ». Ici, tous les écrans valent pour les trois : ils parlent de l'arrêt, que la
  personne qui diminue lit comme un arrêt à venir. La question d'un écran propre à « je diminue » est
  l'arbitrage n° 8.

**Contrôle fait à la main** (étape 3 du plan) : chaque phrase d'écran, chaque énoncé, chaque choix et
chaque retour ci-dessous a été passé au crible des `INTERDITS` de `src/content/tabac/controleTextes.ts`
et des `INTERDITS_L4` de `src/content/tabac/dossiers/controleDossiers.ts`. Points de vigilance tenus :
pas de « par jour » après « cigarettes » (seuil de consommation ; c'est ce qui a bloqué l'écran D6
de L4) — on reprend à la place la phrase validée de L4 F2, « il n'existe pas de petite dose sans risque
pour le cœur » ; pas de « un échec personnel » (étiquette) ; pas de « vous aider à arrêter »
(promesse de traitement) ; pas de « votre traitement », « vos envies » (tournure d'observation) ; pas
de « grossesse » ni « enceinte » ; aucun pourcentage (le « 16 % » de Tabac Info Service s'écrit
« environ une sur six ») ; aucune durée en « N à M jours, semaines ou mois » ; « 4 à 5 kilos » et
« 30 minutes » passent les motifs, mais ce sont des chiffres : arbitrage n° 3.

---

## A. Dossier 5 — « Et le poids ? »   (titre proposé, arbitrage n° 1)

Vignette proposée : une assiette et une chaussure de marche posées côte à côte, la chaussure qui se
balance doucement (repas réguliers, bouger ; pas de balance ni de mètre ruban, qui fixent l'attention
sur le chiffre). Identifiants proposés : dossier `prise-de-poids`, vignette `pdp-vignette`, écrans
`p1` à `p8`, illustrations `pdp-p1` à `pdp-p8`.

### Ce que disent les sources

**Établi**
- **Un gain fréquent, pas universel** : à 12 mois, chez les personnes restées sans tabac, une partie
  perd du poids (environ une sur six), la plupart en prennent ; une minorité (environ une sur huit)
  en prend nettement plus (Aubin, 62 essais ; Q1 §1 [1], Q1 messages). Tabac Info Service écrit la même
  chose (« 16 % », S1-a), sans source. **Ces proportions sont modélisées** à partir de moyennes, pas
  observées (Q1 §1).
- **Ordre de grandeur et moment** : en moyenne 4 à 5 kg la première année, l'essentiel dans les trois
  premiers mois (Q1 §2 [1] ; S1-a, mêmes chiffres, sans source). Le rapport les dit affichables
  (Q1 messages). Ensuite, le gain ralentit nettement mais peut continuer un peu (2 à 5 kg de plus sur
  cinq ans, Q1 §2 [4]) : d'où « ralentit » à l'écran, pas « se stabilise ».
- **Le bénéfice de l'arrêt persiste malgré le gain** : mortalité cardiovasculaire et totale en baisse
  dans toutes les catégories de gain (Hu, NEJM 2018 ; Framingham ; méta-analyse 2021 ; Q1 §6 [2-3, 17-18]).
  Cohortes observationnelles, surtout américaines.
- **Les substituts retardent le gain sans l'empêcher** ; leur effet sur le poids est très modeste
  (certitude modérée ; Q1 §4 [4-5]). Aucune donnée ne montre qu'un traitement prolongé limite
  durablement le gain : l'app ne doit pas le présenter comme une stratégie pour le poids (Q1 §4).

**Nuancé**
- **Mécanismes** : retour de l'appétit (modéré), dépense d'énergie un peu plus basse (effet faible et
  discordant), manger pour faire face au manque (faible à modéré), geste main-bouche (hypothèse sans
  preuve directe) (Q1 §3). Tabac Info Service écrit que la nicotine « brûle des calories, diminue
  l'appétit et le stockage des graisses » (S1-a) : l'écran garde ce que les deux sources partagent
  (l'appétit, un peu moins d'énergie dépensée) et laisse le « stockage des graisses », que le rapport
  range parmi les formulations à éviter (« le tabac brûle les graisses », données de rongeur).
- **Pas de régime strict pendant l'arrêt** : prudence fondée sur un consensus d'experts (ACC 2018),
  **pas sur une preuve d'essai** ; les données d'essai sont mixtes (Q1 §5 [4-5][15]). Tabac Info
  Service le dit plus fermement (S1-a, S1-b). L'éducation diététique non personnalisée pourrait même
  réduire l'abstinence (certitude faible ; Q1 §5 [4]) : le dossier ne donne donc **ni menu ni
  liste d'aliments** (ceux de S1-b sont sans source).
- **Activité physique** : aucun effet sur le poids en fin de traitement, environ 2 kg de moins à
  12 mois (certitude faible) ; aucun effet démontré sur l'abstinence, mais elle aide à gérer les
  envies (Q1 §5 [4][13-15]).
- **Réduire l'inquiétude liée au poids**, plutôt que promettre de ne pas grossir, va avec plus
  d'abstinence (un essai de TCC chez des femmes ; certitude faible ; Q1 §5 [16], §9).

**Ce qui relève d'un avis individuel** (Q1 §8) : diabète (glycémie qui bouge la première année),
trouble du comportement alimentaire (fumer pour contrôler son poids y est fréquent), traitements qui
font grossir ou dont l'élimination change à l'arrêt (clozapine, olanzapine, insuline…). Le dossier ne
les nomme pas : il renvoie en termes généraux (A8) et porte le lien de sécurité, dont la section
liste déjà l'insuline et les médicaments à signaler. **Aucun seuil de prise « rapide » n'existe**
(Q1 §8) : l'écran n'en invente pas.

**Transpositions** (Q1 §1, §5) : essais encadrés, fumeurs quotidiens demandeurs d'aide, hors de
France ; « je diminue » non étudié (Q1, dernier paragraphe).

### Les écrans — à relire (G1)

**A1 — Fréquente, pas obligatoire**
- « La plupart des personnes prennent un peu de poids après l'arrêt, mais pas toutes : environ une
  sur six en perd. » [Q1 messages, « Fréquence du gain » ; Q1 §1 [1] ; S1-a] — chiffre : arbitrage n° 3.
- « D'une personne à l'autre, les différences sont grandes. » [Q1 §2 [4] ; Q1 messages, « Variabilité »]
- « Personne ne peut prévoir à l'avance ce qui se passera pour vous. » [Q1 §8 (l'app « ne peut ni
  prédire un gain individuel ») ; Q1 messages (« Vous allez prendre 5 kg » à éviter)]
- *Illustration* : une rangée de petites silhouettes en aplats, chacune avec une flèche qui monte un
  peu, beaucoup, ou redescend ; les flèches bougent doucement, aucune n'est pareille.
- *Objectifs* : les trois ; pour « je diminue », « après l'arrêt » vise l'arrêt à venir.

**A2 — Combien, et quand**
- « En moyenne, on prend environ 4 à 5 kilos la première année, surtout pendant les trois premiers
  mois. » [Q1 §2 [1] ; Q1 messages, « Ampleur et délai » ; S1-a] — chiffre : arbitrage n° 3.
- « Ensuite, la prise de poids ralentit nettement. » [Q1 §2 [1][4]]
- « Une minorité prend nettement plus : dans ce cas, mieux vaut en parler à un médecin. » [Q1 messages,
  « Variabilité » (« à relier à “parlez-en à un soignant” ») ; Q1 §1 [1, 4]]
- *Illustration* : une courbe en aplat qui monte au début puis s'adoucit en pente presque plate ;
  aucune graduation, ni de kilos ni de mois, sous la courbe.
- *Objectifs* : les trois (même remarque qu'A1).

**A3 — Pourquoi**
- « Sans tabac, l'appétit revient et le corps dépense un peu moins d'énergie. » [Q1 §3 [5-7, 11] ;
  Q1 messages, « Mécanismes » ; S1-a]
- « On peut aussi manger pour calmer l'envie de fumer, ou remplacer le geste de la cigarette par du
  grignotage. » [Q1 §3 [4-5] ; Q1 messages, « Geste »]
- « Repérer ces moments aide à choisir une autre réponse. » [Q1 messages, « Geste » [4]]
- *Illustration* : une main qui cherchait une cigarette se tend vers un bol ; le bol s'efface et laisse
  la place à un verre d'eau.
- *Lien* : vers l'outil « Occuper les mains et la bouche » (`outil-mains-bouche`) — **cible neuve**,
  arbitrage n° 6.
- *Objectifs* : les trois.

**A4 — La faim du manque, et les substituts**
- « Avoir plus faim est un signe de manque fréquent au début de l'arrêt. » [Q1 §3 [5, 11] ; D1 p. 31 ;
  L4 A3 (« faim », texte validé)]
- « Les substituts aident à arrêter ; sur le poids, leur effet est faible : ils peuvent retarder un peu
  la prise de poids, pas l'empêcher. » [Q1 §4 [4-5] ; Q1 messages, « Substituts nicotiniques »]
- « Les garder plus longtemps pour ne pas grossir n'a pas montré d'effet. » [Q1 §4 (« aucune donnée ne
  montre qu'un traitement prolongé limite durablement le gain »)]
- *Illustration* : un estomac stylisé d'où monte une petite bulle « faim » ; un patch se pose sur un
  bras, la bulle rapetisse sans disparaître.
- *Objectifs* : les trois.

**A5 — Un défi à la fois**
- « Pendant l'arrêt, mieux vaut des repas réguliers et équilibrés qu'un régime strict. » [Q1 messages,
  « Régime » ; Q1 §5 [4-5][15] ; S1-a, S1-b]
- « L'arrêt du tabac passe d'abord : on cherche à limiter la prise de poids, pas à l'éviter à tout
  prix. » [Q1 synthèse ; Q1 §5 [5] (ACC, « maintenir, ne pas prendre »)]
- « Les repères habituels suffisent : plus de fruits, de légumes et de légumes secs, moins de boissons
  sucrées et de produits gras ou sucrés. » [Q1 §7 (repères nationaux 2019) ; S1-b et S1-c renvoient à
  `mangerbouger.fr`] — **preuve à compléter** : les repères ne sont pas relevés au navigateur sur
  `mangerbouger.fr` ; la phrase en reprend le résumé du rapport.
- *Illustration* : deux plateaux ; sur l'un s'empilent cigarette et régime (une balance, un carnet de
  calories) et il penche ; on retire le régime, il se redresse, une assiette ordinaire à côté.
- *Objectifs* : les trois.

**A6 — Bouger**
- « Bouger régulièrement est bon pour la santé et aide à gérer les envies de fumer. » [Q1 messages,
  « Activité physique » [4, 14] ; Q1 §5 [13]]
- « Cela pourrait aussi limiter un peu la prise de poids sur le long terme. » [Q1 §5 [4] (certitude
  faible)]
- « Le repère national : au moins 30 minutes d'activité par jour. » [Q1 §7 ;
  Q1 messages (« repère national général », affichable)] — **preuve à compléter** (même raison qu'A5) ;
  chiffre : arbitrage n° 3.
- *Illustration* : une silhouette marche d'un pas régulier sur un chemin qui défile ; de petites
  flammes d'envie s'éteignent une à une sur son passage.
- *Lien* : vers l'outil « Bouger 10 minutes » (`outil-bouger`) — **cible neuve**, arbitrage n° 6.
- *Objectifs* : les trois.

**A7 — Le poids et la santé**
- « Beaucoup de personnes s'inquiètent pour leur poids : c'est une crainte légitime, qui mérite d'être
  prise au sérieux. » [Q1 §9 ; Q1 messages, « Fumer pour rester mince »]
- « Fumer n'est ni une façon fiable ni une façon sûre de contrôler son poids. » [Q1 §9 [7, 9, 16] ;
  Q1 messages]
- « Même avec quelques kilos de plus, arrêter protège nettement le cœur et allonge la vie. » [Q1 §6
  [2-3, 17] ; Q1 messages, « Bénéfice malgré le gain »]
- *Illustration* : un cœur en aplat bat d'un rythme calme ; à côté, un petit poids se pose sur un
  plateau, et le cœur garde son rythme.
- *Objectifs* : les trois ; pour « je diminue », la troisième phrase parle de l'arrêt complet et
  n'attribue aucun bénéfice à la diminution (règle de L3).

**A8 — Quand en parler**
- « Si vous avez une maladie ou un traitement en cours, prévenez votre médecin de votre projet d'arrêt :
  certains suivis et certains traitements changent à l'arrêt du tabac. » [Q1 §8 [20][24] ;
  `MEDICAMENTS_A_SIGNALER` (`src/content/tabac/modulation.ts`, insuline comprise)]
- « Si votre poids vous inquiète beaucoup, ou si vous sautez souvent des repas pour le contrôler,
  parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service
  au 39 89. » [Q1 §8 [8, 25] ; Q1 messages, « Orientation » ; S1-b ; liste de `RENVOI_ARRET`] —
  formulation du repérage : arbitrage n° 7.
- *Illustration* : une porte s'entrouvre sur un cabinet ; un combiné de téléphone affiche « 39 89 ».
- *Lien* : **lien de sécurité** (cible `securite`, existante ; libellé « Quand demander conseil avant
  d'ajuster seul. ») — arbitrage n° 6, point (c).
- *Objectifs* : les trois.

### Le quiz — à relire (G1)

**A-1** « Inès va arrêter de fumer et craint de grossir. Qu'est-ce qui est le plus juste ? »
- ✔ « La plupart des personnes prennent un peu de poids, mais pas toutes. » → « Oui : les différences
  sont grandes d'une personne à l'autre, et environ une sur six perd même du poids. » [Q1 §1 [1] ;
  Q1 messages]
- « Tout le monde grossit à l'arrêt. » → « Pas tout à fait : la plupart des personnes prennent un peu
  de poids, mais pas toutes ; environ une sur six en perd. » [Q1 §1 [1] ; Q1 messages (« Arrêter fait
  forcément grossir » à éviter)]
- « Avec un peu d'attention, personne ne prend de poids. » → « Pas tout à fait : on ne peut pas
  promettre de ne pas prendre de poids. On peut le limiter, en bougeant et en gardant des repas
  réguliers. » [Q1 synthèse ; Q1 messages (« Vous ne grossirez pas » à éviter) ; Q1 §5]

**A-2** « Pendant l'arrêt, que vaut-il mieux faire pour son poids ? »
- ✔ « Garder des repas réguliers et équilibrés. » → « Oui : c'est plus utile qu'un régime strict
  pendant l'arrêt. L'arrêt du tabac passe d'abord. » [Q1 §5 [4-5] ; Q1 messages, « Régime »]
- « Commencer un régime strict en même temps. » → « Pas tout à fait : mener les deux à la fois est
  difficile. Mieux vaut des repas réguliers, et chercher à limiter la prise de poids, pas à l'éviter à
  tout prix. » [Q1 §5 [4-5][15] ; S1-a, S1-b]
- « Sauter des repas. » → « Pas tout à fait : mieux vaut ne pas compenser en se privant. Si l'on saute
  souvent des repas pour contrôler son poids, en parler à un médecin aide. » [Q1 §8 (« ne pas
  “compenser” par la restriction ») ; Q1 messages, « Orientation »]

**A-3** « Paul a arrêté de fumer il y a quelques jours, et il a souvent faim. Qu'est-ce que c'est, le
plus probablement ? »
- ✔ « Un signe de manque fréquent. » → « Oui : l'appétit augmente souvent au début de l'arrêt. C'est
  attendu, et l'on peut s'y préparer. » [Q1 §3 [5, 11] ; D1 p. 31 ; L4 A3]
- « Le signe qu'il s'y prend mal. » → « Pas tout à fait : avoir plus faim au début de l'arrêt est un
  signe de manque fréquent, pas une faute de sa part. » [Q1 §3 [5, 11] ; D1 p. 31]
- « Le signe que l'arrêt n'est pas fait pour lui. » → « Pas tout à fait : cette faim est attendue au
  début. Il existe des aides contre le manque : un pharmacien ou un médecin peut conseiller. » [Q1 §3
  [5, 11] ; L4, question 1.2, retour du choix 2 (même phrase, non encore validée)]

**A-4** « Même avec quelques kilos de plus, arrêter de fumer… »
- ✔ « … protège nettement le cœur. » → « Oui : le bénéfice de l'arrêt l'emporte, même avec une prise
  de poids. » [Q1 §6 [2-3, 17]]
- « … n'apporte plus grand-chose pour la santé. » → « Pas tout à fait : même avec quelques kilos de
  plus, arrêter protège nettement le cœur et allonge la vie. » [Q1 §6 [2-3, 17] ; Q1 messages]

### Ce qui ne s'affiche pas

- Aucun chiffre de kilos mois par mois, aucun « 37 % » ni « 34 % » (modélisés), aucun « plus de
  10 kilos » isolé, aucun kcal ni pourcentage de dépense d'énergie, aucun « −0,5 kg » des substituts,
  aucun « 2 kg de moins » de l'activité physique, aucun HR ni RR (Q1 messages ; Q1 §2, §4, §5, §6).
  Les seuls chiffres proposés à l'écran sont ceux de l'arbitrage n° 3.
- « Arrêter fait forcément grossir », « Vous ne grossirez pas », « Vous allez prendre 5 kilos »
  (Q1 messages).
- « Le tabac brûle les graisses », « la nicotine active la graisse brune » (rongeur), et le « stockage
  des graisses » de Tabac Info Service (Q1 §3 ; S1-a).
- « Occupez vos mains et vous ne grossirez pas » ; « les patchs empêchent de grossir » ; « gardez-les
  plus longtemps pour ne pas grossir » (Q1 messages).
- « Le sport empêche de grossir », « double vos chances d'arrêter » (Q1 messages).
- « Un régime vous fera rechuter » (non démontré) ; « profitez-en pour faire un régime » (Q1 messages).
- « Le poids pris n'a aucune importance » (risque de diabète transitoire ; Q1 §6).
- Tout menu, toute portion, toute liste d'aliments (S1-b, sans source ; Q1 §5).
- Tout diagnostic (« vous avez un trouble alimentaire ») ; tout seuil de prise « rapide » (Q1 §8).
- Les mots stigmatisants : « kilos en trop », « grossir » répété (Q1 §9).

---

## B. Dossier 6 — « La vapoteuse pour arrêter »   (titre proposé, arbitrage n° 1)

Vignette proposée : une vapoteuse d'où monte une volute claire, à côté d'une cigarette éteinte dont la
fumée grise s'est arrêtée. Identifiants proposés : dossier `vapoteuse`, vignette `vap-vignette`,
écrans `v1` à `v8`, illustrations `vap-v1` à `vap-v8`.

Ce dossier s'écrit **avant** la refonte de la fiche vapoteuse de « Mes substituts »
(`src/content/tabac/substituts.ts`, partagée avec la consultation, « à revalider ») : la fiche
renverra au dossier et sera refondue avec lui, hors de ce plan (ta décision du 2026-12-13). Ses
bonnes pratiques actuelles (dosage qui calme vraiment l'envie, pas de double usage durable) ne sont
pas contredites ici.

### Ce que disent les sources

**Établi**
- **Elle aide davantage à arrêter que les substituts** : Cochrane 2026, 11 essais, **certitude
  élevée** ; l'effet tient face aux substituts simples comme combinés (Q2 §1 [1][10]). Face à
  l'absence d'aide : avantage possible, **certitude faible** (Q2 §1 [1][7]). Face à la varénicline et
  à la cytisine : pas de différence nette (Q2 §1 [11]).
- **Elle expose à beaucoup moins de substances toxiques** que le tabac fumé ; chez les fumeurs passés
  au vapotage, les marqueurs biologiques baissent ; pas de hausse nette des événements graves
  jusqu'à deux ans (Q2 §2 [1-2][12]). Pas de combustion (S2-a). Goudrons et monoxyde de carbone :
  « absence » selon une Q/R non datée de Tabac Info Service (F17), évités « en partie » selon sa page
  de février 2026 (S2-a) — l'écran B2 n'affirme donc pas leur absence.

**Nuancé**
- **Tous les essais comportaient un accompagnement** (soutien hebdomadaire, entretien infirmier,
  appels), chez des fumeurs quotidiens motivés, hors de France : **la transposition à une app
  utilisée seule est la plus fragile** du dossier (Q2 synthèse, « Transpositions » [1][6-8]).
- **Ce que l'on ne sait pas** : les effets d'un usage régulier au-delà de deux ans ; la portée des
  effets aigus mesurés (tension, fréquence cardiaque) (Q2 §2 [2-3]). Tabac Info Service écrit que
  le vapotage « présente des risques pour la santé, notamment cardiovasculaires, respiratoires et
  cancérogènes » et que ses effets sont « encore mal connus » (S2-a) ; la HAS (D1 p. 39, AE) et le
  HCSP (D5, reco n° 9) disent que les risques à moyen et long terme ne sont pas établis. L'écran B2
  tient les deux : « pas sans risque », « effets après de nombreuses années pas encore connus ».
- **Double usage** : la baisse des toxiques suit la baisse du nombre de cigarettes ; une seule
  cigarette par jour augmente déjà le risque coronarien ; **aucune durée acceptable** n'est définie
  (Q2 §3 [2-3][18-20]). Tabac Info Service demande de le limiter dans le temps (S2-a) ; le HCSP
  déconseille formellement le « vapofumage » (D5, reco n° 9).
- **Dosage** : un liquide trop faible fait tirer plus et plus longtemps, avec plus d'envies (petites
  études, vapoteurs expérimentés ; Q2 §4 [21-22]) ; aucune règle validée de passage (Q2 §4 [13]).
- **Arrêter la vapoteuse** : preuve limitée (Cochrane 2025 non concluante ; Q2 §5 [23-24]) ; une
  baisse progressive pourrait être un peu préférable (certitude faible, transposée ; Q2 §5 [11]) ;
  le plus important reste de ne pas refumer (Q2 §5 [2][12]). La position SPLF-SFT de 2020 veut un
  usage d'une durée limitée, une fois l'abstinence acquise (E26) ; Tabac Info Service : envisager
  ensuite l'arrêt de la vapoteuse (S2-a).

**Divergence qui touche un écran** — l'efficacité (écran B3, arbitrage n° 4) :
- les avis français en vigueur ne la recommandent pas comme aide au sevrage : HAS 2014, « il n'est
  pas actuellement possible de recommander les cigarettes électroniques dans le sevrage tabagique »,
  mais pour un fumeur qui refuse les substituts, leur usage « ne doit pas être déconseillé » et doit
  s'inscrire « dans une stratégie d'arrêt avec accompagnement » (D1 p. 39, AE) ; HCSP 2021, preuves
  insuffisantes pour que les professionnels la proposent, traitements validés en première intention,
  mais produit de consommation qui peut aider certaines personnes (D5, reco n° 1, 2, 4) ;
- les études récentes, dont la revue Cochrane 2026 (postérieure à ces deux avis), concluent à un
  avantage sur les substituts avec une certitude élevée (Q2 §1 [1]) ; Tabac Info Service la présente
  comme une aide possible (S2-a).
Le texte écrit en B3 dit les deux (option recommandée) ; l'option « avis français seuls » est écrite
à l'arbitrage, prête à remplacer.

**Ce qui relève d'un avis individuel** (Q2 §9) : grossesse (Tabac Info Service préfère les
substituts, S2-a ; le HCSP déconseille la vapoteuse, D5 reco n° 3 ; un seul essai, Q2 §9 [8][33-34]) ;
maladie du cœur ou des poumons, événement cardiaque récent ; double usage qui dure ; autres
consommations. Le dossier ne nomme aucune de ces situations (catégorie de personne ; le contrôle
refuse « grossesse » et « enceinte ») : renvoi général en B8, qui nomme la sage-femme, et lien de
sécurité, dont la section porte la grossesse, l'allaitement, le problème cardiaque récent et les signes
d'urgence. La fiche « grossesse » (backlog, ta décision du 2026-12-13) dira le reste.

### Les écrans — à relire (G1)

**B1 — Pour qui**
- « La vapoteuse s'adresse aux personnes qui fument et veulent arrêter. » [S2-a ; Q2 §7 [1]]
- « Pour qui ne fume pas, elle n'apporte rien : elle expose à la nicotine, qui rend dépendant. »
  [S2-a ; Q2 §7 [16] ; L4 B1 (« La nicotine rend dépendant », texte validé)]
- *Illustration* : deux silhouettes ; devant celle qui tient une cigarette, une vapoteuse s'allume ;
  devant l'autre, rien ne s'allume.
- *Objectifs* : les trois.

**B2 — Rien n'y brûle, mais pas zéro risque**
- « La vapoteuse chauffe un liquide au lieu de brûler du tabac : il n'y a pas de combustion. »
  [S2-a (« ne fonctionne pas par combustion ») ; Q2 §2] — la vapeur sans goudrons ni monoxyde de
  carbone n'est pas affirmée : la Q/R F17 l'écrit, mais la page de février 2026 (S2-a) dit que la
  vapoteuse les évite « en partie » ; la source française la plus récente prime.
- « Elle expose ainsi à beaucoup moins de substances toxiques que la cigarette. » [Q2 §2 [1-2] ;
  Q2 chiffres (« beaucoup moins de substances toxiques ») ; D1 p. 39 (AE, « supposées être moins
  dangereuses »)]
- « Elle n'est pas sans risque pour autant, et ses effets après de nombreuses années ne sont pas encore
  connus. » [Q2 §2 [2-3] ; S2-a ; D1 p. 39 (AE) ; D5, reco n° 9]
- *Illustration* : à gauche, une cigarette d'où sort une fumée grise chargée de points sombres ; à
  droite, une volute claire, avec quelques points seulement — jamais aucun.
- *Objectifs* : les trois.

**B3 — Ce qu'elle apporte pour arrêter**   (formulation : arbitrage n° 4)
- « Dans les études, passer complètement à la vapoteuse a aidé plus de personnes à arrêter de fumer que
  les substituts nicotiniques. » [Q2 §1 [1][10] (« formulation soutenue »)]
- « Les personnes de ces études étaient aussi accompagnées. » [Q2 « Transpositions » [1][6-8]]
- « En France, les autorités de santé recommandent d'abord les substituts ; si l'on choisit la
  vapoteuse, elles conseillent de se faire accompagner. » [D1 p. 22 et p. 39 (AE) ; D5, reco n° 1, 4
  et 9]
- *Illustration* : deux chemins qui montent côte à côte, l'un balisé de patchs, l'autre d'une
  vapoteuse ; sur chacun, une main tendue accompagne la silhouette.
- *Objectifs* : vaut pour « je prépare » et « j'ai arrêté ». Pour « je diminue », les études portent
  sur l'arrêt (Q2 « Transpositions ») : la phrase parle de l'arrêt et reste vraie, rien n'est promis
  pour la réduction.

**B4 — Vapoter et fumer à la fois**
- « Fumer moins en vapotant peut être une étape. » [Q2 §3 (« formulation soutenue ») ; S2-a]
- « Mais il n'existe pas de petite dose sans risque pour le cœur : le but reste de ne plus fumer du
  tout. » [L4 F2 (texte validé, mot pour mot) ; Q2 §3 [3][18] ; S2-a ; D5, reco n° 9]
- « Mieux vaut donc que la période où l'on fait les deux reste aussi courte que possible. » [Q2 §3 [2]
  (« aussi courte que possible ») ; S2-a ; D5, reco n° 9]
- *Illustration* : une cigarette et une vapoteuse côte à côte ; la cigarette rapetisse peu à peu
  jusqu'à s'éteindre, la volute claire reste seule.
- *Objectifs* : les trois ; pour « je diminue », c'est l'écran qui le concerne le plus : il ne prête
  aucun bénéfice de santé à la diminution seule (règle de L3).

**B5 — Bien l'utiliser**
- « Vapotez à chaque envie de fumer, plutôt qu'en continu toute la journée. » [Q2 §4 [2]]
- « Mieux vaut un dosage qui calme vraiment l'envie : trop faible, il pousse à tirer plus souvent et à
  reprendre une cigarette. » [Q2 §4 [21-22] (« formulation soutenue ») ; `substituts.ts`, bonnes
  pratiques de la vapoteuse]
- « Nausées, vertiges ou cœur qui s'emballe peuvent signaler un dosage trop fort. » [Q2 §4]
- *Illustration* : une flamme d'envie apparaît ; une bouffée de vapeur l'enveloppe et elle baisse ;
  entre deux envies, la vapoteuse reste posée.
- *Objectifs* : les trois.

**B6 — Les précautions**
- « Gardez flacons et appareil hors de portée des enfants : le liquide est dangereux s'il est avalé. »
  [Q2 §2 [16-17], §9 ; S2-a]
- « N'ajoutez rien au liquide, ne modifiez pas l'appareil, et achetez les liquides en France. » [Q2 §4
  [12] ; D5, reco n° 9 (mélanges faits soi-même) ; S2-a]
- « Et évitez de vapoter près des enfants. » [Q2 §7 [13][31] (« formulation soutenue »)]
- *Illustration* : un flacon monte sur une étagère haute et une porte de placard se ferme ; un petit
  cadenas se pose dessus.
- *Objectifs* : les trois.

**B7 — Ensuite, arrêter la vapoteuse**
- « Une fois l'arrêt du tabac bien installé, on peut envisager d'arrêter aussi la vapoteuse. » [Q2 §5
  (« formulation soutenue ») ; S2-a ; E26]
- « Le plus important reste de ne pas refumer. » [Q2 §5 [2][12]]
- « On peut réduire peu à peu, et un professionnel peut proposer des aides. » [Q2 §5 [11][24]]
- *Illustration* : un escalier qui descend marche par marche (le même que L4 B8), la vapoteuse posée
  sur la dernière marche.
- *Objectifs* : vaut pour « j'ai arrêté » et « je prépare ». Pour « je diminue », l'écran parle d'un
  après-arrêt : il reste vrai, et rien n'y est promis.

**B8 — Se faire aider**
- « Pour choisir le matériel et le dosage, ou si vous avez une maladie ou un traitement en cours,
  demandez conseil avant de commencer. » [Q2 §4, §9 ; D1 p. 39 (AE, « stratégie d'arrêt avec
  accompagnement ») ; D5, reco n° 9] — à qui demander : arbitrage n° 5.
- « Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un
  médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89. »
  [`RENVOI_ARRET`, mot pour mot (L3-aj G1 n° 8) ; Q2 §9]
- *Illustration* : la même que L4 A7 (un chemin en montée, deux rampes de part et d'autre).
- *Lien* : **lien de sécurité** (cible `securite`, existante) — arbitrage n° 6, point (c).
- *Objectifs* : les trois (même phrase que L3 et L4 A7, déjà validée pour tous).

### Le quiz — à relire (G1)

**B-1** « À qui s'adresse la vapoteuse ? »
- ✔ « Aux personnes qui fument et veulent arrêter. » → « Oui : pour qui ne fume pas, elle n'apporte
  rien et expose à la nicotine, qui rend dépendant. » [S2-a ; Q2 §7 [1][16]]
- « À tout le monde, puisqu'elle est moins dangereuse que la cigarette. » → « Pas tout à fait : moins
  dangereuse que fumer ne veut pas dire sans risque. Elle s'adresse aux personnes qui fument et veulent
  arrêter. » [Q2 §2, §7 ; S2-a]

**B-2** « Léa vapote, et fume encore quelques cigarettes. Qu'est-ce qui est le plus juste ? »
- ✔ « C'est une étape possible, mais le but est d'arrêter complètement la cigarette. » → « Oui : il
  n'existe pas de petite dose sans risque pour le cœur. Mieux vaut que cette période reste aussi courte
  que possible. » [L4 F2 ; Q2 §3 [2-3]]
- « Elle a presque arrêté. » → « Pas tout à fait : même un petit nombre de cigarettes reste nocif pour
  le cœur. Le bénéfice vient de l'arrêt complet de la cigarette. » [Q2 §3 [3][18] ; S2-a]
- « Elle peut continuer ainsi aussi longtemps qu'elle veut. » → « Pas tout à fait : aucune durée n'a été
  montrée sans risque. Mieux vaut passer complètement à la vapoteuse, et un professionnel peut
  l'aider. » [Q2 §3 [2] ; D5, reco n° 9]

**B-3** « Par rapport à la cigarette, la vapoteuse… »
- ✔ « … expose à beaucoup moins de substances toxiques, sans être sans risque. » → « Oui : rien n'y
  brûle. Mais ses effets après de nombreuses années ne sont pas encore connus. » [Q2 §2 [1-2] ; S2-a]
- « … est sans danger. » → « Pas tout à fait : elle n'est pas sans risque, et ses effets à long terme
  ne sont pas encore connus. Elle reste moins dangereuse que de fumer. » [Q2 §2 ; S2-a ; D1 p. 39 (AE)]
- « … est aussi dangereuse. » → « Pas tout à fait : rien n'y brûle, et elle expose à beaucoup moins de
  substances toxiques que la cigarette. » [Q2 §2 [1-2] (« aussi dangereuse que la cigarette » à
  éviter) ; F17]

**B-4** « Sami ne fume plus depuis plusieurs mois grâce à la vapoteuse. Et ensuite ? »
- ✔ « Il peut envisager d'arrêter aussi la vapoteuse, sans refumer. » → « Oui : une fois l'arrêt du
  tabac bien installé, on peut réduire peu à peu, avec l'aide d'un professionnel si besoin. Le plus
  important reste de ne pas refumer. » [Q2 §5 [2][11-12][24] ; E26 ; S2-a]
- « Il doit l'arrêter tout de suite, quitte à refumer. » → « Pas tout à fait : le plus important est de
  ne pas refumer. Arrêter la vapoteuse vient ensuite, quand l'arrêt du tabac est bien installé. »
  [Q2 §5 [2][12] (« mieux vaut refumer que vapoter longtemps » à éviter)]
- « Il peut fumer de temps en temps, puisqu'il vapote. » → « Pas tout à fait : il n'existe pas de
  petite dose sans risque pour le cœur. Le but reste de ne plus fumer du tout. » [L4 F2 ; Q2 §3]

### Ce qui ne s'affiche pas

- Aucun chiffre d'efficacité, même en fréquence absolue (« 8 à 10 sur 100 contre 6 », que le rapport
  dit affichable avec une réserve) ; aucun RR, IC, OR ; ni « 90 % » ni « 95 % moins nocive » ; ni
  « 80 % vapotent encore à un an » (Q2 chiffres). Proposé : arbitrage n° 3.
- Aucune concentration en mg/mL, aucun plafond légal, aucun dosage chiffré, aucune marque, aucun
  arôme recommandé (Q2 §4 ; S2-a ; `controleTextes.ts`).
- « La meilleure méthode pour arrêter », « on arrête à coup sûr », « pas besoin d'aide, la vapoteuse
  suffit » (Q2 §1).
- « Sans danger » ; « aussi dangereuse que la cigarette » (Q2 §2).
- « Vapoter et fumer un peu, c'est presque arrêter » ; « quelques mois de double usage ne posent pas
  de problème » ; « le double usage est plus dangereux que fumer seul » (causalité non établie ;
  Q2 §3).
- « Commencer le plus faible possible » ; « plus c'est fort, plus c'est dangereux » (Q2 §4).
- « Arrêter la vapoteuse au bout de X mois » ; « mieux vaut refumer que vapoter longtemps » ;
  « c'est facile d'arrêter la vapoteuse » (Q2 §5).
- « Les jeunes qui vapotent deviennent fumeurs » ; « aucun risque pour l'entourage » (Q2 §7).
- « Les substituts ne marchent pas, passez à la vapoteuse » (Q2 §8).
- L'interdiction des vapoteuses jetables et la vente interdite aux mineurs : cadre réglementaire que
  le rapport demande de vérifier (Q2 §4), non relevé, et qui parlerait d'une catégorie de personne.
- La grossesse, les maladies du cœur ou des poumons nommées (catégories ; voir plus haut).

---

## C. Dossier 7 — « Hypnose, acupuncture et autres »   (titre proposé, arbitrage n° 1)

Vignette proposée : trois petits objets en aplats — une aiguille fine, une goutte, une spirale —
devant une loupe qui passe lentement de l'un à l'autre (ce que les études regardent). Identifiants
proposés : dossier `methodes-alternatives`, vignette `alt-vignette`, écrans `m1` à `m7`,
illustrations `alt-m1` à `alt-m7`.

Sept écrans, un de plus que le plan de S2 : l'écran sur les huiles essentielles et les plantes (C4)
porte un message de sécurité que les autres n'ont pas, et ne tient pas dans l'écran de l'acupuncture.

### Ce que disent les sources

**Établi**
- **Aucune méthode dite alternative n'a montré qu'elle aide à arrêter durablement** ; la certitude
  est presque toujours faible ou très faible ; **l'absence de preuve n'est pas une inefficacité
  démontrée** (Q3 synthèse [1-3]). Tabac Info Service écrit que leur efficacité « n'a pas été
  prouvée », « contrairement » aux substituts (S3-a).
- **Les substituts et l'accompagnement ont une efficacité établie** (certitude élevée ; Q3 §7 [5][29-31]) ;
  substituts recommandés en première intention par la HAS (D1 p. 22).
- **L'électrostimulation n'a pas montré d'effet** (7 essais ; Q3 table [2]) : seul cas où « pas
  d'effet » est justifié. Elle n'est pas nommée à l'écran (absente de Tabac Info Service, rare).

**Nuancé, méthode par méthode** (Q3 table, §1 à §4)
- *Hypnose* : pas de différence nette face à un accompagnement de même durée (certitude faible) ; si
  un bénéfice existe, il est au plus modeste [1, 7].
- *Acupuncture* : petit effet possible à court terme face à une acupuncture factice, rien de démontré
  à 6-12 mois ; moins efficace que les substituts [2, 7-8]. *Auriculothérapie* : effet limité, à court
  terme seulement [2]. *Laser* : deux essais discordants [2].
- *Huiles essentielles* : **aucun essai** mesurant l'arrêt ; une étude de laboratoire sur trois heures
  [9-10]. *Millepertuis, SAMe* : pas de bénéfice net face au placebo [13-14].
- *Pleine conscience* : pas de bénéfice net sur l'arrêt (certitude faible à très faible) [3, 11] ;
  *activité physique* : n'augmente pas l'arrêt, mais un effort bref réduit l'envie sur le moment [4, 12].
  Ces deux-là sont présentées comme des outils contre l'envie, pas comme des méthodes d'arrêt (Q3 §8) ;
  l'app a déjà « Bouger 10 minutes » et « Surfer sur l'envie ».

**Sécurité** (Q3 §6) : hypnose, rien de signalé, risque indirect (retarder un traitement efficace) ;
acupuncture, effets graves rares, à pratiquer par un professionnel formé ; huiles essentielles,
toxiques si avalées, dangereuses pour les enfants, irritantes pour la peau ; millepertuis, interactions
médicamenteuses majeures (dont la contraception hormonale). Ce qui demande un avis individuel
(trouble de la coagulation, traitement en cours, épilepsie, asthme, trouble psychiatrique) se renvoie
en termes généraux (C4, C7).

**Ce qui manque** : le libellé de la HAS sur ces méthodes (le rapport le résume — « non recommandées,
faute de preuve » — et demande de relever le texte avant de la citer, Q3 §5) ; **aucun écran ne
cite donc la HAS**, Tabac Info Service suffit au message. Aucune position de la SFT (Q3 §5).
Coût : Tabac Info Service dit les séances en général non remboursées (S3-a) ; les substituts sont
pour la plupart remboursés sur prescription (D6).

### Les écrans — à relire (G1)

**C1 — De quoi on parle**
- « Hypnose, acupuncture, auriculothérapie, huiles essentielles : on les appelle méthodes « alternatives »
  ou « naturelles ». » [S3-a]
- « Leur efficacité pour arrêter de fumer n'a pas été prouvée, contrairement à celle des substituts
  nicotiniques. » [S3-a (reformulé) ; Q3 synthèse [1-3][5]]
- « Pas prouvée ne veut pas dire inefficace : les études sont encore trop peu nombreuses ou trop
  fragiles pour conclure. » [Q3 §8 (« formulation soutenue ») ; Q3 synthèse]
- *Illustration* : une loupe passe sur une rangée de petits objets (aiguille, goutte, spirale) ; sous
  chacun, un point d'interrogation clignote doucement.
- *Objectifs* : les trois (aucune donnée pour « je diminue » : l'écran ne promet rien, Q3 « Points
  transversaux »).

**C2 — L'hypnose**
- « On ne sait pas encore si l'hypnose aide à arrêter : les études sont trop peu nombreuses et de
  qualité insuffisante. » [Q3 table, « Hypnose » (« formulation soutenue ») [1, 7]]
- « Si elle aide, l'effet serait au plus modeste. » [Q3 table, « Hypnose »]
- « Méfiez-vous d'une promesse d'arrêt en une séance. » [Q3 table (« arrêter en une séance » à
  éviter) ; Q3 §8]
- *Illustration* : un pendule en aplat oscille lentement, puis ralentit et s'arrête sur un point
  d'interrogation.
- *Objectifs* : les trois.

**C3 — Acupuncture, auriculothérapie, laser**
- « L'acupuncture pourrait aider un peu dans les premières semaines, mais aucun effet n'est démontré à
  plus long terme. » [Q3 table, « Acupuncture » [2, 7-8]]
- « Pour l'auriculothérapie et le laser, les études sont trop peu nombreuses pour savoir. » [Q3 table,
  « Auriculothérapie », « Laser » [2]]
- « Si vous essayez l'acupuncture, adressez-vous à un professionnel de santé formé. » [Q3 §8 ;
  Q3 §6 [22-25] ; S3-a (remboursement chez un médecin acupuncteur conventionné)]
- *Illustration* : une oreille stylisée sur laquelle s'allument puis s'éteignent de petits points ; un
  fin rayon passe et s'efface.
- *Objectifs* : les trois.

**C4 — Huiles essentielles et plantes**
- « Ni les huiles essentielles ni les compléments à base de plantes n'ont montré qu'ils aident à
  arrêter. » [Q3 table, « Aromathérapie », « Millepertuis, SAMe » [9-10][13-14] ; S3-a]
- « Naturel ne veut pas dire sans danger : une huile essentielle ne s'avale pas, et se garde hors de
  portée des enfants. » [Q3 §6 [26-27] ; Q3 §7 (« “Naturel” n'est pas un critère d'efficacité »)]
- « Une plante peut aussi gêner l'effet d'un médicament : demandez à un pharmacien avant d'en prendre. »
  [Q3 §6 [14] ; Q3 §9]
- *Illustration* : un petit flacon et une feuille ; le flacon monte sur une étagère haute ; à côté, une
  croix verte de pharmacie s'allume.
- *Objectifs* : les trois.

**C5 — Ce qui a fait ses preuves**
- « Les substituts nicotiniques et l'accompagnement par un professionnel augmentent nettement les
  chances d'arrêter : c'est démontré. » [Q3 §7 [5][29-31] ; D1 p. 22 ; S3-a]
- « Associer deux formes de substituts fait mieux qu'une seule. » [Q3 §7 [5][29] ; L4 B7 (même
  constat, texte validé) ; D1 p. 22]
- « Bouger quelques minutes, ou observer l'envie sans y céder, aide aussi sur le moment : ce sont des
  outils contre l'envie, pas des méthodes d'arrêt. » [Q3 §8 [12][17] ; Q3 table, « Activité
  physique », « Pleine conscience »]
- *Illustration* : un chemin en montée avec deux rampes (le dessin de L4 A7) ; sur le bas-côté, une
  silhouette qui marche et une vague qui retombe.
- *Lien* : vers l'outil « Surfer sur l'envie » (`outil-surfer`) — **cible neuve**, arbitrage n° 6.
- *Objectifs* : les trois ; pour « je diminue », la première phrase parle de l'arrêt et reste vraie
  (réduire pour arrêter donne des taux d'arrêt proches de l'arrêt d'emblée, Q3 §7 [29]).

**C6 — Si vous voulez essayer**
- « Si une de ces méthodes vous tente, vous pouvez l'essayer en plus de ce qui a fait ses preuves, pas
  à la place. » [Q3 §8 (« message central ») ; S3-a]
- « Méfiez-vous d'un résultat garanti, d'un prix élevé payé d'avance, ou d'un conseil d'arrêter un
  traitement. » [Q3 §8 (« repères de prudence »)]
- « Si cela n'a pas marché, ce n'est pas un échec : les méthodes qui ont fait leurs preuves restent
  là. » [Q3 §8 [18] ; L4 A4 (« Ce n'est pas un échec », texte validé)]
- *Illustration* : deux chemins se rejoignent en un seul ; une étiquette « garanti » se décroche d'un
  panneau et tombe.
- *Objectifs* : les trois.

**C7 — Se faire aider**
- « Ces séances sont en général payantes et pas toujours remboursées ; les substituts, eux, sont pour
  la plupart remboursés sur prescription. » [S3-a ; D6 (ameli, 4 décembre 2025)]
- « Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un
  médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89. »
  [`RENVOI_ARRET`, mot pour mot (L3-aj G1 n° 8) ; Q3 §9]
- *Illustration* : un combiné affiche « 39 89 » ; à côté, une ordonnance se plie et entre dans une
  enveloppe.
- *Objectifs* : les trois.

### Le quiz — à relire (G1)

**C-1** « Que veut dire « l'efficacité de l'hypnose n'a pas été prouvée » ? »
- ✔ « Les études ne permettent pas encore de conclure. » → « Oui : elles sont trop peu nombreuses ou
  trop fragiles pour conclure, dans un sens comme dans l'autre. » [Q3 §8]
- « L'hypnose ne marche pas, c'est démontré. » → « Pas tout à fait : on ne sait pas encore. Pas prouvée
  ne veut pas dire inefficace. » [Q3 synthèse ; Q3 table (« L'hypnose ne marche pas » à éviter)]
- « L'hypnose est interdite. » → « Pas tout à fait : on peut l'essayer si on le souhaite, en plus de ce
  qui a fait ses preuves. » [S3-a ; Q3 §8]

**C-2** « Chloé utilise des substituts pour arrêter, et voudrait essayer aussi l'acupuncture.
Qu'est-ce qui est le plus juste ? »
- ✔ « Elle peut l'essayer en plus des substituts et d'un accompagnement. » → « Oui : en plus de ce qui
  a fait ses preuves, pas à la place. Mieux vaut s'adresser à un professionnel de santé formé. » [Q3 §8 ;
  S3-a]
- « Elle peut arrêter ses substituts, puisque l'acupuncture suffit. » → « Pas tout à fait : aucun effet
  de l'acupuncture n'est démontré à long terme. Les substituts et l'accompagnement, eux, ont fait leurs
  preuves. » [Q3 table, « Acupuncture » ; Q3 §7]

**C-3** « Les huiles essentielles sont naturelles. Donc… »
- ✔ « … elles ne sont pas forcément sans danger. » → « Oui : une huile essentielle ne s'avale pas, et
  se garde hors de portée des enfants. Et aucune étude ne montre qu'elle aide à arrêter. » [Q3 §6
  [26-27] ; Q3 table, « Aromathérapie »]
- « … elles aident forcément à arrêter. » → « Pas tout à fait : aucune étude ne montre qu'elles aident à
  arrêter. Naturel ne veut pas dire efficace. » [Q3 table ; Q3 §7]
- « … on peut en prendre sans demander conseil. » → « Pas tout à fait : une plante ou une huile peut
  gêner l'effet d'un médicament, ou être toxique si on l'avale. Mieux vaut demander à un pharmacien
  avant. » [Q3 §6 [14][26-27] ; Q3 §9]

**C-4** « Un cabinet promet d'arrêter de fumer en une séance, résultat garanti, à payer d'avance.
Qu'en penser ? »
- ✔ « Mieux vaut s'en méfier. » → « Oui : aucune méthode ne garantit l'arrêt. Un résultat garanti ou
  un prix élevé payé d'avance sont des signaux d'alerte. » [Q3 §8 (« repères de prudence ») ; Q3 §6
  [20]]
- « C'est sûrement une bonne méthode. » → « Pas tout à fait : aucune méthode ne garantit l'arrêt en une
  séance. Les substituts et l'accompagnement augmentent les chances, sans rien promettre. » [Q3 §7, §8]

### Ce qui ne s'affiche pas

- Aucun chiffre : ni les RR non significatifs (hypnose 1,21, acupuncture 1,10, activité physique 1,08,
  méditation 1,88), ni les odds ratios, ni « 3 participants », ni « 60 % », ni les taux d'effets
  indésirables pour 10 000 séances, ni aucune concentration d'huile essentielle ou dose de complément
  (Q3 chiffres). Le « 16 sur 100 contre 10 sur 100 » des substituts, que le rapport dit affichable :
  arbitrage n° 3.
- « L'hypnose ne marche pas » ; « arrêter en une séance » (promesse) ; « l'acupuncture supprime le
  manque » ; « une graine sur l'oreille pour ne plus fumer » ; « méthode laser efficace à X % » ;
  « le poivre noir coupe l'envie de fumer » ; « la méditation fait arrêter de fumer » ; « le sport aide
  à arrêter » ; « un coup de pouce naturel » (Q3 table).
- « Ça peut marcher pour vous » sans réserve ; tout pourcentage de réussite (Q3 §8).
- « Inefficace » pour une méthode autre que l'électrostimulation (Q3 §8) ; et « 6 lignes directrices
  sur 22 les déclarent inefficaces » (va au-delà des données Cochrane ; Q3 §5).
- La HAS citée sur ces méthodes (libellé non relevé ; Q3 §5).
- La cytisine présentée comme un produit naturel (c'est un médicament ; Q3 §7).
- Tout montant de séance ou de remboursement (S3-a n'en donne pas ; prix variables).

---

## D. Ce que le code devra savoir (pour S16 et S17, sans rien trancher)

- **Le contrôle de contenu ne change pas** : tous les textes ci-dessus ont été écrits pour passer
  `controleTextes.ts` et `controleDossiers.ts` tels qu'ils sont (contrôle fait à la main, §0). Si ta
  relecture réécrit une phrase, elle repasse au même crible.
- **Sept tuiles au lieu de quatre** dans Comprendre, deux par rangée : la dernière rangée n'a qu'une
  tuile. L'écran de fin d'un dossier (« Les autres dossiers ») en listera six au lieu de trois
  (`L4-apprendre.md`, « Forme arrêtée » §4 et §6) — conséquence mécanique, à juger à l'écran (S18).
- **Le lien de sécurité** part de A8 et B8 : cible existante, aucun changement de type.
- **Les liens vers un outil** (A3, A6, C5) n'existent pas dans le type (`CibleLien` =
  `'securite' | 'frise'`) : seulement si l'arbitrage n° 6 les retient.
- **« Lu »** : la clé `etp.patient.dossiers` accueille les nouveaux identifiants sans migration
  (identifiant inconnu ignoré, `L4-apprendre.md` « Forme arrêtée » §5).

## E. Ce qui reste à chercher (aucune requête posée : chaque point attend ton accord)

1. **Repères nationaux de nutrition et d'activité** (`mangerbouger.fr`) : relever au navigateur la
   phrase sur les fruits, légumes, légumes secs, boissons sucrées, et le repère « 30 minutes » —
   lève les deux « preuve à compléter » (A5, A6).
2. **HAS 2014, texte intégral** (D1, déjà téléchargé en L2) : chercher ce qu'elle écrit du poids
   (au-delà de la page 33) et des méthodes alternatives (hypnose, acupuncture) ; aucun écran n'en
   dépend aujourd'hui.
3. **Document HAS « Éviter la prise de poids au moment de l'arrêt »** (outil de Tabac Info Service
   listé par la HAS, S1-c) : non ouvert.
4. **Une position française postérieure à 2021 sur la vapoteuse** (HAS en cours d'actualisation, note
   de cadrage de 2023 ; HCSP) : non cherchée. Elle trancherait d'elle-même l'arbitrage n° 4.
5. **Le dépliant « Que contient cet aérosol ? »** de Tabac Info Service (S2-a) : non ouvert.

---

## Arbitrages

Dix choix, chacun avec ses options, ma recommandation **et son revers**. Aucun n'est tranché dans le
texte : un écran qui en dépend est écrit dans l'option recommandée, et l'autre option est donnée ici,
prête à le remplacer.

1. **Titres et vignettes des trois dossiers.** Dans le ton des quatre existants (« Pourquoi c'est si
   dur », « Un écart, et après ? ») :
   - poids : (a) **« Et le poids ? »** ; (b) « La prise de poids à l'arrêt » ;
   - vapoteuse : (a) **« La vapoteuse pour arrêter »** ; (b) « Vapoter pour arrêter de fumer » ;
   - méthodes : (a) **« Hypnose, acupuncture et autres »** ; (b) « Les méthodes dites alternatives ».
   Vignettes : celles décrites en tête des sections A, B, C. **Recommandation : (a) pour les trois** —
   des mots que la personne emploie elle-même, compris sans explication. *Revers* : « Et le poids ? »
   ne dit pas qu'il s'agit de l'arrêt (le contexte de l'app le dit) ; « Hypnose, acupuncture et
   autres » met deux méthodes en avant et range les huiles essentielles dans « autres ».

2. **L'ordre dans la liste de Comprendre.** (a) **Les trois après les quatre existants**, dans l'ordre
   de ta décision : poids, vapoteuse, méthodes ; (b) la vapoteuse juste après « Nicotine et fumée »
   (dont elle prolonge l'écran B1), les deux autres en fin de liste. **Recommandation : (a)** — rien ne
   bouge pour qui connaît déjà les quatre dossiers, et le registre (`DOSSIERS`) n'est qu'allongé.
   *Revers* : la vapoteuse arrive en sixième position, loin du dossier qu'elle prolonge, alors que
   c'est le sujet le plus demandé à Tabac Info Service des trois.

3. **Les chiffres affichés.** L4 n'en affiche que trois, ceux que les rapports disaient affichables.
   Ici, les rapports en disent affichables : « environ une sur six perd du poids », « 4 à 5 kilos en
   moyenne », « les trois premiers mois », le repère « 30 minutes par jour » (Q1) ; « 8 à 10 sur 100
   contre 6 » (Q2, avec réserve) ; « 16 sur 100 contre 10 » (Q3).
   (a) **Les seuls chiffres du poids** (A1, A2) et le repère des 30 minutes (A6) ; aucun chiffre
   d'efficacité dans les dossiers B et C ; (b) aucun chiffre du tout : A1 devient « …, mais pas toutes :
   certaines en perdent même. », A2 « En moyenne, on prend quelques kilos, surtout pendant les premiers
   mois. », A6 perd sa troisième phrase ; (c) tous les chiffres dits affichables, efficacité comprise.
   **Recommandation : (a)** — pour le poids, le chiffre est la réponse même à la crainte (« combien ? »),
   Tabac Info Service l'affiche déjà, et il ne touche à aucun risque. *Revers* : une moyenne s'entend
   comme une prévision (« je vais prendre 5 kilos ») malgré A1 ; « une sur six » peut être lu comme une
   promesse ; et deux chiffres de plus entrent dans une app qui en affichait trois.

4. **La vapoteuse : ce que l'écran B3 dit de son efficacité** (les avis français et les études
   récentes divergent ; voir §B, « Divergence »).
   (a) **Les deux, dans cet ordre** (texte écrit en B3) : les études, l'accompagnement des études, puis
   la position française ; (b) **les avis français seuls** — B3 devient : « La vapoteuse n'est pas un
   médicament, et les autorités de santé françaises ne la recommandent pas comme traitement pour
   arrêter. » [D1 p. 39 (AE) ; D5 reco n° 1 ; S2-a] / « Pour une personne qui l'a choisie, elles
   conseillent de l'utiliser avec un accompagnement, dans le but d'arrêter complètement de fumer. »
   [D1 p. 39 (AE) ; D5 reco n° 9] ; (c) les études seules (la phrase 1 et la phrase 2 de B3).
   **Recommandation : (a)** — c'est ce que la personne trouvera ailleurs dans les deux sens ; taire la
   revue Cochrane 2026 (certitude élevée) ou taire la HAS et le HCSP serait inexact. *Revers* : l'app
   affiche une préférence française (« d'abord les substituts ») à côté d'un résultat qui la nuance, ce
   que la convention « les sources françaises priment » évite ailleurs ; et si la HAS actualise sa
   recommandation, l'écran est à reprendre (point E 4).

5. **La vapoteuse : à qui demander conseil pour le matériel et le dosage** (B8).
   (a) **Les professionnels de la liste habituelle et le 39 89**, sans boutique (texte écrit) ;
   (b) ajouter « une boutique spécialisée », comme le propose le rapport (Q2 §4). **Recommandation :
   (a)** — l'app ne renvoie qu'à des soignants et à un service public. *Revers* : en France, c'est
   souvent en boutique que l'on choisit son matériel, et la phrase peut paraître ignorer ce conseil
   pratique ; un pharmacien ne vend pas de vapoteuse.

6. **Les liens d'un écran vers un outil ou un écran voisin.**
   (a) **Une cible neuve « outil »** (`CibleLien` étendu, avec l'identifiant de l'outil), pour trois
   liens : A3 → « Occuper les mains et la bouche », A6 → « Bouger 10 minutes », C5 → « Surfer sur
   l'envie » ; (b) aucun lien vers un outil : A3, A6 et C5 restent sans lien ; (c) dans les deux cas,
   **le lien de sécurité existant** part de A8 et B8 (sa section porte l'insuline, la grossesse, le
   problème cardiaque récent, les signes d'urgence), avec son libellé actuel « Quand demander conseil
   avant d'ajuster seul. ». **Recommandation : (a) et (c)** — l'outil est le geste que l'écran conseille,
   à un toucher. *Revers* : (a) change le type et le lecteur des dossiers (S16 : un cas de plus à coder
   et à tester), et ouvre une liste qu'il faudra tenir fermée ; (c) le libellé du lien parle d'« ajuster »,
   ce qui vise les substituts plus que le poids ou la vapoteuse — un libellé propre serait une phrase
   nouvelle, à valider.

7. **Le poids : repérer une restriction alimentaire, sans diagnostiquer** (A8, seconde phrase).
   (a) **« … ou si vous sautez souvent des repas pour le contrôler … »** (texte écrit) ; (b) la formule
   complète du rapport, « … si vous sautez souvent des repas, vous faites vomir, … » (Q1 messages,
   « Orientation ») ; (c) rien de précis : « Si votre poids vous inquiète beaucoup, parlez-en … ».
   **Recommandation : (a)** — un signe que chacun peut reconnaître chez soi, sans mot qui choque sur un
   écran grand public. *Revers* : les vomissements, que le rapport lie le plus fortement à « fumer pour
   contrôler son poids » (Q1 §8 [8]), ne sont pas nommés : la personne concernée peut ne pas s'y
   reconnaître.

8. **« Je diminue » : un écran propre en tête du dossier poids ?** (sur le modèle de L4 F0).
   (a) **Aucun écran propre** : les huit écrans parlent de l'arrêt, que la personne qui diminue lit comme
   à venir ; (b) un écran A0, montré à « je diminue » seulement : « Ce dossier parle du poids à l'arrêt
   complet du tabac. » / « Quand on diminue, les études ne disent pas ce qui se passe pour le poids. »
   [Q1, dernier paragraphe]. **Recommandation : (a)**. *Revers* : la personne qui diminue et voit son
   poids bouger ne trouve aucune phrase pour elle ; et (b) porterait le dossier à neuf écrans pour elle,
   au-dessus de la limite de huit.

9. **Les suggestions « Pour vous » et la carte « À lire aujourd'hui ».** (a) **Aucune règle pour les
   trois dossiers neufs** : ils sont dans la grille, lisibles par tous, jamais mis en avant ; (b) des
   règles neuves (par exemple une réponse de test liée à la crainte du poids), qui passeraient par leur
   propre relecture, comme la table du §I de L4. **Recommandation : (a)** — aucune entrée existante des
   règles (`moteur.ts`, `regles.ts`) ne dit rien du poids, de la vapoteuse ou des méthodes alternatives,
   et en créer une dirait quelque chose de la personne. *Revers* : ces trois dossiers ne sont jamais
   proposés, seulement trouvés en faisant défiler Comprendre.

10. **Les méthodes nommées dans le dossier C.** (a) **Les quatre de Tabac Info Service, plus le laser
    (C3) et les compléments à base de plantes (C4)**, sourcés par le rapport Q3 (texte écrit) ; (b) les
    quatre de Tabac Info Service seulement : C3 perd « et le laser » (titre « Acupuncture et
    auriculothérapie »), C4 devient « Aucune étude ne permet de dire que les huiles essentielles aident
    à arrêter. » et perd sa troisième phrase. **Recommandation : (a)** — les plantes portent le seul
    risque d'interaction du dossier, et le laser est vendu avec des promesses chiffrées (Q3 §6). *Revers* :
    deux sujets que la source française de référence ne traite pas, appuyés sur un rapport seul.
