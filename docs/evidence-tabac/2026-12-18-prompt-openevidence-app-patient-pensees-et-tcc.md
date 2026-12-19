# Prompt OpenEvidence — app patient : pensées automatiques et autres outils de TCC (hors plan)

Rédigé le 2026-12-18, à la suite de la lecture du livre d'Allen Carr (conversation du jour, aucun
plan ouvert). **Deux requêtes**, à poser une à la fois après l'accord de Thibault. Elles servent un
éventuel module « Mes pensées automatiques » (option A de la conversation : cocher les pensées
reconnues, écrire sa propre réponse, sur le modèle de « Je dépasse mes craintes ») et un repérage des
autres outils de TCC transposables. Réponses brutes attendues :
`docs/evidence-tabac/2026-12-18-rapport-openevidence-app-patient-pensees-q1.md` et `…-tcc-q2.md`.

Déjà au dossier, non redemandé (pour mémoire) : accepter l'envie plutôt que la chasser, rebond de la
suppression de pensée, pleine conscience sans bénéfice net sur l'arrêt (`docs/patient/L3-regarder.md`
points 10 à 12, 15) ; date d'arrêt proche et arrêts non planifiés
(`2026-12-13-rapport-openevidence-app-patient-premiers-pas.md` l. 22) ; craintes
(`docs/patient/craintes.md`) ; écart et effet de violation de l'abstinence (« Un écart, et après ? »).

Outils de l'app déjà construits (`src/content/tabac/outils.ts`), à ne pas reproposer comme neufs :
les 4D, plans « si… alors », bouger, respirer, surfer sur l'envie, faire place nette, casser la
routine, occuper les mains, une semaine d'observation, phrase de refus, tirelire, liste anti-ennui,
plan de secours après un écart, substituts, jouer, regarder, mes raisons, je dépasse mes craintes.

Règles tenues : **R9** — aucune balance décisionnelle, aucune phrase qui nie le vécu (« le plaisir
est une illusion », « fumer ne calme pas ») ; phrase admise : « la cigarette calme surtout la
tension créée par le manque entre deux cigarettes ». Aucune promesse, aucun chiffre affiché, aucune
étiquette sur la personne.

Chaque prompt se pose d'un bloc, retours à la ligne remplacés par des espaces.

## Q1 — Les pensées automatiques liées au tabac

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare son objectif : je n'y suis pas encore, je diminue, je prépare un arrêt, ou j'ai arrêté. Un module envisagé, « Mes pensées automatiques », lui proposerait de cocher dans une courte liste les pensées qu'elle reconnaît chez elle juste avant de fumer (ou d'écrire la sienne), puis d'écrire sa propre réponse à chacune, sur le modèle « quand je me dis…, je peux me répondre… ».

