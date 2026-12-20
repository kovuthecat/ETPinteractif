# « Mes pensées-pièges » : doc d'autorité du module (app patient)

> **Validé en G1 par Thibault le 2026-12-19**, avec les six recommandations des « Arbitrages à
> trancher » (outil à part dans l'app patient ; titre « Mes pensées-pièges » ; réponse reprise en mode
> envie ; pas d'information sur le stress après l'arrêt ; « j'ai déjà craqué » hors liste ; écriture
> inclusive). Les textes ci-dessous font foi mot pour mot, y compris la réponse « Je n'ai pas à tenir
> toute la journée : seulement cette envie-ci. »
>
> Rédigé le 2026-12-19, hors plan, après le choix de l'option A (« un outil fait à froid, construit
> sur la défusion ») le même jour. Maquette : `design/maquettes/pensees-pieges.html` (trois
> planches, Artifact https://claude.ai/artifact/Lz4k9vQc7itgpZAYGD5WaA), à trancher avant tout plan.
>
> Abréviations des sources :
> - **Q1** : `docs/evidence-tabac/2026-12-18-rapport-openevidence-app-patient-pensees-q1.md`
> - **Q2** : `docs/evidence-tabac/2026-12-18-rapport-openevidence-app-patient-tcc-q2.md`
> - **REG** : `docs/patient/L3-regarder.md` (points 10 à 12 : acceptation, rebond, un seul cadre)
> - **CR** : `docs/patient/craintes.md` (module voisin, mêmes règles d'écriture)
>
> « Q1 l. 66 » veut dire la ligne 66 du rapport brut, qui n'est jamais retouché.

## En trois lignes

- **Ce que ça change pour toi** : un outil où la personne, à froid, coche **deux ou trois pensées**
  qu'elle reconnaît juste avant de fumer (ou écrit la sienne), puis choisit ou écrit **sa réponse**,
  au format « Quand je me dis…, je peux me répondre… ». La réponse ne conteste pas la pensée : elle la
  remarque et la laisse passer (défusion), puis propose un geste.
- **Ce qui manque, dit d'emblée** : **aucun essai** n'a évalué un module « pensée → réponse préparée »
  seul pour le tabac (Q1 l. 10, l. 67). L'appui le plus proche est le format « si… alors… » (méta-
  analyse de 12 études, forte hétérogénéité ; Q1 l. 66) et l'acceptation de l'ACT par application
  (un seul grand essai, américain ; Q2 l. 18). Aucune donnée ne dit **quelles** pensées sont les plus
  fréquentes (Q1 l. 32) : la liste est clinique, pas épidémiologique.
- **Ce que tu rends à cet arrêt** : valider ou corriger la liste des pensées, chaque réponse proposée,
  les textes d'écran, et **six arbitrages** (le premier : outil à part, ou partie de « Mes plans SI…
  ALORS… » ?).

## Choix sur la maquette (Thibault, 2026-12-19)

Relevés sur `design/maquettes/pensees-pieges.html`, sans remarque :

- **Planche 1, le parcours** : bon pour le code. Trois écrans : choisir (introduction, puis la liste),
  répondre (une pensée par écran : « Quand je me dis : », la pensée, « je peux me répondre : », les
  réponses proposées à cocher, le champ « avec vos mots » et son rappel, bouton « Garder »),
  récapitulatif (une carte par pensée, lien « Modifier »).
- **Planche 2, la liste** : une seule liste, les quatre groupes l'un sous l'autre, qui défile. **Pas
  de limite à l'écran** au-delà de trois pensées : seule la consigne de l'introduction (« deux ou
  trois au plus ») le dit ; aucune case n'est bloquée, aucune ligne ambre. *(Écart avec la
  recommandation, qui proposait de bloquer la quatrième.)*
- **Planche 3** : bon pour le code. En mode envie, le bouton « Mes réponses » vient dans « Autre
  chose ? » **juste après « Mes raisons »**, et seulement si au moins une réponse a été gardée ; il
  ouvre les cartes en lecture seule (on les change dans Outils). Dans Outils, l'outil se range dans
  « Pour la prochaine fois », juste après « Mes plans “SI… ALORS…” ».
- **Mots d'écran absents du doc**, dessinés sur la maquette et non commentés : « Suivant », « Pensée
  2 sur 2 », « Ajouter une pensée », le titre de groupe « Et » devant « Une autre pensée ». Ils
  passeront au code marqués `// à revalider (Thibault)`, comme ailleurs dans l'app.

