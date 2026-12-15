## 2026-12-15 — App patient : « Mes motivations » devient un parcours guidé, et un module « Je dépasse mes craintes » s'ajoute

Brief : Roadmap / Version 2 (ligne « App patient sevrage enrichie » : les deux modules entrent dans la version de test CPTS, avant L5) — le brief de l'app patient, `docs/patient/BRIEF.md` (« Points ouverts »), est mis à jour dans le même commit
Règles : inchangées

Complète `2026-12-12-app-patient-version-de-test-cpts.md` (dont la liste est ouverte) et
`2026-12-13-app-patient-retours-essai-premier-lancement.md` (les « premiers pas » par objectif) sans
rien y défaire. Tranché par Thibault le 2026-12-15, sur trois questions à options posées par Claude.

### Ce que ça change

Deux modules guidés entrent dans l'app patient. Rien ne change en consultation.

**1. « Mes motivations » devient un parcours guidé en plusieurs écrans.** Aujourd'hui, la personne
coche des raisons dans une liste de six, en ajoute, règle deux échelles. Demain, le module la conduit
en trois temps :

- **explorer** par domaines (santé, proches, argent, liberté…), pour celui qui ne sait pas par où
  commencer ;
- **préciser** chaque raison retenue avec ses propres mots (de « ma santé » à ce que ça changerait
  concrètement pour elle) ;
- **garder l'essentiel** : mettre en avant les raisons qui comptent le plus (trois au départ, nombre à
  confirmer sur maquette).

Il produit une **carte « Mes raisons »**, lisible d'un coup d'œil et visible **en entier** au moment
de l'envie — aujourd'hui on n'en voit qu'une. L'écran actuel reste, comme vue pour modifier. Les deux
échelles (importance, confiance) et leurs relances sont gardées telles quelles.

**2. Un module neuf, « Je dépasse mes craintes ».** La personne coche ses craintes dans une liste
(grossir, le manque, le stress, échouer, perdre un plaisir, l'entourage qui fume, ne plus se
reconnaître… — liste à arrêter par le circuit de preuve) ou écrit la sienne. Chaque crainte ouvre
trois temps : **ce qu'on sait**, **ce qui aide** (renvoi vers un outil ou un dossier de l'app), et
une ligne à soi, facultative, **« ce que je ferai »**. Ses craintes et ses lignes sont gardées sur
l'appareil ; elle peut y revenir.

**3. Leur place dans le parcours.** Les deux modules deviennent des **premiers pas proposés
d'office, que l'on peut remettre à plus tard** :

| Objectif déclaré | Mes motivations | Je dépasse mes craintes |
| --- | --- | --- |
| Je prépare un arrêt | premier pas | premier pas |
| Je diminue | premier pas | premier pas |
| J'ai arrêté | premier pas | pas proposé d'office |

Dans les trois cas, les deux modules restent **ouverts à tous depuis Outils**. « Systématique » veut
donc dire « proposé à chacun sans qu'il le cherche », jamais « imposé » : rien ne bloque la suite.

Ce que tu verras : un début de parcours à quatre ou cinq pas au lieu de trois ; une carte de ses
raisons à l'envie ; une entrée « craintes » dans Outils.

**Revers assumés** : le début paraît plus long ; c'est le plus gros apport de textes neufs depuis L4
(une réponse sourcée par crainte, dont plusieurs n'ont aucun contenu aujourd'hui) ; les études ne
montrent pas qu'un travail de motivation fait seul, sans soignant, aide à arrêter — les deux modules
se présentent comme une aide à la réflexion, jamais comme une promesse.

### Règles à tenir

- **Pas de balance décisionnelle** (R9, 2026-07-01, toujours en vigueur). Le module des craintes part
  d'une crainte **pour y répondre**. Il ne fait jamais lister « ce que le tabac m'apporte », ne met
  jamais en regard avantages et inconvénients, ne compte rien.
- **Aucune promesse** : ni « vous ne grossirez pas », ni « vos raisons vous feront tenir ». Ton non
  injonctif ; chaque écran peut être passé.
