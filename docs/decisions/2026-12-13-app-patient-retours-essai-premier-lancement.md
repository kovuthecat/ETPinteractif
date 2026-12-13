## 2026-12-13 — App patient : les retours de l'essai « premier lancement » en un seul plan, avant L5

Brief : Roadmap / Version 2 (jalon « version de test CPTS » : retours de l'essai ajoutés)
Règles : inchangées

### Ce que ça change

- **Les neuf remarques de l'essai du 2026-12-13** (`docs/patient/essai-premier-lancement-2026-12-13.md`,
  R1 à R9) **sont toutes faites dans un seul plan**, avant L5 « Diffuser » et avant la remise de
  l'app aux collègues de la CPTS. Elles entrent dans la « version de test CPTS » (dont la liste
  reste ouverte, décision du 2026-12-12).
- **Ce que tu verras dans l'app une fois le plan fini** :
  1. **Au premier lancement, une présentation de l'app** (R1), **vue une fois en entier, sans
     « Passer »** ; puis, selon l'objectif choisi, **un petit parcours « comment débuter »** (R2),
     écrit pour l'occasion.
  2. **Mon parcours allégé** : « Noter une cigarette » et « Mon carnet de suivi » deviennent des
     écrans à part (R8, R9) ; le bouton d'Aujourd'hui ouvre directement l'écran de saisie.
  3. **Des outils en favoris** sur la racine de Mes outils, sous « Agir face à une situation »
     (R6).
  4. **Des animations reprises et des fiches illustrées** — les sept fiches et les six sections de
     « Bien utiliser mes substituts » (R3, R5).
  5. **Comprendre enrichi** de nouveaux sujets, choisis en comparant les dossiers de Tabac Info
     Service aux quatre dossiers existants (R4).
  6. **Le défi « Choisir ma date d'arrêt »** n'est plus proposé quand une date est déjà choisie, et
     mène à « Mon objectif » (R7).
- **Revers, assumés par Thibault** : la remise aux collègues recule — le plan contient de la
  recherche de preuve et des textes neufs (R2, R4), donc des relectures G1 par Thibault, qui reste
  le goulot ; et la présentation obligatoire est la seule chose imposée de l'app, contre la règle
  « jamais imposé » suivie jusqu'ici (objectif et compagnon ont « Plus tard »).

### Contexte

Après la clôture de P11 et le correctif des défauts de la revue des outils (2026-12-13, matin),
Thibault a ouvert l'app avec un stockage vide, comme un patient à sa première ouverture, et noté
neuf remarques au fil de l'essai. Chacune est décrite, avec ce que l'app et le code en disent, dans
le fichier d'essai ; un tri les rangeait en six groupes (bug, ouverture, Mon parcours, favoris,
visuel, Comprendre). Ce cadrage décide comment elles entrent dans la suite.

### Arbitrages (Thibault, 2026-12-13)

1. **Découpage : un seul plan pour les neuf remarques.** Recommandation de Claude : trois chantiers
   (un plan « ouverture et ergonomie », une session visuel, R4 à part) et R7 corrigé tout de suite
   hors plan, chacun bloqué par un goulot différent. Écartée : un seul fil à suivre prime ; le plan
   sera long et dépendra du plus lent de ses morceaux.
2. **R4 avant le test CPTS.** Recommandation de Claude : après le test, nourri des retours des
   collègues. Écartée : Comprendre doit être plus complet dans la version montrée.
3. **Présentation de l'app (R1) : obligatoire une fois, sans « Passer ».** Recommandation de
   Claude : passable et revisible, comme « Plus tard ». Écartée.
4. **« Comment débuter » (R2) : textes neufs**, écrits pour chaque objectif. Recommandation de
   Claude : reprendre les défis existants, déjà relus en G1. Écartée : chaque texte neuf passe par
   la recherche de preuve (`recherche-preuve-etp`) et la relecture de Thibault.

### Conséquences pour le plan

- **Le contenu démarre en premier** : l'inventaire des dossiers de Tabac Info Service (R4) et la
  rédaction des textes de R1 et R2 sont le chemin le plus long (preuve, puis G1) ; `/nouveau-plan`
  les place au début, en parallèle des maquettes. Pour R4 : reprendre les sujets et les faits
  sourcés, jamais les textes (droit d'auteur), reformuler et citer.
- **Maquette avant code** (règle des maquettes, `CLAUDE-BASE.md`) pour R1-R2 (écrans
  d'ouverture et de premiers pas), R6 (où marquer un favori, mode envie), R8-R9 (Mon parcours
  allégé, écrans Noter et Carnet), R5 (style des illustrations).
- **R8 et R9 remplacent l'arrivée « au carnet »** posée le matin même pour D29 (repère `carnet`
  de `src/patient/navigation.ts`, titre `mon-carnet` de `PatientCarnet.tsx`) : le plan la retire
  ou la convertit en sous-écran, sans la laisser en double. La racine de Mon parcours est
  aujourd'hui rendue **par** `PatientCarnet` (le reste lui est passé en `entete`) : à défaire.
- **R7** est la première tâche du plan (correctif court, sans maquette).
- **R3** commence par la liste des animations à reprendre, donnée par Thibault ; respect de
  « réduire les animations » du téléphone (`prefers-reduced-motion`).
- **L5 se cadre après ce plan.** La page « pour les soignants » décrira une app dont l'ouverture
  et Mon parcours auront changé.

### Impact IA

`/nouveau-plan` lit ce fichier et `docs/patient/essai-premier-lancement-2026-12-13.md` (constats et
repères techniques par remarque). Le code reste sous `src/patient/` et `src/content/tabac/` ;
`src/components/` et `src/features/` ne changent que par une prop optionnelle à défaut inchangé
(la consultation est gelée sauf correction).

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | `docs/patient/essai-premier-lancement-2026-12-13.md`, neuf remarques constatées |
| résultat visé | READY | six points ci-dessus, découpage et quatre arbitrages de Thibault |
| vérification | READY | N0 (tests), N1 au navigateur in-app, N2 de Thibault (aspect, ton) et G1 pour les textes médicaux — critère humain assumé |
| périmètre | READY | app patient seule ; consultation gelée sauf correction (décision du 2026-12-12) |
| cohérence | OPEN | choix de forme listés ci-dessous, à trancher sur maquette |

`OPEN` restantes :

1. **Choix de forme** — *décision* (Thibault, sur maquette, dans le plan) : écrans et longueur de
   la présentation, et si elle revient après « Tout effacer » ou peut se revoir ; où se marque un
   favori, sa place en mode envie, le doublon avec « Pour vous » ; ordre des blocs de Mon parcours
   allégé, entrée vers le carnet, « Modifier » d'une entrée (écran de saisie ou sur place) ; style
   des illustrations des fiches (PNG ou aplats SVG des dossiers).
2. **Animations à reprendre** (R3) — *décision* (Thibault) : la liste, en ouverture de leur session.
3. **Sujets neufs de Comprendre** (R4) — *recherche* (inventaire des dossiers de Tabac Info Service
   comparé à l'existant), puis *décision* (Thibault) sur les sujets retenus, puis preuve et G1.
4. **Textes de R1 et R2** — *recherche* (preuve pour ce qui est médical) puis *décision* (G1,
   Thibault).
5. **Critère de fin de la version de test CPTS** — reste ouvert (décision du 2026-12-12), à reprendre
   au cadrage de L5.