## Noter une pensée sur le moment (ajout du 2026-12-20)

> **Validé en G1 par Thibault le 2026-12-20**, à la relecture de la maquette
> `design/maquettes/pensee-sur-le-moment.html` (Artifact https://claude.ai/artifact/3WSjiKzbdvDDt1QmM3bQop,
> planche 6) : aucun texte à reformuler. Décision : `docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md`.

Deux entrées de plus vers l'outil, qui ne changent pas son cadre : la pensée se **note** sur le moment
(on la remarque sans la discuter), la réponse se **prépare** toujours à froid, dans l'outil. Aucune
réponse ne s'écrit en pleine envie. Une pensée notée arrive dans l'outil comme une pensée écrite par
la personne, sans réponse ; elle ne garde ni date ni origine.

### En pleine envie : le bouton et la fenêtre

- Bouton, en haut de l'exercice, sous l'échelle d'envie : « Noter une pensée-piège »
- Fenêtre par-dessus l'exercice (l'exercice continue derrière), titre « Noter une pensée-piège », puis
  la consigne : « Notez la pensée qui vous pousse à fumer, telle qu'elle vient. Vous y répondrez plus
  tard, à tête reposée. »
- Un champ seul (pas de liste des neuf pensées : ne pas les faire relire en pleine envie, Q1 l. 78).
  Invite du champ : « La pensée, avec vos mots… »
- Boutons : « Garder » · « Fermer »
- Après « Garder », la fenêtre se ferme et une ligne remplace le bouton jusqu'à la fin de l'exercice :
  « Pensée notée dans « Mes pensées-pièges ». »

### Dans le carnet : « Noter une cigarette »

- Un champ facultatif, en dernier (après « Ressenti ») : « Une pensée juste avant ? » suivi de
  « (facultatif) », avec l'exemple « Ex. juste une, ça ne compte pas… »
- Sous le champ : « Elle sera aussi ajoutée à « Mes pensées-pièges », pour y préparer une réponse. »
- Sur la cigarette notée, la pensée s'affiche comme le contexte, après « Pensée — ».
- Elle est copiée dans l'outil à l'ajout, et aussi quand on l'écrit ou la change en modifiant la
  cigarette (une pensée déjà présente n'est pas copiée deux fois). Les deux copies vivent ensuite
  séparément : effacer l'une n'efface pas l'autre.

### Dans l'outil : le repère « à préparer »

- En tête du récapitulatif, une ligne qui compte les pensées choisies sans réponse, d'où qu'elles
  viennent : « 1 pensée à préparer », « 2 pensées à préparer ». La toucher ouvre la première, puis la
  suivante. Le récapitulatif reste fini sur des réponses : le repère ne montre aucune pensée.
- Sans aucune réponse gardée, rien ne change : l'outil s'ouvre sur le choix, où les pensées notées
  figurent déjà, sous « Et ». « Mes réponses », en pleine envie, ne montre toujours que les réponses.

## Le cadre : défusion, jamais contestation

- **Un seul cadre** (REG point 12 ; Q2 l. 47) : l'app a choisi l'acceptation pour l'envie (« Surfer
  sur l'envie », phrase de fin d'envie du 2026-12-18). Contester la pensée à la façon de Beck (« est-ce
  vrai ? quelles preuves ? ») contredirait ce cadre. Les réponses **remarquent** la pensée (« c'est une
  pensée, pas un ordre »), **reconnaissent** le ressenti, puis **proposent un geste**.
- **À froid** : l'outil se fait hors envie, pour limiter la rumination autour de l'envie (Q1 l. 77).
  Ce qui sert au moment de l'envie, c'est la réponse déjà prête (voir arbitrage 3).
- **Peu de pensées** : deux ou trois au plus, réponses courtes, pas de journal quotidien (Q1 l. 77).
- **Finir sur la réponse, jamais sur la pensée** : lire une liste de pensées pro-tabac peut faire
  monter l'envie (Q1 l. 78). Chaque écran et le récapitulatif se terminent sur la réponse.

## Ce qu'aucun texte ne dit (relu phrase par phrase)

