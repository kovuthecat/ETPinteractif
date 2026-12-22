# L'outil « Respirer » — doc d'autorité des deux bulles d'info (cohérence cardiaque, 4-7-8)

> **Texte validé par Thibault (G1) le 2026-12-15** — voir « Textes retenus » en fin de document, seuls à
> recopier mot pour mot en S6. Les « bulles proposées » plus haut sont l'historique de la proposition.
>
> Rédigé le 2026-12-15 (plan P16, session S3). Ne se code pas avant ta réponse : S6 recopie ce
> qui est validé ici, mot pour mot. Rien n'est écrit dans `src/` par cette session.
>
> **Aucune requête OpenEvidence n'a été posée** (elle se pose sur ton compte, sans ton accord pour ce
> plan). La matière est ce qui est déjà au dépôt ; le relevé est ci-dessous, avec le fichier et le
> passage de chaque affirmation.

## En trois lignes

- **Ce que ça change pour toi** : l'app laisse passer de la cohérence cardiaque (5 s / 5 s) au 4-7-8
  par un bouton ; chaque rythme a une bulle d'info. Je te propose **deux phrases qui décrivent le
  rythme** (combien de secondes, quelle phase), et rien de plus : aucune ne dit ce que le rythme
  apporte.
- **Pourquoi si peu** : le dépôt ne contient **aucune source qui distingue l'un de l'autre** ni qui
  dise l'intérêt propre à l'un ou à l'autre. Il contient seulement : la respiration lente conseillée,
  en général, par un consensus d'experts et par Tabac Info Service. Une bulle qui dirait « le 4-7-8
  calme plus vite » ou « la cohérence cardiaque est plus simple » serait inventée (invariant 5).
