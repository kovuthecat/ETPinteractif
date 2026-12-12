# Prompts OpenEvidence — app patient sevrage, lot L4 « Dossiers animés avec quiz »

> Posés le 2026-12-12 en quatre requêtes (CLI Interface-OE), accord de Thibault pour quatre requêtes
> exactement, une par dossier (plan P11, session S1). Décision d'origine :
> `docs/decisions/2026-12-12-app-patient-plan-unique-fin-l3-ergonomie-l4.md`. Réponses brutes :
> `docs/evidence-tabac/2026-12-12-rapport-openevidence-app-patient-L4-q1.md` à `-q4.md`.
> Déjà établi et validé, non redemandé (rapports L2 du 2026-12-09, L3 du 2026-12-10 et du 2026-12-11) :
> réduire n'annule pas les risques, compensation par auto-titration, réduction sans intention d'arrêt
> et substituts pendant qu'on fume, surfer sur l'envie, auto-compassion après un écart, jalons de
> l'arrêt complet, points et badges, accompagnement par un professionnel.
> Les pages publiques françaises (HAS, Tabac Info Service, Santé publique France) sont relevées par
> S2 : elles ne se demandent pas ici.
> Chaque prompt se pose d'un bloc, sur une seule ligne (les retours à la ligne perdus font refuser
> l'appel avant soumission) : le cadre commun, puis ses questions numérotées. Le texte à coller est
> celui de chaque bloc « Texte à poser » ci-dessous.

## Cadre commun (en tête de Q1, Q2, Q3 et Q4)

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare elle-même son objectif : « je diminue » (réduire sans viser l'arrêt complet, au moins pour l'instant), « je prépare un arrêt » ou « j'ai arrêté ». Le contenu étudié est un dossier pédagogique en écrans courts et animés, suivi d'un quiz. L'app ne suggère aucune dose. Ce sont des messages d'éducation, jamais des posologies. Les chiffres servent à concevoir le dossier et ne sont pas affichés à la personne, sauf mention contraire : dis-moi lesquels pourraient l'être et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (animal ou imagerie vers humain ; essai encadré par un soignant vers une app utilisée seule ; autre substance ou autre addiction vers le tabac ; fumeurs non quotidiens vers fumeurs quotidiens). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209 et PH45, USPSTF 2021, OMS) et les revues Cochrane et essais clés. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler. Pour chaque affirmation que tu juges soutenue, donne une formulation grand public que la preuve soutient et une formulation à éviter.

## Q1 — Pourquoi c'est si dur (dossier 1)

Texte à poser (une seule ligne) : cadre commun, puis :

Questions, pour une personne qui diminue, prépare un arrêt ou a arrêté, à qui le dossier explique pourquoi arrêter est difficile :

1. Le modèle des trois composantes de la dépendance au tabac (physique, comportementale ou gestuelle, psychologique ou émotionnelle) : d'où vient-il, quelles recommandations l'emploient, est-il étayé ou seulement pédagogique ?
2. Ce que la nicotine fait dans le cerveau, dit simplement : récepteurs, circuit de la récompense, tolérance, manque. Quelles images sont justes, lesquelles sont fausses ou abusives ?
3. Le manque : ses signes, leur chronologie habituelle, et ce qu'on peut honnêtement dire de leur durée (sans promettre de date).
4. Les habitudes et les situations déclenchantes (conditionnement) : ce qui est établi.
5. Le rôle des émotions et du stress : fumer « calme » — ce que la cigarette soulage vraiment.
6. Dire à quelqu'un que la difficulté tient à la dépendance et pas à un manque de volonté : effet connu sur la confiance, la culpabilité, la tentative d'arrêt ? Risque (fatalisme) ?

## Q2 — Nicotine et fumée (dossier 2)

Texte à poser (une seule ligne) : cadre commun, puis :

Questions, pour la même population, à qui le dossier explique que la nicotine accroche et que la fumée abîme :

1. « La nicotine accroche, c'est la fumée qui abîme » : qu'est-ce qui est établi sur la toxicité propre de la nicotine aux doses des substituts (cœur, cancer, grossesse à signaler) et sur celle des produits de combustion (goudrons, monoxyde de carbone, oxydants) ? Quelle formulation est juste, sans dire que la nicotine est « sans danger » ?
2. Saturation continue des récepteurs : une nicotine délivrée de façon continue (patch) occupe-t-elle et désensibilise-t-elle les récepteurs nicotiniques ? Cela réduit-il le manque, l'effet renforçant d'une cigarette, les pics ? Cela aide-t-il à « lutter contre les mécanismes de l'addiction » ? Distingue ce qui est démontré chez l'humain, ce qui vient de l'imagerie ou de l'animal, et ce qui est une hypothèse.
3. La vitesse d'arrivée de la nicotine au cerveau (cigarette en quelques secondes, patch en heures) et son lien avec le pouvoir addictif : niveau de preuve.
4. « Une forme continue plus une forme ponctuelle apaise la dépendance » : la combinaison patch plus forme orale est-elle plus efficace qu'une forme seule (Cochrane), et peut-on dire qu'elle « apaise la dépendance » ou seulement qu'elle « augmente les chances d'arrêt » ?
5. Risque de dépendance aux substituts eux-mêmes : fréquence, gravité, ce qu'on peut en dire.
6. Les idées fausses les plus fréquentes sur la nicotine et les substituts, et l'effet connu de leur correction sur l'usage des substituts.

## Q3 — Risques et bénéfices (dossier 3)

Texte à poser (une seule ligne) : cadre commun, puis :

Questions, pour la même population, à qui le dossier présente ce que le tabac fait et ce que l'arrêt répare :

1. Les grands risques du tabac à présenter sans effrayer ni minimiser : quelles formulations de risque sont comprises, lesquelles provoquent le rejet ou le déni (communication du risque, messages de peur) ?
2. Messages centrés sur les gains de l'arrêt contre messages centrés sur les pertes : ce que dit la littérature pour l'arrêt du tabac.
3. Les bénéfices de l'arrêt à tout âge et quelle que soit l'ancienneté : ce qu'on peut affirmer sans chiffre individuel ni pronostic.
4. Ce que la diminution sans arrêt change au risque : ce qu'on peut dire honnêtement à qui diminue, sans lui retirer sa motivation.
5. Affirmation des valeurs personnelles avant un message de risque (« self-affirmation ») : preuve dans le tabac, forme de l'exercice étudié, transposition à une app utilisée seule.

## Q4 — Faux pas et rechute (dossier 4)

Texte à poser (une seule ligne) : cadre commun, puis :

Questions, pour la même population, à qui le dossier explique qu'une cigarette n'efface pas le chemin fait :

1. Faux pas (« lapse ») et rechute (« relapse ») : définitions, fréquence d'un faux pas pendant une tentative, part de ceux qui mènent à la rechute.
2. L'effet de violation de l'abstinence : ce qui est établi, et les formulations qui le réduisent ou l'aggravent.
3. Que dire après une cigarette : contenus étayés (reprendre vite, analyser la situation sans se juger, ajuster le traitement, demander de l'aide).
4. « Une cigarette n'efface pas le chemin fait » : cette idée est-elle étayée, et y a-t-il un risque de banaliser la cigarette « de temps en temps » ? Comment tenir les deux ?
5. Le nombre de tentatives avant un arrêt durable : ce qu'on peut dire sans donner un chiffre qui décourage ou qui promet.
6. Quiz après un contenu d'éducation à la santé (commun aux quatre dossiers) : effet connu sur la mémorisation (effet de test) ; faut-il un retour correctif, un score ; risque d'un quiz vécu comme un examen.