- **Pas de balance décisionnelle (R9, CR « Ce qu'aucune réponse ne dit »)** : aucune phrase ne liste ce
  que le tabac apporte, ne met en regard avantages et inconvénients, ne nie le ressenti. Le
  soulagement est dit réel ; il est rattaché à la tension du manque, avec la formule déjà admise par
  R9 (« la cigarette calme surtout la tension créée par le manque »).
- **Aucun mot qui juge la pensée ou la personne** (Q1 l. 87) : ni « faux », « illusion »,
  « irrationnel », « distorsion », « excuse », « vous vous mentez » ; ni « vous n'avez pas besoin de
  fumer ».
- **Aucune consigne de suppression** (Q1 l. 76 ; REG point 11) : ni « chassez », ni « n'y pensez
  plus », ni « oubliez ».
- **Ni « échec » ni « rechute »**, ni « plus jamais », ni « tout est perdu » (Q1 l. 87).
- **Aucune promesse** (« vous serez moins stressé·e ») et **aucun chiffre** : ni rapport de cotes, ni
  taux de reprise, ni score (Q1 l. 100). Aucun questionnaire n'a de seuil validé pour un retour à la
  personne (Q1 l. 46) : l'outil ne calcule rien.
- **Aucun constat sur la personne** (motifs `INTERDITS` de `src/content/tabac/controleTextes.ts`) :
  les pensées et les réponses sont à la première personne, c'est la personne qui parle.

## Textes des écrans

### Titre et accroche

- Titre : « Mes pensées-pièges » *(arbitrage 2)*
- Accroche (catalogue des outils) : « Préparer à froid une réponse aux pensées qui poussent à fumer. »

### Introduction

« Voici des pensées que des personnes qui fument remarquent juste avant une cigarette. Cochez celles
que vous reconnaissez, deux ou trois au plus. Ces pensées sont normales. Le but n'est pas de les
faire disparaître, mais de préparer une réponse à vous dire la prochaine fois qu'elles arrivent. »

Appui : Q1 l. 84, presque mot pour mot. Deux changements : « beaucoup de personnes » devient « des
personnes », faute de donnée de fréquence (Q1 l. 32) ; « deux ou trois au plus » ajouté (Q1 l. 77).

Variante pour « Je n'y suis pas encore » (Q1 l. 86) : la dernière phrase devient « Le but n'est pas
de les faire disparaître : vous pouvez simplement les remarquer, même si vous fumez ensuite. »

### Les pensées proposées, en quatre groupes

Les titres de groupe sont en langage courant ; les noms savants restent dans ce doc.

**1. « Ce que j'en attends »** (croyances anticipatoires, Q1 l. 18)
- « Une cigarette me ferait du bien. »
- « Avec une cigarette, ce moment sera meilleur. »

**2. « Pour faire passer un malaise »** (croyances soulageantes, Q1 l. 19)
- « Quand je suis stressé·e, il faut que je fume. »
- « Je n'arriverai pas à me calmer sans fumer. »

**3. « Juste cette fois »** (croyances permissives, Q1 l. 20)
- « Juste une, ça ne compte pas. »
- « Celle-là, je l'ai bien méritée. »
- « Aujourd'hui, ce n'est pas le bon jour pour tenir. »

**4. « Sur l'envie elle-même »** (croyances sur l'envie, Q1 l. 22 ; famille ajoutée à la demande du
rapport)
- « Je ne vais pas tenir. »
- « Cette envie ne passera pas. »

**Et :** « Une autre pensée : je l'écris avec mes mots. »

**Écartée de la liste** : « De toute façon, j'ai déjà craqué ». Elle ne survient qu'après une
cigarette et appelle une autre réponse (Q1 l. 21) ; elle relève du dossier « Un écart, et après ? »
et de l'outil `outil-faux-pas`, déjà validés. *(arbitrage 5)*

### Les réponses proposées

La personne en choisit une, ou écrit la sienne. Chaque réponse se lit après « je peux me répondre : ».

**1. « Ce que j'en attends »** (Q1 l. 93)
- « Je remarque la pensée « ça me ferait du bien ». C'est une pensée, pas un ordre. »
- « Ce que je cherche là, c'est une pause. Je peux la prendre autrement. »

**2. « Pour faire passer un malaise »** (Q1 l. 89 et l. 94 ; formule R9)
- « Oui, fumer me soulage sur le moment : la cigarette calme surtout la tension du manque. »
- « Le stress et l'envie arrivent ensemble, mais l'un n'oblige pas l'autre. »
- « Mon stress est réel. Je peux d'abord respirer lentement, puis voir. » — avec un bouton vers
  `outil-respiration`.

**3. « Juste cette fois »** (Q1 l. 86 et l. 95)
- « Je connais la pensée « juste une ». Je peux attendre un peu avant de décider. »
- « Je mérite une récompense. Je choisis laquelle je m'offre. » — avec un bouton vers
  `outil-recompense` (la tirelire).