- **Ce que tu rends à cet arrêt** : valider les deux phrases (ou les corriger), et répondre à quatre
  arbitrages (dont : faut-il payer une requête OpenEvidence pour avoir de quoi dire l'intérêt ?).

## Ce qui est déjà validé et ne change pas

Les textes de l'outil (`src/content/tabac/outils.ts`, entrée `outil-respiration`) : titre
« Respirer pour redescendre », accroche, principe (« La respiration lente active le système
d'apaisement du corps… »), « comment faire » (4-7-8 ×3, « moins de 2 minutes »), consigne de la fiche.
Seules les deux bulles sont du texte neuf. Les descriptions actuelles des deux rythmes, dans
`src/components/RespirationGuidee.tsx` (l. 44 et 52), sont :

- cohérence cardiaque : « Un rythme égal : inspirez et expirez sur 5 secondes chacun. » ;
- 4-7-8 : « Inspirez 4 s, retenez 7 s, soufflez lentement sur 8 s. »

## Ce qui manque, dit d'emblée

- **Aucun rapport OpenEvidence n'a été posé sur la respiration** : le seul rapport qui la traite est
  le rapport général sur le sevrage (2026-07-10, §5 et partie 2 A), qui la range en « consensus
  d'experts », preuve spécifique « limitée ». Les rapports de décembre 2026 n'en parlent que
  pour renvoyer à elle (« respiration guidée » comme outil à enchaîner).
- **Rien sur la cohérence cardiaque comme rythme 5 s / 5 s** : elle n'est nommée que par Tabac Info
  Service, comme exemple d'exercice de relaxation, sans rythme ni effet.
- **Rien sur le 4-7-8 en tant que tel hors du rapport de juillet** : ce rapport en donne la
  consigne et dit que trois cycles « prennent moins de 2 minutes » ; son « effet calmant immédiat » et
  « réduit la tension » ne portent aucune référence propre (l'étude n'est pas citée, seul le consensus
  de l'ACC l'est pour la respiration en général).
- **Aucune source sur le revers du 4-7-8** (retenir 7 secondes pour qui est essoufflé ou très tendu) :
  c'est une remarque de la maquette (BRIEF, « En attente (outils) », l. 475-481), pas un résultat.
- **Le renvoi [9] du rapport de juillet n'est pas résoluble** : la liste de références n'est pas
  reportée dans le fichier (seul [1], le consensus 2018 de l'American College of Cardiology, y est
  nommé). Le passage est donc cité par son texte, pas par une référence vérifiée.
- **Les pages de Tabac Info Service sont lues par un outil qui résume** : « à revérifier au navigateur
  » avant reprise mot pour mot (relevé 2026-12-14, « Règle de lecture »).

## Ce que disent les sources

Constats numérotés (« R3 » = constat n° 3). Tout ce qui n'est pas ici n'est pas sourcé.

1. **R1 · La respiration profonde est recommandée pour gérer le stress et les émotions négatives liées
   aux envies de fumer, par consensus d'experts.** `docs/evidence-tabac/2026-07-10-rapport-openevidence-sevrage.md`,
   §5 « Gestion du stress sans cigarette », 1re phrase (« La respiration profonde, le yoga et la
   pleine conscience sont recommandés par l'ACC pour gérer le stress et les émotions négatives liées
   aux envies de fumer. [1] ») et partie 2 A (« L'ACC recommande explicitement la respiration profonde
   comme technique de gestion du stress… [9] »). Même fichier, tableau récapitulatif : « Respiration
   contrôlée (4-7-8, abdominale) — Consensus d'experts (ACC) ».
2. **R2 · Le niveau de preuve propre à cette technique est limité.** Même fichier, §5 : « Le niveau de
   preuve spécifique à chaque technique de relaxation isolée reste limité » ; partie 2 A : « les
   données spécifiques sur la respiration isolée dans le sevrage tabagique sont limitées ».
3. **R3 · La respiration lente « active le système nerveux parasympathique »** — c'est la phrase de
   partie 2 A, sans référence propre ; elle est déjà au principe validé de l'outil (« active le système
   d'apaisement du corps »). Elle vaut pour la respiration lente en général, **pas pour un rythme
   plus qu'un autre**.
4. **R4 · La consigne 4-7-8 et sa durée.** Même fichier, §5 « Présentation concrète » et partie 2 A :
   inspirer par le nez jusqu'à 4, retenir jusqu'à 7, expirer lentement par la bouche jusqu'à 8,
   répéter 3 fois. Durée : « moins de 2 minutes » (c'est la durée de trois cycles de 19 secondes, un
   calcul, non une mesure d'effet).
5. **R5 · Tabac Info Service nomme la respiration lente et la cohérence cardiaque parmi les exercices
   de détente.** `docs/evidence-tabac/2026-12-14-sources-documentaires-regarder.md`, §2 : H2 (« testez
   les exercices de respiration »), H3 (« Faire un exercice de relaxation chaque jour (exercices de
   respirations, cohérence cardiaque etc...) ») ; `docs/evidence-tabac/2026-12-13-sources-documentaires-jouer.md`,
   §1 : J1 (« la respiration abdominale, le yoga, la sophrologie, la méditation en pleine conscience… »)
   et J2 (« respiration lente »). **Aucune de ces pages ne décrit de rythme ni d'effet.**
6. **R6 · Un essai de laboratoire porte sur la respiration en pleine conscience, pas sur un rythme.**
   `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-jouer-q2.md`, ligne 32 (« Chan
   2021 : même schéma avec la respiration en pleine conscience, effet médié par l'acceptation de
   l'envie ») et `…-regarder-q2.md`, ligne 24 (« Chan 2021 : 6 minutes de respiration consciente.
   L'envie ne baisse pas, mais l'acceptation de l'envie et la capacité à y résister augmentent, avec
   moins de cigarettes à 7 jours »). Ce n'est **ni** de la cohérence cardiaque **ni** du 4-7-8 : une
   respiration attentive, sans rythme compté. À ne pas reporter sur les deux rythmes.
7. **R7 · Les sons naturels abaissent la fréquence respiratoire** (`…-regarder-q1.md`, tableau de la
   carte des preuves, ligne « Sons naturels vs silence ») : sans rapport avec la respiration guidée de
   cet outil. Non utilisé.

**Ce qui n'est pas étayé, dit comme tel** : un intérêt propre à la cohérence cardiaque 5 s / 5 s ;
un intérêt propre au 4-7-8 ; qu'un rythme calme « plus vite » ou « plus durablement » qu'un autre ;
que le 4-7-8 soit « plus exigeant » ou à éviter par certaines personnes ; qu'un rythme égal soit
« plus simple » ; tout effet de l'un ou l'autre sur l'envie elle-même.

## Les deux bulles proposées

Règles tenues (relues phrase par phrase) : une phrase par bulle ; voix de l'app (impératif, comme la
« proposition » de l'outil) ; aucune promesse de résultat, aucun « supprime l'envie », aucune durée
d'envie, aucune tournure « votre envie » ni « vos … » (motifs de `src/content/tabac/controleTextes.ts` :
aucun pourcentage, aucune dose, aucune marque) ; aucun constat sur la personne.

### Cohérence cardiaque — 5 s / 5 s

| | Texte | Statut | Appui |
| --- | --- | --- | --- |
| **Proposée** | « Inspirez 5 secondes, expirez 5 secondes, sans pause entre les deux. » | proposée | Description du rythme : `RespirationGuidee.tsx` l. 44-48 (deux phases seulement, 5 s chacune). « Sans pause » : il n'y a pas de phase de retenue dans le code. Aucune affirmation d'intérêt : **rien de sourcé à dire sur ce rythme** (R5 le nomme seulement). |
| écartée | « Le rythme le plus simple pour se détendre. » | écartée | Superlatif et « se détendre » comme effet propre à ce rythme : aucune source (R5, R2). |
| écartée | « La cohérence cardiaque régule le cœur et apaise. » | écartée | Effet physiologique propre à ce nom, absent de tout rapport du dépôt ; « régule le cœur » est la promesse type qu'on ne tient pas. |
| écartée | « Un rythme égal, facile à suivre : inspirez et expirez sur 5 secondes chacun. » | écartée | Reprend la description actuelle, mais « facile à suivre » est une affirmation d'usage sans appui. (La description actuelle n'a que « Un rythme égal… ».) |

### 4-7-8

| | Texte | Statut | Appui |
| --- | --- | --- | --- |
| **Proposée** | « Inspirez 4 secondes, retenez 7 secondes, soufflez lentement 8 secondes. » | proposée | R4 pour la consigne ; `RespirationGuidee.tsx` l. 50-58 (trois phases, 4, 7, 8). Aucune affirmation d'intérêt. |
| écartée | « Plus exigeant : retenir 7 secondes peut gêner si l'on est essoufflé ou très tendu. » | écartée | Remarque de la maquette (BRIEF l. 477), aucune source ; dite comme un fait clinique, elle reviendrait à inventer. Voir l'arbitrage 3 pour la forme que ce point peut prendre sans être une affirmation. |
| écartée | « Calme en moins de 2 minutes, effet immédiat. » | écartée | « Effet calmant immédiat » vient du rapport de juillet sans référence propre (R4) : promesse de résultat et durée. Les « moins de 2 minutes » restent au texte validé de l'outil, comme durée de l'exercice, pas comme délai d'effet. |
| écartée | « Active le système nerveux parasympathique. » | écartée | Vaut pour la respiration lente en général (R3), déjà dit au principe validé ; mis ici, elle ferait croire à un effet propre à ce rythme. |

## Ce qui ne s'affiche pas

- Toute affirmation d'intérêt propre à un rythme (« calme plus vite », « plus simple », « plus efficace »,
  « le meilleur pour les envies »).
