# Premier lancement — doc d'autorité : la présentation de l'app, et « comment débuter » selon l'objectif

> **Statut : validé (G1, 2026-12-13)** (arrêt de la vague 2 du plan P12). Les treize arbitrages sont
> tranchés — toutes les recommandations retenues (`docs/patient/arbitrages-tranches-p12.md`) — et la
> forme est choisie sur la maquette (`docs/patient/choix-maquettes-p12.md`) : réponses au §D
> (« Décisions tranchées »), reportées dans les sections ; forme codable au §G (« Forme arrêtée »).
> Seule la présentation en cinq écrans reste ; la version en trois écrans et les variantes non
> retenues sont retirées. Ce qui reste ouvert est juste en dessous (« En attente »), avec la session
> qu'il bloque. Une phrase marquée **« à revalider »** a été réécrite en S7 à la demande de la
> relecture, dans les limites de sa source : elle repasse sous tes yeux avant d'être codée. S14
> recopie ces mots, il n'en écrit aucun.
>
> Rédigé le 2026-12-13 (plan P12, session S6) ; réponses G1 et choix de maquette intégrés le même
> jour (P12/S7). Étape 4 du circuit `recherche-preuve-etp` : la preuve est déposée (P12/S3), ce doc
> la cite sans la retoucher.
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
> destinée à l'app est du **texte validé** (G1 du 2026-12-13) : elle se recopie mot pour mot, sauf
> mention **« à revalider »** (réécrite en S7, voir le statut).
>
> Ce doc décide **les mots, écran par écran**. La forme (cartes ou plein écran, boutons, place des
> blocs) est choisie sur la maquette de S4 (https://claude.ai/artifact/BfnqbpGnpzwAH2ei7bdHiW) le
> 2026-12-13 : §G.

## En attente

Ce que l'arrêt de la vague 2 n'a pas tranché, ou ce que la forme choisie ne loge pas. Rien de ceci ne
se tranche par défaut ; chaque point dit ce qu'il bloque.

1. **Où s'affichent l'entrée et le texte des pas, sur la carte d'Aujourd'hui** (§B, forme A de la
   planche 3). La carte dessinée et choisie ne montre que le titre « Pour bien commencer », le
   **titre** de chaque pas et le nom de son écran cible ; ni la phrase d'entrée de l'objectif, ni le
   **texte** des pas (une à deux phrases chacun). Ces textes ont été écrits « pour l'écran de la
   variante B, et la carte s'il y a la place » ; la variante B n'est pas retenue, et quatre des
   arbitrages tranchés portent justement sur ces textes (n° 4, 8, 11, 12). Sans réponse, ils ne
   s'afficheraient nulle part. Le texte n'est pas raccourci ici. Issues possibles, à trancher :
   - (i) l'entrée sous le titre de la carte, et le texte de chaque pas sous son titre, toujours
     visibles — la carte s'allonge (la maquette mesurait déjà, juste après le choix, deux pas sur
     trois dans le premier écran) ;
   - (ii) l'entrée sous le titre de la carte ; le texte d'un pas s'ouvre sous son titre au toucher,
     avec dessous le lien vers l'écran cible ;
   - (iii) une autre forme, à dessiner.

   **Bloque S14** (« comment débuter »). Ne bloque pas la présentation.