- Pour « Je diminue » seulement : « Est-ce celle que j'avais prévue ? »

**4. « Sur l'envie elle-même »** (Q1 l. 93 ; REG points 10 et 11)
- « L'envie monte, puis elle redescend. Je peux la regarder passer. »
- « Je n'ai pas à tenir toute la journée : seulement cette envie-ci. » — **rédigée ici, sans appui
  direct dans les rapports** : à valider ou à retirer.

**Réponse écrite par la personne** : invite « Avec vos mots : quand je me dis… je peux me
répondre… ». Sans soignant pour relire, un rappel sous le champ (Q1 l. 80) : « Une réponse courte et
bienveillante, que vous pourriez vous dire sur le moment. »

### Récapitulatif (ce que l'outil garde)

Une carte par pensée retenue, dans cet ordre, qui finit sur la réponse :

« Quand je me dis : « [pensée] »
je peux me répondre : « [réponse] » »

Rangement : localStorage de l'app patient, comme les craintes (invariant 1, persistance locale
autorisée ; effaçable depuis « Mes données »).

## Ce qui n'est pas repris des rapports, et pourquoi

- **« Le stress et l'humeur s'améliorent plutôt après l'arrêt »** (Q1 l. 89 et l. 99) : exact en
  moyenne, observationnel, mais lu seul par une personne stressée il sonne comme une promesse.
  Proposé : ne pas l'afficher ici. *(arbitrage 4)*
- **Les questionnaires** (SCQ, FTCQ-12, QSU-12…) : ils ont tous une partie « ce que le tabac
  apporte » et aucun seuil validé (Q1 l. 38-46). Aucun item n'est repris tel quel.
- **Les autres techniques de la requête 2** (activation comportementale, valeurs, engagement écrit,
  message sur la caféine) : hors de ce module, à traiter à part si tu le souhaites. L'**exposition
  délibérée aux signaux** est à écarter de l'app (Q2 l. 22 et l. 36).

## Transpositions à garder en tête

- Le modèle de Beck vient surtout de l'alcool et de la cocaïne (Q1 l. 104).
- iCanQuit est américain, testé chez des personnes prêtes à arrêter dans les 30 jours, ni en français
  ni hors ligne (Q1 l. 108 ; Q2 l. 29).
- La restructuration avec un thérapeute ne se transpose pas à un outil seul (Q1 l. 105) : d'où le
  choix de la défusion, plus simple et sans « bonne réponse » à trouver.

## Arbitrages à trancher

1. **Outil à part, ou partie de « Mes plans SI… ALORS… » ?** Cet outil existe (`outil-si-alors`) et
   repose sur le même format. Il part d'une **situation** ; celui-ci part d'une **pensée**.
   - *À part* : une entrée de plus au catalogue (19 outils), mais la liste des pensées et les réponses
     proposées y ont leur place naturelle.
   - *Intégré* : pas d'entrée de plus (Q2 l. 69 recommande d'intégrer), mais l'écran interactif
     « si-alors » est partagé avec la consultation (`src/features/tabac/`) : le modifier touche les
     deux bundles.
   - **Recommandation : à part, dans l'app patient seulement**, rangé juste à côté de « Mes plans
     SI… ALORS… », avec une accroche qui dit la différence. Critère : ne pas toucher l'outil de
     consultation.
2. **Le titre** : « Mes pensées-pièges » (court, imagé ; « piège » désigne la pensée, pas la
   personne) ou « Ce que je me dis avant de fumer » (plus neutre, plus long). Recommandation : le
   premier.
3. **Où revient la réponse préparée** : seulement dans l'outil, ou aussi en mode envie, dans « Autre
   chose ? », sous un bouton « Mes réponses ». Recommandation : **aussi en mode envie** ; l'effet de
   l'acceptation dans iCanQuit passait par la pratique au moment même de l'envie (Q2 l. 43).
4. **L'information « le stress s'améliore plutôt après l'arrêt »** : ne pas l'afficher
   (recommandé), ou l'afficher en information facultative.
5. **« J'ai déjà craqué »** : hors liste, renvoyée à « Un écart, et après ? » (recommandé), ou
   ajoutée pour « Je diminue » et « J'ai arrêté » seulement.
6. **L'écriture inclusive** (« stressé·e ») : comme « Prêt·e ? » ailleurs dans l'app (recommandé),
   ou une tournure épicène (« Quand le stress monte, il faut que je fume »).