Cadre : ce sont des messages d'éducation, jamais une promesse de résultat. Le module ne fait jamais lister ce que le tabac apporte, ne met jamais en regard avantages et inconvénients et ne nie jamais le ressenti de la personne : le soulagement ressenti en fumant est réel (c'est surtout celui du manque), ce que le module interroge est le caractère obligatoire ou automatique de la pensée, pas le vécu. Les chiffres servent à choisir et ordonner la liste ; dis lesquels pourraient être montrés à la personne et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (alcool ou autres drogues vers le tabac ; thérapie avec un soignant vers un outil utilisé seul ; population psychiatrique ou adolescente vers l'adulte tout-venant ; autre pays). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209), les revues Cochrane et les études clés, avec leur niveau de preuve. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler.

Questions :

1. Le modèle cognitif des addictions de Beck et collaborateurs (Cognitive Therapy of Substance Abuse, 1993) distingue-t-il bien des croyances d'attente (« une cigarette va me faire du bien »), des croyances de soulagement ou de besoin (« quand je suis stressé, je dois fumer pour me détendre ») et des pensées permissives (« juste une », « je l'ai bien méritée », « de toute façon j'ai déjà craqué ») ? Confirme ou corrige ce découpage et son vocabulaire en français, et dis s'il existe un modèle plus récent ou mieux étayé pour le tabac (attentes de résultat de Marlatt, croyances métacognitives sur le désir, autre).
2. Quelles sont les pensées de ces familles les plus fréquemment rapportées par les fumeurs adultes, avant et après l'arrêt ? Existe-t-il un questionnaire validé (par exemple sur les attentes envers le tabac, les croyances sur le craving ou les pensées permissives), avec une version française validée et utilisable en auto-administration ? Si un questionnaire comporte une partie sur ce que le tabac apporte, signale-le seulement : l'app n'en reprendra pas cette partie.
3. Ces croyances prédisent-elles la reprise après l'arrêt, ou l'échec d'une tentative ? Lesquelles le plus nettement ? Distingue association et lien causal, et donne le niveau de preuve.
4. Travailler ces pensées (restructuration cognitive, défusion de l'ACT, cartes d'aide-mémoire avec une réponse préparée) aide-t-il à arrêter ou à ne pas reprendre ? Quelles données existent pour un usage seul, en autoassistance ou en application (par exemple l'application iCanQuit fondée sur l'ACT) ? Quels risques (rumination, attention portée au négatif, culpabilité, effet rebond) et comment les éviter ?
5. Pour une personne seule face à son téléphone : quelles formulations de la consigne et des réponses sont recommandées, et lesquelles sont à éviter ? En particulier, comment répondre à une croyance de soulagement sans nier le soulagement ressenti ? Donne deux ou trois exemples de réponses acceptables pour chacune des trois familles.

Aucune donnée personnelle de patient dans cette question.

## Q2 — Les autres outils de TCC transposables dans l'application

Contexte : la même application (adultes fumeurs en France, usage seul sur téléphone, sans soignant, sans réseau, sans collecte de données). Elle propose déjà, côté comportemental : les 4D (différer, respirer, boire de l'eau, se distraire), des plans « si… alors », bouger dix minutes, une respiration guidée, « surfer sur l'envie », retirer les objets du tabac, changer ses routines, occuper les mains et la bouche, une semaine d'auto-observation des cigarettes, une phrase pour refuser une cigarette, une tirelire de récompense, une liste d'activités contre l'ennui, un plan après un écart, un protocole de substituts nicotiniques, des mini-jeux, des animations à regarder, une carte de ses raisons d'arrêter et un module sur les craintes de l'arrêt.

Cadre : identique à la question précédente (messages d'éducation, aucune promesse, aucune balance décisionnelle, aucun déni du vécu, chiffres non affichés, transpositions hasardeuses signalées, recommandations et niveau de preuve cités, absence d'étude dite nettement).

Questions :

1. Parmi les techniques de TCC et apparentées évaluées pour l'arrêt du tabac, lesquelles l'application n'a-t-elle pas encore ? Examine au moins : la restructuration cognitive (colonnes de Beck), la défusion et le travail sur les valeurs de l'ACT, l'activation comportementale (planifier des activités agréables, notamment chez les fumeurs aux symptômes dépressifs), la résolution de problèmes, l'exposition aux signaux du tabac, l'imagerie mentale, l'auto-renforcement et l'auto-instruction, le contrat d'engagement, la gestion du sommeil. Pour chacune : niveau de preuve pour l'arrêt du tabac, et contribution propre quand elle est connue (analyses de composants, taxonomie BCT de Michie).
2. Lesquelles se transposent sans risque à un usage seul sur téléphone, sans soignant ? Lesquelles exigent un soignant (par exemple l'exposition aux signaux, ou un travail sur des émotions difficiles) et ne devraient pas être proposées seules ? Signale les populations pour lesquelles une technique serait à déconseiller ou à adapter (dépression, anxiété, troubles psychiatriques, grossesse).
3. Pour les deux ou trois techniques les plus prometteuses et sûres en autoassistance, décris la forme la plus simple qui en garde l'élément actif (étapes, durée, fréquence, ce que la personne écrit ou fait), et ce qu'il ne faut pas en retirer pour qu'elle reste efficace.
4. Y a-t-il des recoupements entre ces techniques et les outils déjà présents, au point qu'un nouvel outil ferait doublon ? Y a-t-il des données sur le risque de surcharge quand une application d'arrêt propose trop d'outils ?

Aucune donnée personnelle de patient dans cette question.
