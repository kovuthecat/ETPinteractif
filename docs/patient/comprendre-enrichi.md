# Comprendre enrichi — inventaire de Tabac Info Service face à l'app, et trois sujets proposés

Rédigé le 2026-12-13 (plan P12, session S2). Lecture du site au navigateur intégré de l'application de bureau, le **2026-12-13**.
Ce document est un **inventaire** : il ne contient aucun texte destiné au patient. Les sujets qui deviennent des dossiers ont été choisis à l'arrêt de la vague 2 : section « Sujets retenus (2026-12-13) », juste en dessous.

## Sujets retenus (2026-12-13)

Décision de Thibault à l'arrêt de la vague 2 du plan P12 (`docs/patient/arbitrages-tranches-p12.md`, commits `d7fb7bb` et `c33b517`). Elle répond aux trois points de la section finale « À décider par Thibault ».

**Les trois sujets proposés sont retenus**, dans cet ordre (celui de la décision, qui est celui de la proposition, §4) :

1. **La prise de poids à l'arrêt** — un dossier, comme proposé (huit écrans).
2. **La vapoteuse pour arrêter de fumer** — un dossier.
3. **Les méthodes dites alternatives** (hypnose, acupuncture et autres) — un dossier.

Pas de quatrième sujet en réserve : « humeur, sommeil, concentration » n'est pas retenu.

**Requêtes OpenEvidence accordées : trois, une par sujet** (« une par sujet, trois au plus »). S8 les pose une à la fois, dans l'ordre ci-dessus.

**Questions de périmètre (point 3), réponses citées** :

- Grossesse et allaitement : « une **fiche** « arrêter pendant la grossesse : avec qui en parler, ce qui est possible », pas un dossier ».
- Alcool, cannabis, toux, constipation, « la cigarette me manque » : « **plusieurs fiches** ».
- Vapoteuse : « la fiche « Mes substituts » **renvoie au dossier**, en étant refondue avec lui ».
- Prise de poids : « **un dossier**, comme proposé (huit écrans) ».

**Hors du plan P12, à verser au backlog à la clôture** (ne bloque aucune session du plan) : les fiches neuves — grossesse et allaitement ; alcool, cannabis, toux, constipation, « la cigarette me manque » — et la refonte de la fiche vapoteuse de « Mes substituts » (`src/content/tabac/substituts.ts`, partagé avec la consultation, texte « à revalider »). Aucune n'est dans la zone d'une session de ce plan ; chacune passera par le circuit de preuve (`recherche-preuve-etp`). Le dossier « vapoteuse » s'écrit dans ce plan (S13, S16-S17) ; la fiche qui lui renverra et sa refonte viennent ensuite.

## En trois lignes

- **Ce que ça change pour toi** : tu reçois une liste vérifiée de ce que Tabac Info Service (TIS) traite, face à ce que Comprendre contient déjà, et trois sujets classés. Chaque sujet retenu devient un dossier de six à huit écrans, au format des quatre existants, avec ses quiz.
- **La liste de l'essai est confirmée sur le site** : prise de poids, sommeil, entourage, vapotage, grossesse existent bien sur TIS. Le vapotage, l'entourage et la grossesse (page « Je pense à mon bébé ») ont chacun leur page ; la prise de poids et le sommeil sont des sous-parties de pages plus larges (« Je surmonte mes craintes », « Je surmonte les difficultés du quotidien »).
- **Ce que je te propose, dans l'ordre** : (1) la prise de poids à l'arrêt, (2) la vapoteuse pour arrêter de fumer, (3) les méthodes dites alternatives (hypnose, acupuncture, etc.). **La grossesse est écartée** comme dossier : elle appelle un avis individuel, que l'app renvoie déjà vers une sage-femme ou un médecin. Le revers de chaque choix est écrit plus bas.

## Comment lire ce fichier

- **Adresses** : le préfixe `TIS/` vaut `https://www.tabac-info-service.fr`. Toutes les pages ont été ouvertes le 2026-12-13.
- **Statut de lecture** : **[L]** = texte lu en entier à l'écran du navigateur ; **[T]** = titres, dates affichées et début du texte relevés au navigateur, le corps n'a pas été relu en entier ; **non lue** = adresse notée, page non ouverte. Les dépliants « En savoir plus » de TIS (contenu replié) n'ont **pas** été ouverts.
- **Dates** : « Publié / Mis à jour » sont celles que la page affiche. Les questions / réponses (Q/R) sont des réponses de tabacologues à des usagers ; elles ne sont pas des recommandations.
- **Droit d'auteur** : les pages de TIS sont protégées. Ce fichier relève des **sujets** et des **faits** (chiffres, conduites) avec leur adresse, sans recopier de texte. Une seule citation courte, plus bas.
- **Ce que ce fichier ne fait pas** : il ne valide aucun chiffre. Un fait de TIS repris ici est « ce que TIS écrit », à confronter à la HAS et à OpenEvidence avant tout écran (circuit `recherche-preuve-etp`).
- Les pages TIS déjà lues et relevées le 2026-12-12 gardent leur numéro (`F1`, `F33`, `F38`, `F59`) du relevé `docs/evidence-tabac/2026-12-12-sources-documentaires-L4.md`.

