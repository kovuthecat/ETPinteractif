## 2026-12-13 — App patient : quatre mini-jeux pour traverser l'envie, dans un seul outil « Jouer »

Brief : Roadmap / Version 2 (ligne « App patient sevrage enrichie » : les mini-jeux entrent dans la version de test CPTS)
Règles : inchangées

Complète `2026-12-12-app-patient-version-de-test-cpts.md` (dont la liste est ouverte) sans rien y
défaire. Tranché par Thibault le 2026-12-13, sur une idée qu'il a apportée.

### Ce que ça change

- **L'app patient reçoit un quinzième outil, « Jouer »**, proposé dans le raccourci « envie » comme
  les autres. Il ouvre le choix entre **quatre mini-jeux**, tous visuels et spatiaux, sans mots :
  1. **Emboîter** — poser des pièces sur une grille pour compléter des lignes, sans chute ni chrono ;
  2. **Dessin en miroir** — tracer au doigt, le trait se répète en symétrie ;
  3. **Relier d'un trait** — tracer un chemin qui passe par toutes les cases d'une grille ;
  4. **Tuiles à pivoter** — tourner des tuiles pour reconstituer un motif.
- **Un seul outil, donc une seule carte** dans Mes outils, un seul favori, un seul texte médical à
  relire. Le choix du jeu se fait après l'ouverture.
- **Rien ne change autour** : le curseur d'envie avant et après, l'envie traversée comptée, la
  phrase d'après et les points restent ceux du parcours « envie » existant. C'est le curseur
  « 6 → 3 » qui dira à la personne si jouer l'a aidée.
- **Les jeux sont dans la version de test remise à la CPTS** : ils se font avant le lot L5
  « Diffuser ».
- **L'outil n'apparaît pas dans la consultation.** C'est le premier outil réservé à l'app patient.

Ce que tu verras : une carte « Jouer » dans Mes outils ; quatre jeux jouables d'une main, sans son,
qu'on peut quitter à tout moment. Revers assumés : la version de test recule de six à huit sessions ;
la preuve dans le sevrage est faible (voir plus bas) ; quatre jeux écrits à la main, sans aucune
bibliothèque, sont quatre choses à entretenir et à juger au téléphone.

### Règles de conception (tiennent pour les quatre jeux)

- **Aucune défaite, aucun score qui baisse, aucun « perdu »** — même règle que « pas de compteur
  punitif ». Pas de classement, pas de record à battre affiché comme un manque.
- **Jeux originaux** : le genre est libre, aucun jeu existant n'est reproduit (nom, visuel, niveaux).
- **Une main, sans son, sans lecture pendant le jeu** ; mouvement réduit respecté
  (`prefers-reduced-motion`, réglage du téléphone « réduire les animations »).
- **Trois minutes proposées, jamais imposées** : la personne arrête quand elle veut ; « Retour »
  sans avoir joué ne compte pas, comme pour les autres outils.
- **Les mots de l'outil** : « faire autre chose pendant que l'envie est là » (formulation déjà
  validée, `docs/patient/L3-tenir-ajouts.md:551-553`). Jamais « chasser l'envie », jamais « à tout
  prix », **aucune promesse d'arrêt ni de moindre consommation**.
