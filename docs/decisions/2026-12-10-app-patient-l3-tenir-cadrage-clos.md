## 2026-12-10 — App patient, L3 « Tenir » : cadrage clos (trois objectifs, repère déclaré, jalons réservés à l'arrêt)

Brief : inchangé (le brief de l'app patient, `docs/patient/BRIEF.md`, est mis à jour dans le même commit)
Règles : inchangées

Suite et clôture de `2026-12-10-app-patient-objectif-declare-et-cadrage-l3.md`, dont les quatre
points ouverts sont levés ici. Tranché par Thibault le 2026-12-10, après le rapport de preuve.

### Ce que ça change

- **L'app connaît trois objectifs, déclarés par la personne** : « je diminue », « je prépare un
  arrêt », « j'ai arrêté ». « Je prépare un arrêt » reste un état à part, avec ses propres textes et
  ses défis de préparation (Claude recommandait de le fondre dans « je diminue » ; écarté).
- **La question de l'objectif fait partie des toutes premières cartes proposées sur Aujourd'hui**, au
  même rang que celle qui invite à noter ses motivations : c'est la base de l'app. Elle reste une
  carte que l'on peut passer et qui revient ; l'objectif se change à tout moment dans Mon parcours.
  Tant qu'il n'y a pas de réponse, l'app se comporte comme aujourd'hui.
- **La personne qui diminue voit un chiffre qu'elle donne elle-même** : une fois par semaine, « en ce
  moment, combien par jour ? », affiché à côté du chiffre de départ donné au moment de choisir
  l'objectif (« 15 au départ, 9 cette semaine »). S'y ajoute un compteur de **journées sans tabac
  qu'elle déclare**. Le carnet n'est pas la source de ce chiffre : un jour non noté n'est pas un
  jour sans cigarette.
- **Aucun jalon de santé n'est montré à qui diminue.** La frise des jalons de la maquette ne
  s'affiche que pour « j'ai arrêté ». Ce n'est pas un choix de présentation : les sources disent que
  ces jalons sont faux pour une réduction (voir plus bas).
- **Jamais de pourcentage, jamais de risque chiffré pour une réduction.** Le chiffre est un
  comportement (« 6 cigarettes en moins par jour »), pas une mesure de santé.
- **Changer d'objectif n'efface rien.** Passer à « j'ai arrêté » demande la date (aujourd'hui par
  défaut). Revenir à « je diminue » garde la date, l'historique et les journées sans tabac ; une
  phrase sans reproche, pas de compteur remis à zéro sous les yeux de la personne.