## 1. Le corpus : ce que TIS publie pour le grand public

TIS a quatre entrées : **Je trouve ma motivation**, **J'arrête de fumer**, **Questions / Réponses**, **Je me fais accompagner** (39 89, tabacologue, application). Un « Espace Pro » existe (`https://pro.tabac-info-service.fr/`) : hors corpus grand public, non lu.

### 1a. Rubrique « Je trouve ma motivation » — `TIS/je-trouve-ma-motivation` [L]

| # | Page | Adresse (après `TIS/`) | Dates affichées | Lecture | Sujet en une ligne |
|---|---|---|---|---|---|
| M1 | Les bienfaits de l'arrêt du tabac | `je-trouve-ma-motivation/les-bienfaits-de-l-arret-du-tabac` | publié 19/08/2020, mis à jour 05/10/2026 | [T] | Ce qui change dans le temps, pour le porte-monnaie, le corps, le psychisme |
| M2 | Je me libère de ma dépendance | `je-trouve-ma-motivation/je-me-libere-de-ma-dependance` | 19/08/2020, MAJ 05/10/2026 | [T] (= F1, lue le 12/12) | Les trois dépendances |
| M3 | Je protège mon entourage | `je-trouve-ma-motivation/je-protege-mon-entourage` | 28/08/2020, MAJ 28/09/2020 | [L] | Tabagisme passif, gestes pour protéger les autres, interdictions légales (vapotage compris) |
| M4 | Je préserve ma santé | `je-trouve-ma-motivation/je-preserve-ma-sante` | 19/08/2020, MAJ 05/10/2026 | [T] (= F38) | Cancer, cœur, poumons et BPCO, diabète, Covid-19 |
| M5 | Je contribue à protéger l'environnement et le climat | `je-trouve-ma-motivation/je-contribue-a-proteger-l-environnement-et-le-climat` | 02/10/2023 | [T] | CO2 de la production, filtres, plantations |
| M6 | Je surmonte mes craintes | `je-trouve-ma-motivation/je-surmonte-mes-craintes` | 04/08/2020, MAJ 19/10/2022 | [L] | Envies, manque, prise de poids, stress, déprime, échec |
| M7 | Je pense à mon bébé | `je-trouve-ma-motivation/je-pense-a-mon-bebe` | 28/08/2020, MAJ 05/10/2026 | [L] | Désir d'enfant, grossesse, allaitement, après la naissance |

### 1b. Rubrique « J'arrête de fumer » — `TIS/j-arrete-de-fumer` [L]

| # | Page | Adresse (après `TIS/`) | Dates affichées | Lecture | Sujet en une ligne |
|---|---|---|---|---|---|
| A1 | Je fais le point sur ma dépendance physique | `je-fais-le-point-sur-ma-dependance-physique` | aucune | [T] | Test (questionnaire) |
| A2 | Je fais le point sur ma motivation | `j-arrete-de-fumer/je-fais-le-point-sur-ma-motivation` | aucune | [T] | Test (questionnaire) |
| A3 | Je découvre mon profil de fumeur | `j-arrete-de-fumer/je-decouvre-mon-profil-de-fumeur` | 04/08/2020, MAJ 11/02/2022 | [T] | Journal de fumeur, déclencheurs |
| A4 | Je fais le point sur ma confiance | `j-arrete-de-fumer/je-fais-le-point-sur-ma-confiance` | 19/08/2020, MAJ 18/09/2020 | [T] | Conseils pour la confiance en soi |
| A5 | 9 conseils pour arrêter de fumer | `article/9-conseils-pour-arreter-de-fumer` | 19/01/2022, MAJ 23/05/2023 | [T] | Récapitulatif : profil, motivation, stratégie, préparation, habitudes, substituts, bénéfices, récompense, craquage |
| A6 | Je me prépare | `j-arrete-de-fumer/je-me-prepare` | 04/08/2020, MAJ 11/09/2020 | [L] | Choisir une date, prévenir ses proches, s'organiser, préparer son logement |
| A7 | J'arrête de fumer seul ou accompagné ? | `j-arrete-de-fumer/j-arrete-de-fumer-seul-ou-accompagne` | 04/08/2020, MAJ 16/12/2021 | [T] | Avantages de chaque option ; la page affiche « 70 % de chances en plus » avec un professionnel |
| A8 | Je choisis un traitement adapté | `j-arrete-de-fumer/je-choisis-un-traitement-adapte-pour-arreter-de-fumer` | 12/08/2020, MAJ 05/10/2026 | [T] (= F33) | Substituts, autres médicaments |
| A9 | Je choisis la vapoteuse | `j-arrete-de-fumer/je-choisis-la-vapoteuse` | 04/08/2020, MAJ 16/02/2026 | [L] | Fonctionnement, conditions d'usage, double usage, risques |
| A10 | Mes outils Tabac info service | `j-arrete-de-fumer/mes-outils-tabac-info-service` | 07/08/2020, MAJ 07/07/2026 | [T] | 39 89, application, page Facebook |
| A11 | J'essaye une méthode alternative ou « naturelle » | `j-arrete-de-fumer/j-essaye-une-methode-alternative-ou-naturelle` | 12/08/2020, MAJ 09/12/2021 | [L] | Hypnose, acupuncture, auriculothérapie, aromathérapie |
| A12 | Je fais face aux envies des premiers jours | `j-arrete-de-fumer/je-fais-face-aux-envies-des-premiers-jours` | 04/08/2020, MAJ 30/09/2020 | [T] | Une envie dure 2 à 3 minutes ; astuces |
| A13 | Je surmonte les difficultés du quotidien | `j-arrete-de-fumer/je-surmonte-les-difficultes-du-quotidien` | 04/08/2020, MAJ 05/10/2026 | [L] | Humeur (irritabilité, stress, déprime), concentration, sommeil, corps (toux, constipation, poids), alcool, cannabis, la cigarette qui manque |
| A14 | J'ai refumé quelques cigarettes | `j-arrete-de-fumer/j-ai-refume-quelques-cigarettes` | 04/08/2020, MAJ 14/09/2022 | [T] (= F59) | Déculpabiliser, faire le point, continuer |

