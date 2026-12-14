# Prompt OpenEvidence — app patient sevrage, outil « Jouer » (deux requêtes, Q1 et Q2)

> Posé le 2026-12-13 en deux requêtes (CLI Interface-OE), accord de Thibault pour deux requêtes
> exactement (plan P13, session S1). Besoin : la preuve brute sur laquelle S4 écrira le doc d'autorité
> de l'outil « Jouer » (quatre mini-jeux visuels et spatiaux proposés pendant une envie de fumer).
> Réponses brutes : `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-jouer-q1.md` (mécanisme et effet),
> `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-jouer-q2.md` (formulations et risques).
> Déjà établi, non redemandé : `docs/evidence-tabac/2026-12-11-rapport-openevidence-app-patient-L3-ajouts-q1.md` §1 (diversion :
> pas à bannir, éviter « à tout prix », formulation « vous pouvez aussi faire autre chose pendant que l'envie est là » ;
> acceptation de l'envie étayée dans iCanQuit ; effet paradoxal de la suppression de pensée comme argument théorique).
> Références déjà lues (résumés PubMed, non systématique), à compléter ou à contredire : PMID 15783293 (théorie de l'intrusion
> élaborée), 20189549 (imagerie et modelage, fumeurs abstinents), 24508486 (jeu de blocs, envies spontanées), 26275843 (jeu de blocs
> en vie réelle, 31 étudiants, une semaine), 27229772 (Crave-Out), 31536384 (pilote randomisé, jeu sur téléphone), 39475840 (jeu
> dans Smoke Free, 500 personnes), 20660892 (rebond de la suppression de pensée).
> Chaque prompt se pose d'un bloc, sur une seule ligne ; le texte ci-dessous en est la version lisible (retours à la ligne
> remplacés par des espaces).

## Cadre commun (en tête des deux prompts)

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. L'application propose un outil « Jouer » : quatre mini-jeux visuels et spatiaux (emboîter des pièces sur une grille, dessin en miroir, relier des cases d'un seul trait, tourner des tuiles pour reconstituer un motif), sans mots, sans défaite ni score, d'environ trois minutes, proposés pendant qu'une envie de fumer est là. Ce sont des messages d'éducation, jamais des posologies. Les chiffres servent à concevoir des repères qualitatifs et ne sont pas affichés à la personne : dis-moi lesquels pourraient l'être et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (laboratoire vers vie réelle ; étudiants ou fumeurs abstinents sur consigne vers fumeurs de la population générale ; essai encadré vers application utilisée seule ; autre addiction ou autre population vers le tabac). Cite les recommandations (HAS, NICE, USPSTF, OMS) et les revues Cochrane et essais clés. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler. Pour chaque point, donne une formulation grand public que la preuve soutient et une formulation à éviter. Références déjà lues, à compléter ou à contredire (PMID) : 15783293 (théorie de l'intrusion élaborée, Kavanagh 2005) ; 20189549 (imagerie visuelle et modelage, fumeurs abstinents, May 2010) ; 24508486 (jeu de blocs, envies spontanées, Skorka-Brown 2014) ; 26275843 (jeu de blocs en vie réelle, 31 étudiants, une semaine, Skorka-Brown 2015) ; 27229772 (Crave-Out, DeLaughter 2016) ; 31536384 (pilote randomisé de 30 personnes, jeu sur téléphone, Schlam 2020) ; 39475840 (jeu dans Smoke Free, 500 personnes, White 2024) ; 20660892 (rebond de la suppression de pensée, Erskine 2010). Déjà établi et à ne pas redemander : la distraction brève n'est pas à bannir mais ne doit pas être présentée « à tout prix » ; l'acceptation de l'envie (« surfer sur l'envie ») est étayée dans une application autonome ; la suppression de pensée a un effet paradoxal.

## Question 1 — mécanisme et effet

Questions :

1. Une tâche visuelle et spatiale brève réduit-elle l'envie de fumer sur le moment (en laboratoire, en vie réelle) ? De quelle ampleur, pendant combien de temps après la fin de la tâche, et quelle différence avec une tâche verbale ?
2. Quels types de tâche ont été testés (jeu de blocs, modelage, imagerie, dessin, puzzle) ? L'un est-il mieux étayé qu'un autre ?
3. Durée utile : trois minutes ont-elles un appui ? Plus court, plus long ?
4. Effet sur la consommation ou sur l'arrêt des jeux sur téléphone testés dans le sevrage : que peut-on honnêtement dire, et que ne peut-on pas dire ?
5. Quel niveau de preuve afficher au grand public : « démontré dans les études » ou « recommandé par les experts », et pour quelle affirmation exacte ?

## Question 2 — formulations et risques

Questions :

1. Distraction contre suppression de pensée : la distraction expose-t-elle à un rebond de l'envie ? Comment la présenter à côté de l'acceptation (« surfer sur l'envie ») sans les opposer ?
2. Risques d'un jeu proposé pendant l'envie : usage excessif, remplacement d'une dépendance par une habitude d'écran, renforcement de l'association envie-téléphone ; quelles populations sont à risque ?
3. Jeu sans défaite ni score : la présence d'un score, d'un échec ou d'un chronomètre change-t-elle l'effet sur l'envie ou sur le stress ?
4. Formulations grand public soutenues et à éviter pour : la carte de l'outil, ce qu'il fait, ce qu'il ne promet pas ; mots à bannir (« chasser l'envie », promesse d'arrêt).
5. Faut-il dire quelque chose à la personne quand l'envie n'a pas baissé après avoir joué ?

## Commandes (au premier plan, délai 10 minutes, une fois chacune)

```
node "C:/Users/Kovu/Projets/Interface-OE/out/cli/index.js" demander "<cadre commun + Question 1>" --output "docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-jouer-q1.md" --json
node "C:/Users/Kovu/Projets/Interface-OE/out/cli/index.js" demander "<cadre commun + Question 2>" --output "docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-jouer-q2.md" --json
```