- **Hors de L3, les textes qui supposent l'arrêt sont réécrits une seule fois**, dans une version
  valable pour tous (« mes raisons d'arrêter » → « mes raisons de changer »). Le compagnon gagne une
  seule règle : les fiches sur l'écart ne se proposent qu'à qui a déclaré avoir arrêté. Les défis de
  diminution se limitent à ce que les sources étayent : un moment ou une journée sans tabac,
  associer un substitut.

Ce que tu verras : la carte « Où en êtes-vous ? » dès les premières ouvertures ; dans Mon parcours,
soit une durée et une frise (arrêt), soit deux chiffres et un compteur de journées (diminution), soit
une date à venir (préparation). Revers assumés : une question de plus chaque semaine pour qui
diminue ; trois jeux de textes à écrire et à relire pour L3 ; des textes communs un peu moins directs
pour qui vise franchement l'arrêt.

### Ce que la preuve permet de dire (point ouvert n° 1, levé)

Rapport brut : `docs/evidence-tabac/2026-12-10-rapport-openevidence-app-patient-L3-reduction.md`
(prompt à côté). **Source brute, pas encore relue** : rien de ceci ne part au code avant la
relecture clinique de Thibault (gate G1) sur le doc d'autorité de L3.

- **Réduire sans arrêter ne baisse pas la mortalité ni le risque cardiovasculaire** de façon
  mesurable (cohortes de Copenhague et de Norvège, gros fumeurs ayant réduit de moitié ou plus). Seul
  signal : un risque de cancer du poumon un peu plus bas, bien moins que la baisse de consommation.
- **Même 1 à 5 cigarettes par jour restent nettement risquées** pour le cœur. « Quelques
  cigarettes, ce n'est pas grave » est contredit.
- **La compensation est forte et très variable** : on tire plus sur moins de cigarettes ; le nombre
  de cigarettes surestime la baisse réelle d'exposition.
- **Réduire avec des substituts double à peu près les chances d'arrêter plus tard**, même sans
  intention d'arrêter au départ, avec une bonne tolérance. Obtenu avec un suivi par un soignant :
  transposition à une app utilisée seule signalée comme hasardeuse. Sans aide, aucune preuve.
- **Les jalons de l'arrêt** (CO, risque coronarien à 1 an, etc.) ne valent que pour une période
  réellement sans tabac. Goût, odorat, souffle : aucune donnée pour une réduction.
- **L'arrêt reste l'horizon** (HAS, USPSTF), à rappeler de façon espacée et sur proposition, jamais à
  chaque écran.
- **Non affichables** : les risques relatifs, les pourcentages de compensation, les taux d'arrêt des
  essais.

Limites à garder en tête : les passages sur la HAS, les notices françaises et Tabac Info Service ne
portent pas de référence dans le rapport (à recouper avec
`docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md`) ; le tabac à rouler n'est pas
étudié ; aucune étude ne dit comment accompagner les allers-retours entre diminution et arrêt, les
choix ci-dessus relèvent donc du jugement.

### Options écartées

- **Chiffre tiré du carnet** : aucun effort de plus, mais affiche un progrès faux à qui note peu.
- **Carnet, sinon question** : le plus juste, deux logiques à coder et un seuil à inventer.
- **Aucun chiffre pour qui diminue** : sûr, mais rien ne bouge avant une journée entière sans tabac.
- **Deux objectifs avec date prévue facultative** (recommandation de Claude) : un tiers de textes en
  moins, mais pas de parcours de préparation.
- **Objectif demandé sur un écran d'accueil obligatoire**, ou **seulement dans Mon parcours**.
- **Tous les textes en deux versions**, ou **rien hors de L3**.

### Protocoles

Aiguillage `references/protocoles.md` : `NONE`.

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | aucune date d'arrêt ni objectif dans l'app ; fiches sur l'écart jamais déclenchées |
| résultat visé | READY | ce fichier, section « Ce que ça change » |
| vérification | OPEN | voir ci-dessous |
| périmètre | READY | `src/patient/**`, `src/content/tabac/**`, textes existants de l'app patient ; la consultation ne change pas |
| cohérence | READY | les quatre points du fichier précédent sont levés |

`OPEN` restantes :

1. **Doc d'autorité de L3 et sa relecture** — *rédaction puis G1 (Thibault)* : `docs/patient/L3-tenir.md`
   à écrire depuis le rapport, première session du plan ; aucun texte au code avant G1.
2. **Contenu de « je prépare un arrêt »** — *rédaction puis G1* : ce que montre Mon parcours dans cet
   état n'a pas été tranché en détail. Hypothèse de Claude, à confirmer au plan : la date d'arrêt
   prévue, le même chiffre hebdomadaire que « je diminue », et des défis de préparation (choisir la
   date, prévoir ses substituts, prévenir l'entourage).
3. **Liste des textes existants à reformuler** — *exploration* (au plan) : relevé des occurrences
   d'« arrêt » dans `src/patient/**` et `src/content/tabac/**`.
4. **N0 de la logique** — *plan* : objectif et ses transitions, chiffre hebdomadaire, journées sans
   tabac, jalons conditionnés à l'objectif, migration du magasin versionné.
5. **Maquette** — *N2 (Thibault)* : la maquette L3 ne montre que « j'ai arrêté » ; les états
   « je diminue » et « je prépare » et la carte de l'objectif sont à dessiner.

### Impact IA

`/nouveau-plan` lit ce fichier, le rapport de preuve et `docs/patient/BRIEF.md`. Le plan commence par
le doc d'autorité et la maquette des deux états manquants, avant tout code.