### 1c. Rubrique « Je me fais accompagner » et pages voisines

| # | Page | Adresse (après `TIS/`) | Dates affichées | Lecture | Sujet en une ligne |
|---|---|---|---|---|---|
| C1 | Le 39 89 | `je-me-fais-accompagner/le-39-89` | aucune | [T] | Ligne d'aide, rappel gratuit |
| C2 | Je trouve un tabacologue | `je-trouve-un-tabacologue` | aucune | [T] | Annuaire en ligne |
| C3 | Je télécharge l'application | `je-me-fais-accompagner/je-telecharge-l-application-pour-arreter-de-fumer` | 04/08/2020, MAJ 11/03/2022 | [T] | Application de TIS |
| C4 | Témoignages | `temoignages` | aucune | [T] | Témoignages d'usagers |
| C5 | Mois sans tabac | `article/mois-sans-tabac` | — | **non lue** (adresse relevée sur A6) | Défi collectif de novembre |

### 1d. Rubrique « Questions / Réponses » — `TIS/questions-reponses` [L]

Neuf thèmes. **Nombre de Q/R mises en ligne par thème, archives comprises** : compté le 2026-12-13 par la pagination du site (10 par page, recherche du dernier numéro de page) ; ordre de grandeur à ± 10, une question pouvant porter plusieurs thèmes (non vérifié).

| Thème Q/R | Q/R (environ) |
|---|---|
| Méthodes d'aide à l'arrêt | 29 585 |
| Risques du tabagisme | 8 767 |
| Dépendance | 6 650 |
| Vapoteuse | 6 236 |
| Grossesse | 1 019 |
| Législation | 799 |
| Tabagisme passif | 478 |
| Tabac à rouler | 274 |
| Histoire du tabac | 52 |