- Toute promesse sur l'envie (« fait passer l'envie », « supprime l'envie »), toute durée d'envie.
- « Régule le cœur », « baisse la tension », « réduit le stress » comme effet de l'un des deux rythmes.
- La remarque « plus exigeant… pour qui est essoufflé ou très tendu » sous forme d'affirmation
  clinique (voir arbitrage 3).
- Toute comparaison entre les deux rythmes en termes de valeur (« mieux que », « plus adapté à »).

## Arbitrages

1. **Dire l'intérêt de chaque rythme, ou seulement le décrire ?** (R1 à R3, R5)
   - (a) **Décrire seulement** : les deux phrases ci-dessus. *À raison* : c'est tout ce que le dépôt
     autorise ; aucune ne contredit une source. *Revers* : ce n'est pas ce que D25 demandait (« une
     phrase qui décrit l'intérêt de chacun ») ; la bulle ne donne pas de raison de choisir l'un ou
     l'autre, et répète en partie ce que dit déjà le bouton.
   - (b) **Ajouter une phrase commune, sourcée** : par exemple « Respirer lentement fait partie des
     exercices de détente que propose Tabac Info Service. » (R5). *À raison* : une phrase vraie, au
     dépôt. *Revers* : elle ne distingue toujours pas les deux rythmes ; elle cite un émetteur
     (attribution à revérifier au navigateur, R5) ; la bulle passe de une à deux phrases.
   - (c) **Poser une requête OpenEvidence** (demande ton accord, sur ton compte) sur l'intérêt
     comparé des deux rythmes (cohérence cardiaque 5 s / 5 s, 4-7-8) pour l'envie et le stress, puis
     rédiger. *À raison* : seule voie vers une vraie phrase d'intérêt. *Revers* : un délai (la
     vague 2 attend), et le résultat probable est la même chose en plus long — le rapport de juillet
     dit déjà que la preuve propre à la technique est « limitée ».
   - **Recommandation : (a).** Le plan n'est pas bloqué, S6 code ces phrases ; (c) peut se poser plus
     tard sans rien défaire.

