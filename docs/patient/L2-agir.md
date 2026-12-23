# L2 « Agir » — doc d'autorité (app patient sevrage)

> **Statut : brouillon soumis à la gate G1 (relecture clinique de Thibault). Aucun code, aucun plan
> avant validation.** Rédigé le 2026-12-09 à partir de trois rapports OpenEvidence bruts, non retouchés.
> **Mise à jour du 2026-12-09 (soir)** : Thibault a rendu deux arbitrages (§H) ; les RCP français, la
> HAS 2014 et les textes sur les logiciels dispositifs médicaux ont été lus en ligne (**§I**). **Les
> sources françaises prennent le pas sur les rapports OpenEvidence quand elles divergent** : le §I
> corrige plusieurs points des §A à §G, qui sont laissés tels qu'ils ont été rédigés.
> Rapports :
> - `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L2-q1.md` (**Q1** — observer et ajuster, écrans A, B, C)
> - `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L2-q2.md` (**Q2** — parcours dans le temps et limites, écrans D, E)
> - `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L2-q3.md` (**Q3** — compagnon scripté et carnet, écrans F, G)
>
> Cadrage des écrans A à G : `docs/evidence-tabac/2026-12-09-prompt-openevidence-app-patient-L2.md`.
> Décision de départ : `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`
> (lot L2, point ouvert n° 2 levé le 2026-12-09).
>
> Convention de citation : « Q1 §2 [3] » = rapport Q1, section 2, référence n° 3 **de ce rapport**
> (les numérotations diffèrent d'un rapport à l'autre). Les rapports sont des **sources probantes
> brutes** ; ce document en tire des propositions de conception. Ce qui est de ma plume (non sourcé)
> est marqué **[proposition]**.

## 0. Contraintes de conception arrêtées (non rediscutées ici)

1. **L'outil ne suggère pas de dose, il explique seulement comment la moduler** (Thibault, 2026-12-09).
   Aucun calcul, aucune dose proposée, aucune règle du compagnon qui aboutisse à un chiffre.
2. **Compagnon scripté** : conseils écrits d'avance, choisis par règles ; pas d'IA conversationnelle.
3. **Rien n'est verrouillé** : le profil et le carnet mettent en avant, ils ne ferment aucun contenu.
4. Invariants : rien ne quitte l'appareil, pas de réseau, pas de dépendance runtime, balance
   décisionnelle écartée (R9).
5. **Acquis non redemandés** : bonnes pratiques et erreurs par forme (module 3, validées le
   2026-07-01) ; les 14 outils comportementaux, le faux pas et la reprise immédiate (rapport du
   2026-07-10) ; formulations de restitution à proscrire (`L1-se-comprendre.md` §D).
6. **État du code** : la titration du patch n'existe aujourd'hui **que côté consultation**
   (`src/components/TitrationPatch.tsx`, module 3). L'app patient n'en montre rien
   (`PatientSubstituts.tsx` retire même le renvoi « cf. titration »). L2 est donc le lot où la
   modulation de dose arriverait devant un patient seul.

## 1. Ce qui bloque ou affaiblit, à lire avant tout le reste

À signaler plutôt qu'à lisser :