Lecture de la liste : le thème « Méthodes d'aide à l'arrêt » est un thème fourre-tout (il contient les questions sur l'entourage, la motivation, la peur, la reprise) : il ne dit rien d'un sujet précis. **La prise de poids et le sommeil n'ont pas de thème** : leur fréquence n'est pas mesurable avec cet outil. Une Q/R « Prise de poids » existe (`TIS/questions-reponses/04_questions-mises-en-ligne/prise-de-poids`, non datée, [L]) ; ce n'est qu'un exemple, pas une mesure.

**Pages non lues** : Mois sans tabac (C5), Espace Pro, les dépliants « En savoir plus » des pages M4, M6, M7, A9, A13 (par exemple « pourquoi peut-on prendre du poids ? », « que contient cet aérosol ? »), la quasi-totalité des Q/R individuelles.

**Total** : **29 pages lues** (11 en entier : rubriques motivation, arrêt et Q/R, M3, M6, M7, A6, A9, A11, A13, et la Q/R « Prise de poids » ; 18 en titres, dates et début de texte), **3 non lues** (C5, Espace Pro, dépliants).

## 2. Ce que l'app traite déjà

(Lu dans le code, par sujet.)

- **Quatre dossiers** (`src/content/tabac/dossiers/index.ts`) : « Pourquoi c'est si dur » (`pourquoi-si-dur.ts` : volonté, trois dépendances, manque, durée du manque, habitudes, ce que la cigarette calme, se faire aider) ; « Nicotine et fumée » (`nicotine-et-fumee.ts` : rôles, fumée, substituts, patch, association, durée) ; « Ce que l'arrêt répare » (`risques-et-benefices.ts` : risques, jamais trop tard, ce qui revient, jalons, accompagnement) ; « Un écart, et après ? » (`faux-pas-et-rechute.ts`).
- **Sept fiches** (`src/patient/compagnon/fiches.ts`) : envies du matin, envies de fin de journée, envies liées à un moment, sommeil perturbé, écart après l'arrêt, quand faire le point avec un soignant, confiance qui manque.
- **Protocole des substituts** (`src/content/tabac/modulation.ts`) : associer, observer (signes de manque et d'excès), ajuster, dans le temps, limites (grossesse, allaitement, médicaments à signaler, signes d'urgence), idées fausses.
- **Mes substituts** (`src/content/tabac/substituts.ts`) : six formes dont la vapoteuse, avec bonnes pratiques et erreurs ; texte marqué « à revalider (Thibault) ».
- **Quatorze outils** (`src/content/tabac/outils.ts`) : 4D, si… alors, bouger, respirer, surfer, place nette, routine, mains et bouche, semaine d'observation, phrase de refus, tirelire, liste anti-ennui, plan de secours, substituts.
- **Défis par objectif** (`src/patient/defis/registreDefis.ts`) : date d'arrêt, observation, plans si… alors, place nette, prévenir un proche, etc.
- **Tests, motivations, économies, jalons** : `src/patient/tests/banque.ts` (CDS-12, Horn, Q-MAT), `src/patient/motivations/`, `src/patient/objectif/Economies.tsx`, `src/content/tabac/jalons.ts`.
- **Recherche négative** (lecture du code et des dossiers, le 2026-12-13) : « poids » et « prise de poids » n'apparaissent dans aucun texte patient (l'« augmentation de l'appétit » est seulement un signe de manque, `modulation.ts`, et « Fringales » une situation des outils) ; « vapot* » n'apparaît que dans `substituts.ts` ; « varénicline », « bupropion », « hypnose », « acupuncture », « diabète » (sauf l'insuline à signaler), « tabagisme passif », « Covid », « BPCO », « constipation » n'apparaissent dans aucun texte patient. « Grossesse » et « allaitement » n'apparaissent que comme renvois (`modulation.ts`, `SITUATIONS_RENVOI`) et dans l'avertissement de `MessageAide.tsx`.

## 3. Table de comparaison : un sujet de TIS, une ligne

**Couvert** = l'app le traite à un endroit identifiable ; **partiel** = traité en partie, ce qui manque est dit ; **absent** = recherché dans les dossiers, les fiches, le protocole, les outils et les défis, non trouvé.

| # | Sujet de TIS (réf.) | État | Où dans l'app, ou ce qui manque |
|---|---|---|---|
| 1 | Bienfaits de l'arrêt, dans le temps, argent, corps (M1) | couvert | Dossier « Ce que l'arrêt répare » (écrans d3 à d5) ; `jalons.ts` ; `Economies.tsx` |
| 2 | Les trois dépendances (M2) | couvert | Dossier « Pourquoi c'est si dur » (a2, a3, a5, a6) |
| 3 | Risques pour la santé : cancer, cœur, poumons (M4) | couvert | Dossier « Ce que l'arrêt répare » (d1, général, sans chiffres) |
| 4 | Diabète et Covid-19 liés au tabac (M4) | absent | Aucun texte patient. Sujet médical de détail : écarté |
| 5 | Protéger son entourage : tabagisme passif, gestes, loi (M3, Q/R passif) | partiel | Un écran (d4 : « votre entourage n'est plus exposé ») ; défi « prévenir un proche » ; manque : le risque pour les autres, les gestes (fumer dehors), la loi |
| 6 | Environnement et climat (M5) | absent | Hors du champ d'une app de soin : écarté |
| 7 | Craintes : les envies (M6, A12) | couvert | Outils 4D, surfer, respirer ; dossier 1 (a4) |
| 8 | Craintes : le manque (M6) | couvert | Dossier 1 (a3, a4) ; outil substituts ; protocole « observer » |
| 9 | **Prise de poids** (M6, A13, Q/R) | **absent** | Seule trace : « fringales » (situation d'outil) et « appétit » (signe de manque). Aucun texte sur le gain de poids, sa fréquence, son moment, ses causes |
| 10 | Humeur : irritabilité, stress, baisse de moral (M6, A13) | partiel | Dossier 1 (a6 : la cigarette calme le manque), dossier 3 (d4) ; situations « stress », « anxiété », « anti-déprime » des outils ; signes d'alerte dans le protocole. Manque : une conduite à tenir pour l'irritabilité et la baisse de moral, avec ses repères d'alerte |
| 11 | L'échec, la rechute (M6, A14) | couvert | Dossier « Un écart, et après ? » ; outil plan de secours ; fiche « Un écart après l'arrêt » |
| 12 | Désir d'enfant, fertilité (M7) | absent | Aucun texte patient |
| 13 | Arrêter pendant la grossesse (M7, Q/R Grossesse) | partiel | Renvoi dans le protocole (`SITUATIONS_RENVOI`) et `MessageAide.tsx`. Pas de dossier : avis individuel |
| 14 | Allaitement, après la naissance (M7) | partiel | Un renvoi (« demandez conseil ») ; pas de contenu |
| 15 | Tests : dépendance, motivation, profil, confiance (A1 à A4) | couvert | Tests CDS-12, Horn, Q-MAT ; motivations ; fiche « Quand la confiance manque » ; outil « Une semaine d'observation » |
| 16 | 9 conseils (A5) | couvert | Recouvert par l'ensemble des outils |
| 17 | Se préparer : date, proches, organisation, logement (A6) | couvert | Défis « je prépare » ; outils place nette, routine, si… alors ; « Mon objectif » |
| 18 | Seul ou accompagné (A7) | couvert | Dossier 1 (a7), dossier 3 (d7), 39 89 cité |
| 19 | Substituts nicotiniques (A8) | couvert | Mes substituts, protocole, dossier 2 |
| 20 | Autres médicaments : varénicline, bupropion (A8, M7) | absent | Aucun texte. Médicaments sur ordonnance : écarté |
| 21 | **Vapoteuse** (A9, Q/R Vapoteuse) | **partiel** | Une forme parmi six dans « Mes substituts » (`substituts.ts`, « à revalider ») : bonnes pratiques et erreurs. Manque : à qui elle s'adresse, ce qu'on sait des risques, le double usage expliqué, arrêter ensuite la vapoteuse, lien avec le reste de la stratégie |
| 22 | Outils de TIS : 39 89, application (A10, C1, C3) | partiel | 39 89 cité dans les dossiers 1, 3, 4 ; l'application de TIS n'est pas reprise (concurrente) |
| 23 | Trouver un tabacologue (C2) | absent | Annuaire en ligne : impossible hors ligne ; renvoi « un médecin, une sage-femme, un infirmier ou un pharmacien » existe |
| 24 | **Méthodes alternatives** : hypnose, acupuncture, auriculothérapie, aromathérapie (A11) | **absent** | Aucun texte patient |
| 25 | Concentration (A13) | partiel | Situation « concentration » → outil substituts ; pas d'écran |
| 26 | Sommeil (A13) | partiel | Fiche « Un sommeil perturbé » ; protocole « observer ». Manque : conduite à tenir pour dormir (hygiène du sommeil, retirer le patch le soir en cas de cauchemars : propos de TIS à vérifier) |
| 27 | Corps : toux, constipation (A13) | absent | `jalons.ts` mentionne la toux qui diminue à 1-9 mois, pas la toux du début d'arrêt |
| 28 | Alcool (A13, M3) | partiel | Outil « Ma phrase de refus » (vigilance alcool), situation « Avec l'alcool » ; pas d'écran dédié |
| 29 | Cannabis (A13) | absent | Aucun texte |
| 30 | « La cigarette me manque » (A13) | absent | Aucun texte |
| 31 | Tabac à rouler (Q/R) | partiel | `Economies.tsx` prévoit le nombre de cigarettes par paquet ; rien d'autre |
| 32 | Législation, histoire du tabac (Q/R) | absent | Hors du champ : écartés |
| 33 | Mois sans tabac (C5) | absent | Événement de calendrier, page non lue : écarté |

**Décompte** : 33 lignes — couvert 11, partiel 10, absent 12.

## 4. La proposition : au plus trois dossiers neufs, classés

Forme visée : celle des quatre dossiers existants, soit six à huit écrans de deux à trois phrases, un dessin par écran, quatre questions de quiz, des renvois vers un outil ou un écran voisin. Le plan par écran ci-dessous est **un plan, pas du texte**.

**Ce que le code interdit déjà à tout dossier** (lu dans `src/content/tabac/controleTextes.ts` et `src/content/tabac/dossiers/controleDossiers.ts`, appliqués à chaque dossier par un test) : aucun pourcentage ni « pour cent », aucune dose en milligrammes, aucune marque, aucun risque relatif, aucun pronostic, aucune « catégorie de personne » (dont les mots « grossesse » et « femme enceinte »), aucune durée fixe du manque ni d'une envie (« N à M jours, semaines, mois », « N minutes »), aucun mot d'examen. Conséquences pour les trois sujets : les parts de TIS (« 16 % ») et ses durées (« 10 à 30 jours ») **ne peuvent pas être reprises telles quelles** ; elles s'écrivent en mots (« une partie des personnes », « surtout les premiers mois »), ou le contrôle est à assouplir par une décision, ce qui n'est pas proposé ici.

### Sujet 1 — La prise de poids à l'arrêt

- **Pourquoi lui** : (a) c'est la crainte que TIS traite deux fois, dans « Je surmonte mes craintes » et dans « difficultés du quotidien » (M6, A13), et une Q/R existe ; (b) l'app n'en dit **rien** (ligne 9, absent) : une personne seule avec l'app qui grossit n'a aucun écran pour comprendre que c'est fréquent, borné dans le temps, et que l'arrêt reste bénéfique ; (c) c'est une cause connue d'abandon, ce qui rejoint l'esprit du dossier « Un écart, et après ? ». Fréquence sur TIS : pas de thème Q/R, non mesurée.
- **Faits relevés sur TIS, à confronter** (M6, A13, Q/R « Prise de poids ») : TIS écrit que 16 % des fumeurs perdent du poids à l'arrêt, que le gain moyen est de 4 à 5 kg, surtout les trois premiers mois, qu'on ne grossit pas forcément, que fumer dépense un peu de calories (un ordre de grandeur de quelques centaines par jour pour un paquet est donné), qu'il ne faut pas suivre un régime strict en même temps que le sevrage, et que l'activité physique aide. **Aucun de ces chiffres n'est sourcé sur la page** : ils attendent la preuve.
- **Plan en huit écrans** :
  1. Grossir à l'arrêt n'est pas une règle : une partie des personnes ne prend pas de poids.
  2. Combien, et quand : un ordre de grandeur, surtout au début.
  3. Pourquoi : on dépense un peu moins, on mange plus, la bouche et les mains cherchent un geste.
  4. La faim du manque : une partie de la faim est un signe de manque (renvoi vers le protocole « observer »).
  5. Un arrêt à la fois : pas de régime en même temps ; deux ou trois repères simples.
  6. Bouger : l'activité aide à la fois le poids, le stress et les envies (renvoi vers l'outil « Bouger 10 minutes »).
  7. Le bilan : quelques kilos pèsent moins que ce que le tabac fait au corps.
  8. Quand en parler à un soignant : prise rapide, trouble du comportement alimentaire, diabète, doute.
  Quiz : quatre questions (la règle « on grossit toujours », l'ordre de grandeur, le régime strict, le rôle de la faim du manque).
- **Risques** : un **avis individuel** (diabète, trouble du comportement alimentaire, traitement qui fait grossir) : le dossier renvoie, il ne conseille pas. TIS donne des listes d'aliments et des conseils de menus sans source : **ne pas les reprendre**. Une personne qui fume « pour rester mince » : formuler sans peur et sans promesse. Aucun pourcentage ne peut paraître (contrôle des dossiers) : « une partie des personnes perd du poids » devra tenir sans le 16 %, et un ordre de grandeur en kilos n'y paraîtra que s'il est retrouvé dans une source médicale.
- **Prompt OpenEvidence (en sous-questions)** : (1) quelle part des personnes qui arrêtent perd, garde ou prend du poids à 12 mois ; (2) gain moyen et délai du gain ; (3) mécanismes (dépense énergétique, appétit, comportement alimentaire) ; (4) effet des substituts nicotiniques sur le poids pendant le traitement et à l'arrêt du traitement ; (5) quelles interventions limitent le gain (activité, conseils diététiques, durée de traitement), et leur effet sur l'abstinence ; (6) bénéfice cardio-métabolique de l'arrêt malgré le gain ; (7) recommandations françaises (HAS, repères nationaux de nutrition) ; (8) situations où adresser (diabète, troubles du comportement alimentaire).

### Sujet 2 — La vapoteuse pour arrêter de fumer

- **Pourquoi lui** : (a) fréquence : le thème « Vapoteuse » compte environ 6 200 Q/R sur TIS, le quatrième du site ; une page entière lui est consacrée, mise à jour le 16/02/2026 (A9) ; (b) manque dans l'app : une forme parmi six dans « Mes substituts », sans dossier ; le texte actuel est marqué « à revalider » ; (c) utilité : c'est la question qu'un fumeur pose seul, souvent avant de lire un conseil de soignant ; l'app n'y répond que par deux listes de bonnes pratiques et d'erreurs.
- **Faits relevés sur TIS** (A9) : réservée aux fumeurs qui veulent arrêter, pas aux non-fumeurs ; pas de combustion, donc pas de monoxyde de carbone ni de goudrons ; risques réels (cardiovasculaires, respiratoires, cancérogènes) mais, d'après TIS, moins dangereuse que fumer à condition de ne pas fumer en même temps ; le double usage doit être limité dans le temps, sauf pour les plus dépendants avec un accompagnement ; l'objectif reste l'arrêt complet puis l'arrêt de la vapoteuse ; conseils (ne pas modifier l'appareil, acheter en France, ranger hors de portée des enfants) ; pour une femme enceinte, TIS préfère les substituts.
- **Plan en huit écrans** :
  1. À qui elle s'adresse : aux fumeurs qui veulent arrêter, pas aux autres.
  2. Ce qu'elle change : la nicotine sans la combustion (écho du dossier « Nicotine et fumée »).
  3. Ce qu'on sait des risques, ce qu'on ne sait pas encore.
  4. Ce qu'elle apporte pour arrêter, comparée aux substituts.
  5. Le piège du double usage.
  6. Bien la choisir et l'utiliser : dosage décidé avec un professionnel, matériel, liquides, enfants.
  7. Puis arrêter la vapoteuse.
  8. Se faire aider (39 89, pharmacien, médecin).
  Quiz : quatre questions (pour qui, double usage, « moins dangereuse » n'est pas « sans danger », ensuite).
- **Risques** : (a) **sujet sur lequel les recommandations évoluent** : le texte aura une date de lecture et une relecture à prévoir ; (b) il recoupe le texte déjà écrit dans « Mes substituts » (« à revalider ») : il faudra décider si cette fiche renvoie au dossier ou si les deux sont refondus (voir « À décider », point 3) ; (c) **pas de marque ni de dosage chiffré** (le contrôle `controleTextes.ts` refuse les marques) ; (d) un avis individuel pour la grossesse et le double usage durable : renvoi à un professionnel ; (e) le ton : ni promotion ni procès.
- **Prompt OpenEvidence (en sous-questions)** : (1) efficacité de la cigarette électronique avec nicotine pour l'abstinence, face aux substituts et à l'absence d'aide ; (2) sécurité à court et long terme, par rapport au tabac fumé ; (3) double usage : risque, durée acceptable, devenir ; (4) choix du dosage de nicotine et du matériel ; (5) comment arrêter la vapoteuse ensuite ; (6) recommandations françaises (HAS, Santé publique France, HCSP) en vigueur ; (7) risques pour les non-fumeurs et les jeunes ; (8) place chez les personnes qui ont échoué avec les substituts.

### Sujet 3 — Les méthodes dites alternatives (hypnose, acupuncture et autres)

- **Pourquoi lui** : (a) **absent** de l'app (ligne 24) alors que TIS lui consacre une page (A11, mise à jour 09/12/2021) ; (b) utilité : une personne seule avec l'app, qui pense à l'hypnose ou à l'acupuncture pour éviter les médicaments, n'a aujourd'hui aucun repère ; ces séances se paient, souvent sans remboursement ; (c) le sujet est du **registre de l'éducation thérapeutique** (autonomie, information loyale) plus que de la prescription. Fréquence sur TIS : pas de thème Q/R propre, non mesurée ; c'est le moins étayé des trois sur ce critère.
- **Faits relevés sur TIS** (A11) : pour l'hypnose, l'acupuncture, l'auriculothérapie et l'aromathérapie, TIS écrit que l'efficacité dans l'arrêt du tabac « n'a pas été prouvée scientifiquement » ; il ajoute que rien n'empêche d'essayer, en se faisant accompagner en parallèle ; les séances sont en général payantes et pas toujours remboursées.
- **Plan en six écrans** :
  1. Pourquoi on y pense (éviter les médicaments, vouloir « du naturel »).
  2. Ce que recouvre le mot « alternatif » : les méthodes dont il est question.
  3. Ce que disent les études, méthode par méthode, en une phrase chacune.
  4. Ce qui a fait ses preuves, pour comparer (substituts, accompagnement).
  5. Si vous voulez essayer : en plus, pas à la place ; coût et remboursement.
  6. Se faire aider.
  Quiz : quatre questions (pourquoi « non prouvé » n'est pas « interdit », en plus ou à la place, coût, que faire si l'envie persiste).
- **Risques** : (a) **le ton** : « non prouvé » n'est pas « inefficace », et la phrase de TIS le dit d'une façon qu'il faut garder sans la durcir ni l'adoucir ; (b) les prix et les remboursements varient : **aucun montant à l'écran** ; (c) le contenu dépend de la qualité de la preuve : si OpenEvidence ne trouve que des essais de faible certitude, le dossier le dira et pourra tomber à cinq écrans ; (d) le laser, les compléments ou le « coaching » payant, qui ne sont pas dans TIS, ne seront pas ajoutés sans source.
- **Prompt OpenEvidence (en sous-questions)** : (1) hypnose pour l'arrêt du tabac : efficacité et certitude des preuves ; (2) acupuncture, auriculothérapie, laser : idem ; (3) aromathérapie et huiles essentielles ; (4) autres approches (méditation, activité physique) : où en est la preuve ; (5) ce que la HAS a conclu sur ces méthodes ; (6) sécurité ; (7) comparaison avec substituts et accompagnement ; (8) conduite pour une personne qui veut quand même essayer.

### Un quatrième sujet, en réserve (hors des trois)

**Humeur, sommeil, concentration dans les premières semaines** (lignes 10, 25, 26 ; A13 est la plus longue des pages lues, mise à jour le 05/10/2026). Il est **partiellement** déjà dans l'app (fiche sommeil, dossier 1, outils). Je le range en réserve parce que le gain d'un dossier est plus faible ici : mieux vaut enrichir la fiche « Un sommeil perturbé » ou ajouter une fiche. Si tu préfères ce sujet au troisième, dis-le : il remplace les méthodes alternatives sans autre changement (même circuit, même nombre de requêtes). Revers : TIS y donne surtout des conseils d'hygiène de vie, sans source, et le sujet touche à la baisse de moral (renvoi médical obligatoire).

## 5. Sujets écartés, et pourquoi

| Sujet (ligne) | Raison |
|---|---|
| Grossesse, désir d'enfant, allaitement (12, 13, 14 ; M7, 1 019 Q/R) | **Demande un avis individuel** : choix et réglage des substituts avec une sage-femme ou un médecin (déjà dit dans `modulation.ts`). Un dossier pour tout le monde ne peut pas répondre ; et le contrôle des dossiers refuse déjà « grossesse » et « femme enceinte » (catégorie de personne). À reprendre éventuellement en fiche (voir « À décider », point 3). |
| Autres médicaments : varénicline, bupropion (20) | Médicaments sur ordonnance : décision de prescripteur, hors du champ d'une app utilisée seule. |
| Diabète et Covid-19 (4) | Sujet médical de détail ; le diabète a son propre thème d'ETP dans le projet. |
| Environnement et climat (6) | Hors du champ d'une app de soin ; sans effet sur l'arrêt. |
| Alcool et cannabis (28, 29) | Deux courts passages de TIS (A13) : mieux en fiche ou en enrichissement des outils qu'en dossier de six écrans ; le cannabis renvoie à une autre ligne d'aide. |
| Toux, constipation (27) ; cigarette qui manque (30) | Trop courts pour un dossier ; matière à une fiche. |
| Protéger son entourage (5) | Partiel, utile, mais moins demandé que les trois retenus et déjà amorcé (d4, défi « prévenir un proche »). Réserve numéro 2 si l'un des trois tombe. |
| Tabac à rouler, législation, histoire du tabac, Mois sans tabac (31, 32, 33) | Hors du champ ou événement de calendrier. |
| Application TIS, annuaire des tabacologues (22, 23) | Application concurrente ; annuaire en ligne, impossible hors ligne. |

## 6. Ce que je n'ai pas pu faire

- Les pages `TIS/…` ont toutes été ouvertes sans refus ni redirection vers une autre adresse. Aucune page prévue n'a manqué.
- **Les 18 pages [T] ne sont pas relues en entier** : pour les sujets que tu retiens, S8 relèvera mot pour mot les passages au navigateur (c'est son rôle).
- **Les dépliants « En savoir plus »** (poids, aérosol, sommeil, mode de vie plus sain) n'ont pas été ouverts ; leur contenu peut changer la table (en particulier pour la prise de poids).
- **Les chiffres de TIS** (16 %, 4 à 5 kg, 200 calories, « 70 % de chances en plus ») sont ceux de TIS ; aucun n'a été confronté à la HAS ni à OpenEvidence ici.
- **La fréquence** de chaque sujet n'est mesurée que là où un thème Q/R existe.

## À décider par Thibault

> **Tranché le 2026-12-13** : les trois sujets, trois requêtes, et les quatre questions de périmètre — section « Sujets retenus (2026-12-13) », en tête du fichier. Les options ci-dessous restent pour mémoire.

1. **Quels sujets, zéro à trois ?** Ma recommandation : les trois, dans cet ordre (prise de poids, vapoteuse, méthodes alternatives). Revers : chaque dossier est une relecture clinique de plus à ta charge à la vague 4 ; le troisième est le moins étayé par la fréquence sur TIS et le plus exposé à une preuve mince. Options : trois ; deux (prise de poids, vapoteuse) ; un seul ; aucun (S8, S13, S16 et S17 se déclarent alors sans objet) ; ou remplacer le troisième par la réserve « humeur, sommeil, concentration ».
2. **Combien de requêtes OpenEvidence accordes-tu ?** Une par sujet retenu, soit trois au plus, sur ton compte (le prompt de chaque sujet est résumé en sous-questions ci-dessus). Revers d'en accorder moins : le dossier correspondant s'appuie sur TIS et la HAS seules, avec des chiffres que l'on ne peut pas confronter.
3. **Questions de périmètre apparues** :
   - **La grossesse et l'allaitement** : rester un renvoi (état actuel), ou devenir **une fiche** (« arrêter pendant la grossesse : avec qui en parler, ce qui est possible ») puisque je ne propose pas de dossier ? Un dossier buterait sur le contrôle de contenu des dossiers, qui refuse aujourd'hui le mot « grossesse » (voir section 4) ; une fiche ne passerait que par les interdits communs (`controleTextes.ts`), qui ne contiennent pas ce mot.
   - **Alcool, cannabis, toux, constipation, « la cigarette me manque »** : ranger en **une ou plusieurs fiches** (les fiches du compagnon sont sept, une fiche est courte), ou laisser tomber ?
   - **La vapoteuse** : si le dossier est retenu, sa fiche dans « Mes substituts » (`substituts.ts`, « à revalider ») renvoie-t-elle au dossier, ou est-elle refondue avec lui ?
   - **La prise de poids** : un **dossier** de huit écrans comme proposé, ou une **fiche** courte (plus rapide à relire, moins de place pour les chiffres et le quiz) ?
