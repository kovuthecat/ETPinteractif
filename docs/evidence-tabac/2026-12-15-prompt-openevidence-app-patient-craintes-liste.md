# Prompt OpenEvidence — app patient, « Je dépasse mes craintes » : quelles craintes (P17/S1, Q1)

Posé le 2026-12-15 par le CLI Interface-OE, première des trois requêtes accordées par Thibault le
2026-12-15 (P17). Sert la **liste des craintes** du module « Je dépasse mes craintes »
(`docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`, point 2 et OPEN n° 1) :
quelles craintes proposer à cocher, dans quel ordre, et s'il faut un outil validé. Le doc
d'autorité s'écrit en P17/S2 (`docs/patient/craintes.md`). Réponse brute :
`docs/evidence-tabac/2026-12-15-rapport-openevidence-app-patient-craintes-liste.md`.

Déjà au dossier, non redemandé ici (réponses : Q2, pour mémoire) : le poids (« Et le poids ? »,
`docs/patient/L4-apprendre-suite.md` §A), le manque et le stress (« Pourquoi c'est si dur »,
`docs/patient/L4-apprendre.md` §A), l'écart (« Un écart, et après ? », même doc §F).

Règle tenue : **aucune balance décisionnelle** (R9) — la question porte sur les craintes liées à
l'arrêt, jamais sur ce que le tabac apporterait.

Le prompt se pose d'un bloc, retours à la ligne remplacés par des espaces.

## Prompt

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare son objectif : je diminue, je prépare un arrêt, ou j'ai arrêté. Un nouveau module, « Je dépasse mes craintes », lui propose de cocher dans une courte liste les craintes qu'elle a à propos de l'arrêt (ou d'écrire la sienne) ; chaque crainte ouvre ensuite une réponse courte : ce qu'on sait, ce qui aide, et une ligne qu'elle écrit pour elle-même.

Cadre : ce sont des messages d'éducation, jamais une promesse de résultat. Le module ne fait jamais lister ce que le tabac apporte, ne met jamais en regard avantages et inconvénients, ne calcule aucun score : il part d'une crainte pour y répondre. Les chiffres (fréquences, proportions) servent à choisir et ordonner la liste ; dis lesquels pourraient être montrés à la personne et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (étude chez l'adolescent, la femme enceinte ou une population psychiatrique vers l'adulte fumeur tout-venant ; autre pays ou autre époque ; cigarette électronique vers cigarette). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209, USPSTF 2021), les revues Cochrane et les études clés, avec leur niveau de preuve. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler.

Questions :

1. Quelles sont les craintes liées à l'arrêt du tabac les plus fréquemment rapportées par les adultes fumeurs, avant ou pendant une tentative ? Pour chacune des craintes suivantes, dis si elle est documentée et à quelle fréquence relative : prendre du poids ; le manque ; ne pas savoir gérer le stress ou les émotions sans fumer ; échouer (peur d'un nouvel échec, tentatives passées) ; perdre un plaisir ou un moment à soi ; l'entourage qui fume (pression, tentation, se sentir à part) ; ne plus se reconnaître, perdre une part de son identité de fumeur. Y en a-t-il d'autres, fréquentes, que cette liste oublie (ennui, concentration, sommeil, irritabilité avec les proches, ou autre) ? Les craintes diffèrent-elles selon le sexe, l'âge, le niveau de dépendance ou la situation sociale ?
2. Parmi ces craintes, lesquelles sont documentées comme un frein à la tentative d'arrêt, et lesquelles comme prédisant une reprise ou l'issue de la tentative ? Distingue bien les deux, et donne le niveau de preuve.
3. Existe-t-il des outils validés qui recensent ou mesurent les craintes ou les obstacles perçus à l'arrêt du tabac ? Pour chacun : population de validation, existence d'une version française validée, utilisabilité en auto-administration sans soignant. Si un tel outil comporte une partie sur ce que le tabac apporterait, signale-le seulement : l'app n'en reprendra pas cette partie.
4. Faire cocher ses craintes à une personne, seule, avant ou pendant l'arrêt : existe-t-il des données sur l'effet de nommer ses craintes (aide à les préparer, ou au contraire anxiété anticipatoire, attention portée au négatif, découragement) ? Quelles formulations de la liste et de la consigne sont recommandées ou à éviter ?

Aucune donnée personnelle de patient dans cette question.
