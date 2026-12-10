## 2026-12-10 — App patient : l'objectif de la personne est demandé ; cadrage de L3 « Tenir » en cours

Brief : inchangé (le brief de l'app patient, `docs/patient/BRIEF.md`, porte l'exigence et les choix)
Règles : inchangées

**État : cadrage clos le 2026-12-10** par `2026-12-10-app-patient-l3-tenir-cadrage-clos.md`, qui lève
les quatre `OPEN` ci-dessous et fait foi. Ce fichier portait ce qui est tranché et ce qui reste ouvert, pour que la
session suivante reparte d'ici sans relire la conversation.

### Ce que ça change

- **L'app ne suppose plus que l'arrêt complet est le but de tous.** Elle prend en compte la personne
  qui diminue sa consommation sans viser le sevrage total (exigence de Thibault, 2026-12-10).
- **L'app demande son objectif à la personne**, et elle peut le changer à tout moment : « je
  diminue », « je prépare un arrêt », « j'ai arrêté » (libellés provisoires). C'est la première fois
  que l'app pose une catégorie sur la personne ; L1 s'en gardait (profil qui suggère, jamais de
  « type de fumeur »). Ici la catégorie est déclarée par elle, jamais déduite, et ne verrouille rien.
- **L3 montre des choses différentes selon cet objectif.** Pour qui a arrêté, les choix de la
  maquette L3 tiennent : durée depuis la date d'arrêt · frise des jalons dans le temps · un seul défi
  à la fois · après une cigarette notée, une phrase et la fiche sur l'écart. Pour qui diminue, le
  repère reste à décider (voir les `OPEN`).
- **Nom provisoire de l'app : « Sans filtre »**, à rediscuter à la diffusion.

Ce que tu verras : une question sur l'objectif à un endroit de l'app, puis un accueil et un écran
« Mon parcours » qui parlent de diminution ou d'arrêt selon la réponse. Revers assumé : une donnée
de plus à enregistrer et à faire évoluer, et des textes à écrire en deux ou trois versions.

### Options écartées

- **Date d'arrêt facultative, rien d'autre demandé** (ce que Claude recommandait) : plus léger, mais
  ne permet pas d'adapter textes et défis à l'intention de la personne.
- **Deux repères toujours affichés, sans rien demander** : l'un des deux serait vide ou faux pour
  presque tout le monde.

### Maquettes

- L3 « Tenir » : https://claude.ai/artifact/BXEgQR9pmaUGQdWLbGMumy (`design/maquettes/L3-tenir.html`)
  — variante A retenue sur les quatre planches, dessinées pour la personne qui a arrêté.
- Écrans existants : https://claude.ai/artifact/9boePtkXVsqcud4UpEXTr6
  (`design/maquettes/patient-existant.html`) — choix dans `docs/patient/BRIEF.md` ; chantier distinct
  de L3 (`TASKS.md`), mais « Mon parcours, la tendance d'abord » est l'écran où L3 viendra se poser.

### Grille de préparation — état au 2026-12-10

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | aucune date d'arrêt ni objectif dans l'app ; fiches sur l'écart jamais déclenchées |
| résultat visé | OPEN | tranché pour « j'ai arrêté » ; à décider pour « je diminue » et « je prépare » |
| vérification | OPEN | N0 sur la logique (objectif, repères, jalons) à préciser au plan ; G1 sur les textes |
| périmètre | READY | `src/patient/**`, `src/content/tabac/**` ; la consultation ne change pas |
| cohérence | OPEN | quatre points, ci-dessous |

`OPEN` restantes :

1. **Ce que les sources permettent de dire d'une diminution sans arrêt** — *recherche* (skill
   `recherche-preuve-etp`), avant tout texte. Les jalons de santé en place décrivent l'arrêt complet :
   ils ne s'affichent pas à quelqu'un qui diminue tant que ce point n'est pas levé.
2. **Le repère de la personne qui diminue** — *décision* (Thibault) : consommation par jour tirée du
   carnet (dépend du soin mis à noter), ou chiffre qu'elle donne elle-même chaque semaine ; par
   rapport à quel point de départ (la réponse à la question « cigarettes par jour » du CDS existe déjà).
3. **Où et quand l'objectif est demandé, et ce qui se passe quand il change** — *décision* : à la
   première ouverture ou au fil de l'eau ; passage de « je diminue » à « j'ai arrêté » (date à
   saisir) ; retour en arrière sans rien effacer ni punir.
4. **Ce que l'objectif change hors de L3** — *décision* : textes déjà écrits qui parlent d'« arrêt »
   (Mes motivations « mes raisons d'arrêter », fiches du compagnon, protocole), règles du compagnon,
   défis propres à la diminution.

### Impact IA

La session de cadrage suivante lit ce fichier et `docs/patient/BRIEF.md`, lève l'`OPEN` n° 1 par le
circuit de preuve, puis fait trancher les n° 2 à 4. `/nouveau-plan` ne s'ouvre qu'ensuite.
