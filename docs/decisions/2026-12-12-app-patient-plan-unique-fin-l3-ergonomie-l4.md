## 2026-12-12 — App patient : un seul plan pour finir L3, refaire l'ergonomie des outils et livrer L4

Brief : inchangé
Règles : inchangées

### Ce que ça change

- **Le prochain plan de l'app patient est unique et réunit quatre choses** (Thibault, 2026-12-12) :
  l'outil « 4D » corrigé, l'ergonomie des outils existants, les dossiers animés avec quiz (lot L4),
  et les suggestions selon le profil étendues aux dossiers et aux fiches.
- **L4 contient quatre dossiers** (titres de travail, à fixer à la relecture des textes) :
  1. **Pourquoi c'est si dur** : la dépendance et ses trois composantes (physique, gestes, émotions).
  2. **Nicotine et fumée** : la nicotine accroche, c'est la fumée qui abîme. **Demande de Thibault** :
     le dossier montre aussi comment une saturation continue des récepteurs aide à lutter contre les
     mécanismes de l'addiction.
  3. **Risques et bénéfices** : ce que le tabac fait, ce que l'arrêt répare.
  4. **Faux pas et rechute** : une cigarette n'efface pas le chemin fait.
- **« Finir L3 » = l'outil « 4D » seulement.** Il dit encore « une vague de 3 à 5 minutes : elle
  redescend toujours », affirmation déjà retirée de « Surfer sur l'envie ». Les deux « nouveaux
  outils » de la version de test (psychologie positive, auto-compassion) sont clos : arbitrage n° 4 du
  2026-12-11, aucun outil à créer, la phrase d'auto-compassion est déjà dans l'app.
- **L'ergonomie des outils entre dans ce plan**, au lieu d'un chantier à part mené avant le « 4D ».
  Le « 4D » est donc redessiné avec les autres outils, une seule fois.
- **Les dossiers avancent en bloc** : la preuve et les textes des quatre dossiers d'abord (une seule
  grosse relecture), puis la maquette, puis le code.

Ce que tu verras, dans l'ordre :

1. **Des textes à relire** (gate G1, premier arrêt) : le document d'autorité des quatre dossiers et
   de leurs quiz, plus le texte corrigé du « 4D ». Pendant ce temps, sans t'attendre : une revue des
   écrans d'outils au navigateur et la liste de leurs défauts.
2. **Deux maquettes publiées, avec cases à cocher** (deuxième arrêt) : la forme d'un dossier et de
   son quiz ; les écrans d'outils refaits.
3. **Le code**, sans arrêt entre les sessions : les outils refaits (dont le « 4D »), le lecteur de
   dossiers et de quiz, les quatre dossiers, puis les suggestions qui les mettent en avant selon le
   profil. Les dossiers restent tous lisibles par tout le monde dans Comprendre.
4. **Ton jugement à l'écran** (N2) en fin de plan, consigné dans `docs/patient/VALIDATION.md`.

Revers assumés :

- **Plan très long**, avec trois sujets de maquette ou de relecture ; un échec sur l'ergonomie
  retarde les dossiers, et inversement.
- **Textes écrits avant la forme** : si la maquette des dossiers ne te convient pas, les quatre
  textes sont à reprendre (l'option « un dossier pilote d'abord » a été écartée).
- **L'ordre du 2026-12-12 (version de test CPTS) est modifié** sur un point : l'ergonomie ne précède
  plus le « 4D », elle est menée dans le même plan. Le reste tient : L5 et la recette sur téléphone
  viennent après ce plan.

### Contexte

P10 (compagnon codé) est clos. État relevé dans le dépôt le 2026-12-12 :

- « 4D » : exclu de P7 (`plans/P7/index.md:24`), « traité à part, plus tard »
  (`docs/patient/L3-tenir-ajouts.md:911`), phrase de durée signalée et non corrigée (l. 579-583).
- Ergonomie des outils : rien de fait. P7 a refait les écrans de navigation (Aujourd'hui, Comprendre,
  Mon parcours), pas les écrans d'outils ; aucune maquette d'outils dans `design/maquettes/`.
- L4 : aucun texte, aucun code. Contenu réutilisable : `IDEES_FAUSSES`
  (`src/content/tabac/modulation.ts:166`), jalons de bénéfices
  (`src/features/tabac/benefices-arret/data.ts`), modules de consultation Composantes et
  « Nicotine ≠ toxique ».