2. **Le dernier écran de la présentation rouverte depuis « À propos »** (§A, §G). Rouverte, elle porte
   « Fermer » en haut (maquette, planche 1, « ce n'est plus la première fois ») ; l'écran « Où en
   êtes-vous ? » n'y est pas, par lecture de la planche 2, qui demande où la question est posée « la
   première fois » — lecture à confirmer avec le point suivant. Le bouton en bas de l'écran 5, dans ce
   cas, n'est dessiné nulle part. Issues : (i) « Fermer » aussi en bas de l'écran 5 ; (ii)
   « Terminer » ; (iii) rouverte, la présentation garde l'écran de l'objectif. **Bloque S14 sur ce
   seul point.**
3. ~~**« Idées noires » ailleurs que dans la présentation**~~ — **tranché le 2026-12-18**
   (`docs/decisions/2026-12-18-app-patient-corrections-revue.md`, point 4) : « Si vous avez des idées
   noires » **partout** — présentation, « Le point du jour », « À propos », craintes (une seule
   phrase, celle de `lignesAide`, P18/S1). Le point clinique reste noté : le 3114 est le numéro
   national de prévention du suicide ; « idées noires » est plus large et plus flou qu'« idées de
   mort » (relevé des numéros d'aide du 2026-12-11) — à confirmer en clinicien.

## En trois lignes

- **La présentation** a cinq écrans, puis l'écran « Où en êtes-vous ? » (§A) : ce qu'est l'app et ce
  qui a fait ses preuves, les deux gestes, Comprendre et Mon parcours, « rien ne quitte votre
  téléphone », les numéros d'aide. Aucune promesse de résultat.
- **« Comment débuter »** donne, pour chaque objectif, une phrase d'entrée et trois premiers pas, chacun
  menant à un écran qui existe déjà et portant sa source, sur une carte d'Aujourd'hui. Les textes sont
  neufs : aucun libellé de défi n'est recopié.
- **Les treize arbitrages** sont tranchés (§D), la forme est arrêtée (§G) ; trois points restent en
  attente (ci-dessus).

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
espaces, une phrase chacun ; « rien ne quitte votre téléphone » ; où trouver de l'aide. **Longueur
retenue : cinq écrans** (planche 1 de S4, variante B, choix du 2026-12-13), suivis de l'écran « Où en
êtes-vous ? » (planche 2, A). La version en trois écrans est retirée.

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

### Les phrases de la présentation

| Repère | Phrase validée | Source |
| --- | --- | --- |
| P1 | « Cette application réunit des informations et des outils pour qui veut arrêter de fumer ou fumer moins, à votre rythme. » | `A_PROPOS`, phrase 1 (fond) ; OE §4 À dire (« à votre rythme ») |
| P2 | « Elle ne donne ni dose ni avis médical, et ne remplace pas un professionnel de santé. » | OE §4 (ce qu'elle n'est pas) ; `A_PROPOS`, phrase 1 — tranché n° 1 (a) |
| P3 | « Ce qui a fait ses preuves pour arrêter, ce sont les substituts nicotiniques et l'accompagnement par un professionnel. » | `A_PROPOS`, phrase 2 (fond) ; OE synthèse [1-5] ; OE « Cadre commun » [9-12] ; D1 p. 22, p. 29 — tranché n° 1 (a), réduite par la remarque nocebo |
| E2 | **Comprendre** — « Les substituts, des fiches et de courts dossiers pour comprendre ce qui se passe. » | sans source (description de l'app) |
| E4 | **Mon parcours** — « Votre objectif, votre carnet, et le chemin déjà fait. » | sans source (description de l'app) — *« carnet de suivi » → « carnet » le 2026-12-18 (P18/S8) : le carnet ne porte qu'un nom, « Mon carnet »* |
| D-a | « Ce que vous notez et ce que vous répondez reste sur l'appareil : rien n'est envoyé. » | `A_PROPOS`, phrase 3 (fond) ; invariant n° 1 de `CLAUDE.md` |
| D-b | « Vous pouvez tout effacer quand vous voulez : dans Mon parcours, touchez la roue, puis « Mes données ». » | sans source (écran « Mes données », bloc « Tout effacer », `src/patient/espaces/MesDonnees.tsx`, derrière la roue de Mon parcours) — *récrite le 2026-12-18* (décision P18, point 1) |
| H1 | « Si vous avez des idées noires : appelez le 3114, gratuit, jour et nuit. En cas de danger immédiat : le 15 ou le 112. » **à revalider** | texte de `lignesAide` (numéros vérifiés, relevé du 2026-12-11 ; OE §4 [5]), un mot changé par la remarque de la planche 1 (« remplacer « idées de mort » par « idées noires » », Thibault, 2026-12-13) ; partout dans l'app depuis le 2026-12-18 (En attente, n° 3, tranché) — point clinique : même endroit |
| H2 | « Pour parler de votre tabac : Tabac Info Service, 39 89. » | **texte existant, recopié** de `lignesAide` |
| H3 | « Ces numéros restent dans Mon parcours, « À propos ». » | sans source (`NUMEROS_A_PROPOS`, `aPropos.ts`) |

Les numéros de H1 et H2 sont des liens d'appel, comme dans « À propos » ; ils se recomposent si un
numéro cesse d'être vérifié (`lignesAide`). E1 (Aujourd'hui) et E3 (Mes outils), écrits pour la
version courte, sont retirés avec elle : l'écran 2 montre ces deux espaces par les gestes eux-mêmes.
H0 (« Besoin d'aide ? ») l'est aussi : l'écran 5 a son titre.

### Les cinq écrans (planche 1, variante B), puis l'écran 6

**Écran 1 sur 6 — « Bienvenue »**
- *Titre changé le 2026-12-14* (choix de Thibault, planche « logo et nom » en version 4) : « Bienvenue »
  remplace « Bienvenue dans Sans filtre » ; l'app s'appelle désormais « En chemin »
  (`docs/decisions/2026-12-14-app-patient-regarder-logo-nom.md`).
- P1, P2.
- *Illustration* : celle de la maquette (`p-app`), dans le style des illustrations retenu sur la
  maquette de S5 (aplats doux).

**Écran 2 sur 6 — « Quand l'envie arrive »**
- Les deux gestes dessinés : « Envie » (la case centrale de la barre du bas, `LIBELLE_ENVIE`), « Noter
  une cigarette ».
- « Au centre de la barre du bas, « Envie » lance tout de suite un exercice. « Autre chose ? » en propose d'autres, ou vous laisse dire ce qui se passe. »
  [sans source — description de l'app : `ouvrirEnvie`, `src/patient/navigation.ts` ; *récrite le
  2026-12-18*, décision P18, point 1 : l'ancienne phrase décrivait « J'ai une envie de fumer » sur
  Aujourd'hui, qui ouvrait Mes outils — le geste a rejoint la barre du bas en P16]
- « « Noter une cigarette » la garde dans votre carnet, sans commentaire. » [sans source —
  description de l'app]

**Écran 3 sur 6 — « Comprendre, et suivre son chemin »**
- E2 (sous « Comprendre »), E4 (sous « Mon parcours »).

**Écran 4 sur 6 — « Rien ne quitte votre téléphone »**
- D-a, D-b.

**Écran 5 sur 6 — « Où trouver de l'aide »**
- P3 ; puis H1, H2, H3.
- Bouton : « Suivant » (l'écran « Où en êtes-vous ? » suit, ci-dessous).

*Note* : P3 est sur l'écran de l'aide : la limite de l'app y est dite juste avant les aides qui
marchent. L'arbitrage n° 2 (P3 à l'écran 1) visait la version courte, retirée : il est sans objet
(§D).

### Le dernier écran : « Où en êtes-vous ? » (planche 2, variante A)

Un écran de plus, en dernier (**6 sur 6**) : la carte de l'objectif, **avec ses textes actuels,
inchangés** (`TITRE_CARTE`, `SOUS_TITRE_CARTE`, `REPONSES`, `PLUS_TARD`,
`src/patient/objectif/textes.ts`) — aucun mot neuf. « Plus tard » y est la sortie de la
présentation ; un choix d'objectif ouvre sur place sa question de suite (la date, le chiffre du
moment), comme la carte d'aujourd'hui (planche 2, A).

*Depuis le 2026-12-18* (P18/S1, décision du jour, point 1) : **quatre** réponses, « Je n'y suis pas
encore » / « Je me pose des questions sur mon tabac, sans avoir décidé. » **en premier** — elle n'a
pas de question de suite (ni date, ni chiffre : un appui suffit ; ses pas et sa carte des quatorze
jours : §B4) ; « Plus tard » devient un lien discret, ici comme sur la carte d'Aujourd'hui.

### Les mots d'interface (sans source)

- « Précédent », « Suivant » : les mots des dossiers de Comprendre.
- Revoir la présentation depuis « À propos » (planche 1, sous-question, « oui ») : lien « Revoir la
  présentation » en bas d'« À propos » ; en haut de la présentation rouverte, « Fermer ». Son
  dernier bouton : En attente, n° 2.
- Compteur d'écran : « 1 sur 6 » (forme de la maquette ; rouverte : En attente, n° 2).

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

Pour chaque objectif : une phrase d'entrée, puis trois premiers pas, sur une **carte d'Aujourd'hui**
(planche 3, variante A, retenue ; le parcours plein écran de la variante B est retiré). Chaque pas a
un **titre** (ce que montre la carte, à la première personne), un **texte** d'une à deux phrases, un
**écran cible** vérifié dans le code, et sa **source**. Où l'entrée et le texte s'affichent sur la
carte : **En attente, n° 1** (bloque S14).

Le titre de la carte, sur Aujourd'hui : « Pour bien commencer » ; la ligne qui la rouvre, dans Mon
parcours : « Mes premiers pas » [sans source — intertitres ; mots de la maquette, tranché n° 13 (a)].

**Ajouté le 2026-12-15, G1 P17** — deux pas de plus, **après les trois pas validés** : « Écrire mes
raisons » (4e, les trois objectifs) et « Répondre à ce qui m'inquiète » (5e, « je prépare » et « je
diminue » seulement) ; les trois phrases d'entrée ne disent plus de nombre (« Quelques… »). Textes
recopiés mot pour mot de `docs/patient/motivations-guidees.md` §F (validés en G1 le 2026-12-15) ; rang
et entrée sans nombre choisis sur la maquette `design/maquettes/motivations-craintes.html`, planche 4
(`docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`, « Choix de maquette »).
Le crible mot pour mot est celui de `motivations-guidees.md` §F5. Les trois premiers pas gardent leur
ordre et leurs textes.

**Ajouté le 2026-12-18, P18** — la 4e réponse, « Je n'y suis pas encore », a ses trois pas à elle,
sous son propre titre (« Pour commencer à y voir clair »), sans phrase d'entrée : §B4.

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

**Entrée** — « Quelques premiers pas pour préparer votre arrêt, à faire à votre rythme. » [sans
source — phrase de présentation ; « à votre rythme » : OE §4 À dire] — *ajouté le 2026-12-15, G1 P17*
(`motivations-guidees.md` §F3, arbitrage 9 (a)) ; remplace « Trois premiers pas… », devenu faux.

| # | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| 1 | « Choisir le jour où j'arrête » | « Un jour proche donne un repère pour se préparer. Si vous vous sentez prêt dès aujourd'hui, aujourd'hui convient aussi. » | « Mon objectif », ouvert sur « je prépare » | D1 p. 30 (B), « fixer une date d'arrêt » ; SD-G1 (programmer la date à l'avance) ; OE §1 « Choisir une date proche » [13-17] — la seconde phrase : tranché n° 4 (a) |
| 2 | « Prévoir mes aides » | « Les substituts nicotiniques augmentent nettement les chances de réussir, et être accompagné aussi. Un pharmacien ou un médecin vous conseille sur le choix ; Tabac Info Service répond au 39 89. » | Comprendre, « Bien utiliser mes substituts » | OE §1 « Prévoir des substituts » [1-2, 18-19] et « Contacter une aide » [2, 6, 20] ; OE chiffres (« nettement » : affichable sous forme qualitative) ; D1 p. 22, p. 29 — tranché n° 11 (a) |
| 3 | « Repérer mes moments difficiles » | « Pensez à deux ou trois moments où l'envie sera sans doute forte, et décidez à l'avance de ce que vous ferez à ce moment-là. » | Mes outils, « Mes plans “SI… ALORS…” » | OE §1 « Repérer ses situations à risque » [20-21] (composante habituelle des thérapies, sans preuve isolée) ; D1 p. 32 (repris en L4 A5) ; SD-G1 (éviter les situations à risque) |
| 4 | « Écrire mes raisons » | « Pourquoi arrêter, pour vous ? Quelques mots suffisent, les vôtres : vous pourrez les relire au moment d'une envie. » | Mes outils, « Mes motivations » | *ajouté le 2026-12-15, G1 P17* — `motivations-guidees.md` §F1 (M4, M13, M5 ; décision §1) |
| 5 | « Répondre à ce qui m'inquiète » | « Beaucoup de personnes ont des craintes avant d'arrêter. Cochez celles qui vous parlent ou écrivez la vôtre : pour chacune, ce qu'on sait et ce qui aide. » | Mes outils, « Je dépasse mes craintes » | *ajouté le 2026-12-15, G1 P17* — `motivations-guidees.md` §F2 (OE-C ouverture et §1 [1] ; arbitrage 7 (a)) |

**Cibles, vérifiées dans le code** :
1. `ouvrirMonObjectif(nav, 'prepare')` (`src/patient/navigation.ts`), le lien que le défi « date »
   a reçu en S1 (`registreDefis.ts`, `prepare-date`).
2. `ouvrirComprendre(nav, { liste: 'protocole' })` — titre affiché « Bien utiliser mes substituts »
   (`src/patient/substituts/PatientSubstituts.tsx`) ; c'est aussi la cible des défis substituts.
3. `ouvrirOutil(nav, 'outil-si-alors')` (`src/content/tabac/outils.ts`).
4. `ouvrirModule(nav, 'motivations')` (`src/patient/navigation.ts`) : « Mes motivations », dans Mes
   outils (P17/S7).
5. `ouvrirModule(nav, 'craintes')` : « Je dépasse mes craintes », dans Mes outils (P17/S7).

**Quand une date est déjà choisie** (au choix de l'objectif, ou plus tard) : le pas 1 se montre
fait — texte au §C.

**Pourquoi cet ordre** : c'est celui du rapport (date, puis aide, puis situations à risque) ;
mettre la préparation en tête risque de retarder une tentative qui aurait pu réussir (OE §1 [15-16]).
Le rapport place substituts et aide « sur le même écran » : le pas 2 les réunit. Tranché n° 5 (a).

**Écartés des trois pas** :
- *Observer sa consommation une semaine* : facultatif selon le rapport, sans essai (OE §1
  [21]) ; absent de la page de Tabac Info Service lue (SD-G1). Il reste proposé comme défi dans Mon
  parcours. Tranché n° 6 (a).
- *Prévenir un proche* : les interventions sur le soutien du partenaire n'ont pas montré d'effet
  (OE §1 [22-24]) ; c'est déjà un défi gardé par décision (L3 G1 n° 12).
- *Commencer les substituts avant la date* : certitude modérée, essais en services spécialisés
  (OE §1 [18-19]) ; un délai de démarrage est assimilable à une posologie (OE §1, « À éviter ») —
  jamais à l'écran.

### B2. « Je diminue »

**Entrée** — « Quelques premiers pas pour fumer moins. Commencez par celui que vous vous sentez
capable de réussir. » [OE §5 À dire (« un premier pas que vous êtes presque sûr de réussir ») ; OE §2
« Choisir une méthode » [26, 32-33] (aucune façon de diminuer n'est meilleure qu'une autre)] —
*ajouté le 2026-12-15, G1 P17* (`motivations-guidees.md` §F3) ; remplace « Trois premiers pas… ».

| # | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| 1 | « Un premier moment sans cigarette » | « Choisissez un moment où vous fumez d'habitude, le café ou la pause par exemple, et essayez de le passer sans fumer. Prenez-en un que vous êtes presque sûr de tenir. » | Mes outils, « Casser la routine » | OE §2 « Périodes sans fumer » [31, 34] ; OE §5 À dire [21][46] ; D1 p. 37 (la réduction, étape possible) |
| 2 | « Parler des substituts à un pharmacien » | « Les substituts peuvent s'utiliser pendant qu'on fume encore, et rendent un arrêt plus probable ensuite. Un pharmacien ou un médecin vous conseille sur le choix. » | Comprendre, « Bien utiliser mes substituts » | OE §2 « Substituts pendant la diminution » [26, 31] et puce [29] ; D1 p. 37 (B) (réduction de préférence avec substituts) ; texte validé de L3 (`SUBSTITUTS_EN_FUMANT`, « Fumer avec un patch n'est pas dangereux ») — tranché n° 7 (a) |
| 3 | « Un lieu sans tabac » | « Faire de votre maison ou de votre voiture un lieu où l'on ne fume plus. Cela protège aussi vos proches de la fumée. » | Mes outils, « Faire place nette » | OE §2 « Espaces sans tabac » [2, 21] ; Tabac Info Service, « Je protège mon entourage » (page M3 de `comprendre-enrichi.md` §1a, lue par S2, sujet seulement) ; L4 D4 (« votre entourage n'est plus exposé », validé) — la seconde phrase : tranché n° 8 (a) |
| 4 | « Écrire mes raisons » | « Pourquoi fumer moins, ou arrêter un jour, pour vous ? Avec vos mots : vous pourrez les relire au moment d'une envie. » | Mes outils, « Mes motivations » | *ajouté le 2026-12-15, G1 P17* — `motivations-guidees.md` §F1 (M15, M13) |
| 5 | « Répondre à ce qui m'inquiète » | « Fumer moins, ou penser à arrêter, peut inquiéter. Cochez ce qui vous parle ou écrivez-le : pour chaque crainte, ce qu'on sait et ce qui aide. » | Mes outils, « Je dépasse mes craintes » | *ajouté le 2026-12-15, G1 P17* — `motivations-guidees.md` §F2 (sans fréquence affirmée) |

**Cibles, vérifiées dans le code** :
1. `ouvrirOutil(nav, 'outil-routine')` (`outils.ts`, titre « Casser la routine » ; son principe parle
   du café, du repas, de la pause).
2. `ouvrirComprendre(nav, { liste: 'protocole' })`.
3. `ouvrirOutil(nav, 'outil-place-nette')` (titre « Faire place nette » ; sa proposition parle de la
   maison et de la voiture).
4. `ouvrirModule(nav, 'motivations')`.
5. `ouvrirModule(nav, 'craintes')`.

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
ses cigarettes* (tranché n° 9 (a)).

### B3. « J'ai arrêté »

**Entrée** — « Quelques repères pour tenir, surtout dans les premières semaines. » [OE §3 [13, 21]
(les premiers jours et le premier mois sont les plus exposés) ; L4 F1 (« Les premiers jours et les
premières semaines sont les plus difficiles », validé)] — *ajouté le 2026-12-15, G1 P17*
(`motivations-guidees.md` §F3) ; remplace « Trois repères… ».

| # | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| 1 | « Savoir ce qui est normal au début » | « Nervosité, tristesse, sommeil perturbé, faim, mal à se concentrer : ce sont des signes fréquents du manque. Ils sont le plus forts les premiers jours, puis diminuent nettement au fil des semaines. » | Comprendre, dossier « Pourquoi c'est si dur » | OE §3 « Calendrier du manque » [13, 21] et « Informer sur les symptômes » [2, 36] ; D1 p. 31 ; L4 A3 et A4 (liste des signes sans la fatigue, durée sans compte à rebours, validés) — tranché n° 10 (a) |
| 2 | « Garder mes substituts assez longtemps » | « Si vous utilisez des substituts, ne les arrêtez pas trop tôt : un pharmacien ou un médecin vous dit combien de temps les garder. Si le manque est fort sans substitut, il n'est pas trop tard pour en parler à l'un d'eux. » | Comprendre, « Bien utiliser mes substituts », section « Dans le temps » | OE §3 « Substituts » [21, 24] (poursuite recommandée, durée non affichable) ; L4 A3 (« il existe des aides contre eux : un pharmacien ou un médecin peut vous conseiller », validé) |
| 3 | « Savoir quoi faire si je fume une cigarette » | « Mieux vaut éviter même une seule cigarette. Si elle arrive, ce n'est pas la fin : on repart tout de suite, et les jours tenus restent. » | Mes outils, « Si j'ai un écart — le plan de secours » | OE §3 « Écart » [20-21, 37] ; L4 F2 et F3 (« Un écart n'efface pas le chemin fait », « on peut repartir tout de suite », validés) ; Tabac Info Service F59 (relevé L4) — la première phrase : tranché n° 12 (a) |
| 4 | « Écrire mes raisons » | « Ce qui a compté pour arrêter, et ce que vous y gagnez depuis, avec vos mots. Vous pourrez les relire au moment d'une envie. » | Mes outils, « Mes motivations » | *ajouté le 2026-12-15, G1 P17* — `motivations-guidees.md` §F1 (M16, M13 ; arbitrage 3 (a)) |

Pas de pas « craintes » pour « J'ai arrêté » (décision du 2026-12-15, §3) : le module reste ouvert
depuis Mes outils.

**Cibles, vérifiées dans le code** :
1. `ouvrirDossier(nav, 'pourquoi-si-dur')` (`src/content/tabac/dossiers/pourquoi-si-dur.ts`) : le
   dossier s'ouvre à son premier écran ; les signes du manque sont aux écrans A3 et A4.
2. `ouvrirComprendre(nav, { section: 'dans-le-temps' })` (`SECTIONS_PROTOCOLE`,
   `src/content/tabac/modulation.ts` ; `CibleComprendre` accepte une section seule).
3. `ouvrirOutil(nav, 'outil-faux-pas')` (`outils.ts`).
4. `ouvrirModule(nav, 'motivations')`.

**Pourquoi cet ordre** : celui du rapport — ce qui est normal, puis l'éventuel substitut, puis la
conduite en cas d'écart ; « un seul affiché à la fois » (OE §3, « Ordre proposé »).

**Pour une personne arrêtée depuis longtemps** : l'entrée dit « surtout dans les premières
semaines » sans supposer qu'elle y est ; les trois pas restent vrais plus tard (le manque a pu
passer, les envies peuvent revenir, L4 A4).

**Écartés** : *« Après trois jours, c'est gagné »* ; *une durée du manque en jours ou semaines*
(OE §3, à éviter ; L4 §A, « Ce qui ne s'affiche pas ») ; *un module de « prévention de la
rechute »* — sans bénéfice démontré chez qui a arrêté avec aide (OE §3 [23, 38-39]) : des messages
brefs plutôt qu'une formation.

### B4. « Je n'y suis pas encore » (P18, 2026-12-18)

*Ajouté par P18/S1* — la 4e réponse de « Où en êtes-vous ? », pour qui se pose des questions sur son
tabac sans avoir décidé (`docs/decisions/2026-12-18-app-patient-corrections-revue.md`, maquette
`design/maquettes/corrections-revue.html`, planche 2, recommandation retenue). **À revalider** : le
titre, les trois pas et leurs textes (même mention sur la planche).

Titre de la carte : « Pour commencer à y voir clair ». Pas de phrase d'entrée : le titre suffit.

| # | Titre | Texte | Écran cible | Source |
| --- | --- | --- | --- | --- |
| 1 | « Ce qui compte pour moi » | « Ce qui pourrait vous donner envie de changer, avec vos mots. Une seule chose suffit. » | Mes outils, « Mes motivations » | planche 2, mot pour mot ; fond de `motivations-guidees.md` §F1 (ses propres raisons, avec ses mots) |
| 2 | « Ce qui m'inquiète » | « Les craintes les plus fréquentes, ce qu'on en sait et ce qui aide. » | Mes outils, « Je dépasse mes craintes » | planche 2, mot pour mot ; fond de `motivations-guidees.md` §F2 |
| 3 | « Comprendre ma dépendance » | « Pourquoi c'est si dur, sans jugement. » | Comprendre, dossier « Pourquoi c'est si dur » | planche 2, mot pour mot (titre du dossier) |

**Règle R9** : aucun pas ne fait lister ce que le tabac apporte ni ne met en regard « avantages » et
« inconvénients » (test : `premiersPas.test.ts`). Aucun pas ne parle de date ni d'arrêt.

**Ce qui ne s'affiche pas pour cette réponse** : ni compte à rebours, ni date, ni chiffre, ni carte de
suivi, ni défi, ni repères à épingler. Le repère d'Aujourd'hui, le même dans Mon parcours à la place
du compte à rebours : « Je n'y suis pas encore » / « Prenez le temps qu'il faut. Rien ne presse ici. »
/ « Changer de réponse › » (ouvre « Mon objectif »). « Noter une cigarette » reste sur Aujourd'hui,
sans défi associé. Aucune phrase de renvoi après la réponse, aucune phrase de passage vers ou depuis
elle (choix sobre de P18/S1, à revalider).

**La question revient d'elle-même, tous les quatorze jours** : une carte discrète « Où en êtes-vous
aujourd'hui ? », sous la carte du moment, avec les **quatre** réponses (la courante comprise), sans
« Plus tard ». Le délai repart du jour où elle s'est montrée, ou du jour d'une réponse, même la même
(`revueLe` dans l'état de l'objectif ; `JOURS_ENTRE_REVUES`, `regles.ts`). Revers dit sur la
planche : peut être ressentie comme une relance.

### B5. Les pas, un à la fois, et le chemin de Mon parcours (P18, 2026-12-18)

*Ajouté par P18/S8, pour dire l'état des écrans après S2 à S5* — aucun texte de pas ne change, seule la
façon de les montrer (décision `docs/decisions/2026-12-18-app-patient-corrections-revue.md`, points 3 à 5).

- **Un pas à la fois** : sur Aujourd'hui, la carte « Mon prochain pas » montre **un seul pas**, le
  premier non fait, avec son rang (« 2 sur 5 ») ; « Voir tous mes premiers pas » déplie la liste, les pas
  faits cochés ; « Ne plus afficher ici » remplace « Ranger dans Mon parcours ». Le compte à rebours (ou le
  repère de l'objectif) passe **en tête**. Le choix du compagnon n'est proposé qu'**après un premier geste**.
- **Le chemin de Mon parcours** : « Fait » (l'objectif posé), « Prochain pas » (le carnet), « À essayer » (le
  défi), « Ce que j'ai fait » (seulement ce qui est fait ; vide : « Vos victoires viendront ici : envies
  traversées, outils essayés, jours tenus. »). Niveau et compagnon n'y viennent qu'après le premier point.
  « Choisir mes repères › » vit dans Mon parcours, sous « Ce que je veux voir en ouvrant l'app ».
- **Le carnet à sept moments** : « Noter une cigarette » propose sept pastilles facultatives, « C'était
  plutôt… » (le manque, un moment d'habitude, le stress, l'ennui, avec d'autres, un plaisir, fatigue ou
  faim — une par phrase de « Qu'est-ce qui se passe ? »). Le carnet n'a plus qu'un nom, **« Mon carnet »** ;
  il peut dire « Le plus souvent cette semaine : … » et proposer l'outil qui va avec.
- **Les phrases en un toucher** : une phrase de « Qu'est-ce qui se passe ? » ouvre d'un coup les outils
  de ses situations ; les situations deviennent des pastilles facultatives (« Tout » par défaut). Les
  libellés sont ceux de la **voix patient**, propres à l'app (`src/patient/situations/libellesPatient.ts`) ;
  la consultation garde les siens.
- **Les quatre réponses** : la présentation, la carte d'Aujourd'hui et Mon objectif proposent les mêmes
  quatre réponses, « Je n'y suis pas encore » en premier (§B4).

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
(`outils.ts`, « Mes plans si… alors… »). Gardés : aucune correction rendue à l'arrêt (§D, hors
arbitrages). Les textes ne reprennent aucune phrase des défis.

---

## C. Ce que l'app dit quand on revient

Le parcours revient à chaque choix d'objectif (décision du 2026-12-13, R2) et se retrouve dans Mon
parcours, par une ligne au-dessus du défi (planche 3, sous-question « premiers pas et défi » :
ensemble). La carte quitte Aujourd'hui **quand la personne la range** (planche 3, dernière
sous-question) ; aucun pas ne se marque, sauf la date d'arrêt (tranché n° 3 (a)) : la mention « Déjà
ouvert » et la phrase des trois pas ouverts, écrites pour l'autre réponse, sont retirées.

| Où | Texte validé | Source |
| --- | --- | --- |
| Mon parcours, la ligne qui rouvre les pas | « Mes premiers pas » | sans source (libellé ; mot de la maquette ; tranché n° 13 (a)) |
| La carte d'Aujourd'hui, le lien qui la range | « Ranger dans Mon parcours » | sans source (libellé ; mot de la maquette) |
| Juste après « Ranger » | « C'est rangé : vos premiers pas restent dans Mon parcours. » | sans source (accusé) |
| B1-1, **date déjà choisie** : le titre du pas | « Mon jour d'arrêt est choisi » | sans source (constat de l'app : `datePrevue` renseignée) |
| B1-1, date déjà choisie : le texte du pas | « Le 20 décembre. Vous pouvez le déplacer quand vous voulez, dans Mon objectif. » (la date en toutes lettres, `dateEnLettres`) | sans source ; reprend le fond de `PHRASE_SOUS_DATE` (« Elle se change quand vous voulez », validé en L3) |
| Au retour sur un objectif déjà choisi une fois | la même carte, avec les mêmes pas (cinq, quatre pour « J'ai arrêté », depuis P17) ; aucune phrase de plus | — |

**Ce que l'app sait d'un pas « fait »** : seulement la date d'arrêt (B1-1), qu'elle lit dans
l'objectif. Pour tous les autres pas, l'app ne sait pas si la personne a agi ; elle ne félicite pas,
ne compte pas de points (seul « Je l'ai fait » d'un défi compte, `registreDefis.ts`), et ne dit
jamais « fait » à la place de la personne (OE §5 : pas de série, pas d'objectif imposé).

**« Plus tard »** sur la question de l'objectif : aucun premier pas (il n'y a pas d'objectif) ; ils
viennent au choix, quel qu'en soit le moment.

---

## D. Décisions tranchées (G1, 2026-12-13)

Réponses de Thibault à l'arrêt de la vague 2 du plan P12 : **toutes les recommandations sont
retenues** (`docs/patient/arbitrages-tranches-p12.md`, commit `d7fb7bb`), avec la remarque nocebo
sur P3 (commit `a10c317`). Pour chacune : la réponse, ce qu'elle écarte, le revers accepté, et où
elle est reportée. Les options non retenues sont retirées des sections.

1. **Ce que l'app n'est pas** (P2, P3) : **(a)**, deux phrases, P3 réduite à « Ce qui a fait ses
   preuves pour arrêter, ce sont les substituts nicotiniques et l'accompagnement par un
   professionnel. » — la remarque nocebo retire « Elle n'a pas été évaluée dans un essai » : les
   textes d'ouverture ne posent ni l'absence d'effet de l'app ni une promesse sur l'arrêt. Écartées :
   P2 seule (b), les trois phrases d'« À propos » (c). Revers accepté : la limite de l'app se dit par
   l'orientation vers les aides qui marchent, non par un constat. « À propos » (`aPropos.ts`, à
   revalider) garde sa propre phrase sur l'absence d'essai : la remarque visait les textes
   d'ouverture, et « À propos » n'est pas dans ce plan. → §A.
2. **Place de P3 dans la version courte** : **(a)**, écran 1 — **sans objet** : la version courte
   n'est pas retenue (planche 1, B). Dans les cinq écrans, P3 reste à l'écran 5, avant les numéros,
   comme le portait le texte relu. → §A.
3. **Ce qui marque un pas** : **(a)**, rien, sauf la date d'arrêt (B1-1), que l'app connaît.
   Écartée : « Déjà ouvert » (b). Revers accepté : la personne ne voit pas ce qu'elle a déjà
   regardé. Va avec la planche 3 : la carte part quand la personne la range. → §C.
4. **« Aujourd'hui convient aussi »** (B1-1) : **(a)**, gardée. Écartée : la retirer (b). Revers
   accepté : la phrase met l'accent ailleurs que Tabac Info Service (SD-G1) et la HAS (D1 p. 30),
   sans les contredire. → §B1.
5. **Ordre des pas de « je prépare »** : **(a)**, date, aides, moments difficiles, numérotés.
   Écartés : (b), sans numéros (c). Revers accepté : aucune source française ne donne cet ordre ; les
   numéros suggèrent une marche à suivre. → §B1.
6. **« Observer sa consommation une semaine »** : **(a)**, hors des trois pas ; reste un défi de Mon
   parcours. Écartés : à la place du pas 3 (b), en quatrième pas (c). Revers accepté : le parcours dit
   moins que l'outil, dont le texte parle de « la première étape recommandée ». → §B1.
7. **Les substituts dans les premiers pas de « je diminue »** : **(a)**, en pas 2. Écartés : en pas 1
   (b), hors des pas (c). Revers accepté : la preuve vient d'essais encadrés ; pour qui veut seulement
   fumer moins, cela peut sembler pousser vers un médicament. → §B2.
8. **« Cela protège aussi vos proches de la fumée »** (B2-3) : **(a)**, gardée. Écartée : la retirer
   (b). Revers accepté : la raison s'approche d'un bénéfice de santé, et aucune phrase de la page M3
   n'est encore relevée (« Ce qui reste à chercher », n° 3). → §B2.
9. **« Noter mes cigarettes »** pour « je diminue » : **(a)**, hors des pas. Écartée : à la place de
   B2-3 (b). Revers accepté : sans notes, Mon parcours de « je diminue » n'a pas de chiffre de la
   semaine. → §B2.
10. **Cible du premier pas de « j'ai arrêté »** : **(a)**, le dossier « Pourquoi c'est si dur ».
    Écartée : l'outil « 4D » (b). Revers accepté : le dossier s'ouvre à son premier écran, les signes
    du manque sont deux écrans plus loin. → §B3.
11. **Le 39 89 dans le pas 2 de « je prépare »** : **(a)**, gardé. Écartée : le retirer (b). Revers
    accepté : au moment du choix, le 39 89 se lit deux fois en quelques lignes. → §B1.
12. **« Mieux vaut éviter même une seule cigarette »** (B3-3) : **(a)**, gardée. Écartée : la
    retirer (b). Revers accepté : posée en premier, elle peut faire culpabiliser qui vient de fumer.
    → §B3.
13. **Le titre de la carte et du parcours** : **(a)**, « Pour bien commencer » sur Aujourd'hui,
    « Mes premiers pas » dans Mon parcours. Écartés : (b), (c). Revers accepté : deux noms pour la
    même liste. → §B, §C.

### Hors arbitrages (même arrêt)

- **H1** : la remarque de la planche 1 remplace « idées de mort » par « idées noires ». → §A, **à
  revalider** ; portée hors de la présentation et point clinique : En attente, n° 3.
- **Aucune autre correction de texte** n'a été rendue sur les §A à §C : leurs phrases sont validées
  telles qu'écrites, y compris les « moments difficiles » de B1-3 (deux mots repris du défi).

---

## E. Ce qui a été rendu à cet arrêt

1. **Les treize arbitrages et les corrections de texte** : §D (`arbitrages-tranches-p12.md`).
2. **Les choix sur la maquette de S4** (sept planches) : `docs/patient/choix-maquettes-p12.md`
   (commit `a10c317`). Planches 1 à 3 : §G de ce doc ; planches 4 à 7 : `docs/patient/BRIEF.md`,
   « Feuille de route ».
3. **Les choix sur la maquette de S5** (animations, style des illustrations) : même fichier ; écrits
   pour le code dans `docs/patient/BRIEF.md`, blocs « Animations à reprendre » et « Illustrations ».
4. **Les sujets de Comprendre et les requêtes** : les trois sujets, une requête OpenEvidence par
   sujet — `docs/patient/comprendre-enrichi.md`, « Sujets retenus (2026-12-13) ».
5. **Les images** : le style retenu est le SVG en aplats doux (planche 4 de S5, A), pas les images :
   aucune image à fournir ; S11 et S12 dessinent en SVG.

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
- **Repassé en S7** (P3 réduite, H1 « idées noires ») : les deux phrases restent dans les règles
  ci-dessus ; P3 ne dit plus rien de l'app elle-même (remarque nocebo).

## G. Forme arrêtée — maquette de S4, planches 1 à 3, choix du 2026-12-13

Maquette `design/maquettes/premier-lancement.html` (https://claude.ai/artifact/BfnqbpGnpzwAH2ei7bdHiW).
Choix de Thibault à l'arrêt de la vague 2 du plan P12, recopiés dans `docs/patient/choix-maquettes-p12.md`
(commit `a10c317`). Ce qui suit se code tel quel. Les mots d'interface montrés par les variantes
retenues sont ceux des §A à §C ; les textes sont ceux des §A à §C, avec leurs points ouverts (En
attente, n° 1 à 3). Les planches 4 à 7 (Mon parcours, « Noter une cigarette », le carnet, les
favoris) sont écrites pour le code dans `docs/patient/BRIEF.md`, « Feuille de route ».

### 1. La présentation — planche 1, B (cinq écrans) ; planche 2, A (puis « Où en êtes-vous ? »)

- **Acquis, rappelé** : obligatoire une fois, sans « Passer » ; plein écran, barre des quatre espaces
  masquée, aucune sortie avant le dernier écran ; stockage indisponible : elle revient une fois par
  ouverture.
- **Six écrans** : les cinq du §A, puis l'écran « Où en êtes-vous ? » (6 sur 6). En tête de chaque
  écran, le nom de l'app (« En chemin » depuis le 2026-12-14, en italique à empattements) et le compteur « n sur 6 » ; puis, comme sur la maquette, l'illustration
  (écran 1 `p-app`, écran 3 `p-espaces`, écran 4 `p-tel`, écran 5 `p-aide` ; l'écran 2 montre les
  deux gestes dessinés ; l'écran 6, la carte de l'objectif), le titre, le texte.
- **Le geste pour avancer** : « Précédent » et « Suivant » en bas de l'écran (variante retenue, la
  recommandée), comme dans les dossiers de Comprendre ; pas de balayage. « Précédent » est absent du
  premier écran. Sur l'écran 6 : « Précédent » et « Plus tard » ; un choix d'objectif termine la
  présentation et ouvre sur place sa question de suite.
- **Après « Tout effacer »** : la présentation revient (« Oui : l'appareil est comme neuf »). La marque
  « présentation vue » est une donnée de l'app comme les autres : elle part dans la sauvegarde de
  « Mes données », une restauration la remet (pas de présentation après une restauration), « Tout
  effacer » l'efface et la présentation revient à l'ouverture suivante.
- **La revoir depuis « À propos »** : oui, « Revoir la présentation » en bas d'« À propos » ;
  rouverte, elle porte « Fermer » en haut. Son dernier écran : En attente, n° 2.
- **Remarque de la planche 1**, citée : « remplacer « idées de mort » par « idées noires » » → H1
  (§A, à revalider).
- **Les textes validés tiennent-ils ?** L'écran 5 porte une phrase de plus que la maquette (P3, avant
  les numéros), l'écran 1 une de plus (P2). Estimé sur les dimensions de la maquette (360 × 640, texte
  16 px, illustration `p-aide` d'environ 100 px de haut), chacun tient sans défiler ; **ce n'est pas
  une mesure au navigateur** : S14 le vérifie, S18 le regarde à l'écran. S'il ne tient pas, le texte
  n'est pas raccourci : S14 s'arrête sur ce point.

### 2. Les premiers pas — planche 3, A (une carte sur Aujourd'hui)

- **Juste après un choix d'objectif**, une carte sur Aujourd'hui, sous la phrase de renvoi
  d'aujourd'hui (`ConfirmationObjectif`, dite une fois, au choix) : le titre « Pour bien
  commencer », les trois pas numérotés — le titre du pas, et dessous le nom de son écran cible suivi
  de « › » —, puis le lien « Ranger dans Mon parcours ». Où s'affichent l'entrée et le texte des pas :
  **En attente, n° 1** (bloque S14).
- **Chaque pas ouvre son écran cible** (§B, cibles vérifiées) ; au retour, la carte est toujours là.
- **La carte quitte Aujourd'hui quand la personne la range** (la recommandée) : une marque « premiers
  pas rangés », pour l'objectif en cours, sauvegardée, restaurée et effacée avec le reste ; un nouveau
  choix d'objectif rapporte la carte. Juste après « Ranger », l'accusé du §C.
- **Dans Mon parcours**, premiers pas et défi **ensemble** (la recommandée) : une ligne « Mes premiers
  pas › » juste au-dessus du défi, qui rouvre la carte des trois pas ; le défi ne change pas de place.
  Revers accepté : deux propositions l'une sur l'autre, qui peuvent se répéter (pour « je prépare »
  sans date, le défi et le premier pas disent la même chose).
- **Remarques sur les planches 2 et 3** : aucune.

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
   donner un ordre des premières étapes, et le « journal du fumeur » (pour mémoire : tranché n° 6 (a),
   l'observation reste hors des trois pas).
2. **Les pages SD-G1 à SD-G3** : à relire au navigateur avant toute reprise mot pour mot.
3. **La page « Je protège mon entourage »** (TIS, M3) : relever la phrase qui soutient B2-3 — le
   tranché n° 8 (a) garde la seconde phrase.
4. **Société francophone de tabacologie** : site non ouvert ; sa position sur les premières actions
   reste inconnue.
