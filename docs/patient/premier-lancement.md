# Premier lancement — doc d'autorité : la présentation de l'app, et « comment débuter » selon l'objectif

> **Statut : à relire (G1).** Rien de ce doc ne part au code avant ta relecture : S14 recopie ces
> mots, il n'en écrit aucun. Tes réponses arrivent à l'arrêt de la vague 2 (liste complète au §E) ;
> S7 les reporte ici, en « Décisions tranchées », puis dans chaque section.
>
> Rédigé le 2026-12-13 (plan P12, session S6). Étape 4 du circuit `recherche-preuve-etp` : la preuve
> est déposée (P12/S3), ce doc la cite sans la retoucher.
>
> **Sources** : rapport OpenEvidence `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-premiers-pas.md`
> (« OE », complet, une requête, prompt à côté : `…-prompt-openevidence-app-patient-premiers-pas.md`) ·
> relevé des sources françaises `docs/evidence-tabac/2026-12-13-sources-documentaires-premiers-pas.md`
> (« SD », pages SD-G1 à SD-G3, lues le 2026-12-13) · HAS 2014, « D1 » (relevé en L2,
> `2026-12-09-sources-francaises-L2-has-sft.md`) · numéros d'aide
> `docs/evidence-tabac/2026-12-11-sources-officielles-numeros-aide.md` · textes déjà validés :
> `docs/patient/L4-apprendre.md` (« L4 A3 » = écran A3, validé en gate G1 le 2026-12-12),
> `docs/patient/L3-tenir.md`, `src/patient/compagnon/aPropos.ts` (« À propos », encore à revalider).
>
> **Convention de citation** : « OE §1 [13-17] » = rapport OE, section 1, références 13 à 17 de ce
> rapport ; « OE §4 À dire » = la formulation que le rapport propose ; « OE chiffres » = son tableau
> des chiffres affichables. « SD-G1 » = page G1 du relevé SD (Tabac Info Service, « Je me prépare ») —
> le préfixe SD évite la confusion avec la gate G1. **Les sources françaises priment sur le rapport
> quand elles divergent** ; chaque divergence est dite là où elle joue. **sans source** = phrase de
> présentation ou d'interface, qui n'avance aucun fait de santé. Toute phrase entre guillemets
> destinée à l'app est **proposée**, non validée.
>
> Ce doc décide **les mots, écran par écran**. La forme (cartes ou plein écran, boutons, place des
> blocs) se décide sur la maquette de S4 (https://claude.ai/artifact/BfnqbpGnpzwAH2ei7bdHiW) : les
> textes sont écrits pour tenir dans chacune de ses variantes.

## En trois lignes

- **La présentation** existe en deux longueurs (trois écrans, cinq écrans), avec les mêmes idées :
  ce qu'est l'app et ce qu'elle n'est pas, ses quatre espaces, « rien ne quitte votre téléphone »,
  les numéros d'aide. Aucune promesse de résultat.
- **« Comment débuter »** donne, pour chaque objectif, une phrase d'entrée et trois premiers pas, chacun
  menant à un écran qui existe déjà et portant sa source. Les textes sont neufs : aucun libellé de défi
  n'est recopié.
- **Treize arbitrages** (§D) attendent ta réponse, et **cinq choses** sont à rendre à cet arrêt (§E).

## Ce qui affaiblit la preuve, à lire avant le reste

1. **Une app utilisée seule n'a pas d'effet démontré sur l'arrêt.** Le seul grand essai français
   (Stop-Tabac) n'a pas augmenté l'arrêt à six mois, mais a augmenté le recours aux substituts
   (OE synthèse [5] ; OE §4 [3][5]). D'où le choix de fond de ce doc : **chaque objectif oriente vers
   les aides qui ont fait leurs preuves** (substituts, accompagnement), et la présentation dit la
   limite de l'app.
   **Effet nocebo** (remarque de Thibault, 2026-12-13) : dire à la personne qu'une app seule ne
   marche pas démontrément peut la décourager et faire échouer une tentative qui aurait réussi. Les
   textes ne doivent donc poser ni l'absence d'effet ni une promesse sur l'arrêt : la limite se dit
   par l'orientation vers les aides qui ont fait leurs preuves, pas par un constat sur l'app (voir
   arbitrage n° 1).
2. **Aucune étude ne fixe** le nombre de premiers pas à proposer, leur ordre, ni la longueur, le
   caractère obligatoire ou le contenu d'un parcours d'accueil dans une app de sevrage (OE §1, §4).
   « Trois pas au plus » et « une idée par écran » sont des choix de conception, cohérents avec les
   facteurs d'abandon connus (surcharge, questionnaires répétés ; OE §1 [25], §4 [25][40]).
3. **Le rapport propose une présentation passable**, sauf un premier écran court (OE §4,
   « Proposition de conception (non fondée sur des essais) »). Ta décision du 2026-12-13 (n° 3 :
   obligatoire une fois, sans « Passer ») n'est pas rediscutée ici ; son revers, déjà assumé, est
   rappelé : plus la présentation est longue, plus l'absence de « Passer » pèse (planche 1 de S4).
4. **Presque tous les essais cités prévoient un contact humain** (conseiller, suivi, substituts
   fournis). Une app hors ligne, sans soignant, se rapproche plutôt des documents d'auto-support, dont
   l'effet est le plus faible (OE « Cadre commun », « Transpositions » [5-6][19][29][42]).
5. **« Un premier petit objectif atteignable »** n'a jamais été isolé dans un essai de sevrage ; les
   éléments sont indirects (efficacité personnelle, deux études observationnelles ; OE §5 [21][46]).
6. **Les citations de Tabac Info Service (SD-G1, SD-G2) et de Santé.fr (SD-G3) ont été restituées
   par un outil qui résume** : à revérifier au navigateur avant toute reprise mot pour mot (SD,
   « Règle de lecture »). Aucune n'est reprise mot pour mot dans ce doc.
7. **Manquent** : la Société francophone de tabacologie (site non ouvert) ; le guide PDF de Tabac
   Info Service « J'arrête de fumer » (non lisible par l'outil) ; toute page française sur l'ordre des
   premières actions (SD, « Ce qui manque »).

