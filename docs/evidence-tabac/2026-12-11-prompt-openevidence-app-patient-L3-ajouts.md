# Prompts OpenEvidence — app patient sevrage, lot L3 « Tenir » : ajouts et questions ouvertes

> Posés le 2026-12-11 en deux requêtes (CLI Interface-OE), accord de Thibault pour deux requêtes
> exactement. Q1 : contenus nouveaux de la décision `docs/decisions/2026-12-11-app-patient-idees-transposees-de-kwit.md`.
> Q2 : questions médicales ouvertes du §Z de `docs/patient/L3-tenir.md`. Réponses brutes :
> `docs/evidence-tabac/2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q1.md` et `-q2.md`.
> Déjà établi, non redemandé : réduire n'annule pas les risques, compensation par auto-titration,
> réduction sans intention d'arrêt et substituts pendant qu'on fume (rapport du 2026-12-10).
> Chaque prompt se pose d'un bloc : le cadre commun, puis ses questions numérotées.

## Cadre commun (en tête de Q1 et de Q2)

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare elle-même son objectif : « je diminue » (réduire sans viser l'arrêt complet, au moins pour l'instant), « je prépare un arrêt » ou « j'ai arrêté ». L'app ne suggère aucune dose. Ce sont des messages d'éducation, jamais des posologies. Les chiffres servent à concevoir des repères qualitatifs et ne sont pas affichés à la personne : dis-moi lesquels pourraient l'être et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (essai encadré par un soignant vers une app utilisée seule ; fumeurs non quotidiens vers fumeurs quotidiens ; autre addiction ou autre population vers le tabac). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209 et PH45, USPSTF 2021) et les revues Cochrane et essais clés. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler.

## Q1 — Contenus nouveaux

Questions, pour une personne qui diminue, prépare un arrêt ou a arrêté, et qui résiste à une envie de fumer :

1. Surfer sur l'envie (acceptation de l'envie, « urge surfing »). Quelles étapes de l'exercice sont étayées : nommer la sensation ou l'émotion qui déclenche l'envie, la situer dans le corps, la laisser être sans agir ? Quelle durée ? Quelles formulations éviter (chasser la pensée, se distraire à tout prix) ? L'effet passe-t-il bien par l'acceptation des sensations et des émotions plutôt que des pensées ? Les phrases « une envie redescend seule en 2 à 3 minutes » et « chaque envie traversée sans fumer affaiblit la suivante » sont-elles étayées ?
2. Mesurer l'envie avant et après un exercice (curseur de 0 à 10) : quel effet connu, et quel risque (découragement quand l'envie n'a pas baissé, attention accrue portée à l'envie) ? Que dire à la personne dans ce cas ?
3. Compter les envies traversées sans fumer et les présenter comme des réussites : effet sur le sentiment de capacité et sur l'arrêt ; risque éventuel.
4. Relire ses propres raisons au moment de l'envie, et écrire une phrase après l'épisode (« ce que j'ai remarqué… ») : quelles preuves, quelles formulations ?
5. Auto-compassion après un écart : que montrent les études sur l'effet d'un écart sur la confiance et sur la reprise ? Un exercice bref est-il étayé, que contient-il, quelles formulations éviter ?
6. Exercice quotidien de psychologie positive (trois bonnes choses, moment agréable) : quelles preuves dans le sevrage tabagique ? La transposition des fumeurs non quotidiens aux fumeurs quotidiens est-elle défendable ?
7. Point du jour facultatif (humeur, confiance) : effet de l'auto-observation ; risque chez une personne déprimée ; que doit faire une app utilisée seule, sans réseau, devant une humeur très basse déclarée (message, renvoi vers quel professionnel) ?
8. Points, niveaux et badges : effets connus sur l'usage et sur l'arrêt ; risques documentés (motivation qui dépend de la récompense, intérêt qui retombe, effet d'une perte) ; garde-fous recommandés ; populations pour lesquelles c'est déconseillé.
9. Suivi par un professionnel de santé pour qui prépare un arrêt ou a arrêté : de combien l'accompagnement augmente-t-il l'arrêt ? Quelle formulation honnête pour une app utilisée seule (« renforce les chances », « peut aider », autre) ?

## Q2 — Questions ouvertes du doc d'autorité

Questions, pour la même population :

1. Jalons de l'arrêt complet (pour un arrêt, pas pour une réduction). Pour chacun des dix jalons suivants, dis ce que la littérature confirme, nuance ou ne dit pas : 20 minutes (pression artérielle et fréquence cardiaque) ; 8 heures (monoxyde de carbone, oxygénation) ; 24 heures (monoxyde de carbone éliminé, mucus, risque d'infarctus qui commence à baisser) ; 48 heures (goût et odorat) ; 72 heures (bronches, énergie) ; 2 semaines à 3 mois (circulation, effort) ; 1 à 9 mois (toux, fatigue, cils bronchiques) ; 1 an (risque d'infarctus divisé par deux) ; 5 ans (risque d'AVC, cancers de la bouche, de la gorge et de l'œsophage) ; 10 à 15 ans (cancer du poumon, maladie cardiaque, espérance de vie). En particulier : après combien de temps le risque d'AVC rejoint-il celui d'un non-fumeur (5 ans, ou 5 à 15 ans selon les cohortes) ; le risque d'infarctus baisse-t-il dès 24 heures ; goût et odorat à 48 heures ?
2. Diminution sans arrêt et médicaments : une réduction de la consommation modifie-t-elle le métabolisme de la clozapine, de l'olanzapine ou de la théophylline, et faut-il en informer le prescripteur ? Que disent les RCP et les recommandations ?
3. Entourage : informer ses proches de sa date d'arrêt, ou chercher leur soutien, augmente-t-il l'arrêt ? Que disent la HAS et la Société francophone de tabacologie ?
4. Tabac à rouler : la compensation et les risques diffèrent-ils de ceux de la cigarette manufacturée ? Une cigarette roulée se compte-t-elle comme une cigarette pour un repère de suivi ?
5. Société francophone de tabacologie et HAS : quelle est leur position sur la réduction sous substituts nicotiniques sans intention d'arrêt, et sur la durée de cette réduction ? Si tu ne trouves rien, dis-le.
