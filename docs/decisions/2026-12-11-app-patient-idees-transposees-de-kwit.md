## 2026-12-11 — App patient : ce qu'on reprend de Kwit et des apps évaluées, ce qu'on laisse

Brief : Roadmap / Version 2 (trois idées reportées) — le brief de l'app patient, `docs/patient/BRIEF.md`, est mis à jour dans le même commit
Règles : inchangées

Complète `2026-12-10-app-patient-l3-tenir-cadrage-clos.md` sans rien y défaire : les trois objectifs
déclarés, le chiffre hebdomadaire, les jalons de santé réservés à l'arrêt et l'absence de compteur
remis à zéro restent entiers. Tranché par Thibault le 2026-12-11, après un tri proposé par Claude.

### Ce que ça change

La gamification de l'app (lot L3 « Tenir ») s'enrichit de mécaniques vues dans Kwit, triées contre
ce que disent les études. Trois critères de réussite, donnés par Thibault : la personne **revient**
d'elle-même pendant les semaines difficiles, elle **se sent plus capable**, elle **reste** dans
l'app après un faux pas.

**Ce qui entre dans L3, en plus de ce qui était prévu :**

1. **Les envies traversées comptent comme des victoires.** Mon parcours affiche leur nombre
   (« 9 envies traversées »). Valable pour les trois objectifs.
2. **L'envie se mesure avant et après l'outil** : un curseur avant, le même après (« 6 → 3 »). La
   personne voit que son outil a servi.
3. **Les victoires sont rangées par familles**, et une victoire récompense un geste (une envie
   traversée, un outil essayé, une journée sans tabac déclarée, de l'argent mis de côté), pas le
   seul temps qui passe. **La famille « écologie » est gardée** (choix de Thibault, contre l'avis de
   Claude) : chacun de ses chiffres passe par le circuit de preuve et la relecture G1 ; rien ne
   s'affiche sans source.
4. **Ses propres raisons au moment de l'envie** : le raccourci « envie » montre une des raisons que
   la personne a notées dans Mes motivations — ses mots, pas des slogans.
5. **Une phrase après l'épisode** (« ce que j'ai remarqué… »), avec un début de phrase proposé.
6. **Des niveaux et des points** (choix de Thibault, contre l'avis de Claude). Garde-fou : ils se
   gagnent par des actes (outil essayé, envie traversée, point du jour) et **ne se perdent jamais**,
   y compris après une cigarette — sans quoi ils contrediraient la règle « pas de compteur punitif ».
7. **La personne choisit les indicateurs de sa page d'accueil**, selon ce qui lui parle. La liste
   proposée dépend de l'objectif déclaré : qui diminue ne se voit proposer ni jalon de santé ni
   pourcentage (décision du 2026-12-10).
8. **Un point du jour, facultatif** (humeur, confiance). On peut le passer sans conséquence ; aucun
   jour « manqué » n'est signalé.

**Un outil enrichi, hors gamification :** « Surfer sur l'envie » existe déjà (minuteur de trois
minutes, quatre invites). Il est à approfondir dans le sens de ce qui a fait ses preuves : nommer
l'émotion ou la sensation qui déclenche l'envie et la laisser être, sans agir. C'est du contenu
médical : circuit de preuve puis G1 avant tout texte.

Ce que tu verras : un accueil que chacun compose, un parcours qui compte des gestes plutôt que des
jours, et des envies qui laissent une trace positive. Revers assumés : L3 grossit nettement (huit
ajouts sur un lot qui portait déjà trois jeux de textes — le plan pourra le couper en deux) ; les
maquettes de L3 déjà publiées ne montrent aucun de ces écrans ; niveaux et points n'ont pas de
preuve d'effet sur l'arrêt, seulement sur l'usage à court terme.

### Ce qui est reporté (signal de réouverture)

- **Contexte de la cigarette notée** (alcool, dispute, pause) — signal : refonte du carnet, ou
  besoin de règles du compagnon qui lisent autre chose que l'heure.
- **Rappels à heure choisie et widgets** — signal : l'app est publiée sur un store (une app web
  installée ne programme a priori pas de rappel sans serveur ; non vérifié).
- **Inviter un proche** par le partage du téléphone — signal : ouverture du lot L5.

### Ce qui est écarté

- **« Temps de vie regagné »** : chiffre individuel sans source, faux pour qui diminue.
- **Nicotine absorbée en mg** : contredit la règle de L2 (aucun chiffre de dose).
- **Séries de jours consécutifs** et **jauge « énergie » qui baisse à chaque cigarette** : la
  première punit l'écart, la seconde invente une mesure.
- **Communauté** : compte et réseau.
- **Module BPCO, IMC** : hors sujet.

### Ce que disent les études (résumés lus, pas les textes complets)