## 0. Règles appliquées à chaque texte

Reprises de la fiche S6 et des docs existants ; chaque texte des §A à §C est passé au crible à la
main (§F) — le test `controleTextes.ts` ne lit pas ce doc.

- **Ce que l'app ne dit jamais** (`src/content/tabac/controleTextes.ts`) : aucune valeur en mg,
  aucun pourcentage, aucun risque relatif, aucune marque, aucun seuil en cigarettes par jour, aucune
  tournure d'observation (« vos envies », « votre manque », « vos cigarettes »…), aucune promesse
  (« vous aide à arrêter », « cette application vous aide », « supprime l'envie »). **Ni le mot
  « traitement »** (fiche S6).
- **Aucune durée donnée à une envie** (L4, gate G1 du 2026-12-12, n° 8 et n° 10) ; le manque se dit
  sans compte à rebours (« le plus fort les premiers jours, puis diminue nettement au fil des
  semaines », L4 A4).
- **Interdits de L3**, appliqués aussi ici parce que ces textes vivront à côté de ceux de
  l'objectif (`src/patient/objectif/textes.ts`, en-tête) : ni « bravo », « rechute », « échec »,
  « d'affilée » ; pour « je diminue » et « je prépare », ni « risque », « santé », « poumon »,
  « cœur ».
- **Vouvoiement**, ton des dossiers ; les titres des pas à la première personne (« mon », « mes »),
  comme les défis et les libellés de l'app.
- **Rien qui suppose un soignant à côté** : l'app oriente vers un professionnel, elle ne parle
  jamais « avec votre soignant » comme s'il était là.
- **Pas de chiffre de santé.** Les numéros d'aide (3114, 15, 112, 39 89) n'en sont pas.

---

## A. La présentation (R1)

Ce que la décision demande (fiche S6, §A) : ce qu'est l'app et ce qu'elle n'est pas ; les quatre
espaces, une phrase chacun ; « rien ne quitte votre téléphone » ; où trouver de l'aide. Deux
longueurs, pour suivre la maquette quelle que soit la variante choisie (planche 1 de S4).

### Ce que disent les sources

- **Ce qu'elle doit dire** : ce qu'est l'app (de l'information et des repères), ce qu'elle n'est pas
  (ni dose, ni avis médical, ne remplace pas un professionnel), qu'aucune donnée ne quitte le
  téléphone, où trouver de l'aide (39 89, pharmacien, médecin) — OE §4, proposition de conception,
  non fondée sur des essais. À dire : « des repères pour avancer à votre rythme », « ne remplace pas
  un professionnel » ; à éviter : « Cette application va vous faire arrêter », toute promesse chiffrée
  (OE §4 [3][5]).
- **Une ligne sur l'humeur** est jugée raisonnable : dans l'essai Stop-Tabac, une majorité des
  participants avait un dépistage de dépression positif (chiffre non affichable) ; 3114 pour les
  idées suicidaires, 15 en urgence (OE §4 [5]). L'app a déjà ces lignes (`lignesAide`,
  `src/patient/pointDuJour/etatPointDuJour.ts`), vérifiées sur des pages officielles (relevé des
  numéros d'aide, 2026-12-11).
- **Engagement** : personnalisation, navigation simple, crédibilité ; annoncer l'usage attendu aide
  (observations hors tabac) ; la confidentialité est un facteur d'abandon quand elle inquiète (OE §4
  [25][40][43][44]).
- **Le fond d'« À propos »** (`aPropos.ts`, à revalider) : l'app réunit informations et outils sans
  remplacer un professionnel de santé ; elle n'a pas fait l'objet d'un essai, alors que substituts
  et accompagnement ont une efficacité démontrée ; rien ne quitte le téléphone.
