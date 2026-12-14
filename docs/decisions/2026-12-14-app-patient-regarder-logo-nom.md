## 2026-12-14 — App patient : un outil « Regarder » (cinq animations sonorisées), et l'app devient « En chemin »

Brief : Roadmap / Version 2 (ligne « App patient sevrage enrichie » : l'outil « Regarder », le logo et le nom entrent dans la version de test CPTS)
Règles : inchangées

Complète `2026-12-12-app-patient-version-de-test-cpts.md` (dont la liste est ouverte) et
`2026-12-13-app-patient-mini-jeux-envie.md` (dont il reprend le cadre) sans rien y défaire. Tranché
par Thibault le 2026-12-14, sur une idée qu'il a apportée le 2026-12-13 et quatre maquettes
(`docs/patient/animations-envie.md` garde tous ses choix et leurs liens).

### Ce que ça change

- **L'app patient reçoit un seizième outil, « Regarder »**, proposé dans le raccourci « envie »
  comme les autres. Il ouvre le choix entre **cinq animations** à regarder le temps que l'envie
  passe : la vague, le ciel qui se dégage, le lever du jour, les ronds dans l'eau, les pierres.
- **Un seul outil, donc une seule carte**, un seul favori, un seul texte médical à relire — le même
  montage que « Jouer ». Regarder n'est pas jouer : cet outil a **du son et des phrases à l'écran**,
  ce que « Jouer » s'interdit. Les deux restent séparés.
- **Chaque animation est riche** : des éléments qui passent, de la variété, du mouvement (exigence
  de Thibault, répétée à chaque tour de maquette). Les ronds dans l'eau et les pierres réagissent au
  doigt ; ce n'est jamais nécessaire pour que l'animation se déroule.
- **Le son est coupé à l'ouverture** ; un bouton l'allume, et ce choix est retenu sur le téléphone
  pour la fois suivante. Le son est **mixte** : des boucles enregistrées en fond (vagues, pluie,
  vent, ruisseau, oiseaux) et des sons fabriqués par le code pour ce qui suit l'image (nappe douce,
  notes de carillon).
- **Autour de l'animation** : une barre discrète montre où en est la séquence ; des phrases courtes
  s'affichent ; à la fin, c'est le curseur d'envie « après » du parcours existant qui demande où en
  est l'envie. Rien d'autre ne change dans ce parcours (curseur avant et après, envie traversée
  comptée, points).
- **L'app s'appelle « En chemin »** (« Cailloux » en réserve), écrit en italique à empattements à
  côté de l'icône. **Son icône est une pousse sur trois pierres empilées**, en aplats doux comme les
  compagnons. Elle remplace l'éclair violet par défaut de l'outil de développement.
- **Tout cela est dans la version de test remise à la CPTS** : après les mini-jeux (plan P13), avant
  le lot L5 « Diffuser ». Le logo et le nom passent en premier dans le plan.
- **L'outil n'apparaît pas dans la consultation**, comme « Jouer ».

Ce que tu verras : une app nommée « En chemin » avec sa nouvelle icône sur l'écran d'accueil ; une
carte « Regarder » dans Mes outils ; cinq animations qu'on peut quitter à tout moment, muettes tant
qu'on n'a pas allumé le son. Revers assumés : la version de test recule de six à huit sessions ;
aucune preuve n'est encore collectée pour le fait de regarder une animation (voir plus bas) ; cinq
animations écrites à la main, plus leurs sons, sont autant de choses à entretenir et à juger au
téléphone ; l'app s'alourdit des boucles enregistrées.

### Règles de conception

