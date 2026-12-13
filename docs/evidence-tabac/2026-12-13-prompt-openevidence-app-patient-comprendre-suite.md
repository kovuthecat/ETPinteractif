# Prompts OpenEvidence — app patient sevrage, « Comprendre », trois dossiers neufs

> Posés le 2026-12-13 en trois requêtes (CLI Interface-OE), accord de Thibault pour trois requêtes
> exactement, une par sujet, dans cet ordre : prise de poids à l'arrêt, vapoteuse, méthodes dites
> alternatives (plan P12, session S8 ; décision dans `docs/patient/arbitrages-tranches-p12.md` et
> `docs/patient/comprendre-enrichi.md`, section « Sujets retenus »). Réponses brutes :
> `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-comprendre-suite-q1.md` à `-q3.md`.
> Déjà établi et validé, non redemandé (rapports L2 à L4 du 2026-12-09 au 2026-12-12) : réduire
> n'annule pas les risques, compensation par auto-titration, substituts pendant qu'on fume, surfer sur
> l'envie, auto-compassion après un écart, jalons de l'arrêt complet, accompagnement par un
> professionnel, trois composantes de la dépendance, nicotine et fumée, faux pas et rechute.
> Les pages publiques françaises (HAS, Tabac Info Service, Santé publique France) sont relevées au
> navigateur en T2 : elles ne se demandent pas ici.
> Chaque prompt se pose d'un bloc, sur une seule ligne (les retours à la ligne perdus font refuser
> l'appel avant soumission) : le cadre commun, puis ses questions numérotées. Les questions viennent
> des sous-questions esquissées dans `docs/patient/comprendre-enrichi.md` (section 4), complétées, pour
> chaque sujet qui appelle un avis individuel, par « que peut dire une app utilisée seule, et où
> doit-elle renvoyer ».

## Cadre commun (en tête de Q1, Q2 et Q3)

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare elle-même son objectif : « je diminue » (réduire sans viser l'arrêt complet, au moins pour l'instant), « je prépare un arrêt » ou « j'ai arrêté ». Le contenu étudié est un dossier pédagogique en écrans courts, de deux à trois phrases chacun, suivi d'un quiz. L'app ne suggère aucune dose. Ce sont des messages d'éducation, jamais des posologies. Les chiffres servent à concevoir le dossier et ne sont pas affichés à la personne, sauf mention contraire : dis-moi lesquels pourraient l'être et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (animal ou imagerie vers humain ; essai encadré par un soignant vers une app utilisée seule ; autre substance ou autre addiction vers le tabac ; fumeurs non quotidiens vers fumeurs quotidiens ; population d'un autre pays vers la France). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209 et PH45, USPSTF 2021, OMS) et les revues Cochrane et essais clés. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler. Pour chaque affirmation que tu juges soutenue, donne une formulation grand public que la preuve soutient et une formulation à éviter.

## Q1 — La prise de poids à l'arrêt (dossier 1 des trois, huit écrans)

Texte à poser (une seule ligne) : cadre commun, puis :

Questions, pour une personne qui prépare un arrêt ou a arrêté, à qui le dossier explique la prise de poids à l'arrêt du tabac :

1. Quelle part des personnes qui arrêtent perd, garde ou prend du poids à 12 mois ?
2. Quel est le gain moyen, et dans quel délai survient-il ? Quelle variabilité entre personnes ?
3. Quels sont les mécanismes (dépense énergétique, appétit, comportement alimentaire, geste de la bouche et des mains) et leur niveau de preuve ?
4. Quel est l'effet des substituts nicotiniques sur le poids pendant le traitement et à l'arrêt du traitement ?
5. Quelles interventions limitent le gain (activité physique, conseils diététiques, durée du traitement), et quel est leur effet sur l'abstinence ? Faut-il éviter un régime strict en même temps que le sevrage ?
6. Le bénéfice cardio-métabolique de l'arrêt persiste-t-il malgré le gain de poids ?
7. Quelles recommandations françaises (HAS, repères nationaux de nutrition) s'appliquent ?
8. Dans quelles situations faut-il adresser à un soignant (diabète, trouble du comportement alimentaire, prise rapide, traitement qui fait grossir) ? Que peut dire honnêtement une app utilisée seule, sans avis individuel, et où doit-elle renvoyer ?
9. Comment parler du poids à une personne qui fume pour rester mince, sans peur et sans promesse ?

## Q2 — La vapoteuse pour arrêter de fumer (dossier 2 des trois, huit écrans)

Texte à poser (une seule ligne) : cadre commun, puis :

Questions, pour une personne qui diminue, prépare un arrêt ou a arrêté, à qui le dossier explique ce qu'est la cigarette électronique avec nicotine et sa place dans l'arrêt du tabac :

1. Quelle est l'efficacité de la cigarette électronique avec nicotine pour l'abstinence, face aux substituts nicotiniques et face à l'absence d'aide ?
2. Quelle est sa sécurité à court et à long terme, par rapport au tabac fumé ? Que sait-on, que ne sait-on pas encore ?
3. Le double usage (vapoter et fumer en même temps) : quel risque, quelle durée est acceptable, quel devenir ?
4. Comment choisir le dosage de nicotine et le matériel, dit sans dose chiffrée ni marque ? Que peut dire une app utilisée seule ?
5. Comment arrêter la vapoteuse ensuite ?
6. Quelles recommandations françaises (HAS, Santé publique France, HCSP) sont en vigueur, et quelle est leur date ?
7. Quels risques pour les non-fumeurs et les jeunes ?
8. Quelle place pour la vapoteuse chez les personnes qui ont échoué avec les substituts ?
9. Dans quelles situations faut-il adresser à un professionnel (grossesse, maladie cardiovasculaire ou respiratoire, double usage durable) ? Que peut dire honnêtement une app utilisée seule, et où doit-elle renvoyer ?

## Q3 — Les méthodes dites alternatives : hypnose, acupuncture et autres (dossier 3 des trois, six écrans)

Texte à poser (une seule ligne) : cadre commun, puis :

Questions, pour une personne qui diminue, prépare un arrêt ou a arrêté, à qui le dossier explique ce que l'on sait des méthodes dites alternatives ou naturelles pour arrêter de fumer :

1. L'hypnose pour l'arrêt du tabac : quelle efficacité, quelle certitude des preuves ?
2. L'acupuncture, l'auriculothérapie et le laser : même question.
3. L'aromathérapie et les huiles essentielles : même question.
4. Les autres approches (méditation de pleine conscience, activité physique, compléments) : où en est la preuve ?
5. Qu'ont conclu la HAS et les autres recommandations sur ces méthodes ?
6. Quelle sécurité pour chacune ?
7. Comment les comparer aux substituts et à l'accompagnement, dont l'efficacité est établie ?
8. Quelle conduite pour une personne qui veut quand même essayer (en plus, pas à la place) ? Comment dire « preuve insuffisante » sans dire « inefficace » ?
9. Que peut dire honnêtement une app utilisée seule, et où doit-elle renvoyer (pathologie, traitement en cours) ?
