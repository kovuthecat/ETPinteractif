# Prompt OpenEvidence — app patient sevrage, lot L2 « Agir »

> À poser dans OpenEvidence, **une question à la fois** (3 questions). **But** : sourcer le mémo
> substituts enrichi, le « protocole d'exploration » et le compagnon scripté de l'app patient
> (décision `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`, lot L2).
> Réponses à déposer telles quelles dans
> `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L2-q<n>.md` → elles alimentent le
> doc d'autorité `docs/patient/L2-agir.md`, puis ta relecture clinique (gate G1) avant tout code.

## Cadrage — quel écran a besoin de quoi

| # | Écran de L2 | Ce qu'il faut sourcer | Question |
| --- | --- | --- | --- |
| A | Mémo substituts enrichi | association patch + forme à action rapide, durée, idées fausses qui font sous-utiliser | Q1 |
| B | Protocole d'exploration — « observer » | signes de manque et signes d'excès de nicotine : lesquels, leur fiabilité, ce qui les imite | Q1 |
| C | Protocole d'exploration — « ajuster » | comment une dose se module (sens, rythme, jour/nuit, quart de patch), écart entre la pratique et l'AMM | Q1 |
| D | Protocole d'exploration — dans le temps | fumer sous substitut, démarrer avant l'arrêt, durée, décroissance, retour en arrière | Q2 |
| E | Limites du protocole | situations où l'app doit renvoyer vers un professionnel plutôt qu'expliquer | Q2 |
| F | Compagnon scripté | conseils écrits d'avance choisis par règles (profil + carnet) : ce qui est étayé, ce qui ne l'est pas | Q3 |
| G | Lien carnet → conseil | ce que l'auto-observation permet de dire à la personne, et la frontière avec un conseil de dose | Q3 |

**Arbitrage de Thibault (2026-12-09), à tenir dans tout le lot** : l'outil **ne suggère pas de dose**,
il explique seulement **comment la moduler**. La question réglementaire (logiciel dispositif médical)
est levée sur cette base.

**Déjà établi dans le projet, non redemandé** : bonnes pratiques et erreurs par forme (module 3,
validées le 2026-07-01) ; méthode de titration du patch telle que Thibault la pratique (¼ de patch
tous les 2 à 3 jours, signes de surdosage, dose de nuit plus faible — `docs/contenu-modules-tabac.md`,
« Données cliniques ») : Q1 demande ce que la littérature en **confirme ou contredit**, pas de la
réinventer ; les 14 outils comportementaux, le faux pas et la reprise immédiate (rapport du
2026-07-10) ; retour personnalisé et formulations à proscrire (rapport L1, question 3).

---

## Cadre commun (à coller en tête de chaque question)

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en
France, utilisée seule par le patient sur son téléphone, sans soignant présent et sans collecte de
données. Elle explique comment les substituts nicotiniques s'utilisent et **comment une dose se
module** à partir de ce que la personne ressent ; elle **ne calcule ni ne suggère aucune dose** et ne
remplace pas la prescription. Ce sont des messages d'éducation, jamais des posologies. Les chiffres
(délais, durées, doses des essais) servent à concevoir des repères qualitatifs ; dis-moi lesquels
peuvent être montrés au patient et lesquels ne devraient pas l'être. Signale toute transposition
hasardeuse (essai encadré par un soignant vers auto-gestion sans soignant, gros fumeur vers petit
fumeur, autre pays vers France, hors AMM). Cite les recommandations (HAS 2014 « Arrêt de la
consommation de tabac », Société francophone de tabacologie, NICE NG209, USPSTF 2021, ATS 2020, ACC
2018) et les revues Cochrane et essais clés. Si la preuve manque, dis-le explicitement plutôt que
d'extrapoler.

## Question 1 — Observer et ajuster sa substitution — pour les écrans A, B et C

1. **Association** d'un patch et d'une forme à action rapide par rapport à une forme seule : effet sur
   l'arrêt (Cochrane, Lindson 2019 et mises à jour), et ce que les recommandations en disent en
   première intention.
2. **Signes de manque** sous substitut (sous-dosage) : lesquels sont les mieux établis, en combien de
   temps apparaissent-ils et s'estompent-ils, et qu'est-ce qui les imite (sevrage de caféine relatif,
   anxiété, privation de sommeil) ?
3. **Signes d'excès de nicotine** : lesquels sont établis, à quelle fréquence surviennent-ils
   réellement sous substituts aux doses usuelles et aux doses élevées, et lesquels se confondent avec
   des signes de manque (nausées, céphalées, troubles du sommeil, irritabilité) ? Une personne seule
   peut-elle les distinguer de façon fiable ?
4. **Ajuster à partir du ressenti** : existe-t-il des essais ou des recommandations d'une adaptation de
   la dose guidée par les symptômes ou par le patient lui-même (dose « à la demande », titration
   flexible, patchs à forte dose ou associés entre eux) ? Effet sur l'arrêt et sur la tolérance.