- **Rien de plus n'est gardé sur l'appareil** que ce que tout outil garde déjà (nombre d'usages).
  Si un jeu doit mémoriser un avancement, c'est à trancher au plan, dans la clé de progression
  existante, effacé par « Tout effacer ».
- **Aucune dépendance ajoutée.**

### Ce que disent les études (résumés PubMed lus le 2026-12-13, recherche ciblée, non systématique)

- **Le mécanisme** : l'envie est entretenue par des images mentales ; une tâche visuelle et
  spatiale occupe la même mémoire de travail (*Elaborated Intrusion theory*, Kavanagh, Andrade, May
  2005, PMID 15783293).
- **En laboratoire, chez des fumeurs abstinents** : l'imagerie visuelle et le modelage réduisent
  l'envie, les tâches verbales non (May 2010, PMID 20189549). Même sens pour un jeu de blocs sur
  des envies spontanées (Skorka-Brown 2014, PMID 24508486).
- **En vie réelle** : 31 étudiants, une semaine, trois minutes de jeu de blocs ; baisse moyenne de
  13,9 points sur 100, toutes envies confondues, l'effet propre à la nicotine n'est pas isolé
  (Skorka-Brown 2015, PMID 26275843).
- **Les jeux sur téléphone testés dans le sevrage : faibles ou nuls.** Crave-Out, baisse non
  significative (DeLaughter 2016, PMID 27229772) ; pilote randomisé de 30 personnes, envie plus
  basse après le jeu, ni cigarettes ni abstinence nettement différentes (Schlam 2020,
  PMID 31536384) ; jeu dans Smoke Free, 500 personnes, plus d'usage, abstinence à huit semaines
  inchangée (White 2024, PMID 39475840).
- **Non trouvé** : un essai montrant qu'un jeu réduit la consommation ou augmente l'arrêt ; le
  maintien de l'effet au-delà d'une semaine ; un risque d'usage excessif étudié.
- **Le rebond** décrit dans la littérature concerne la suppression de pensée (Erskine 2010,
  PMID 20660892), pas la distraction visuelle.
- **Conséquence à tenir dans le doc d'autorité** : l'outil se justifie par le soulagement sur le
  moment et par l'usage de l'app, jamais par une promesse sur l'arrêt — même statut que les niveaux
  et les points. Ces résumés ne valent pas circuit de preuve : le texte de l'outil passe par
  `recherche-preuve-etp` puis G1.

### Ce que le dépôt impose (repérage du 2026-12-13)

- Le parcours « envie » est complet et pur (`src/patient/envie/parcours.ts`) : un outil s'y branche
  par le registre commun (`src/content/tabac/outils.ts`, champ `interactif` ;
  `src/features/tabac/boite-a-outils/outils-interactifs/registry.ts`).
- **Tous les outils sont aujourd'hui partagés avec la consultation, sans moyen d'en exclure un** :
  le plan ajoute ce moyen, sans que le moteur générique apprenne le nom d'un thème (invariant 4).
- **Aucune surface de dessin (`canvas`) ni jeu n'existe** ; les gestes au doigt existants sont des
  curseurs (`src/features/tabac/motivation/Dial.tsx`, `src/patient/tests/Question.tsx`). Le choix
  entre SVG et canvas, par jeu, revient au plan.

### Options écartées

- **Ne pas le faire** — les 4D, Respirer et Surfer couvrent déjà l'envie ; écartée : aucun outil
  n'occupe les mains et le regard.
- **Un seul jeu d'abord** (recommandation de Claude : plus petite version qui teste l'idée) —
  écartée par Thibault, qui veut la variété d'emblée.
- **Un outil par jeu** — écartée : la liste passerait de 14 à 18 outils, quatre textes à relire.
- **Après le test CPTS**, ou **un jeu avant et les autres après** (recommandation de Claude : ne pas
  retarder le test pour un outil à preuve faible) — écartées par Thibault.

### Protocoles

Aiguillage `references/protocoles.md` : `NONE`.

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | idée de Thibault du 2026-12-13 : distraire le temps que l'envie passe ; aucun outil existant n'occupe mains et regard |
| résultat visé | READY | section « Ce que ça change » ; trois réponses de Thibault (quatre jeux, un outil « Jouer », avant L5) |
| vérification | OPEN | voir ci-dessous |
| périmètre | READY | `src/patient/**`, `src/content/tabac/outils.ts`, registre des outils interactifs ; consultation inchangée à l'écran |
| cohérence | OPEN | voir ci-dessous |

`OPEN` restantes :

1. **Texte de l'outil « Jouer »** (principe, proposition, preuve affichée) — *recherche* (skill
   `recherche-preuve-etp`) puis G1 : aucun texte au code avant.
2. **Maquette** — *décision* (Thibault) sur planche publiée : écran de choix du jeu, allure de
   chacun des quatre, ce que montre la fin d'une partie sans score punitif, place du repère
   « trois minutes ».
3. **Les jeux sont-ils agréables au téléphone ?** — *tâche* (N2, Thibault, à 360 px) : seul l'essai
   le dit ; un jeu jugé raté se retire sans toucher aux trois autres — le plan les garde
   indépendants.
4. **Grilles de « Relier d'un trait » et motifs de « Tuiles à pivoter »** — *plan* : écrits à la
   main ou produits par un générateur testé ; à trancher au découpage.
5. **Mémoriser un avancement** (grille en cours, niveau atteint) — *décision* au plan ; par défaut,
   rien de neuf n'est stocké.
6. **Ordre des jeux dans le plan** — *plan* : le cadre commun et le plus simple d'abord (« Dessin
   en miroir »), « Emboîter » en dernier (le plus coûteux).

### Impact IA

`/nouveau-plan` lit ce fichier avec `2026-12-12-app-patient-version-de-test-cpts.md`. Ordre attendu :
preuve et G1, maquette, cadre commun avec l'exclusion de la consultation, puis un jeu par session.