- **Le 39 89** : « un service gratuit », mais l'appel ne l'est pas toujours, et la ligne n'est
  joignable ni la nuit ni le dimanche (relevé des numéros d'aide, §39 89). D'où : jamais « appel
  gratuit », jamais « jour et nuit » pour le 39 89 (« gratuit, jour et nuit » ne vaut que pour le
  3114).
- **Aucune source française** ne traite d'un parcours d'accueil (SD §4).

### Les phrases communes aux deux longueurs

Une phrase n'a qu'un texte, quelle que soit la longueur ; seule sa répartition en écrans change.

| Repère | Phrase proposée | Source |
| --- | --- | --- |
| P1 | « Cette application réunit des informations et des outils pour qui veut arrêter de fumer ou fumer moins, à votre rythme. » | `A_PROPOS`, phrase 1 (fond) ; OE §4 À dire (« à votre rythme ») |
| P2 | « Elle ne donne ni dose ni avis médical, et ne remplace pas un professionnel de santé. » | OE §4 (ce qu'elle n'est pas) ; `A_PROPOS`, phrase 1 — arbitrage n° 1 |
| P3 | « Ce qui a fait ses preuves pour arrêter, ce sont les substituts nicotiniques et l'accompagnement par un professionnel. » | `A_PROPOS`, phrase 2 (fond) ; OE synthèse [1-5] ; OE « Cadre commun » [9-12] ; D1 p. 22, p. 29 — arbitrage n° 1 |
| E1 | **Aujourd'hui** — « Deux gestes toujours à portée : une envie à traverser, une cigarette à noter. Et ce qui vous est proposé pour la journée. » | sans source (description de l'app) |
| E2 | **Comprendre** — « Les substituts, des fiches et de courts dossiers pour comprendre ce qui se passe. » | sans source (description de l'app) |
| E3 | **Mes outils** — « Que faire face à une envie, selon le moment où elle arrive. » | sans source (description de l'app) |
| E4 | **Mon parcours** — « Votre objectif, votre carnet de suivi, et le chemin déjà fait. » | sans source (description de l'app) |
| D-a | « Ce que vous notez et ce que vous répondez reste sur l'appareil : rien n'est envoyé. » | `A_PROPOS`, phrase 3 (fond) ; invariant n° 1 de `CLAUDE.md` |
| D-b | « Vous pouvez tout effacer quand vous voulez, dans Mon parcours, « Mes données ». » | sans source (écran « Mes données », bloc « Tout effacer », `src/patient/espaces/MesDonnees.tsx`) |
| H0 | « Besoin d'aide ? » | sans source (intertitre) |
| H1 | « Si vous avez des idées de mort : appelez le 3114, gratuit, jour et nuit. En cas de danger immédiat : le 15 ou le 112. » | **texte existant, recopié** de `lignesAide` (numéros vérifiés, relevé du 2026-12-11) ; OE §4 [5] |
| H2 | « Pour parler de votre tabac : Tabac Info Service, 39 89. » | **texte existant, recopié** de `lignesAide` |
| H3 | « Ces numéros restent dans Mon parcours, « À propos ». » | sans source (`NUMEROS_A_PROPOS`, `aPropos.ts`) |

Les numéros de H1 et H2 sont des liens d'appel, comme dans « À propos » ; ils se recomposent si un
numéro cesse d'être vérifié (`lignesAide`). E1 nomme les deux gestes sans leurs libellés (« J'ai
une envie de fumer », « Noter une cigarette ») : la variante longue les montre en boutons dessinés
(écran 2), la courte n'a pas la place.

### Version courte — trois écrans (planche 1, variante A)

**Écran 1 sur 3 — « Bienvenue dans Sans filtre »**
- P1, P2, P3.
- *Illustration* : celle de la maquette (`p-app`), dans le style choisi sur la maquette de S5.

**Écran 2 sur 3 — « Quatre espaces »**
- E1, E2, E3, E4, chacune sous le nom de son espace, avec la pastille de couleur de l'onglet.

**Écran 3 sur 3 — « Rien ne quitte votre téléphone »**
- D-a, D-b ; puis H0, H1, H2.
- Bouton : « Commencer ».

*Densité* : l'écran 1 porte trois phrases (contre deux sur la maquette), l'écran 3 deux idées (les
données, l'aide) — c'est le revers déjà dit de la variante A. Si l'écran 1 déborde à 360 × 640, P3
passe en tête de l'écran 3, avant H0 (arbitrage n° 2).

### Version longue — cinq écrans (planche 1, variante B)

**Écran 1 sur 5 — « Bienvenue dans Sans filtre »**
- P1, P2.

**Écran 2 sur 5 — « Quand l'envie arrive »**
- Les deux gestes dessinés : « J'ai une envie de fumer », « Noter une cigarette ».
- « Sur Aujourd'hui, « J'ai une envie de fumer » ouvre Mes outils : dites ce qui se passe, l'app
  propose quoi faire. » [sans source — description de l'app : `ouvrirEnvie`, `src/patient/navigation.ts`]
- « « Noter une cigarette » la garde dans votre carnet, sans commentaire. » [sans source —
  description de l'app]

**Écran 3 sur 5 — « Comprendre, et suivre son chemin »**
- E2 (sous « Comprendre »), E4 (sous « Mon parcours »).

**Écran 4 sur 5 — « Rien ne quitte votre téléphone »**
- D-a, D-b.

**Écran 5 sur 5 — « Où trouver de l'aide »**
- P3 ; puis H1, H2, H3.
- Bouton : « Commencer ».

*Note* : E1 et E3 ne s'affichent pas en toutes lettres dans la version longue ; l'écran 2 les montre
par les gestes eux-mêmes. P3 passe sur l'écran de l'aide : la limite de l'app y est dite juste avant
les aides qui marchent.

### Si la présentation se termine sur « Où en êtes-vous ? » (planche 2, variante A)

Un écran de plus, en dernier (4 sur 4, ou 6 sur 6) : la carte de l'objectif, **avec ses textes
actuels, inchangés** (`TITRE_CARTE`, `SOUS_TITRE_CARTE`, `REPONSES`, `PLUS_TARD`,
`src/patient/objectif/textes.ts`) — aucun mot neuf. Le bouton « Commencer » quitte alors l'écran
précédent pour « Suivant ». Variante B de la planche 2 : rien à ajouter.

### Les mots d'interface (sans source)

- « Précédent », « Suivant », « Commencer » : les mots des dossiers de Comprendre.
- Revoir la présentation depuis « À propos » (planche 1 de S4, sous-question) : lien « Revoir la
  présentation » ; en haut de la présentation rouverte, « Fermer ».
- Compteur d'écran : « 1 sur 3 » (forme de la maquette).

### Ce qui ne s'affiche pas

- « Cette application va vous faire arrêter », « vous aide à arrêter », toute promesse (OE §4 ;
  `controleTextes.ts`).
- « Ne collecte aucune donnée » (formulation du rapport, OE §4 À dire) : l'app **garde** des données,
  sur le téléphone ; « rien ne quitte votre téléphone » dit le vrai.
- « Appel gratuit », « 39 89 jour et nuit » (relevé des numéros d'aide).
- Les chiffres de l'essai Stop-Tabac, des taux d'abandon, de l'efficacité des applications (OE
  chiffres : non affichables).

---

## B. « Comment débuter » (R2)

Pour chaque objectif : une phrase d'entrée, puis trois premiers pas. Chaque pas a un **titre** (ce
que montre la carte de la variante A de la planche 3, à la première personne), un **texte** d'une à
deux phrases (ce que montre l'écran de la variante B, et la carte s'il y a la place), un **écran
cible** vérifié dans le code, et sa **source**.

Le titre de la carte (variante A) et l'en-tête du parcours (variante B) : « Pour bien commencer »
[sans source — intertitre ; mot de la maquette, arbitrage n° 13].

### Ce que disent les sources, pour les trois objectifs

- **La séquence défendable** : une action principale par écran, puis l'aide, puis les situations à
  risque (OE synthèse ; §1 « Ordre proposé » ; §3 « Ordre proposé »). Aucune page française ne
  donne d'ordre ni de nombre (SD, « Ce qui manque »).
- **Le plus solide** : orienter vers les substituts et l'accompagnement (haute certitude ; OE §1
  [1-2][6][20] ; D1 p. 22, p. 29). Les autres premières actions (situations à risque, observation,
  prévenir un proche) n'ont pas de preuve isolée (OE §1).
- **Un premier pas presque sûr de réussir** : à dire ; à éviter, un objectif imposé ou chiffré par
  l'app, une série qui repart à zéro au premier écart (OE §5).
- **Défis de Mon parcours** (`L3-tenir.md` §F, `registreDefis.ts`) : plusieurs pas visent le même
  geste qu'un défi ; aucun n'en reprend les mots (tableau en fin de section, arbitrage n° 4 de la
  décision du 2026-12-13).

### B1. « Je prépare un arrêt »

**Entrée** — « Trois premiers pas pour préparer votre arrêt, à faire à votre rythme. » [sans
source — phrase de présentation ; « à votre rythme » : OE §4 À dire]

| # | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| 1 | « Choisir le jour où j'arrête » | « Un jour proche donne un repère pour se préparer. Si vous vous sentez prêt dès aujourd'hui, aujourd'hui convient aussi. » | « Mon objectif », ouvert sur « je prépare » | D1 p. 30 (B), « fixer une date d'arrêt » ; SD-G1 (programmer la date à l'avance) ; OE §1 « Choisir une date proche » [13-17] — la seconde phrase : arbitrage n° 4 |
| 2 | « Prévoir mes aides » | « Les substituts nicotiniques augmentent nettement les chances de réussir, et être accompagné aussi. Un pharmacien ou un médecin vous conseille sur le choix ; Tabac Info Service répond au 39 89. » | Comprendre, « Bien utiliser mes substituts » | OE §1 « Prévoir des substituts » [1-2, 18-19] et « Contacter une aide » [2, 6, 20] ; OE chiffres (« nettement » : affichable sous forme qualitative) ; D1 p. 22, p. 29 — arbitrage n° 11 |
| 3 | « Repérer mes moments difficiles » | « Pensez à deux ou trois moments où l'envie sera sans doute forte, et décidez à l'avance de ce que vous ferez à ce moment-là. » | Mes outils, « Mes plans “SI… ALORS…” » | OE §1 « Repérer ses situations à risque » [20-21] (composante habituelle des thérapies, sans preuve isolée) ; D1 p. 32 (repris en L4 A5) ; SD-G1 (éviter les situations à risque) |

**Cibles, vérifiées dans le code** :
1. `ouvrirMonObjectif(nav, 'prepare')` (`src/patient/navigation.ts`), le lien que le défi « date »
   a reçu en S1 (`registreDefis.ts`, `prepare-date`).
2. `ouvrirComprendre(nav, { liste: 'protocole' })` — titre affiché « Bien utiliser mes substituts »
   (`src/patient/substituts/PatientSubstituts.tsx`) ; c'est aussi la cible des défis substituts.
3. `ouvrirOutil(nav, 'outil-si-alors')` (`src/content/tabac/outils.ts`).

**Quand une date est déjà choisie** (au choix de l'objectif, ou plus tard) : le pas 1 se montre
fait — texte au §C.

**Pourquoi cet ordre** : c'est celui du rapport (date, puis aide, puis situations à risque) ;
mettre la préparation en tête risque de retarder une tentative qui aurait pu réussir (OE §1 [15-16]).
Le rapport place substituts et aide « sur le même écran » : le pas 2 les réunit. Arbitrage n° 5.

**Écartés des trois pas** :
- *Observer sa consommation une semaine* : facultatif selon le rapport, sans essai (OE §1
  [21]) ; absent de la page de Tabac Info Service lue (SD-G1). Il reste proposé comme défi dans Mon
  parcours. Arbitrage n° 6.
- *Prévenir un proche* : les interventions sur le soutien du partenaire n'ont pas montré d'effet
  (OE §1 [22-24]) ; c'est déjà un défi gardé par décision (L3 G1 n° 12).
- *Commencer les substituts avant la date* : certitude modérée, essais en services spécialisés
  (OE §1 [18-19]) ; un délai de démarrage est assimilable à une posologie (OE §1, « À éviter ») —
  jamais à l'écran.

### B2. « Je diminue »

**Entrée** — « Trois premiers pas pour fumer moins. Commencez par celui que vous vous sentez capable
de réussir. » [OE §5 À dire (« un premier pas que vous êtes presque sûr de réussir ») ; OE §2
« Choisir une méthode » [26, 32-33] (aucune façon de diminuer n'est meilleure qu'une autre)]

| # | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| 1 | « Un premier moment sans cigarette » | « Choisissez un moment où vous fumez d'habitude, le café ou la pause par exemple, et essayez de le passer sans fumer. Prenez-en un que vous êtes presque sûr de tenir. » | Mes outils, « Casser la routine » | OE §2 « Périodes sans fumer » [31, 34] ; OE §5 À dire [21][46] ; D1 p. 37 (la réduction, étape possible) |
| 2 | « Parler des substituts à un pharmacien » | « Les substituts peuvent s'utiliser pendant qu'on fume encore, et rendent un arrêt plus probable ensuite. Un pharmacien ou un médecin vous conseille sur le choix. » | Comprendre, « Bien utiliser mes substituts » | OE §2 « Substituts pendant la diminution » [26, 31] et puce [29] ; D1 p. 37 (B) (réduction de préférence avec substituts) ; texte validé de L3 (`SUBSTITUTS_EN_FUMANT`, « Fumer avec un patch n'est pas dangereux ») — arbitrage n° 7 |
| 3 | « Un lieu sans tabac » | « Faire de votre maison ou de votre voiture un lieu où l'on ne fume plus. Cela protège aussi vos proches de la fumée. » | Mes outils, « Faire place nette » | OE §2 « Espaces sans tabac » [2, 21] ; Tabac Info Service, « Je protège mon entourage » (page M3 de `comprendre-enrichi.md` §1a, lue par S2, sujet seulement) ; L4 D4 (« votre entourage n'est plus exposé », validé) — la seconde phrase : arbitrage n° 8 |

**Cibles, vérifiées dans le code** :
1. `ouvrirOutil(nav, 'outil-routine')` (`outils.ts`, titre « Casser la routine » ; son principe parle
   du café, du repas, de la pause).
2. `ouvrirComprendre(nav, { liste: 'protocole' })`.
3. `ouvrirOutil(nav, 'outil-place-nette')` (titre « Faire place nette » ; sa proposition parle de la
   maison et de la voiture).

**Ce que l'on peut honnêtement dire de la diminution**, et qui n'est pas dans les pas : diminuer peut
être un chemin vers l'arrêt, surtout avec des substituts ; seule, sans aide, son effet sur l'arrêt
est incertain (OE §2, « Formulation honnête »). Mon parcours le dit déjà, en bloc replié (« Ce que
montre la recherche », `RECHERCHE_DIMINUE`, validé en L3) : le parcours ne le répète pas.
**Transposition** : la diminution avec substituts a été évaluée avec un contact humain (OE
« Transpositions » [29]) ; la recommandation VA/DoD 2026 voit plus de tentatives, sans effet démontré
sur l'abstinence (OE §2 [30]) — d'où « rendent un arrêt plus probable », jamais « vous feront
arrêter ».

**Écartés** : *« Diminuer, c'est déjà la moitié du chemin »* (OE §2, à éviter) ; *une méthode
présentée comme la meilleure* (OE §2) ; *tout quota chiffré* (L3 §F, `controleTextes.ts`) ; *noter
ses cigarettes* (arbitrage n° 9).

### B3. « J'ai arrêté »

**Entrée** — « Trois repères pour tenir, surtout dans les premières semaines. » [OE §3 [13, 21]
(les premiers jours et le premier mois sont les plus exposés) ; L4 F1 (« Les premiers jours et les
premières semaines sont les plus difficiles », validé)]

| # | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| 1 | « Savoir ce qui est normal au début » | « Nervosité, tristesse, sommeil perturbé, faim, mal à se concentrer : ce sont des signes fréquents du manque. Ils sont le plus forts les premiers jours, puis diminuent nettement au fil des semaines. » | Comprendre, dossier « Pourquoi c'est si dur » | OE §3 « Calendrier du manque » [13, 21] et « Informer sur les symptômes » [2, 36] ; D1 p. 31 ; L4 A3 et A4 (liste des signes sans la fatigue, durée sans compte à rebours, validés) — arbitrage n° 10 |
| 2 | « Garder mes substituts assez longtemps » | « Si vous utilisez des substituts, ne les arrêtez pas trop tôt : un pharmacien ou un médecin vous dit combien de temps les garder. Si le manque est fort sans substitut, il n'est pas trop tard pour en parler à l'un d'eux. » | Comprendre, « Bien utiliser mes substituts », section « Dans le temps » | OE §3 « Substituts » [21, 24] (poursuite recommandée, durée non affichable) ; L4 A3 (« il existe des aides contre eux : un pharmacien ou un médecin peut vous conseiller », validé) |
| 3 | « Savoir quoi faire si je fume une cigarette » | « Mieux vaut éviter même une seule cigarette. Si elle arrive, ce n'est pas la fin : on repart tout de suite, et les jours tenus restent. » | Mes outils, « Si j'ai un écart — le plan de secours » | OE §3 « Écart » [20-21, 37] ; L4 F2 et F3 (« Un écart n'efface pas le chemin fait », « on peut repartir tout de suite », validés) ; Tabac Info Service F59 (relevé L4) — la première phrase : arbitrage n° 12 |

**Cibles, vérifiées dans le code** :
1. `ouvrirDossier(nav, 'pourquoi-si-dur')` (`src/content/tabac/dossiers/pourquoi-si-dur.ts`) : le
   dossier s'ouvre à son premier écran ; les signes du manque sont aux écrans A3 et A4.
2. `ouvrirComprendre(nav, { section: 'dans-le-temps' })` (`SECTIONS_PROTOCOLE`,
   `src/content/tabac/modulation.ts` ; `CibleComprendre` accepte une section seule).
3. `ouvrirOutil(nav, 'outil-faux-pas')` (`outils.ts`).

**Pourquoi cet ordre** : celui du rapport — ce qui est normal, puis l'éventuel substitut, puis la
conduite en cas d'écart ; « un seul affiché à la fois » (OE §3, « Ordre proposé »).

**Pour une personne arrêtée depuis longtemps** : l'entrée dit « surtout dans les premières
semaines » sans supposer qu'elle y est ; les trois pas restent vrais plus tard (le manque a pu
passer, les envies peuvent revenir, L4 A4).

**Écartés** : *« Après trois jours, c'est gagné »* ; *une durée du manque en jours ou semaines*
(OE §3, à éviter ; L4 §A, « Ce qui ne s'affiche pas ») ; *un module de « prévention de la
rechute »* — sans bénéfice démontré chez qui a arrêté avec aide (OE §3 [23, 38-39]) : des messages
brefs plutôt qu'une formation.

### Les pas face aux défis : aucun libellé recopié

| Pas | Défi qui vise le même geste | Libellé du défi (`registreDefis.ts`) |
| --- | --- | --- |
| B1-1 « Choisir le jour où j'arrête » | `prepare-date` | « Choisir ma date d'arrêt. » |
| B1-2 « Prévoir mes aides » | `prepare-substituts` | « En parler à un pharmacien ou un médecin, et les avoir chez moi avant la date. » |
| B1-3 « Repérer mes moments difficiles » | `prepare-si-alors` | « Écrire trois plans « si… alors… » pour mes moments difficiles. » |
| B2-1 « Un premier moment sans cigarette » | `diminue-moment` | « Choisir un moment où je fume d'habitude, et le passer sans cigarette. » |
| B2-2 « Parler des substituts à un pharmacien » | `diminue-substitut` | « Remplacer une cigarette par un substitut, après en avoir parlé à un pharmacien. » |
| B2-3 « Un lieu sans tabac » | `diminue-domicile`, `diminue-voiture` | « Ne plus fumer à l'intérieur de chez moi. » / « Ne plus fumer dans la voiture. » |
| B3-1 · B3-2 · B3-3 | aucun | — |

Les « moments difficiles » de B1-3 reprennent deux mots du défi ; ce sont aussi ceux de l'app
(`outils.ts`, « Mes plans si… alors… »). À changer si tu veux un écart plus net (correction de texte,
§E point 1). Les textes ne reprennent aucune phrase des défis.

---

## C. Ce que l'app dit quand on revient

Le parcours revient à chaque choix d'objectif (décision du 2026-12-13, R2) et se retrouve dans Mon
parcours (planche 3 de S4, sous-question « premiers pas et défi »).

| Où | Texte proposé | Source |
| --- | --- | --- |
| Mon parcours, la ligne qui rouvre les pas | « Mes premiers pas » | sans source (libellé ; mot de la maquette) |
| La carte d'Aujourd'hui (variante A), le lien qui la range | « Ranger dans Mon parcours » | sans source (libellé ; mot de la maquette) |
| Juste après « Ranger » | « C'est rangé : vos premiers pas restent dans Mon parcours. » | sans source (accusé) |
| Le parcours plein écran (variante B) : le dernier bouton, et celui du haut | « Terminer » ; « Fermer » | sans source (mots de la maquette) |
| B1-1, **date déjà choisie** : le titre du pas | « Mon jour d'arrêt est choisi » | sans source (constat de l'app : `datePrevue` renseignée) |
| B1-1, date déjà choisie : le texte du pas | « Le 20 décembre. Vous pouvez le déplacer quand vous voulez, dans Mon objectif. » (la date en toutes lettres, `dateEnLettres`) | sans source ; reprend le fond de `PHRASE_SOUS_DATE` (« Elle se change quand vous voulez », validé en L3) |
| Un pas déjà ouvert, **si tu retiens la coche** (planche 3, dernière sous-question, variante 2) | la mention « Déjà ouvert », sous le titre | sans source — jamais « fait » : ouvrir un pas n'est pas le faire (revers dit sur la maquette) ; arbitrage n° 3 |
| Les trois pas ouverts, si tu retiens la coche | « Vous avez vu vos trois premiers pas. Les défis de Mon parcours prennent la suite, un à la fois. » | sans source (renvoi vers les défis, L3 §F) |
| Au retour sur un objectif déjà choisi une fois | la même carte, avec les mêmes trois pas ; aucune phrase de plus | — |

**Ce que l'app sait d'un pas « fait »** : seulement la date d'arrêt (B1-1), qu'elle lit dans
l'objectif. Pour tous les autres pas, l'app ne sait pas si la personne a agi ; elle ne félicite pas,
ne compte pas de points (seul « Je l'ai fait » d'un défi compte, `registreDefis.ts`), et ne dit
jamais « fait » à la place de la personne (OE §5 : pas de série, pas d'objectif imposé).

**« Plus tard »** sur la question de l'objectif : aucun premier pas (il n'y a pas d'objectif) ; ils
viennent au choix, quel qu'en soit le moment.

---

## D. Arbitrages

Chaque point : les options, ma recommandation, **et son revers**. Aucun ne se tranche ici (fiche S6,
« Si bloqué ») ; tant qu'un point n'est pas tranché, S14 attend.

1. **Ce que l'app n'est pas** (P2, P3).
   - (a) Deux phrases : P2 (ni dose ni avis médical, ne remplace pas un professionnel) et P3 (ce qui
     a fait ses preuves).
   - (b) P2 seule ; la limite d'efficacité reste dans « À propos ».
   - (c) Les trois phrases d'« À propos », mot pour mot.
   **Recommandation : (a).** P3 change la limite en orientation : c'est le point le plus solide du
   rapport (orienter vers les aides efficaces, OE synthèse), et l'essai Stop-Tabac montre qu'une app
   peut au moins y conduire. **Revers** : l'écran 1 de la version courte porte trois phrases ; une
   personne qui ouvre l'app pour la première fois lit d'abord ce qui a fait ses preuves.
   **Remarque nocebo (Thibault, 2026-12-13)** : la phrase « Elle n'a pas été évaluée dans un essai »
   est retirée de P3, parce qu'elle peut produire l'effet nocebo ; P3 ne garde que la phrase sur les
   substituts et l'accompagnement. (b) est plus léger mais ne dit la limite qu'à qui ouvre « À propos » ; (c)
   recopie un texte encore « à revalider », plus long (sa phrase 2 fait deux lignes de plus).
2. **Place de P3 dans la version courte.**
   - (a) Écran 1, avec P1 et P2.
   - (b) Écran 3, avant « Besoin d'aide ? ».
   **Recommandation : (a)**, tout ce que l'app est et n'est pas au même endroit. **Revers** : l'écran
   1 risque de déborder à 360 × 640 (à mesurer sur la forme choisie) ; (b) le soulage, mais charge
   l'écran 3, qui porte déjà les données et l'aide.
3. **Ce qui marque un pas.**
   - (a) Rien, sauf la date d'arrêt (B1-1), que l'app connaît.
   - (b) En plus, « Déjà ouvert » sur un pas ouvert.
   **Recommandation : (a)**, cohérente avec la recommandation de la maquette (la carte part quand la
   personne la range). **Revers** : la personne ne voit pas ce qu'elle a déjà regardé ; avec trois
   pas, c'est peu de chose. (b) se lit vite, au prix d'une marque qui ne prouve rien et d'une donnée
   de plus sur le téléphone. Lié à la dernière sous-question de la planche 3 : les deux réponses
   doivent aller ensemble.
4. **« Aujourd'hui convient aussi »** (B1-1, seconde phrase).
   - (a) La garder.
   - (b) La retirer : « Un jour proche donne un repère pour se préparer. »
   **Recommandation : (a).** Les tentatives non planifiées réussissent au moins aussi bien
   (observationnel, OE §1 [15-17]) ; la phrase n'empêche personne de choisir plus loin. **Revers** :
   Tabac Info Service conseille de programmer la date à l'avance (SD-G1) et la HAS de « fixer une
   date » (D1 p. 30) : aucune des deux ne parle du jour même, et la phrase s'écarte de leur ton — or
   les sources françaises priment. Elle ne les contredit pas (aujourd'hui est une date), mais elle
   met l'accent ailleurs qu'elles.
5. **Ordre des pas de « je prépare ».**
   - (a) Date, aides, moments difficiles (ordre du rapport), numérotés.
   - (b) Date, moments difficiles, aides.
   - (c) Sans numéros : trois pas, dans l'ordre que la personne veut.
   **Recommandation : (a)**, l'ordre du seul document qui en propose un (OE §1). **Revers** : aucune
   source française ne le donne ; les numéros suggèrent une marche à suivre, quand l'entrée dit « à
   votre rythme ». (c) est plus libre, au prix d'une carte qui ne dit plus par où commencer.
6. **« Observer sa consommation une semaine »** pour « je prépare ».
   - (a) Hors des trois pas ; reste un défi de Mon parcours.
   - (b) À la place du pas 3 (moments difficiles), vers « Une semaine d'observation ».
   - (c) En quatrième pas, marqué « si vous voulez ».
   **Recommandation : (a).** Le rapport le dit facultatif et sans essai (OE §1 [21]) ; la page de
   Tabac Info Service lue ne le cite pas (SD-G1) ; trois pas au plus. **Revers** : la maquette l'avait
   en pas 2 ; l'outil existe et son texte dit « la première étape recommandée » (`outils.ts`,
   `outil-journal`, texte de consultation) — le parcours dira moins que l'outil. (b) garde un pas
   concret et outillé, mais remplace le pas qui prépare la réponse aux moments difficiles ; (c) passe
   la limite de trois.
7. **Les substituts dès les premiers pas de « je diminue »** (B2-2).
   - (a) En pas 2, comme écrit.
   - (b) En pas 1.
   - (c) Hors des pas : Mon parcours les dit déjà (« Les substituts pendant qu'on fume encore »,
     bloc ouvert, validé en L3).
   **Recommandation : (a).** C'est l'aide qui a un effet démontré quand on diminue (OE §2 [29] ;
   D1 p. 37 (B)), et le rapport place « l'aide » après une action principale. **Revers** : la preuve
   vient d'essais encadrés (transposition, OE [29]) et la recommandation VA/DoD 2026 est plus réservée
   (OE §2 [30]) ; pour qui veut seulement fumer moins, parler de substituts dès le début peut sembler
   pousser vers un médicament. (b) le met en tête, au prix d'un premier pas qui n'est pas « presque
   sûr de réussir » ; (c) l'enlève du parcours, au prix du pas le mieux étayé.
8. **« Cela protège aussi vos proches de la fumée »** (B2-3, seconde phrase).
   - (a) La garder.
   - (b) La retirer : « Faire de votre maison ou de votre voiture un lieu où l'on ne fume plus. »
   **Recommandation : (a)** : c'est la raison que donne le rapport (OE §2 [2, 21]), Tabac Info
   Service a une page entière sur le sujet (M3, lue par S2), et le dossier 3 le dit déjà (L4 D4).
   **Revers** : en L3, le défi « domicile » a été écrit sans cette raison, parce qu'elle s'approche
   d'un bénéfice de santé (pour les autres) et que sa source n'était pas française (L3 §F) ; la page
   M3 n'a été lue que pour son sujet, aucune de ses phrases n'est relevée. (b) reste au plus près du
   défi déjà relu.
9. **« Noter mes cigarettes »** pour « je diminue » (pas de la maquette, retiré ici).
   - (a) Hors des pas (comme écrit).
   - (b) À la place de B2-3, vers « Noter une cigarette ».
   **Recommandation : (a).** Le rapport ne le cite pas pour qui diminue ; il en parle pour qui prépare,
   sans essai (OE §1 [21]). **Revers** : sans notes, Mon parcours de « je diminue » n'a pas de chiffre
   de la semaine à montrer (`repereDiminue`) ; le carnet est ce qui rend la baisse visible. (b) le
   rendrait, au prix du pas « lieu sans tabac » et d'une source transposée de la préparation.
10. **Cible du premier pas de « j'ai arrêté »** (B3-1).
    - (a) Le dossier « Pourquoi c'est si dur ».
    - (b) L'outil « Laisser passer la vague — les 4D ».
    **Recommandation : (a)** : le pas dit ce qui est normal, et le dossier l'explique (écrans A3, A4).
    **Revers** : le dossier s'ouvre à son premier écran (A1, « pas une question de volonté ») ; les
    signes du manque sont deux écrans plus loin. (b) donne un geste tout de suite, au prix d'un pas
    qui ne mène pas à ce qu'il annonce ; l'outil est de toute façon à un appui (« J'ai une envie de
    fumer »).
11. **Le 39 89 dans le pas 2 de « je prépare »** (B1-2).
    - (a) Le garder (« Tabac Info Service répond au 39 89 »).
    - (b) Le retirer : la phrase de renvoi (`RENVOI_ARRET`), dite juste au-dessus au moment du choix,
      le donne déjà.
    **Recommandation : (a).** La phrase de renvoi ne s'affiche qu'une fois, au choix (`ConfirmationObjectif`) ;
    la carte, elle, reste, et le plein écran (variante B) ne montre pas la phrase de renvoi.
    **Revers** : à l'instant du choix, le 39 89 se lit deux fois en quelques lignes.
12. **« Mieux vaut éviter même une seule cigarette »** (B3-3, première phrase).
    - (a) La garder.
    - (b) La retirer : « Si une cigarette arrive, ce n'est pas la fin : on repart tout de suite, et les
      jours tenus restent. »
    **Recommandation : (a).** C'est le conseil standard (OE §3 [20-21]), et le dossier 4 le dit à sa
    façon (L4 F2, « le but reste de ne plus fumer du tout »). **Revers** : posée en premier, la phrase
    peut faire culpabiliser qui vient justement de fumer ; le rapport n'a aucune étude sur la
    culpabilité induite par une app (OE §5). (b) garde le message sans la consigne.
13. **Le titre de la carte et du parcours.**
    - (a) « Pour bien commencer ».
    - (b) « Comment débuter ».
    - (c) « Mes premiers pas » partout (Aujourd'hui et Mon parcours).
    **Recommandation : (a)** sur Aujourd'hui, « Mes premiers pas » dans Mon parcours. **Revers** :
    deux noms pour la même liste ; (c) n'en garde qu'un, au prix d'un titre moins accueillant au
    moment du choix.

---

## E. À rendre à cet arrêt

Tout ce que l'arrêt de la vague 2 attend de toi, pour que rien ne se perde. S7 intègre ces réponses ;
S8 attend les points 4 ; S11 et S12 attendent le point 5.

1. **Tes réponses aux treize arbitrages du §D**, et tes **corrections de texte** sur les §A à §C
   (exactitude, ton) — une réponse par numéro suffit (« 1a, 2a, … »).
2. **Le texte copié depuis la maquette de S4** (bouton « Copier mes choix ») :
   https://claude.ai/artifact/BfnqbpGnpzwAH2ei7bdHiW — lien aussi dans `docs/patient/BRIEF.md`
   (« Maquette du plan P12 »). Sept planches : présentation, enchaînement vers l'objectif, premiers
   pas, Mon parcours allégé, « Noter une cigarette », le carnet, les favoris. Tes réponses aux
   planches 1 à 3 décident quelle version du §A et quelle forme du §B S14 code.
3. **Le texte copié depuis la maquette de S5** : https://claude.ai/artifact/FcVnqv3QDjvn4we27JMKv2
   (lien dans le bilan de `plans/P12/S5.md`) — **dont la liste des animations à reprendre** (case « à
   reprendre », défaut, remarque) et le style des illustrations (images ou aplats SVG).
4. **Les sujets retenus pour Comprendre**, de zéro à trois, parmi ceux de
   `docs/patient/comprendre-enrichi.md` §4 (la prise de poids à l'arrêt, la vapoteuse pour arrêter de
   fumer, les méthodes dites alternatives ; un quatrième en réserve), **et le nombre de requêtes
   OpenEvidence que tu accordes** pour eux (S8 les pose, une à la fois, dans cette limite).
5. **Si tu choisis le style « images » pour les fiches** : les **treize images** (les sept fiches du
   compagnon, les six sections de « Bien utiliser mes substituts »), **déposées dans
   `public/illustrations/tabac/`** avant de relancer — sinon S11 et S12 dessinent en SVG, et le disent.

---

## F. Crible des textes, fait à la main

Chaque phrase proposée aux §A, §B et §C a été relue contre les règles du §0 :

- **`controleTextes.ts`** : aucune valeur en mg, aucun « % » ni « pour cent », aucun « RR », aucune
  marque, aucun « par jour » après « cigarettes », aucun « plafond », aucune « dose de départ / cible /
  maximale » (P2 dit « ni dose », sans qualificatif) ; aucune tournure « votre / vos » suivie de
  envie, cigarette, dose, patch, traitement, signes, symptômes, sommeil, manque, niveau (« vos
  proches », « votre carnet », « votre objectif », « votre tabac » — ce dernier, texte existant de
  `lignesAide` — ne sont pas dans la liste) ; ni « vous aide à arrêter », ni « cette application
  vous aide », ni « supprime l'envie ».
- **Le mot « traitement »** : absent.
- **Une durée d'envie** : absente. Le manque (B3-1) se dit sans durée chiffrée, dans les mots validés
  de L4 A4.
- **Interdits de L3** : ni « bravo », « rechute », « échec », « d'affilée » ; dans B1 et B2, ni
  « risque », « santé », « poumon », « cœur » (B1-3 dit « moments difficiles », pas « situations à
  risque »). **Une exception, signalée** : P2 dit « professionnel de santé », comme « À propos » ; la
  présentation n'est propre à aucun objectif.
- **Rien qui suppose un soignant à côté** : chaque renvoi dit « un pharmacien ou un médecin », « un
  professionnel », jamais « votre soignant ».
- **Aucune promesse** : « augmentent nettement les chances » (B1-2) et « rendent un arrêt plus
  probable » (B2-2) disent un effet de groupe, affichable sous forme qualitative (OE chiffres) ;
  rien ne dit ce qui arrivera à la personne.

## Chiffres non affichables (pour mémoire)

Tous ceux du rapport OE : taux d'abandon des applications, efficacité des applications, l'essai
Stop-Tabac (38 contre 30, 64 de dépistages positifs), « +50 à 60 » des substituts, les risques
relatifs de la diminution, 22 contre 15,5 de l'essai de référence, « 95 de rechute après un écart »,
« 3 à 5 de réussite sans aide », toute durée de substitut ou équivalence en nicotine (OE chiffres).
Santé.fr « deux fois plus de chances » et Tabac Info Service « 70 » avec un professionnel : deux
chiffres qui ne se recoupent pas, sans définition (SD-G3 ; `comprendre-enrichi.md`, A7) — aucun
n'est affiché.

## Ce qui reste à chercher (aucune requête posée : chaque point attend ton accord)

1. **Le guide PDF de Tabac Info Service « J'arrête de fumer »** : à ouvrir au navigateur ; il pourrait
   donner un ordre des premières étapes, et le « journal du fumeur » (arbitrage n° 6).
2. **Les pages SD-G1 à SD-G3** : à relire au navigateur avant toute reprise mot pour mot.
3. **La page « Je protège mon entourage »** (TIS, M3) : relever la phrase qui soutiendrait B2-3, si
   l'arbitrage n° 8 garde la seconde phrase.
4. **Société francophone de tabacologie** : site non ouvert ; sa position sur les premières actions
   reste inconnue.