- **Aucune mécanique ludique n'a été testée seule dans le sevrage** (compteur, badge, jalon, série).
  Elles augmentent l'usage à court terme ; l'effet sur l'arrêt n'est pas démontré et l'intérêt
  retombe (Rajani 2023, PMID 36724003 ; Imran 2025, PMID 40575736 ; Das 2025, PMID 41170281).
- **Le contenu compte plus que l'habillage.** iCanQuit (acceptation de l'envie) fait mieux qu'une
  app classique : 28,2 % contre 21,1 % d'abstinence à 12 mois (Bricker 2020, PMID 32955554). L'effet
  passe par l'acceptation des **sensations et émotions** qui déclenchent l'envie, pas par celle des
  pensées, ni par le travail sur les valeurs (Bricker 2021, DOI 10.2196/32847).
- **Compter les envies traversées** est associé à l'arrêt dans une étude sans groupe témoin
  (Zeng 2016, PMID 27454354) : bon candidat, effet propre non démontré.
- **Une série rompue fait baisser l'usage ensuite** (Silverman 2022, hors tabac) ; après un faux
  pas, c'est la perte de confiance qui accélère le suivant (Kirchner 2012, PMID 21787035).
- **Kwit n'a aucun essai d'efficacité** : deux études d'usage, fort abandon (Bustamante Perez 2024,
  PMID 39357053). Sa politique déclare un compte, des statistiques d'usage et des transferts
  possibles hors d'Europe.
- **Conséquence à tenir dans le doc d'autorité** : la gamification se justifie par l'usage et le
  maintien après un écart, jamais par une promesse d'arrêt.

### Autres outils repérés dans les apps évaluées

L'app a déjà les 4D, les plans « si… alors… », bouger dix minutes, la respiration, le surf de
l'envie, la tirelire, le plan de secours. Deux candidats absents, à passer par le circuit de preuve
avant toute décision de les écrire :

- **Un exercice quotidien de psychologie positive** (app Smiling Instead of Smoking) : son usage
  prédit l'arrêt, mais sur 100 fumeurs non quotidiens, sans essai d'arrêt (PMID 35900835). Piste.
- **Un exercice d'auto-compassion après un écart**, en complément du plan de secours : présent dans
  SmartQuit, aucune preuve propre trouvée. Cohérent avec le critère « rester après un faux pas ».

Écarté d'emblée : le programme de pleine conscience de 22 jours (Craving to Quit), sans effet sur
l'arrêt dans son essai (Garrison 2018, PMID 29917096).

### Options écartées

- **Ne rien reprendre de Kwit** : L3 tel que cadré le 2026-12-10 suffisait à livrer.
- **Version minimale** (envies traversées et mesure avant/après seulement) : recommandée par Claude
  si L3 devait rester léger ; Thibault a préféré le tri large.
- **Écarter niveaux, points et écologie** (recommandation de Claude) : écarté par Thibault.

### Protocoles

Aiguillage `references/protocoles.md` : `NONE`.

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | demande du 2026-12-11 : enrichir la motivation en s'inspirant de Kwit, sans collecte ni paiement |
| résultat visé | READY | section « Ce que ça change » ; trois critères de réussite donnés par Thibault |
| vérification | OPEN | voir ci-dessous |
| périmètre | READY | `src/patient/**`, `src/content/tabac/**` (l'outil « surfer » est partagé avec la consultation) |
| cohérence | OPEN | voir ci-dessous |

`OPEN` restantes :

1. **Suite de P5** — *plan* : les sessions S1 (doc d'autorité `docs/patient/L3-tenir.md`) et S2
   (maquette) de P5 ont été faites le 2026-12-11, avant cette décision, et ne la connaissent pas.
   Le doc existant se relit tel quel (G1) : les huit ajouts s'y posent par-dessus sans le contredire.
   Le plan suivant leur consacre un complément au doc d'autorité et une maquette (accueil à
   indicateurs choisis, niveaux, point du jour), avant tout code.
2. **Chiffres de la famille « écologie »** — *recherche* (skill `recherche-preuve-etp`) puis G1.
3. **Approfondissement de « Surfer sur l'envie »** et **les deux outils candidats** — *recherche*
   (circuit de preuve) puis G1 ; pour les deux candidats, c'est G1 qui dit s'ils s'écrivent.
4. **Barème des niveaux et des points** — *décision* (Thibault) sur maquette : quels gestes
   rapportent, combien de niveaux, ce que montre un passage de niveau.
5. **Mesure des trois critères de réussite** — *tâche* : l'app ne collecte rien, on ne les verra
   donc que par les retours des patients et des soignants ; aucun chiffre d'usage n'existera.
6. **Rappel local sans serveur** — *recherche* (`lecteur-doc`), seulement si l'idée est rouverte.

### Impact IA

`/nouveau-plan` lit ce fichier avec la décision du 2026-12-10 et `docs/patient/BRIEF.md`. Le doc
d'autorité de L3 couvre les huit ajouts ; aucun texte ni chiffre au code avant G1.