- **La durée affichée est celle de la séquence, jamais celle de l'envie.** Trois minutes proposées,
  jamais imposées ; la barre mesure la séquence. Aucune phrase ne dit combien dure une envie, ni
  qu'elle « sera passée » à la fin : c'est la règle déjà posée pour « Surfer » (« L'exercice dure
  3 minutes. », `docs/patient/L4-apprendre.md`, lignes sur la durée d'une envie). Plusieurs phrases
  des maquettes ne la respectent pas (« Elle est passée. », « Il fait jour. L'envie passe de la même
  façon ») : **toutes sont provisoires**.
- **Les mots de l'outil** : ceux de « Jouer » — « faire autre chose pendant que l'envie est là »,
  jamais « chasser l'envie », aucune promesse d'arrêt ni de moindre consommation.
- **Aucune cigarette, aucune fumée, rien qui évoque le geste de fumer**, dans les animations comme
  dans l'icône. Le ciel nuageux reste ancré dans la météo (averse, prairie, arc-en-ciel) ; à vérifier
  à l'œil qu'il n'évoque pas la fumée.
- **L'animation se comprend sans le son** : il n'est qu'un plus. Les boucles sous licence CC BY
  citent leur auteur dans « À propos ».
- **Mouvement réduit respecté** (`prefers-reduced-motion`) : une image fixe ou très lente et les
  phrases, forme à arrêter sur maquette.
- **Une main ; quitter à tout moment** ; « Retour » sans avoir regardé ne compte pas.
- **Rien ne quitte l'appareil, aucune dépendance ajoutée.** Seul ajout gardé sur le téléphone : le
  choix « son allumé », effacé par « Tout effacer ».
- **Dessin** : la décision du 2026-12-09 (« SVG/CSS ») porte sur les dossiers animés, pas sur cet
  outil. Ici le `<canvas>` (surface où le code peint image par image) est permis, comme pour
  « Jouer » ; le choix par animation revient au plan. Les maquettes sont en canvas.

### Ce que disent les études

Rien n'a été collecté pour cette décision. Les résumés lus pour « Jouer » portent sur des tâches
visuelles **actives** ; ils ne valent pas pour une animation qu'on regarde. Le texte de l'outil
passe par `recherche-preuve-etp` puis G1, et l'outil se justifie au plus par le soulagement sur le
moment — même statut que « Jouer ». Si la collecte ne trouve rien, le texte le dit.

### Ce que le dépôt impose (repérage du 2026-12-14)

- Le plan P13 (« Jouer », en cours) ajoute, à sa session S6, le moyen de réserver un outil à l'app
  patient et le cadre d'un outil à plusieurs contenus : **« Regarder » en dépend** et se fait après.
- Aucun son n'existe dans l'app : lecture audio, préchargement hors-ligne des fichiers et bouton de
  son sont neufs (`vite/pwaPatient.ts` liste ce qui est gardé hors-ligne).
- Le nom vit dans `src/patient/identite.ts` ; douze autres mentions de « Sans filtre » existent dans
  le code. Les icônes sont dans `public/patient/icons/`, tirées de `public/favicon.svg`.
- Les sons des maquettes sont des extraits de 15 à 30 s du projet libre Blanket
  (`design/maquettes/sons-envie/`), environ 1,3 Mo pour les cinq retenus : boucles plus longues à
  refaire depuis les sources, licences revérifiées.

### Options écartées

- **Ne pas le faire** — « Jouer », Respirer et Surfer couvrent déjà l'envie ; écartée par Thibault :
  aucun outil ne s'adresse à qui est trop tendu ou fatigué pour agir.
- **La vague seule, comme image de « Surfer »** (plus petite version) — écartée par Thibault, qui
  garde les cinq.
- **Ranger les animations dans « Jouer »** — écartée : « Jouer » est défini sans son ni lecture.
- **Après le test CPTS**, ou **logo et nom avant, animations après** — écartées par Thibault.
- **Son allumé d'emblée** — écartée : un son inattendu en public, au pire moment.
- **Tout le son fabriqué par le code** (recommandation initiale de Claude : aucun poids) — écartée
  par Thibault à l'écoute : les enregistrements sont préférés pour vagues, pluie et vent.
- **Le souffle guidé** — écarté : doublon de l'outil de respiration.
- **Noms** : « OnMyWay » (anglais, déjà porté par d'autres apps), « Petits cailloux » (écho à une
  marque déposée du même domaine), « Sans filtre » (provisoire depuis le 2026-12-10).

### Protocoles

Aiguillage `references/protocoles.md` : `NONE`.

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | idée de Thibault du 2026-12-13 : accompagner le temps que l'envie passe, pour qui ne peut pas jouer |
| résultat visé | READY | section « Ce que ça change » ; choix de maquette dans `docs/patient/animations-envie.md` ; trois réponses du 2026-12-14 |
| vérification | OPEN | voir ci-dessous |
| périmètre | READY | `src/patient/**`, `src/content/tabac/outils.ts`, `public/patient/icons/`, `vite/pwaPatient.ts` ; consultation inchangée à l'écran |
| cohérence | OPEN | voir ci-dessous |

`OPEN` restantes :

1. **Texte de l'outil « Regarder » et toutes les phrases des cinq animations** — *recherche* (skill
   `recherche-preuve-etp`) puis G1 : aucun texte au code avant.
2. **« En chemin » est-il libre ?** — *tâche* (Thibault, hors dépôt) : INPI et magasins
   d'applications, avant la diffusion ; le nom se change en un fichier si la réponse est non.
3. **L'icône redessinée**, lisible à 20 px où la pousse devient un point — *décision* (Thibault) sur
   planche publiée, avant de produire les fichiers.
4. **Écran de choix de l'animation, bouton de son, version « mouvement réduit »** — *décision*
   (Thibault) sur planche publiée.
5. **Quelle boucle pour quelle animation, et le fond sonore des pierres** — *décision* au plan ;
   lecture proposée dans `docs/patient/animations-envie.md`.
6. **Poids des sons** — *plan* : plafond à fixer et à mesurer ; cinq boucles plus longues que celles
   des maquettes.
7. **Les sons au haut-parleur d'un téléphone, les animations à 360 px** — *tâche* (N2, Thibault) :
   l'écoute n'a été faite que sur ordinateur ; une animation jugée ratée se retire sans toucher aux
   autres — le plan les garde indépendantes.
8. **Canvas ou SVG, par animation** — *plan*.

### Impact IA

`/nouveau-plan` lit ce fichier avec `2026-12-13-app-patient-mini-jeux-envie.md` et
`docs/patient/animations-envie.md`. Ordre attendu : le nom et l'icône d'abord (indépendants de P13) ;
puis preuve et G1, maquette de l'outil, cadre commun avec le son, une animation par session ; les
sessions de « Regarder » attendent la session S6 de P13.