| # | Constat | Conséquence pour L2 |
| --- | --- | --- |
| 1 | **La méthode de titration validée dans le projet n'est pas étayée, et l'est en partie contredite.** Le rythme « tous les 2 à 3 jours » est compatible avec la pharmacocinétique du patch ; **le pas d'un quart n'a jamais été évalué** ; **la découpe est contraire aux notices** et hors AMM ; **aucune donnée** sur une dose de nuit plus faible (Q1 §5, §6, §8). OpenEvidence classe « quart de patch, pas d'ajustement chiffré » parmi les repères **à ne pas montrer** au patient (Q1, tableau). | C'est le point central de la G1 (§C, arbitrage n° 1). Ce contenu est validé par Thibault pour la consultation, où il est présent ; la question est de savoir s'il passe tel quel dans une app utilisée seule, remise aussi par d'autres soignants. |
| 2 | **Aucune donnée sur l'auto-ajustement sans soignant.** Tous les essais d'adaptation de dose (cotinine, patchs à forte dose, auto-titration jusqu'à 35 mg) étaient encadrés (Q1 §4). | Le « protocole d'exploration » est un choix de conception, pas une intervention évaluée. À dire tel quel. |
| 3 | **Une personne seule ne sait pas distinguer de façon fiable le manque de l'excès** : aucune étude ne le valide, et la notice reconnaît la difficulté, surtout si la personne fume encore (Q1 §3 [4]). Nausées, céphalées, troubles du sommeil et irritabilité apparaissent des deux côtés. | L'app ne présente **jamais un symptôme isolé comme preuve** d'excès ou de manque (§B). La règle actuelle du module 3 (« nausées, écœurement, céphalées, palpitations, rêves intenses → revenir à la dose précédente ») mélange des signes d'excès et des effets indésirables courants. |
| 4 | **Compagnon relié au carnet : c'est lui qui touche à la limite réglementaire**, pas l'explication de la modulation. Croiser les données du carnet avec le traitement pour conclure quelque chose **sur la personne** ferait très probablement de l'outil un dispositif médical ; que les règles soient simples, sans IA, gratuites et sans collecte n'y change rien (Q3 §5). Des règles qui orientent vers un contenu **générique** restent défendables, « en zone grise ». | L'arbitrage du 2026-12-09 couvre le protocole. Il ne couvre pas d'emblée le lien carnet → conseil (§G, arbitrage n° 5). |
| 5 | **Les sources françaises manquent dans les trois rapports.** Ni la HAS 2014, ni la Société francophone de tabacologie, ni aucun RCP français ne sont cités : leurs positions sont « résumées de façon générale », et les notices citées sont **américaines** (FDA). OpenEvidence demande lui-même de reprendre les libellés sur les originaux (Q1 en-tête, Q2 en-tête). | Tout ce qui dépend d'une notice (découpe, fumer sous patch, retrait au coucher, âge, doses maximales, patch 16 h) est **à vérifier sur les RCP français** avant affichage. Recherche à faire, comme pour les textes des tests en L1. |
| 6 | **Le volet réglementaire repose sur des sources secondaires** (trois articles de revue, Q3 [30-32]) ; ni le règlement, ni le guide MDCG 2019-11, ni l'arrêt C-329/16 ne sont cités sur leur texte ; aucun avis de l'ANSM ou de la HAS n'a été trouvé. OpenEvidence précise que le guide a été révisé. | Lecture indicative, pas un avis juridique. Le seul moyen de trancher est une demande de qualification à l'ANSM (Q3 §5). |
| 7 | **Les applications utilisées seules n'ont pas d'effet démontré sur l'arrêt** (Cochrane 2019 : RR 1,00, certitude très faible ; essai Smoke Free : 6,8 % contre 7,0 %) (Q3 §8 [1][45]). | Ne rien promettre. Phrase d'honnêteté proposée au §F. |
| 8 | **Erreur de mon prompt, corrigée par OpenEvidence** : j'avais écrit « sevrage de caféine ». À l'arrêt du tabac, c'est surtout un **excès** de caféine qui survient, à consommation égale (Q1 §2 [13][16]). | Repris correctement au §B. |
| 9 | **Références de seconde main ou mal appariées** : le résultat de Lindson 2019 chez l'adulte est cité via un article de pédiatrie (Q1 [1], Q3 [26]) ; le délai de la première cigarette comme prédicteur renvoie à un article sur sommeil et douleur (Q3 [11]) ; « la HAS ne le mentionne pas dans ce sens » (Q3 §2) n'a pas de référence. | Sans effet sur le fond (la revue Cochrane 2023 confirme, Q1 [2]), mais ces références ne sont pas à recopier dans l'app. |
| 10 | **Deux rapports ne disent pas la même chose** sur le patch gardé après un écart : « ne change pas l'arrêt » (Q1 §9 [2]) ; « aide à retrouver l'abstinence » en analyse post hoc, et pas de différence dans le seul essai randomisé (Q2 §1 [3][11]). | Formulation prudente au §D : on garde le patch, sans dire que cela « marche mieux ». |

## A. Mémo substituts enrichi

Source : Q1 §1, §9 ; Q2 §6 ; Q3 §4 (repères pharmacologiques).

### Ce que disent les sources

- **Associer un patch et une forme à action rapide** est le point le mieux établi du lot : certitude
  élevée, RR 1,25 (Lindson 2019), confirmé par la mise à jour de 2023 (Q1 §1 [2]). C'est la première
  intention pour l'ACC 2018 ; l'ATS 2020 préfère la varénicline au patch seul (Q1 §1 [3][9-10]).
- **Rôle de chaque forme** : le patch met plusieurs heures à atteindre son pic et donne un niveau
  stable ; les formes orales agissent en 20 à 30 minutes et leur effet retombe en 2 heures environ ; le
  spray en 10 minutes environ (Q1 §2 [7][14-15] ; Q3 §4 [25]). **Une envie au réveil ou une envie
  soudaine ne se corrige pas avec le patch.**
- **Technique** : boissons acides et café réduisent l'absorption des formes orales ; pas de boisson ni
  d'aliment 15 minutes avant et pendant la prise (Q2 §6 [6][13] ; Q3 §4 [13]). Les fumeurs
  sous-utilisent les formes orales quand personne ne leur explique comment s'en servir (Q3 §4 [13]).
- **Effets indésirables courants, liés à la technique plus qu'à la dose** : irritation cutanée du patch,
  hoquet, irritation buccale, brûlures d'estomac. Conduites simples : changer de site chaque jour ;
  mâcher lentement puis garder contre la joue ; ne pas avaler la salive (Q2 §6).
- **Idées fausses** : seuls 22 à 30 % des fumeurs savent que les substituts sont beaucoup moins nocifs
  que la cigarette (quatre pays, **pas de donnée française**) (Q1 §9 [27]). Faits à opposer : la
  dépendance aux substituts est rare, l'usage prolongé sans danger démontré, rien ne montre qu'ils
  causent un cancer (Q1 §9 [3][6][8][28]).
- **Corriger ces idées améliore-t-il l'observance ?** L'éducation seule a des résultats inconstants ;
  fixer des attentes réalistes a amélioré l'observance, surtout avec un suivi. **Aucun essai par
  application seule** (Q1 §9 [29]).

### Ce que j'en retiens **[proposition]**

1. Le mémo gagne trois contenus neufs : **pourquoi associer deux formes** ; **à quoi sert chaque
   forme** (fond stable / envie du moment) ; **idées fausses** (dépendance au substitut, cancer, fumer
   avec un patch).
2. Formulation de l'association : « associer deux formes aide davantage de personnes à arrêter »,
   **sans chiffre**, suivie de « parlez-en à votre pharmacien ou médecin ». Dire « prenez un patch et
   une gomme » serait un conseil de forme (`L1-se-comprendre.md` §D).
3. La consigne « pas de café ni de boisson acide juste avant » complète les bonnes pratiques par forme
   déjà validées ; à ajouter au contenu partagé `src/content/tabac/`, donc aussi à la consultation.
4. **Aucun nom de marque** : les substituts sont des médicaments, citer une marque expose au régime de
   la publicité auprès du public (Q3 §5).

### Chiffres non affichables

RR, pourcentages d'effets indésirables (sources hétérogènes : préférer « fréquent, souvent passager »),
doses des essais.

## B. Protocole d'exploration — « observer »

Source : Q1 §2, §3 ; Q2 §4, §10.

### Ce que disent les sources

- **Signes de manque les mieux établis** : envie de fumer, irritabilité, anxiété, agitation, humeur
  basse, difficultés de concentration, faim accrue, insomnie. Début dans les heures qui suivent, pic
  dans la première semaine, atténuation en 2 à 4 semaines ; appétit, envies et humeur peuvent durer
  plusieurs mois (Q1 §2 [6][11-13]).
- **Signes d'excès établis** : nausées, vomissements, vertiges, faiblesse, cœur rapide ou
  palpitations, sueurs (Q1 §3 [4-5]).
- **Ce qui oriente** : palpitations, nausées et sueurs relèvent plutôt de l'excès ; anxiété, nervosité
  et irritabilité plutôt du manque (Q1 §3 [4]).
- **Fréquence** : l'excès sous substituts est **rare et transitoire**, même si la personne fume ; le
  **sous-dosage est fréquent** (Q1 §3 [6][11]).
- **Les effets indésirables courants ne sont pas des signes d'excès** : sous patch, troubles du sommeil
  et rêves intenses concernent environ une personne sur dix (Q1 §3 [7]). L'insomnie peut venir de la
  nicotine nocturne comme d'un sous-dosage (Q1 §3 [17]).
- **Ce qui imite** : à l'arrêt du tabac, la caféine s'élimine moins vite ; à consommation égale, la
  personne peut se retrouver en excès de caféine (anxiété, insomnie, palpitations), ce qui imite **à la
  fois** le manque et l'excès de nicotine. L'anxiété et le manque de sommeil reproduisent
  l'irritabilité et la difficulté de concentration. **Aucune donnée ne permet de les distinguer du
  manque par l'auto-observation** (Q1 §2 [13][16]).
- **Signes d'une baisse trop rapide** : retour des signes de manque (Q2 §4 [6][19]).

### Ce que j'en retiens **[proposition]**

1. Présenter **deux familles de signes et une zone commune**, jamais une liste unique de « signes de
   surdosage » : *plutôt trop peu* (envie, irritabilité, nervosité, concentration, faim) ; *plutôt
   trop* (nausées, cœur qui bat vite, sueurs, vertiges) ; *les deux possibles* (maux de tête, sommeil).
2. Message d'ouverture : « manquer de nicotine est fréquent, en avoir trop est rare et passe vite ».
   C'est le message central que retient OpenEvidence (Q1 en-tête [6]).
3. **Le café** : un repère simple et utile, « si vous êtes agité ou dormez mal, essayez de boire moins
   de café » (formulation d'OpenEvidence, Q2 §8).
4. **Rêves intenses et sommeil** sortent de la liste des signes d'excès : c'est un effet courant du
   patch porté la nuit, dont la conduite est prévue par la notice (§C).
5. « Observer » s'appuie sur le carnet existant ; rien n'oblige à noter (§F : l'auto-observation n'a
   pas d'effet propre démontré).

### Non trouvé par OpenEvidence

Toute validation de la capacité d'une personne seule à distinguer manque et excès.

> **Texte validé par Thibault le 2026-12-22** (section « Observer » de l'app, à la place de « En avoir
> trop est rare, et sans danger. », plus affirmatif que les données) : « En avoir trop est rare. Les
> signes sont désagréables et passent en revenant à l'étape précédente. Les signes qui demandent un avis
> rapide sont dans « Les limites ». » Décision :
> `docs/decisions/2026-12-22-app-patient-corrections-audit.md`, « Textes » 13.
>
> **Mots de tous les jours validés le 2026-12-23** dans les deux listes de signes, à la place de ceux de la
> HAS : fébrilité → « nervosité, agitation » ; céphalées → « maux de tête » ; lipothymies → « impression de
> malaise, tête qui tourne ». Décision : `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 11.

## C. Protocole d'exploration — « ajuster »

Source : Q1 §4 à §8. **C'est la section qui demande vos arbitrages.**

### Ce que disent les sources

- **Délai avant de juger un patch** : concentrations stables en 2 à 3 jours ; la pratique encadrée
  attend plus de 3 jours. Le repère « attendre quelques jours avant de juger » est **défendable**
  (Q1 §5 [20-22]).
- **Sens de l'ajustement** : les recommandations jugent une adaptation envisageable, à la hausse si le
  risque de rechute est élevé, à la baisse en cas d'effets indésirables, **toujours « cliniquement »**
  (Q1 §4 [6][11]).
- **La règle du quart de patch** : rythme compatible avec la pharmacocinétique ; pas d'un quart jamais
  évalué ; mise en œuvre par découpage contredite par les notices. « Ni étayée ni testée, et en partie
  contredite. » L'ajustement par paliers en ajoutant des patchs de dosage commercialisé existe en
  tabacologie, sous suivi (Q1 §5 [5]).
- **Découper un patch** : la notice américaine l'interdit ; les RCP français ne le prévoient pas (à
  vérifier, constat n° 5). Patch à réservoir : la découpe supprime le contrôle de libération. Patch
  matriciel : libération en théorie proportionnelle à la surface, **non validée**. **Aucune donnée ne
  quantifie la dose délivrée par un patch découpé.** Risque le plus concret : des **fragments conservés
  à la maison**, dangereux pour un enfant (Q1 §6 [4-5]).
- **Dose maximale** : aucune borne démontrée ; les essais vont jusqu'à 42-44 mg par jour, sans gain
  d'efficacité sur 21-22 mg (certitude modérée) ; événements graves trop rares pour conclure. Pas
  d'excès d'événements cardiovasculaires majeurs ; davantage d'événements mineurs (tachycardie)
  (Q1 §4, §7 [2][23-24]). OpenEvidence en tire : **toute hausse au-delà de la notice passe par un
  soignant** (Q1 en-tête).
- **À la demande ou à heure fixe** pour les formes rapides : pas de différence d'efficacité
  (Q1 §4 [2]).
- **Jour et nuit** : le patch de 24 h contrôle mieux l'envie du réveil, avec plus de troubles du
  sommeil ; pas de différence démontrée sur l'arrêt. Rêves intenses ou insomnie : **retirer le patch au
  coucher** est l'option des notices. **Dose plus faible la nuit : aucune donnée** (Q1 §8 [2][3][5][17]).

### Écart avec le contenu validé du projet

| Contenu validé (module 3, `contenu-modules-tabac.md`) | Ce que dit Q1 |
| --- | --- |
| Ajuster par ¼ de patch, patchs sécables | Pas jamais évalué ; découpe hors AMM, contraire aux notices |
| Tous les 2 à 3 jours | Compatible avec l'état d'équilibre du patch |
| Pas de dose maximale, le ressenti borne | Aucune borne démontrée, mais uniquement dans des essais encadrés ; au-delà de la notice : soignant |
| Signes de surdosage : nausées, écœurement, céphalées, palpitations, rêves intenses | Nausées et palpitations : oui. Céphalées : ambiguës. Rêves intenses : effet courant du patch la nuit, pas un excès |
| Dose de nuit plus faible si le sommeil est perturbé | Aucune donnée ; l'option étayée par les notices est le retrait au coucher |

Ce contenu reste le vôtre : c'est votre pratique, tenue en consultation, où vous êtes présent. Je ne
propose pas d'y toucher. La question porte sur **ce qu'en reprend l'app patient**, utilisée seule et
remise aussi par des soignants qui ne pratiquent pas ainsi.

### Trois formes possibles pour « ajuster » **[proposition]**

- **Forme 1 — le principe, sans le geste.** L'app explique dans quel sens et à quel rythme une dose
  se module (quelques jours avant de juger ; plus si l'envie persiste sans signe d'excès ; moins si des
  signes d'excès apparaissent ; retrait au coucher si le sommeil est perturbé), et renvoie le *comment*
  au soignant qui a prescrit. Ni quart, ni découpe. C'est la lecture la plus proche des sources et de
  votre arbitrage (« explique comment la moduler »).
- **Forme 2 — votre méthode, telle quelle.** L'app reprend le quart de patch et le schéma jour/nuit du
  module 3, sous votre responsabilité, comme pour les droits des questionnaires en L1. Elle ajoute
  alors la précaution des fragments à tenir hors de portée des enfants. Hors AMM assumé ; les autres
  soignants qui remettent l'app remettent aussi cette méthode.
- **Forme 3 — votre méthode, sur prescription seulement.** La forme 1 pour tous ; le quart de patch
  n'apparaît que si la personne indique qu'un soignant lui a proposé cette méthode (ou par le QR d'une
  fiche remise en consultation).

**Ma recommandation : forme 1**, avec la forme 3 en repli si vous tenez à retrouver votre méthode dans
l'app. Motif : l'app est faite pour être remise à des patients que vous n'avez jamais vus, et la
découpe est le seul point du lot que les sources contredisent franchement.

> **Décision de Thibault (2026-12-09, soir) : forme 2**, par quart ou demi-patch, avec retrait ou
> diminution au coucher en cas de mauvaise tolérance nocturne (§H). Ma recommandation n'est pas suivie.

> **Texte validé par Thibault le 2026-12-23** (écran « Ajuster mon patch », entre les règles et le
> patch ; remplace celui du 2026-12-22) : « Les notices ne prévoient pas de couper les patchs. Des experts
> réunis par la HAS l'admettent pour ajuster la dose (2014). Certains patchs ne se coupent pas : demandez à
> votre pharmacien. » Source : argumentaire HAS, octobre 2014, p. 267, accord d'experts, absent du texte des
> recommandations : ne jamais écrire « la HAS le recommande ». La découpe reste hors AMM, assumée (§H n° 1).
> Décision : `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 2.

### Chiffres non affichables

Doses des essais (35, 42-44, 84 mg), règle « 1 mg par cigarette », cotinine, « un patch de 21 mg
n'apporte qu'environ la moitié de la nicotine d'un paquet » (pousse à augmenter seul, Q3 [28]), RR.
**Doses maximales** : « respectez le maximum indiqué dans la notice », sans réécrire le chiffre (Q3).

## D. Protocole d'exploration — dans le temps

Source : Q2 §1 à §5.

### Ce que disent les sources

- **Une cigarette sous patch** : pas de problème de sécurité notable ; **on garde le patch**. Le
  message « ne fumez jamais avec un patch » **n'est pas étayé et peut faire abandonner le traitement**
  (Q2 §1 [1-2][6]). Effet sur l'arrêt : incertain (constat n° 10). Un signal à connaître : plus de
  palpitations quand le patch est porté des semaines en continuant de fumer (RR 2,05) (Q2 §1 [4]).
- **Commencer avant la date d'arrêt** : bénéfice possible (RR 1,25), incertain une fois retirés les
  essais à risque de biais ; surtout montré pour le patch. Ce n'est pas un schéma standard des RCP : à
  présenter comme **une option à discuter avec un professionnel** (Q2 §2 [4][9]).
- **Réduire puis arrêter, ou arrêter d'emblée** : résultats équivalents (RR 1,01, 22 essais, certitude
  modérée). **Le choix peut être laissé à la personne** (Q2 §2 [5]).
- **Durée** : au moins 3 mois ; prolonger est possible et sûr ; l'ATS recommande plus de 12 semaines,
  le guide VA 2026 juge la preuve insuffisante (désaccord à garder). L'usage prolongé d'une forme
  rapide relève de la réduction des risques (Q2 §3 [4][6-8][13-16]).
- **Décroissance** : progressive ou d'emblée, les deux acceptables ; **aucun rythme optimal n'est
  établi**. **Revenir à l'étape précédente** si le manque revient : pratique d'experts, aucun essai,
  à présenter comme telle (Q2 §4 [2][4][6][9]).
- **Après une rechute** : il est fréquent d'avoir besoin de plusieurs essais de traitement ; aucun
  essai ne compare « même dose, autre dose, autre forme ». Le choix relève d'un professionnel (Q2 §5).

### Formulations proposées par OpenEvidence, à relire en G1

- « Si vous fumez une cigarette, gardez votre patch. Une cigarette n'efface pas vos efforts. »
  (J'ai retiré « il vous aide à revenir à l'arrêt », non établi : constat n° 10.)
- « Un traitement arrêté trop tôt est une cause fréquente de rechute. On recommande en général
  plusieurs mois, et le prolonger est possible. Utiliser un substitut longtemps est bien moins
  dangereux que fumer. »
- « Si l'envie de fumer, l'irritabilité ou les troubles du sommeil reviennent après une baisse, c'est
  souvent que la baisse était trop rapide. Ce n'est pas un échec. Revenir à l'étape précédente et en
  parler à votre pharmacien ou médecin est une démarche habituelle. »
- « Reprendre fait partie du parcours. Un professionnel pourra vous proposer d'associer deux formes ou
  un autre traitement. »

### Chiffres non affichables

24 et 52 semaines, durée et dose des pré-traitements, 21 mg, 4 mg, seuils en cigarettes par jour.
**Affichable** : « plusieurs mois », « au moins 3 mois », « 15 minutes sans boire ni manger ».

## E. Limites du protocole — quand l'app renvoie au lieu d'expliquer

Source : Q2 §7, §8, §10 ; Q1 §7.

### Situations de renvoi

| Situation | Ce qui fonde la précaution | Formulation proposée par OpenEvidence |
| --- | --- | --- |
| Grossesse | Preuve d'efficacité insuffisante, pas de signal de risque ; en France les substituts sont proposés quand l'arrêt sans médicament échoue | « Pendant la grossesse, les substituts sont possibles et préférables à la cigarette. Le choix de la forme et de la dose se fait avec une sage-femme ou un médecin. » |
| Allaitement | Avis d'experts, seuls les patchs étudiés | « Pendant l'allaitement, les substituts sont possibles ; demandez conseil. » |
| Problème cardiaque récent | Précaution de notice (2 semaines après un infarctus, angor instable, arythmie grave) ; aucun essai dans ce contexte | « Les substituts restent souvent utiles, mais c'est votre médecin qui les règle. » |
| Moins de 18 ans | Peu d'essais ; âge de l'AMM variable selon le produit | App destinée aux adultes : renvoi |
| Suivi pour un trouble psychique | Pas de danger propre des substituts ; c'est l'arrêt du tabac qui modifie certains traitements | « Prévenez votre psychiatre ou médecin : arrêter de fumer peut modifier l'effet de certains traitements. » |
| Épilepsie, insuffisance rénale ou hépatique sévère | Précautions de notice, sans essai dédié | Renvoi |
| Souhait de dépasser la notice | Aucune donnée sans soignant | Renvoi |

### Médicaments dont l'effet change à l'arrêt

Ce sont les composés de la **fumée**, pas la nicotine, qui accélèrent l'élimination de certains
médicaments : **les substituts n'empêchent donc pas le changement**. Les plus importants : clozapine,
olanzapine, théophylline ; aussi warfarine, insuline, caféine. Interactions souvent méconnues, même à
l'hôpital (Q2 §8 [34-37]). OpenEvidence répond **oui** à la question « faut-il le signaler ? » et
propose : « Arrêter de fumer change la façon dont le corps élimine certains médicaments. Si vous
prenez un traitement pour la schizophrénie ou un trouble de l'humeur, pour l'asthme, un anticoagulant
ou de l'insuline, prévenez votre médecin ou pharmacien dans les jours qui suivent l'arrêt. Ne modifiez
rien vous-même. »

> **Texte validé par Thibault le 2026-12-23** (« Les limites ») : « Prévenez votre médecin ou votre pharmacien
> avant d'arrêter, ou si vous fumez nettement moins. Ne modifiez rien vous-même. Cette liste n'est pas
> complète : dites-lui tout ce que vous prenez, surtout un traitement psychiatrique. » S'ajoutent à la liste la
> **méthadone** (traitement de substitution aux opiacés) et le **ropinirole** (maladie de Parkinson), relevés
> dans les RCP et les notices. Décision : `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 6.

### Signes qui font consulter

- **15 ou 112** : douleur dans la poitrine, malaise, essoufflement brutal, gonflement du visage ou
  gêne à respirer, convulsion. Patch ou gomme avalé par un enfant ou un animal : centre antipoison ou 15.
- **Médecin ou pharmacien, rapidement** : palpitations ; nausées, vomissements, vertiges ; éruption
  étendue ; humeur très basse ou idées suicidaires (Q2 §10 [19-20][30]).

> **Texte validé par Thibault le 2026-12-23** : les idées suicidaires sortent de cette seconde liste, où seule
> « humeur très basse » reste. En tête de l'encadré d'urgence : « Idées suicidaires : appelez le 3114, gratuit,
> jour et nuit. En danger immédiat : le 15 ou le 112. » Décision :
> `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 4.

### Vapoteuse

La preuve a changé depuis la HAS 2014 : la vapoteuse fait mieux que les substituts dans la revue
Cochrane (RR 1,59, certitude élevée) ; l'usage persiste souvent à un an ; fumer et vapoter en même
temps réduit le bénéfice ; **aucune donnée pour guider un auto-ajustement du taux de nicotine**
(Q2 §9 [9][22][38-40]). L'encart actuel du module 3 dit « les substituts restent le premier choix » :
il suit la position française de 2014, pas la preuve récente. **À vous de dire** si L2 le laisse tel
quel (arbitrage n° 7).

### Ce que j'en retiens **[proposition]**

1. Un **écran de limites visible avant le protocole**, pas une question bloquante : l'app ne collecte
   rien et ne verrouille rien. Liste courte, formulations ci-dessus.
2. Les signes d'alerte sont rappelés **dans** l'écran « observer », pas seulement dans une page à part.
3. Le message sur les médicaments est neuf pour tout le projet ; il vaudrait aussi pour la
   consultation et le livret.

## F. Compagnon scripté

Source : Q3 §1 à §3, §6 à §8.

### Ce que disent les sources

- **Messages adaptés ou identiques pour tous** : un peu mieux adaptés, preuve faible. Les SMS
  automatisés augmentent l'arrêt (RR 1,54, certitude modérée) ; le contenu adapté et interactif fait
  marginalement mieux qu'un contenu statique (RR 1,10, IC 0,99-1,22). Un essai d'application adaptative
  est positif, un autre nul ; **aucun ne ressemble** à un compagnon scripté sans collecte, utilisé
  seul, en France (Q3 §1 [1][4-10]).
- **Variables de personnalisation** : toutes sont **pronostiques** ; aucune n'a été testée comme
  levier de personnalisation. Étayées et peu risquées : **phase du sevrage**, **confiance**, **horaire
  des envies**, **faux pas répétés** (par leur évolution). Utile pour proposer des stratégies, faible
  comme prédicteur : **déclencheurs déclarés**. Non étayées : « type de fumeur », personnalité,
  préférence de ton (Q3 §2).
- **Délai de la première cigarette** : sur les notices américaines, c'est le critère de choix du dosage
  des formes orales. **Il peut servir à choisir un contenu, jamais à indiquer un dosage** (Q3 §2 [12-13]).
- **Carnet** : pas d'effet propre démontré sur l'arrêt ; des saisies fréquentes font baisser
  l'engagement. Découragement à voir ses écarts : **plausible, non mesuré** ; la seule donnée indirecte
  est qu'une baisse de confiance après des faux pas répétés accélère la rechute (Q3 §3 [17][19-23]).
- **Fréquence** : aucun seuil établi ; beaucoup ou peu de messages ne change pas l'arrêt ; l'abandon
  des applications est rapide (Q3 §6 [1][22][37-38]).
- **Ton** : en messages écrits, un cadrage « autonomie et choix » n'a changé ni la motivation ni
  l'abstinence ; **c'est le contenu adapté qui compte**. À éviter : images ou évocations de cigarettes,
  culpabilisation, catastrophisme après un faux pas (Q3 §6 [15][24][40-41]).
- **Après un faux pas** : normaliser, présenter l'abstinence comme un succès partiel, repérer le
  déclencheur, restaurer la confiance, inviter à reprendre **tout de suite** (Q3 §7 [13][24][42]).
  Cohérent avec l'acquis du 2026-07-10. Parler du traitement : **oui, en termes généraux**.

### Ce que j'en retiens **[proposition]**

1. Le compagnon choisit ses messages sur **quatre variables** : phase du sevrage, confiance (échelle
   déjà en place), horaire et situation des envies notées, faux pas récents. Pas de « type de fumeur »
   (cohérent avec L1).
2. **Le compagnon ne s'impose pas** : l'app n'a ni réseau ni notification ; il parle quand la personne
   ouvre l'app. Cela règle d'office la question de la fréquence et du risque de notification qui
   réveille l'envie.
3. **Carnet** : facultatif ; pas d'échec en rouge ; pas de compteur remis à zéro (déjà prévu pour L3) ;
   montrer des **régularités** (« vos envies se concentrent le matin ») plutôt que des bilans d'écarts.
   Ces quatre règles sont une inférence d'OpenEvidence, **non testée** (Q3 §3).
4. **Phrase d'honnêteté**, à placer dans « à propos » ou la future page soignants (L5) : « Cette
   application n'a pas fait l'objet d'un essai. Les applications utilisées seules n'ont pas d'efficacité
   démontrée sur l'arrêt du tabac. Les substituts nicotiniques et l'accompagnement par un professionnel,
   eux, ont une efficacité démontrée. » (formulation d'OpenEvidence, Q3 §8).
5. Message après un faux pas : « En général, on ne s'arrête pas après une cigarette, ni pour la
   tentative ni pour les substituts. Si les écarts se répètent, faites le point avec un soignant. »
   (Q3 §7 ; cohérence avec les notices françaises à vérifier, constat n° 5).

## G. Du carnet au conseil — et la limite réglementaire

Source : Q3 §4, §5.

### Le critère de partage

> Expliquer un principe général, identique pour tous, relève de l'éducation. Toute sortie qui croise
> les données du carnet avec le traitement en cours pour conclure quelque chose **sur la personne**
> relève du conseil de dose (Q3 §4).

### Règles défendables et ce qu'elles excluent

| Si le carnet montre… | Message défendable | À exclure |
| --- | --- | --- |
| Envies concentrées au réveil | Les envies du matin sont fréquentes. Un patch met plus d'une heure à agir. « Montrez votre carnet à votre pharmacien ou médecin. » | « Posez le patch plus tôt », « passez au patch 24 h » |
| Envies en fin de journée malgré le patch | Le patch donne un niveau stable mais ne suit pas les pics. Des formes rapides existent pour ces moments. Rappel de la technique. | « Ajoutez des gommes », « augmentez le patch » |
| Envies liées à des situations précises | Outils comportementaux existants. Les formes orales agissent en 20 à 30 minutes : à discuter pour les situations prévisibles. | « Prenez une pastille 30 minutes avant le café » |
| Sommeil perturbé, rêves intenses | « La notice de certains patchs prévoit de les retirer au coucher : vérifiez ou demandez à votre pharmacien. » | Décider du retrait à la place de la personne |
| Cigarettes répétées malgré le traitement | Ce n'est pas un échec du traitement : c'est le moment de faire le point avec un soignant. | « Votre dose est insuffisante » |
| Nausées, palpitations notées | Ces signes peuvent évoquer trop de nicotine : les décrire au pharmacien ou au médecin. | Indiquer une baisse précise |

### Lecture réglementaire (indicative — constat n° 6)

- Ce qui qualifie un logiciel de dispositif médical : une **finalité médicale** (la dépendance
  tabagique est une maladie) **et** un traitement des données, au-delà du stockage ou de l'affichage,
  **au bénéfice d'un patient individuel**. S'il est qualifié, la règle 11 le place au moins en
  classe IIa (Q3 §5 [30-31]).
- Grille européenne reprenant la logique de la HAS : « informer » (conseils généraux, le sevrage
  tabagique y est cité en exemple) n'est pas un dispositif médical ; des conseils ciblés fondés sur les
  données de l'utilisateur pour gérer une addiction en sont un. **Le lien carnet → message fait passer
  de l'un vers l'autre** (Q3 §5 [32]).
- Précédent le plus proche : un logiciel qui croise les données d'un patient avec des données sur les
  médicaments pour signaler un surdosage a été qualifié de dispositif médical (Cour de justice de
  l'Union européenne, C-329/16, 2017).
- **Absence d'IA, gratuité, absence de collecte ne sont pas des critères.**

### Ce que cela laisse au compagnon **[proposition]**

Trois niveaux, du plus sûr au plus exposé :

1. **Contenus du protocole, identiques pour tous, sans lien avec le carnet** (§B, §C, §D). Éducation.
   C'est ce que couvre votre arbitrage du 2026-12-09.
2. **Le carnet met en avant un contenu générique** : celui qui a noté des envies le matin voit remonter
   la fiche « envies du matin », la même pour tous, sans phrase sur *son* traitement. C'est le mécanisme
   de « Pour vous » en L1, étendu au carnet. Défendable, **en zone grise**.
3. **Le compagnon formule un constat sur le traitement de la personne** (« vos envies persistent malgré
   le patch »). **À exclure**, quelle que soit la suite de la phrase.

Les messages du tableau ci-dessus sont de niveau 2 **à condition** de rester des fiches génériques. Tels
qu'OpenEvidence les formule, « envies malgré le patch » suppose que l'app sait que la personne porte un
patch : c'est déjà croiser le carnet et le traitement. **Proposition : le compagnon ne connaît pas le
traitement de la personne** (l'app ne le demande pas), et ses règles ne portent que sur les envies, les
situations, les faux pas, la confiance et la phase.

## I. Vérification sur les sources françaises et réglementaires (2026-12-09, soir)

Trois recherches en ligne, citations mot pour mot et URL dans :
- `docs/evidence-tabac/2026-12-09-sources-francaises-L2-rcp.md` (**RCP** — neuf spécialités, Base de
  données publique des médicaments) ;
- `docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md` (**HAS** — recommandation d'octobre
  2014 et son argumentaire, outil « Les TNS en pratique », avis HCSP du 26/11/2021, ameli, Tabac Info
  Service) ;
- `docs/evidence-tabac/2026-12-09-sources-reglementaires-L2-logiciel-dm.md` (**REG** — règlement
  2017/745, MDCG 2019-11 rev.1 de juin 2025, arrêt C-329/16, ANSM, classification HAS 2021).

Limites : positions de la Société francophone de tabacologie connues par un entretien de presse
seulement ; certaines rubriques des RCP lues par mots-clés (grossesse et allaitement de quatre formes
orales, effets indésirables) ; logigrammes du MDCG non lus (images).

### Ce que les sources françaises corrigent

| Point | Rapports OpenEvidence | Sources françaises | Conséquence |
| --- | --- | --- | --- |
| **Ajuster selon les signes** (§C, constat n° 1) | « Ni étayé ni testé » ; aucune donnée sans soignant | **HAS p. 22, grade B** : ajuster le dosage « dès la première semaine » selon les signes de sous-dosage et de surdosage ; p. 31 (A) : augmenter si les symptômes de sevrage persistent | Le principe de votre méthode est **conforme à la recommandation française**. Le constat n° 1 ne vaut plus que pour le pas d'un quart et la découpe. |
| **Plusieurs patchs, dose maximale** (§C) | Au-delà de la notice : soignant | **HAS (accord d'experts)** : « associer plusieurs patchs pour atteindre la dose journalière nécessaire » ; **aucune dose maximale** dans la HAS. Notices : un patch par jour ; une seule écrit « n'utilisez pas deux patchs en même temps » | HAS et notices divergent. « Pas de dose maximale théorique » est la position de la HAS ; l'app renvoie au soignant pour dépasser un patch. |
| **Découpe** (§C) | Hors AMM, contraire aux notices | **Notices : « Ne pas couper le dispositif transdermique »** (les trois patchs). **Argumentaire HAS p. 267 (accord d'experts)** : « couper les patchs en deux ou plus », phrase **non reprise** dans la recommandation. Tabac Info Service : patchs entiers recommandés, « leur efficacité risque d'être réduite » | Arbitrage n° 1 conforté pour l'app. La pratique a un appui d'experts, pas d'AMM. |
| **Signes** (§B) | Deux familles et une zone commune (ma proposition) | **Listes de la HAS p. 22.** Sous-dosage : troubles de l'humeur, insomnie, irritabilité, frustration, colère, anxiété, difficultés de concentration, augmentation de l'appétit, fébrilité, persistance des pulsions à fumer, voire prise persistante de cigarettes. Surdosage : palpitations, céphalées, bouche « pâteuse », diarrhée, nausées, lipothymies, insomnie | **Reprendre les listes de la HAS.** L'insomnie y figure des deux côtés ; les céphalées côté surdosage. Ameli ajoute : sous-dosage « fréquent », surdosage « rare et sans danger ». |
| **Sommeil** (§C, arbitrage n° 3) | Retirer le patch au coucher, « option des notices » | Retrait au coucher prévu **pour le seul patch de 16 h**. Patchs de 24 h : « doit rester en place 24 heures » ; leurs notices rangent les troubles du sommeil parmi les signes de **sous-dosage** et renvoient au médecin ou au pharmacien | **Ma proposition n° 3 est fausse pour les patchs de 24 h.** Message possible : « le sommeil perturbé peut venir d'un manque comme d'un excès : parlez-en ; certains patchs se retirent au coucher, c'est écrit sur la notice ». |
| **Fumer sous substitut** (§D) | Pas de problème de sécurité ; garder le patch | **HAS** : « la prise persistante de cigarettes sous TNS traduit le plus souvent un sous-dosage » ; aucune consigne de ne pas fumer avec un patch (sauf spray). **RCP** : deux patchs sur trois, « doit s'accompagner d'un arrêt total » ; un seul prévoit deux semaines de patch en fumant | « Gardez votre patch » tient. Le dire comme la HAS : fumer sous patch signale le plus souvent un manque, pas une faute. |
| **Association de formes** (§A) | Première intention (ACC) | **HAS** : combinaison « plus efficace qu'une forme unique » ; pour ajuster, « combiner des formes orales aux patchs » (A). **RCP** : prévue dans les trois patchs, avec l'avis d'un professionnel de santé | Solide et dans l'AMM. |
| **Durée** (§D) | Au moins 3 mois, prolongation sûre | **HAS** : « au minimum 3 mois » (B), « aussi longtemps que nécessaire » (accord d'experts). **RCP** : ne pas dépasser 6 mois (patchs), 6 à 12 mois (formes orales) | Écart HAS / notices. « Plusieurs mois, au moins trois ; la suite se décide avec votre soignant. » |
| **Commencer avant l'arrêt** (§D, arbitrage n° 6) | Option à discuter | **HAS : non trouvé** (classé parmi les recherches à mener). Un seul RCP le prévoit | Rester sur « option à discuter », ou l'omettre. |
| **Café et boissons acides** (§A, arbitrage n° 11) | Réduisent l'absorption | **Introuvable** dans les RCP et la HAS lus. Seulement : ne pas boire ni manger **pendant** la prise (trois formes) | **Proposition n° 11 retirée** sous cette forme. |
| **Âge** (§E) | App pour adultes, renvoi des mineurs | **15 ans** pour les patchs, les gommes et une pastille (HAS grade A ; RCP) ; spray et un comprimé à sucer : 18 ans | « Avant 18 ans, voyez un professionnel » reste juste (les RCP le demandent), mais l'app ne doit pas dire que les substituts sont réservés aux adultes. |
| **Grossesse, cœur** (§E) | Preuve insuffisante ; précaution | **HAS** : substituts « moins nocifs que de continuer à fumer » pendant la grossesse (B), formes orales privilégiées ; « recommandés » et « bien tolérés » chez le coronarien (B). **RCP** : aucune contre-indication pour grossesse, infarctus, épilepsie ; précautions et surveillance | Formulations du §E conservées ; elles sont plutôt en deçà de la HAS. |
| **Médicaments à réévaluer** (§E, arbitrage n° 8) | Clozapine, olanzapine, théophylline, warfarine, insuline, caféine | **RCP** : théophylline partout, clozapine presque partout, insuline et caféine dans plusieurs, olanzapine dans deux, **warfarine nulle part**. **HAS** : une mention générale sur les psychotropes, aucune liste | Message conservé ; la liste s'appuie sur les RCP, sans la warfarine. |
| **Vapoteuse** (§E, arbitrage n° 7) | Plus efficace que les substituts (Cochrane) | **HAS 2014** : ne peut être recommandée, ne doit pas être déconseillée. **HCSP, 26/11/2021** : connaissances « insuffisantes pour proposer » la vapoteuse comme aide au sevrage ; fumer et vapoter « formellement déconseillé » | L'encart du module 3 est **cohérent avec les positions françaises**. Inchangé. |
| **Prescripteurs, remboursement** (reste ouvert de L1) | Non sourcé | **Ameli** : médecins (dont médecin du travail), sages-femmes, infirmiers, chirurgiens-dentistes, masseurs-kinésithérapeutes ; 65 % sur prescription, sans plafond annuel | Point de L1 **sourcé**. Le pharmacien conseille, il ne figure pas parmi les prescripteurs lus. |
| **Surdosage, enfants** (§C, §E) | Fragments conservés à la maison | **RCP** : « même déjà utilisé, un patch peut contenir une quantité résiduelle de nicotine toxique chez l'enfant » ; plier le patch avant de le jeter | Message à reprendre dans le mémo. |

### Ce que disent les textes sur le logiciel dispositif médical (lecture indicative)

- **Trois critères, cumulatifs** (règlement art. 2 ; MDCG 2019-11 rev.1 ; ANSM, page du 06/01/2026) :
  une **destination médicale déclarée par l'éditeur** ; une action sur les données **au-delà** du
  stockage, de l'archivage, de la communication et de la recherche simple ; une action **au bénéfice de
  patients individuels**, ce qui exclut les parcours génériques. La qualification se fait **fonction par
  fonction** (C-329/16). Le risque n'est pas un critère.
- **Aucun texte lu ne traite le sevrage tabagique** : ni le MDCG, ni le manuel des cas limites, ni
  l'ANSM. La HAS 2021 range « arrêt du tabac » en information générale, et les conseils ciblés à partir
  des données de l'utilisateur dans une catégorie supérieure ; elle ne dit pas le statut de dispositif.
- **Lecture par fonction** (celle de la recherche, pas un avis) : contenus identiques pour tous, **non
  dispositif**, certitude élevée ; carnet en saisie et restitution brute, **non dispositif**, certitude
  élevée, moyenne dès qu'il y a calcul ou commentaire ; règles qui font remonter des fiches, **vraie
  frontière**, penche vers non dispositif, certitude faible à moyenne. Le MDCG qualifie des logiciels à
  mécanique voisine dans la dépression (contenus « choisis individuellement d'après les saisies du
  patient ») ; l'ANSM cite en non dispositif la nutrition personnalisée et l'autosurveillance par
  questionnaire. Tout repose sur la destination déclarée.
- **Ce qui ferait basculer** : présenter l'app comme traitant la dépendance ou revendiquer un effet
  clinique ; calculer ou proposer une dose ; un constat sur le traitement de la personne (d'où : ne pas
  lui faire saisir son traitement) ; **afficher un score ou un niveau individuel tiré d'un
  questionnaire** ; **interpréter le carnet** (tendances commentées, seuils, prédiction) ; des alertes
  médicales ou une transmission à un soignant.
- **Deux points qui dépassent L2** :
  1. **L1 est déjà concerné.** Le score du CDS-12 en mode test, « Mon profil » et « Pour vous » sont
     en ligne. Le score individuel et la restitution des réponses figurent dans la liste ci-dessus.
     L1 n'affiche ni palier ni catégorie, ce qui limite l'exposition, sans la supprimer.
  2. **Présentation de l'app.** Le code de la santé publique répute médicaments les « produits
     présentés comme supprimant l'envie de fumer ou réduisant l'accoutumance au tabac » (L5121-2). Le
     nom provisoire « Mon aide à l'arrêt » et les textes de présentation sont à relire sous cet angle :
     une app d'information et d'éducation, jamais un traitement.
- **Publicité** (L5122-1) : la définition vise ce « qui vise à promouvoir » un médicament, sans égard
  à l'auteur ; l'exclusion pour l'information de santé tombe dès qu'il y a « référence même indirecte à
  un médicament ». **Aucune marque dans l'app** (§A) : confirmé comme précaution.
- **Pour trancher** : le Guichet innovation et orientation de l'ANSM reçoit ces questions ; l'échange
  est qualifié d'informel. Non saisi (arbitrage n° 5).

### Conséquences pour le compagnon (§F, §G)

- Ma proposition de **montrer des régularités** (« vos envies se concentrent le matin », §F point 3)
  est une interprétation du carnet : elle est **retirée**. Le carnet restitue ce qui a été noté ; une
  règle peut faire remonter la fiche « envies du matin », sans commenter.
- Les messages du tableau du §G restent des **fiches génériques**, écrites sans « vous » d'observation
  (« les envies du matin sont fréquentes », pas « vos envies… »).

## H. Synthèse pour la gate G1

### Arbitrages rendus par Thibault le 2026-12-09

| # | Point | Décision |
| --- | --- | --- |
| 1 | Forme de « ajuster » dans l'app (§C) | **Révisé le soir même, après lecture des sources françaises (§I) : forme 2.** L'app reprend l'ajustement par **quart ou demi-patch**. Motif de Thibault : les RCP sont beaucoup trop restrictifs, déconnectés de l'usage réel et des recommandations (HAS p. 22 ; argumentaire p. 267). Hors AMM assumé, sous sa responsabilité. (Première décision, annulée : forme 1, sans quart ni découpe.) |
| 1 bis | Ce que dit « ajuster » | **Des recommandations de modulation dans un sens ou dans l'autre, jamais une dose** : aucun chiffre en mg, aucune dose de départ, aucune dose cible. L'app dit quand augmenter, quand diminuer, de quel pas (quart ou demi-patch) et à quel rythme. |
| 3 | Sommeil et nuit (§C) | **Retirer ou diminuer le patch au coucher devant des signes de mauvaise tolérance nocturne.** Maintenu contre les notices des patchs de 24 h (§I), pour le même motif. |
| 2 | Dose maximale (§C) | **Révisé le 2026-12-23** : le réglage s'arrête à **un patch de plus que le point de départ**, puis l'app dit : « C'est le maximum à régler seul. Si l'envie persiste, voyez votre soignant avant d'aller plus loin. » Aucune source ne donne ce chiffre (la HAS ne fixe pas de maximum) : choix de prudence, qui ne limite pas la prescription. En deçà, le ressenti borne toujours, et l'app ajoute « en cas de doute, voyez votre soignant ». Décision : `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 1. |
| 15 | Précaution liée à la découpe (§I) | **Oui** : une phrase dans l'écran « ajuster », les morceaux et les patchs usagés se rangent hors de portée des enfants |
| 5 | Compagnon et carnet (§G) | **Confirmé** : les règles font remonter des **fiches et des outils génériques** ; le compagnon ne connaît pas le traitement de la personne ; zone grise acceptée, sans saisir l'ANSM |

### Arbitrages encore demandés

| # | Point | Ma proposition |
| --- | --- | --- |
| 4 | Signes (§B, §I) | **Révisé** : listes de la HAS (trois termes en mots de tous les jours depuis le 2026-12-23, §B), avec l'insomnie des deux côtés ; jamais un signe isolé comme preuve |
| 6 | Commencer le patch avant l'arrêt (§D, §I) | **Omis** : absent de la HAS, prévu par un seul RCP |
| 7 | Vapoteuse (§E, §I) | Encart du module 3 inchangé : cohérent avec la HAS 2014 et le HCSP 2021 |
| 8 | Médicaments dont l'effet change (§E, §I) | Message repris (consigne et liste révisées le 2026-12-23, §E), liste tirée des RCP (sans la warfarine) ; proposé ensuite pour le livret |
| 9 | Phrase d'honnêteté (§F) | Reprise dans « à propos » |
| 10 | Formulations des §D, §E, §F | À relire une à une, corrigées par le §I |
| 11 | Café et boissons acides (§A, §I) | **Retiré** : introuvable dans les textes français ; seulement « ne pas boire ni manger pendant la prise » |
| 12 | Régularités du carnet (§I) | **Retiré** : le carnet restitue sans commenter ; les fiches remontent sans « vous » d'observation |
| 13 | L1 et la limite réglementaire (§I) | À vous de dire : laisser L1 tel quel (score CDS-12 en mode test, « Mon profil »), ou le rouvrir |
| 14 | Présentation de l'app (§I) | Relire le nom et les textes de présentation : information et éducation, jamais « traitement » ni « supprime l'envie » |

### Ce qui reste à chercher (non bloquant pour le plan)

1. **Société francophone de tabacologie** : aucun document lu en entier (article de 2023 payant).
2. **Actualisation de la recommandation HAS** : note de cadrage de juin 2023 repérée ; publication
   éventuelle non vérifiée.
3. **RCP** : rubriques grossesse et allaitement de quatre formes orales, lues par mots-clés.
4. **Légifrance** : textes sur les prescripteurs (seul ameli a été lu).

### Qualité de la preuve, en une ligne par écran

| Écran | Solidité |
| --- | --- |
| A — Mémo substituts | **Solide** pour l'association de formes (certitude élevée) et le rôle de chaque forme ; correction des idées fausses par une app : non évaluée |
| B — Observer | Signes bien décrits ; **capacité à les distinguer seul : non validée** |
| C — Ajuster | **Faible** : rythme défendable, pas et découpe non étayés, aucune donnée sans soignant |
| D — Dans le temps | **Correcte** : garder le patch, durée, réduire ou arrêter d'emblée ; rythme de décroissance et retour en arrière = pratique d'experts |
| E — Limites | Précautions de notice et avis d'experts, sur des notices américaines ; interactions médicamenteuses bien documentées |
| F — Compagnon | **Faible** : messages adaptés un peu mieux, sur des dispositifs très différents ; apps seules sans effet démontré |
| G — Carnet → conseil | Aucune recommandation ne traite ces règles ; lecture réglementaire sur sources secondaires |