2. **La bulle remplace-t-elle la description actuelle, ou s'y ajoute-t-elle ?**
   Les deux textes actuels (`RespirationGuidee.tsx` l. 44 et 52) disent déjà la même chose que les
   phrases proposées, avec « Un rythme égal » en plus pour la cohérence.
   - (a) **La bulle remplace la description** : un seul texte par rythme, dans la bulle. *Revers* : le
     rythme n'est plus lisible sans ouvrir la bulle.
   - (b) **La description reste, la bulle s'ajoute** : deux phrases côte à côte qui se répètent.
   - (c) **La description reste telle quelle, la bulle porte seulement ce qui s'y ajoute** (une
     phrase d'intérêt si tu choisis 1 b ou 1 c ; sinon pas de bulle).
   - **Recommandation : (a)** si tu retiens 1 (a), parce qu'une bulle qui répète le texte d'à côté est
     du bruit. *Revers* : S6 modifie les deux textes de `RESPIRATION` et la bulle en un seul geste ;
     « Un rythme égal » disparaît de la cohérence cardiaque, sans perte de sens.

3. **Le revers du 4-7-8 (retenir 7 secondes) : le dire, et comment ?** (R4, remarque BRIEF l. 477)
   - (a) **Ne rien dire** : la bulle décrit la retenue (« retenez 7 secondes »), la personne la voit.
   - (b) **Une consigne d'usage, sans source** (même convention que L3-regarder : elle dit comment se
     servir de l'écran, rien de médical) : « Si retenir votre souffle est inconfortable, passez à
     l'autre rythme. » *À raison* : le bouton est là, la phrase en montre l'usage ; aucune
     affirmation sur qui est « essoufflé » ou « tendu ». *Revers* : une deuxième phrase dans une
     bulle voulue courte ; un renvoi implicite à un risque que rien au dépôt ne chiffre ; et
     « votre souffle » passerait le contrôle automatique mais ressemble à un constat sur la
     personne : la forme impersonnelle de la recommandation ci-dessous l'évite.
   - (c) **Une mise en garde clinique** (« à éviter si vous êtes essoufflé ») : écartée, sans source,
     sans médecin pour la relire.
   - **Recommandation : (b), dans la forme impersonnelle** : « Si retenir son souffle est
     inconfortable, l'autre rythme ne demande pas de retenue. » Le dernier membre est un fait
     (l'autre rythme n'a pas de phase de retenue, `RespirationGuidee.tsx` l. 44-48). *Revers* : la
     bulle du 4-7-8 passe à deux phrases ; (a) la garde à une.

4. **Voix des bulles : impératif (« Inspirez… »), ou « on » (« On inspire… ») ?**
   - (a) **Impératif**, comme la « proposition » de l'outil et les libellés de phase (« Inspirez… »).
   - (b) « On » : plus neutre, mais change de voix au milieu d'un outil.
   - **Recommandation : (a)** : une seule voix dans l'outil. *Revers* : l'impératif donne une
     consigne ; « on » décrit sans commander, ce qui plairait si tu veux des bulles purement
     informatives.

## Ce que tu rends à cet arrêt

