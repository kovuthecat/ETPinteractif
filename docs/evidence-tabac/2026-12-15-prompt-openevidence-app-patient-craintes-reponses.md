# Prompt OpenEvidence — app patient, « Je dépasse mes craintes » : que répondre à chacune (P17/S1, Q2)

Posé le 2026-12-15 par le CLI Interface-OE, deuxième des trois requêtes accordées par Thibault le
2026-12-15 (P17). Sert, pour chaque crainte retenue, les temps **« ce qu'on sait »** et **« ce qui
aide »** du module « Je dépasse mes craintes », ainsi que l'invite **« ce que je ferai »**
(`docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`, point 2 et OPEN
n° 1). Le doc d'autorité s'écrit en P17/S2 (`docs/patient/craintes.md`). Réponse brute :
`docs/evidence-tabac/2026-12-15-rapport-openevidence-app-patient-craintes-reponses.md`.

**Déjà sourcé et validé en G1, non redemandé** — les dossiers existants seront cités en renvoi, pas
réécrits :

- le **poids** : « Et le poids ? » (`src/content/tabac/dossiers/prise-de-poids.ts`, autorité
  `docs/patient/L4-apprendre-suite.md` §A) — fréquente, pas obligatoire ; 4 à 5 kg la première
  année ; repas réguliers plutôt que régime ; bouger ; les substituts retardent un peu ;
- le **manque** : « Pourquoi c'est si dur » (`pourquoi-si-dur.ts`, `docs/patient/L4-apprendre.md`
  §A, écrans A3-A4) — signes, il passe, des aides existent ;
- le **stress** : même dossier, écran A6 — la cigarette calme surtout la tension du manque ; en
  moyenne, moins de stress et d'anxiété après l'arrêt ;
- l'**écart** : « Un écart, et après ? » (`faux-pas-et-rechute.ts`, `docs/patient/L4-apprendre.md`
  §F) — fréquent, repartir tout de suite, garder son traitement, plusieurs tentatives ;
- l'**entourage**, partiellement : informer ses proches et chercher leur soutien
  (`2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q2.md`, Q2 n° 3).

Rien n'existe aujourd'hui dans l'app sur la **peur d'échouer** comme telle, la **perte d'un
plaisir**, l'**identité de fumeur** : c'est le cœur de la question.

Règle tenue : **aucune balance décisionnelle** (R9) — la question part de la crainte pour y
répondre, jamais de ce que le tabac apporterait.

Le prompt se pose d'un bloc, retours à la ligne remplacés par des espaces.

## Prompt

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare son objectif : je diminue, je prépare un arrêt, ou j'ai arrêté. Dans un module « Je dépasse mes craintes », elle coche une crainte à propos de l'arrêt ; l'app lui répond en trois temps courts : ce qu'on sait (un ou deux faits qui remettent la crainte à sa juste place), ce qui aide (des stratégies qu'elle peut appliquer seule, une aide, et quand en parler à un professionnel), puis une ligne facultative qu'elle écrit elle-même : ce que je ferai.

Cadre : ce sont des messages d'éducation, jamais une promesse de résultat (ni « vous ne grossirez pas », ni « vous réussirez cette fois »). Le module ne fait jamais lister ce que le tabac apporte, ne met jamais en regard avantages et inconvénients : il part d'une crainte pour y répondre. Ton non culpabilisant, non injonctif. Les chiffres servent à concevoir des messages qualitatifs ; dis lesquels pourraient être montrés à la personne et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (intervention menée par un soignant vers une app utilisée seule ; population psychiatrique, adolescente ou enceinte vers l'adulte tout-venant ; autre addiction vers le tabac). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209, USPSTF 2021), les revues Cochrane et les essais clés, avec leur niveau de preuve. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler.

Déjà établi dans l'app, ne pas le redévelopper (une ligne suffit si tu as une nuance importante) : prise de poids à l'arrêt et ce qui la limite ; signes de manque, leur décours et les aides ; la cigarette calme surtout la tension du manque, et le stress baisse en moyenne après l'arrêt ; conduite après un écart ; informer ses proches de son arrêt.

Questions — pour chaque crainte : ce qui est établi, ce qui aide la personne seule, quand orienter vers un professionnel, et les formulations à éviter :

1. Peur d'échouer, en particulier après des tentatives passées sans succès : que sait-on du lien entre tentatives passées et réussite future, et de l'auto-efficacité ? Quelles stratégies, utilisables seul, aident à reprendre confiance (petits objectifs, se rappeler ce qui a déjà marché, préparer les situations difficiles, autre) ? Quelles formulations évitent de renforcer la peur ou la honte ?
2. Peur de perdre un plaisir ou un moment à soi (la cigarette du café, la pause, la récompense en fin de journée) : que montrent les études sur le plaisir et l'humeur après l'arrêt (anhédonie transitoire, retour du plaisir, évolution des émotions positives) ? Ce qui aide : remplacer le moment plutôt que le supprimer, d'autres sources de plaisir ou de récompense. Données sur le décours dans le temps ?
3. Peur de ne plus se reconnaître, de perdre son identité de fumeur : que montrent les travaux sur l'identité de fumeur, d'ex-fumeur ou de non-fumeur et leur lien avec l'arrêt et le maintien ? Existe-t-il une intervention ou un exercice simple, utilisable seul, étayé sur ce point ? Quelles formulations sont recommandées (par exemple se dire non-fumeur plutôt que fumeur qui se prive) ?
4. Peur liée à l'entourage qui fume (conjoint, collègues, amis) : au-delà d'informer ses proches, que sait-on de l'effet d'un entourage fumeur sur l'arrêt, et de ce qui aide (demander qu'on ne fume pas devant soi, prévoir quoi faire dans ces moments, arrêter à deux) ?
5. Peur de ne pas savoir gérer ses émotions ou son stress sans fumer : au-delà du fait que le stress baisse en moyenne après l'arrêt, quelles stratégies brèves, utilisables seul, sont étayées ? Dans quels cas orienter (antécédents de dépression ou de trouble anxieux, humeur qui se dégrade après l'arrêt) et vers qui ?
6. Si la littérature fait apparaître une autre crainte fréquente et sourcée (ennui, concentration, sommeil, peur d'être irritable avec ses proches), donne pour elle les mêmes éléments, brièvement.
7. Pour l'ensemble du module : un contenu qui répond à des craintes, lu seul sans soignant, a-t-il un risque documenté (renforcer la crainte, rassurer à tort) ? Que doit-il toujours rappeler (aides validées, Tabac Info Service 39 89) ?

Aucune donnée personnelle de patient dans cette question.