- Suggestions : « Pour vous » ne remonte que des outils (`src/patient/tests/moteur.ts:235`), la carte
  « À lire aujourd'hui » que des fiches et des outils (`src/patient/compagnon/regles.ts:234`).

### Alternatives envisagées

- **Un dossier pilote mené de bout en bout, puis les autres** (recommandation de Claude) — écartée :
  Thibault préfère une seule relecture et moins d'arrêts.
- **Ergonomie dans un plan séparé, après** (recommandation de Claude), ou **de front** — écartées :
  Thibault veut un seul plan.
- **« 4D » seul, suggestions étendues dans un plan à part** — écartée.
- **L5 avant L4** — déjà écartée le 2026-12-12 (version de test CPTS) : L4 est dans la version montrée.

### Raison du choix

Un seul plan donne un seul fil à suivre jusqu'à une app « complète avant L5 ». Mettre l'ergonomie
dedans évite de coder le « 4D » deux fois. Étendre les suggestions dans le même plan évite que les
dossiers, à peine livrés, restent rangés dans Comprendre sans jamais être proposés.

### Conséquences

- **Contenu médical** : tout texte de dossier et de quiz passe par `/recherche-preuve-etp` puis la
  gate G1. Thibault reste le goulot, deux fois (textes, maquettes).
- **La demande sur la saturation continue des récepteurs est une affirmation à sourcer**, pas un
  acquis : le dossier ne dira que ce que la preuve soutient, dans les mots qu'elle soutient. Elle
  recoupe la tâche ouverte de `TASKS.md` (revue P4) : sourcer « une forme continue + une forme
  ponctuelle apaise la dépendance ». Une seule collecte pour les deux.
- **Ce que L1 et L2 n'affichent jamais reste vrai dans les dossiers et les quiz** (`docs/patient/BRIEF.md`,
  « Ce qu'elle ne fait pas ») : ni dose, ni pronostic, ni catégorie de personne.
- **La revue d'usage des outils exige le navigateur in-app** (`env: Desktop`). Elle peut aussi servir
  à jouer les N1 en retard sur les écrans d'outils.
- **Style commun** : si la refonte des outils touche boutons et cartes, le compagnon (P10) et les
  écrans de P7 sont à revérifier dans la même session.
- **Hors de ce plan** : L5, la recette sur téléphone (hors ligne, iPhone), l'outil de consultation.

### Impact IA

`/nouveau-plan` lit ce fichier, `docs/decisions/2026-12-12-app-patient-version-de-test-cpts.md` et la
feuille de route du 2026-12-09. Précédent de découpage : P5 et P6 (document d'autorité puis maquette,
vagues en validation humaine), P7 (code par écran). Code sous `src/patient/`, contenu partagé sous
`src/content/tabac/` ; le bundle patient n'importe aucun module de consultation ; aucune dépendance
runtime ajoutée ; les dossiers sont animés en SVG/CSS, sans fichier vidéo ni réseau.

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | « 4D » non corrigé, outils jamais revus, L4 inexistant, suggestions limitées aux outils et fiches |
| résultat visé | READY | contenu en quatre points et quatre dossiers, arbitrés par Thibault le 2026-12-12 |
| vérification | READY | N0 par session de code (lecteur de dossiers, quiz, règles de suggestion) ; G1 sur les textes ; choix sur maquettes ; N2 en fin de plan |
| périmètre | READY | `src/patient/**`, `src/content/tabac/**`, `docs/patient/**`, `docs/evidence-tabac/**`, `design/maquettes/**` |
| cohérence | OPEN | trois points ci-dessous, aucun ne bloque le découpage |

`OPEN` restantes :

1. **Saturation continue des récepteurs et mécanismes de l'addiction** — *recherche* (circuit de
   preuve), puis *décision* de Thibault à la gate G1 sur la formulation retenue.
2. **Exercice des valeurs** : reporté depuis L1 « devant le dossier sur les risques »
   (`docs/patient/BRIEF.md:68`). Le document d'autorité le propose avec le dossier 3 — *décision*
   (Thibault, à la gate G1) : le garder dans ce plan ou le reporter.
3. **Le quiz retient-il quelque chose ?** (réponses, dossier « lu », points pour le compagnon) —
   *décision* (Thibault, sur la maquette des dossiers). Rien ne quitte l'appareil dans tous les cas.