- **Aucun texte ni chiffre au code avant G1.** Contenu médical : skill `recherche-preuve-etp`, puis
  doc d'autorité dans `docs/patient/`, puis relecture G1 par Thibault. Les dossiers existants
  (« Et le poids ? », « Pourquoi c'est si dur », « Un écart, et après ? ») sont **cités en renvoi,
  pas réécrits**.
- **Données** : locales, jamais sur le réseau. Ce que la personne a déjà noté dans Mes motivations
  est conservé tel quel (la clé `etp.patient.motivations` s'enrichit, elle n'est ni renommée ni
  vidée) ; les craintes ont leur propre clé ; les deux s'effacent depuis Mes données.
- **Après P16.** La refonte de l'enveloppe (`plans/P16/`) redessine l'écran d'envie et Mon
  parcours : le plan de ces deux modules s'écrit une fois P16 clos, et se dessine dans l'esthétique
  actuelle de l'app.
- **Maquette avant code**, publiée en Artifact, pour les deux modules et la carte « Mes raisons ».

### Contexte

État du dépôt au 2026-12-15 (relevé par `explorateur`) :

- `src/patient/motivations/` : écran fait (six raisons semées + libres, deux échelles, relances,
  notes). Les raisons sont lues par l'en-tête d'envie (`src/patient/envie/EnteteEnvie.tsx`), les
  situations, le compagnon (confiance) et les indicateurs (première raison).
- Craintes : contenu dispersé en lecture seule (`src/content/tabac/dossiers/prise-de-poids.ts`,
  `pourquoi-si-dur.ts`, `faux-pas-et-rechute.ts`, quelques vrai/faux). Rien sur la peur d'échouer
  comme telle, la perte de plaisir, l'identité de fumeur.
- Premiers pas : `src/patient/ouverture/premiersPas.ts`, trois par objectif, tous facultatifs ;
  aucune notion d'étape obligatoire dans l'app.
- Preuve déjà au dossier : `docs/patient/L1-se-comprendre.md` §E (importance et confiance acquises ;
  valeurs à effet faible ; entretien motivationnel auto-administré non démontré) ; Bricker 2021
  (l'effet d'iCanQuit ne passe pas par le travail sur les valeurs), cité dans la décision du
  2026-12-11.

### Options écartées

- **Motivations — version minimale** (une question de précision par raison + la carte) : livrable
  vite, mais sans exploration guidée ; écartée par Thibault.
- **Motivations — ne rien ajouter** : les raisons restent vagues, une seule visible à l'envie.
- **Craintes — simple porte d'entrée** vers les dossiers existants : de la lecture, pas un travail
  sur sa propre crainte.
- **Craintes — ne pas le faire.**
- **Place — remplacer des pas existants** pour rester à trois : obligeait à retirer des pas validés
  le 2026-12-13.
- **Place — étape imposée** (la suite ne s'ouvre qu'après le module) : contredit le ton non
  injonctif, risque d'abandon au premier lancement.

### Protocoles

Aiguillage `references/protocoles.md` : `NONE`.

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | demande du 2026-12-15 ; relevé du dépôt : raisons vagues, une seule visible à l'envie, craintes sans outil |
| résultat visé | READY | section « Ce que ça change » ; trois choix de Thibault |
| vérification | OPEN | voir 4 et 5 ci-dessous |
| périmètre | READY | `src/patient/motivations/`, un dossier neuf pour les craintes, `src/patient/ouverture/premiersPas.ts`, l'en-tête d'envie, `docs/patient/` ; consultation intouchée |
| cohérence | OPEN | voir 1 à 3 ci-dessous |

`OPEN` restantes :

1. **Liste des craintes et réponse à chacune** — *recherche* (skill `recherche-preuve-etp`) puis G1.
   G1 dit quelles craintes s'écrivent ; une crainte sans source sérieuse ne s'affiche pas.
2. **Textes du parcours guidé des motivations** (domaines, questions de précision) — *recherche*
   puis G1 ; le doc d'autorité dit en clair la faiblesse de la preuve.
3. **Où se tient la carte « Mes raisons » à l'envie** — *décision* (Thibault) sur maquette, une fois
   P16 clos : en tête de l'exercice lancé par « Envie », ou outil à part rangé dans « Maintenant »
   (et alors : peut-il être un favori lancé d'office ?). Même maquette : nombre de raisons mises en
   avant, rang des deux nouveaux pas parmi les premiers pas, rangement des deux modules dans Outils.
4. **Nombre de pas au début** — *décision* (Thibault) sur maquette : quatre ou cinq pas restent-ils
   lisibles sur le chemin de pierres de Mon parcours ?
5. **Savoir si ça sert** — *tâche* : l'app ne collecte rien ; on ne le saura que par les retours des
   patients et des collègues de la CPTS.

### Choix de maquette (validés par Thibault, vague 3 de P17)

Relevés sur `design/maquettes/motivations-craintes.html` (six planches, « Bon pour le code » partout, sans remarque) :

- **Parcours** : pour qui a déjà des raisons, l'entrée est la carte « Mes raisons » (écran 4), avec « Modifier » et « Repasser par les trois temps ». Aucune ligne sous le titre de la carte.
- **Carte à l'envie** : outil à part, « Mes raisons », rangé dans « Maintenant ». En favori, lancé d'office : « Envie » ouvre « Mes raisons ».
- **Nombre de raisons mises en avant** : trois au plus (une, deux ou trois, au choix).
- **Premiers pas** : quatre ou cinq, tous à la suite. Les deux nouveaux pas viennent après les trois existants (raisons en 4e, craintes en 5e). Phrase d'entrée sans nombre : « Quelques premiers pas… ».
- **Craintes** : plusieurs cochées, avec la consigne « Laquelle compte le plus pour vous aujourd'hui ? ».
- **Outils** : les deux entrées en tête, côte à côte, là où est « Mes motivations ».

### Impact IA

`/nouveau-plan` lit ce fichier, `docs/patient/BRIEF.md` et `plans/P16/index.md` (qui doit être clos).
Le plan commence par la preuve et le doc d'autorité, puis la maquette, puis le code. Une relecture
qui verrait une liste d'avantages du tabac dans le module des craintes doit la refuser (R9).
