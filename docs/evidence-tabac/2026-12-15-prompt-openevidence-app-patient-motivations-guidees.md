# Prompt OpenEvidence — app patient, « Mes motivations » en parcours guidé (P17/S1, Q3)

Posé le 2026-12-15 par le CLI Interface-OE, troisième des trois requêtes accordées par Thibault le
2026-12-15 (P17). Sert le **parcours guidé** de « Mes motivations » (explorer par domaines, préciser
avec ses mots, garder l'essentiel) et la **carte « Mes raisons »** montrée en entier à l'envie
(`docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`, point 1 et OPEN
n° 2). Le doc d'autorité s'écrit en P17/S3 (`docs/patient/motivations-guidees.md`). Réponse brute :
`docs/evidence-tabac/2026-12-15-rapport-openevidence-app-patient-motivations-guidees.md`.

**Déjà au dossier, rappelé pour mémoire et non redemandé** :

- importance et confiance 0-10 et leurs relances : acquis, gardés tels quels
  (`docs/patient/L1-se-comprendre.md` §E) ;
- affirmation des valeurs : effet faible en général, aucun effet sur l'arrêt dans l'essai en
  conditions réelles (Seaman 2021), effets inverses chez le fumeur occasionnel ; utile seulement
  juste avant un message sur le risque (même doc, §E) ;
- entretien motivationnel : effet incertain même par un intervenant (Cochrane 2019) ;
  auto-administration non démontrée (même doc, §E) ;
- Bricker 2021 (iCanQuit) : l'effet ne passe pas par le travail sur les valeurs (décision du
  2026-12-11) ;
- relire ses raisons au moment de l'envie : aucune étude n'isole ce geste ; raisons dans les mots de
  la personne, tournées vers ce qui compte pour elle plutôt que vers la peur
  (`2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q1.md`, n° 4).

Ce qui est nouveau ici : la **forme guidée** (domaines, précision concrète, hiérarchisation, nombre
de raisons mises en avant), la **carte de toutes ses raisons** à l'envie au lieu d'une seule, et le
partage net entre ce qui est démontré et ce qui ne l'est pas.

Règle tenue : **aucune balance décisionnelle** (R9) — seules les raisons d'arrêter sont explorées.

Le prompt se pose d'un bloc, retours à la ligne remplacés par des espaces.

## Prompt

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare son objectif : je diminue, je prépare un arrêt, ou j'ai arrêté. Un module « Mes motivations » la conduit en trois temps : (a) explorer ses raisons d'arrêter par domaines (santé, proches, argent, liberté, image de soi, autres) ; (b) préciser chaque raison retenue avec ses propres mots, de façon concrète (de « ma santé » à « pouvoir monter les escaliers sans m'arrêter ») ; (c) garder l'essentiel, en mettant en avant les deux ou trois raisons qui comptent le plus. Il en sort une carte « Mes raisons », que la personne peut relire en entier au moment d'une envie de fumer. Deux curseurs d'importance et de confiance, avec leurs relances, existent déjà et ne sont pas en question.

Cadre : ce sont des messages d'éducation, jamais une promesse de résultat (jamais « vos raisons vous feront tenir »). Le module ne fait jamais lister ce que le tabac apporte, ne met jamais en regard avantages et inconvénients : seules les raisons d'arrêter ou de réduire sont explorées. Distingue nettement ce qui est démontré, ce qui est plausible mais non démontré, et ce qui n'a pas été étudié. Signale toute transposition hasardeuse (intervention menée par un conseiller vers une app utilisée seule ; autre comportement de santé ou autre addiction vers le tabac ; étudiants ou volontaires de laboratoire vers fumeurs tout-venant). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209, USPSTF 2021), les revues Cochrane et les essais clés, avec leur niveau de preuve. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler.

Déjà établi, ne pas le redévelopper (une ligne suffit si tu as une nuance importante) : l'entretien motivationnel a un effet incertain sur l'arrêt même mené par un intervenant (Cochrane 2019), et sa transposition en auto-administration n'est pas démontrée ; l'affirmation des valeurs n'a pas montré d'effet sur l'arrêt dans un grand essai en application (Seaman 2021) ; dans iCanQuit (Bricker 2021), l'effet ne passe pas par le travail sur les valeurs ; aucune étude n'isole le fait de relire ses raisons au moment d'une envie.

Questions :

1. Explorer par domaines : quels domaines de raisons d'arrêter sont les plus souvent cités par les adultes fumeurs (santé actuelle ou future, proches et enfants, argent, liberté vis-à-vis de la dépendance, image de soi, odeur, sport, grossesse, autre) ? Lesquels sont associés à davantage de tentatives ou de réussite, et lesquels ne le sont pas ? Proposer une liste de domaines aide-t-il la personne qui ne sait pas par où commencer, ou risque-t-il de produire des réponses génériques et empruntées ?
2. Préciser avec ses mots : existe-t-il des preuves qu'une raison formulée de façon personnelle et concrète (une image, une situation, un moment futur précis) est plus motivante ou plus utile qu'une raison générale ? Pense notamment à la pensée épisodique future, à l'imagerie mentale motivationnelle, à la pertinence personnelle des messages. Quelles consignes ou questions de précision sont recommandées ?
3. Garder l'essentiel : hiérarchiser ses raisons et en mettre deux ou trois en avant a-t-il un intérêt documenté ? Combien de raisons garder en avant (une, trois, toutes) : y a-t-il une donnée, ou seulement des arguments de conception ?
4. Relire sa carte au moment de l'envie : faut-il montrer toutes ses raisons ou une seule à la fois ? Sous quelle forme (texte court, ses propres mots, photo) ? Existe-t-il un risque (culpabilité si l'on fume malgré tout, lassitude à force de relire les mêmes raisons) ?
5. Ce parcours, pour la personne qui diminue sans viser l'arrêt complet pour l'instant, et pour celle qui a déjà arrêté (maintenir sa motivation, prévenir la reprise) : la preuve change-t-elle, et faut-il adapter les consignes ?
6. En synthèse : qu'est-ce qui est démontré, plausible ou non étudié pour un travail guidé et auto-administré sur ses raisons d'arrêter ? Y a-t-il des effets indésirables documentés (réactance, défense, culpabilité), et des formulations à éviter ? Comment présenter honnêtement ce module (aide à la réflexion, sans effet démontré sur l'arrêt) ?

Aucune donnée personnelle de patient dans cette question.