5. **Rythme et sens de l'ajustement** : délai raisonnable avant de juger une dose (état d'équilibre du
   patch), pas de l'ajustement. La pratique « un quart de patch en plus tous les 2 à 3 jours tant que
   l'envie persiste sans signe d'excès, retour à la dose précédente sinon » est-elle étayée, tolérée
   par la littérature, ou contredite ?
6. **Découper un patch** : que disent les données et les résumés des caractéristiques du produit selon
   la technologie (matriciel ou à réservoir) ? Est-ce hors AMM, et avec quel risque réel ?
7. **Dose maximale** : existe-t-il une borne démontrée au-delà de laquelle le risque augmente, ou la
   tolérance clinique est-elle le seul repère ? Sécurité cardiovasculaire des doses élevées.
8. **Jour et nuit** : patch de 24 h ou de 16 h, troubles du sommeil et rêves intenses, envie du réveil ;
   que vaut l'option d'une dose plus faible la nuit ?
9. **Idées fausses** qui font sous-utiliser les substituts (peur de la dépendance au substitut, de la
   nicotine « cancérigène », de fumer avec un patch) : fréquence, et effet démontré de leur correction
   sur l'observance.

## Question 2 — Le parcours dans le temps et ses limites — pour les écrans D et E

1. **Fumer une cigarette sous substitut** : risque réel, et conduite recommandée (poursuivre le
   traitement ?). Que dit la littérature sur le message « ne fumez jamais avec un patch » ?
2. **Commencer le substitut avant la date d'arrêt** (pré-traitement) et **réduire pour arrêter** :
   effet sur l'arrêt, place dans les recommandations.
3. **Durée** : durée minimale utile, bénéfice et sécurité d'un traitement prolongé au-delà de 3 mois,
   usage au long cours des formes à action rapide.
4. **Décroissance** : arrêt progressif ou d'emblée, à quel rythme, et quels signes indiquent qu'on a
   réduit trop tôt. Revenir à la dose précédente est-il recommandé ?
5. **Reprise après un écart ou une rechute** : reprendre la même dose, une autre, une autre forme ?
6. **Effets indésirables non liés à la dose** (irritation cutanée du patch, hoquet et brûlures
   d'estomac des formes orales) : fréquence et conduites simples étayées.
7. **Situations où un outil d'auto-éducation doit renvoyer vers un professionnel** au lieu
   d'expliquer comment moduler : grossesse et allaitement, événement cardiovasculaire récent,
   adolescents, troubles psychiatriques, épilepsie, insuffisance rénale ou hépatique sévère. Pour
   chacune : niveau de preuve de la précaution, et formulation recommandée.
8. **Médicaments dont l'effet change à l'arrêt du tabac** (clozapine, olanzapine, théophylline,
   warfarine, insuline, caféine) : faut-il le signaler dans une app grand public, et comment sans
   inquiéter ?
9. **Vapoteuse associée à un substitut** : données sur l'association, et sur l'auto-ajustement du taux
   de nicotine du liquide.
10. **Signes qui doivent faire consulter sans attendre** pendant un sevrage sous substituts.

## Question 3 — Le compagnon scripté et le lien avec le carnet — pour les écrans F et G

1. **Messages d'aide choisis par règles** (sans intelligence artificielle) dans les interventions
   numériques d'arrêt du tabac : effet des messages adaptés à la situation ou au moment (programmes par
   SMS, « just-in-time adaptive interventions ») par rapport à des messages identiques pour tous.
2. **Quelles variables de personnalisation sont étayées** : délai de la première cigarette, envies
   notées et leur horaire, déclencheurs déclarés, confiance, faux pas récents, phase du sevrage
   (premiers jours, premier mois, au-delà) ? Lesquelles ne le sont pas ?
3. **Auto-observation** (carnet des envies et des cigarettes) : effet propre, réactivité de la mesure,
   et risque connu (rumination, découragement à voir ses écarts).
4. **Du carnet au conseil** : exemples de règles « si le carnet montre… alors proposer… » défendables
   pour un outil d'éducation — par exemple envies concentrées au réveil, envies malgré le patch en fin
   de journée, envies liées à des situations précises. Pour chacune, ce qui relève de l'éducation
   (« voici comment une dose se module, parlez-en à votre soignant ») et ce qui deviendrait un conseil
   de dose.
5. **Cadre réglementaire** : où le règlement européen 2017/745 et le guide MDCG 2019-11 placent-ils la
   limite entre un logiciel d'information et d'éducation et un logiciel dispositif médical, pour un
   outil qui explique la modulation d'un traitement sans rien calculer ? Jurisprudence ou avis d'autorité
   (ANSM, HAS) utiles.
6. **Fréquence et ton** : nombre de messages au-delà duquel l'engagement baisse, formulations
   associées à un meilleur engagement (autonomie, choix proposés), formulations à éviter.
7. **Compagnon après un faux pas** : quel message immédiat est le mieux étayé, et faut-il alors parler
   du traitement (le poursuivre, le réévaluer avec un soignant) ?
8. **Limites de la preuve** : les applications d'arrêt du tabac sans accompagnement humain ont-elles un
   effet démontré sur l'arrêt (Cochrane, Whittaker 2019 et mises à jour) ? À dire honnêtement dans le
   doc d'autorité.