1. **Les deux phrases, validées mot pour mot, ou corrigées** :
   - cohérence cardiaque : « Inspirez 5 secondes, expirez 5 secondes, sans pause entre les deux. »
   - 4-7-8 : « Inspirez 4 secondes, retenez 7 secondes, soufflez lentement 8 secondes. »
   (Si arbitrage 3 : (b), ajouter à la bulle du 4-7-8 : « Si retenir son souffle est inconfortable,
   l'autre rythme ne demande pas de retenue. »)
2. **Une réponse à chacun des quatre arbitrages** (n° 1 à 4).
3. **Ton accord ou ton refus pour une requête OpenEvidence** (arbitrage 1, option c), seulement si tu
   veux une phrase d'intérêt.

S6 ne part pas sans (1) et (2).

## Arbitrages rendus (2026-12-15)

Rendus par Thibault ; l'arbitrage 2 a été relayé par la session d'orchestration, ses mots rapportés
entre guillemets. **Relecture G1 des phrases finales : faite le 2026-12-15 (option A, ci-dessous).**

1. **Intérêt de chaque rythme : requête OpenEvidence posée.** Rapport :
   `docs/evidence-tabac/2026-12-15-rapport-openevidence-app-patient-respirer.md`. Il n'établit aucun
   intérêt *propre* à l'un ou l'autre rythme (effet petit et transitoire de la respiration lente en
   général ; rien sur le 4-7-8 chez le fumeur).
2. **Bulle et description : la description actuelle reste telle quelle.** Décision : « pas de bulle
   d'intérêt. On dit de choisir le rythme qui vous convient ». Donc aucune phrase d'intérêt ni de
   promesse sur l'effet ; chaque rythme garde sa description, et le texte invite à choisir le rythme
   qui convient.
3. **Revers du 4-7-8 : (b), forme impersonnelle** — « Si retenir son souffle est inconfortable,
   l'autre rythme ne demande pas de retenue. »
4. **Voix : impératif** (« Inspirez… »).

La consigne du rapport (« raccourcissez ou supprimez la pause si elle est inconfortable ») est une
piste de formulation, non retenue : elle contredit l'exercice à 7 s fixes.

## Départ de l'exercice (P22/S5, décision du 2026-12-22, « Écrans » point 1)

- **Par « Envie »**, l'exercice est déjà en marche quand l'écran s'ouvre : « Inspirez… », le minuteur et
  « Pause », sans « Prêt·e ? » ni « Démarrer l'exercice ». Il en va de même partout où Respirer s'ouvre
  pendant une envie (« Autre chose ? », une phrase, « Se détendre » des 4D). Le nom du rythme, sa consigne
  et le « i » passent sous « Pause » (maquette, planche 1-A) : sur un petit téléphone, « Pause » reste visible.
- **Depuis Outils**, Respirer garde son bouton de départ : on y vient pour découvrir, on lit la consigne.
- **« Réduire les animations »** : l'exercice part aussi seul ; le cercle reste immobile, les mots et le
  minuteur avancent, comme après un départ au bouton.
- **Quitter et revenir** : la fenêtre « Noter une pensée-piège » laisse l'exercice tourner. « Dire ce qui
  se passe » le suspend ; au retour il reprend au temps qui restait, sur une inspiration (en pause ou
  fini, il se retrouve en pause ou fini). Changer d'exercice par « Autre chose ? », ou rouvrir Respirer par
  sa carte, le fait repartir du début. Ce temps n'est gardé qu'en mémoire, le temps de l'envie.
- **La consultation** ne change pas : elle ne reçoit aucun de ces réglages.

## Textes retenus (G1 faite, 2026-12-15) — ce que S6 recopie

Emplacement : la phrase « Choisissez le rythme qui vous convient. » termine **chacune des deux bulles**
(choix de Thibault, option A) ; il reste donc deux textes de bulle seulement.

- **`coherence` (5 s / 5 s)** : « Inspirez 5 secondes, expirez 5 secondes, sans pause entre les deux.
  Choisissez le rythme qui vous convient. »
- **`478`** : « Inspirez 4 secondes, retenez 7 secondes, soufflez lentement 8 secondes. Si retenir son
  souffle est inconfortable, l'autre rythme ne demande pas de retenue. Choisissez le rythme qui vous
  convient. »

Aucune de ces phrases n'affirme d'intérêt, ni propre à un rythme ni commun aux deux.

## Ce que le code devra savoir (pour S6)

- Deux textes de bulle, un par clé de rythme (`coherence`, `478`) ; aucun autre texte neuf.
- L'état de D25 au dépôt (`docs/patient/BRIEF.md`, « En attente (outils) », l. 475-481) dit encore
  « non tranché » : la décision du 2026-12-15 (bouton de passage d'un rythme à l'autre, bulles) le
  remplace ; à mettre à jour par la session qui code.
- Le contrôle des motifs refusés (`controleTextes.ts`) se fait sur le texte codé, en S6 : aucune
  phrase retenue ici ne contient de pourcentage, de dose, de marque, ni « votre/vos » suivi d'un des
  mots de la liste (« envie », « traitement », « sommeil »…) (relu à la main).
