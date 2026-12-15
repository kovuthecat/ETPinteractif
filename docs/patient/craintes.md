# « Je dépasse mes craintes » : doc d'autorité du module (app patient)

> **Texte proposé — en attente de la relecture de Thibault (G1)**
>
> Rédigé le 2026-12-15 (plan P17, session S2). Rien ne se code avant ta réponse : la maquette (S4)
> montre cette liste et ces phrases, et S6 les recopie mot pour mot. Rien n'est écrit dans `src/` par
> cette session.
>
> Matière : les deux rapports OpenEvidence déposés par S1 (aucune requête de plus n'a été posée) et
> les dossiers déjà validés de l'app, cités en renvoi et jamais réécrits. Chaque phrase donne son
> appui : fichier et passage (n° de ligne du rapport, ou identifiant d'écran du dossier).
>
> Abréviations des sources :
> - **LISTE** : `docs/evidence-tabac/2026-12-15-rapport-openevidence-app-patient-craintes-liste.md`
> - **REP** : `docs/evidence-tabac/2026-12-15-rapport-openevidence-app-patient-craintes-reponses.md`
> - **PSD** : dossier « Pourquoi c'est si dur » (`src/content/tabac/dossiers/pourquoi-si-dur.ts`,
>   validé en G1 le 2026-12-12) ; **PDP** : « Et le poids ? » (`prise-de-poids.ts`, G1 du
>   2026-12-13) ; **FPR** : « Un écart, et après ? » (`faux-pas-et-rechute.ts`, G1 du 2026-12-12).
>   « PSD a4 » veut dire l'écran `a4` de ce dossier.

## En trois lignes

- **Ce que ça change pour toi** : je te propose **huit craintes** à cocher, chacune avec « ce qu'on
  sait » (deux ou trois phrases), « ce qui aide » (une phrase et un outil ou un dossier de l'app à
  ouvrir) et une invite pour la ligne facultative « ce que je ferai », écrite comme un plan « si…
  alors… ». Plus les textes des écrans : titre, introduction, choix, crainte écrite par la personne.
- **Ce qui manque, dit d'emblée** : **aucune étude** n'a évalué un contenu qui répond à des craintes,
  lu seul dans une app (REP l. 8 ; LISTE l. 76). Toutes les réponses reposent sur des données
  indirectes (cohortes, essais d'autres interventions, avis d'experts) : le module se présente comme
  une aide à la réflexion, jamais comme une promesse. Une crainte n'est **pas retenue** : l'ennui,
  faute de donnée qui en fasse une crainte déclarée (voir « Craintes écartées »).
- **Ce que tu rends à cet arrêt** : valider ou corriger la liste et chaque phrase, et répondre à huit
  arbitrages (dont : « à cran avec mes proches », crainte à part ou fondue dans « le manque » ? une
  crainte à la fois, ou plusieurs cochées ?).

## Ce qui est déjà validé et ne change pas

- **Les dossiers** « Pourquoi c'est si dur », « Et le poids ? », « Un écart, et après ? » : cités en
  renvoi, pas réécrits (décision du 2026-12-15, « Règles à tenir »). Quand une phrase ci-dessous est
  **mot pour mot** celle d'un dossier validé, elle est marquée **[validée]** : elle a déjà passé la
  G1 et ne demande qu'un accord sur sa place ici.
- **Les outils de l'app** (`src/content/tabac/outils.ts`) : chaque renvoi nomme un identifiant qui
  existe, vérifié dans ce fichier (seize outils, tous rangés dans `src/patient/outils/tempsOutils.ts`).
- **Les numéros d'aide** (`src/patient/pointDuJour/etatPointDuJour.ts`, `NUMEROS_AIDE`, vérifiés sur
  pages officielles en P7/S5) : 39 89 (Tabac Info Service, « ni la nuit ni le dimanche »), 3114, 15,
  112. La phrase du 3114 reprise plus bas est celle de `lignesAide`, mot pour mot.

## Ce qu'aucune réponse ne dit (relu phrase par phrase)

- **Pas de balance décisionnelle (R9)** : aucune phrase ne dit ce que le tabac apporte, ne met en
  regard avantages et inconvénients, ne compte rien. La crainte « perdre un plaisir » devient « perdre
  mes moments à moi » : le moment (le café, la pause) appartient à la personne, pas au tabac (LISTE
  l. 24 : l'item de la cohorte FOCUS « porte sur ce que le tabac apporte. Il faut le reformuler »).
- **Aucune promesse** (ni « vous ne grossirez pas », ni « vous y arriverez », ni « le stress
  disparaîtra ») : LISTE l. 103, REP l. 37.
- **Ni « échec » ni « rechute »** pour la personne : « tentatives précédentes », « reprise » (LISTE
  l. 101 ; mêmes interdits que `controleDossiers.ts`, « étiquette sur la personne »).
- **Aucun chiffre neuf** : ni pourcentage, ni rapport de cotes, ni nombre de tentatives, ni durée
  chiffrée du manque (LISTE l. 116-121 ; REP l. 130-141). Restent seulement les numéros d'aide, une
  proportion déjà validée (« environ une sur six en perd », PDP p1, fiche 5) et le titre existant de
  l'outil « Bouger 10 minutes » (bouton du renvoi de la fiche 1).
- **Aucun constat sur la personne** : pas de « votre manque », « vos envies »… (motifs `INTERDITS` de
  `src/content/tabac/controleTextes.ts`, relus à la main sur chaque phrase).
- **Pas de menace sans moyen d'agir** : chaque crainte se referme sur une action (REP l. 8 et l. 126 :
  un message qui pointe une menace sans moyen d'agir provoque de l'évitement).

## Comment la liste a été arrêtée

Une crainte est **retenue** si (1) un rapport la documente comme crainte ou comme frein à l'arrêt,
**et** (2) un rapport ou un dossier validé fournit de quoi y répondre. Ordre : celui des fréquences de
la seule source française (cohorte FOCUS, LISTE l. 8 : stress 62 %, irritabilité 51 %, plaisir 41 %,
poids 33 % ; chiffres de tri, **jamais affichés**), puis les craintes documentées sans fréquence
(LISTE l. 8, fin : peur d'échouer, entourage, identité). Réserve : FOCUS date d'environ 2008, avant la
vapoteuse et le Mois sans tabac (LISTE l. 22).

| # | Identifiant | Libellé (case à cocher) | (1) Documentée comme crainte | (2) De quoi répondre |
| --- | --- | --- | --- | --- |
| 1 | `stress` | J'ai peur de ne pas savoir gérer mon stress sans fumer | LISTE l. 22 (1re en France) | PSD a6 ; REP §5 |
| 2 | `manque` | J'ai peur du manque | LISTE l. 23 | PSD a3, a4 ; REP §6 |
| 3 | `a-cran` | J'ai peur d'être à cran avec mes proches | LISTE l. 32 (item proposé) | PSD a3, a4 ; REP l. 121 |
| 4 | `moments-a-moi` | J'ai peur de perdre mes moments à moi | LISTE l. 24 (reformulé) | REP §2 |
| 5 | `poids` | J'ai peur de prendre du poids | LISTE l. 25 | dossier PDP ; LISTE l. 112 |
| 6 | `ne-pas-y-arriver` | J'ai peur de ne pas y arriver | LISTE l. 26 (qualitatif) | REP §1 ; FPR f6, f7 ; PSD a1 |
| 7 | `entourage` | J'ai peur de ne pas tenir quand on fume autour de moi | LISTE l. 27, l. 55 | REP §4 |
| 8 | `me-reconnaitre` | J'ai peur de ne plus me reconnaître sans cigarette | LISTE l. 28, l. 56 | REP §3 |

Libellés à la première personne, non catastrophistes, comme le recommande LISTE l. 94 (avis
d'experts : « J'ai peur de prendre du poids », « J'ai peur d'être à cran avec mes proches », « J'ai
peur de perdre mes moments à moi »). Les trois craintes que la décision craignait de ne pas sourcer
(échouer, plaisir, identité) le sont : aucune n'est écartée.

## Les huit craintes

Forme de chaque fiche : **ce qu'on sait** (une à trois phrases) ; **ce qui aide** (une phrase et le
renvoi : `outil-…` = identifiant de `outils.ts`, « dossier … » = identifiant de `DOSSIERS`) ; **quand
en parler** (seulement là où un rapport donne un seuil d'orientation, voir arbitrage 3) ; **invite**
de la ligne « ce que je ferai » (amorce du champ, facultatif). Sous chaque fiche : l'appui de chaque
phrase, et les formulations écartées.

### 1. « J'ai peur de ne pas savoir gérer mon stress sans fumer » (`stress`)

- **Ce qu'on sait**
  1. « La cigarette calme surtout la tension créée par le manque de nicotine entre deux cigarettes. »
     **[validée]**
  2. « En moyenne, les personnes qui ont arrêté se sentent moins stressées et moins anxieuses que
     celles qui continuent. » **[validée]**
- **Ce qui aide** : « Quelques minutes de marche rapide aident à traverser un moment tendu, et
  préparer à l'avance ce qu'on fera dans ces moments aide aussi. » → `outil-bouger` (second renvoi
  possible : `outil-si-alors`).
- **Quand en parler** : « Si vous avez déjà eu une dépression ou un trouble anxieux, parlez-en à
  votre médecin avant ou au début de l'arrêt, et aussi si l'humeur se dégrade nettement ou dure. »
  Puis, en ligne d'aide : « Si vous avez des idées de mort : appelez le 3114, gratuit, jour et nuit.
  En cas de danger immédiat : le 15 ou le 112. » **[validée, `lignesAide`]**
- **Invite** : « Si un moment tendu arrive, alors je… »

Appuis :
- Phrases 1 et 2 : PSD a6, phrases 1 et 3, mot pour mot. Derrière : LISTE l. 113 (stress et anxiété
  diminuent en moyenne après l'arrêt ; certitude faible pour l'anxiété, modérée pour anxiété et
  dépression mixtes, Cochrane [53]). « En moyenne » est obligatoire : LISTE l. 121 (20,7 % d'ex-fumeurs
  déclarent gérer moins bien leur stress, ce qui « interdit d'affirmer une amélioration pour tous »).
- Ce qui aide : REP l. 105 (« 10 à 15 minutes de marche rapide réduisent l'envie de fumer, les
  symptômes de sevrage et l'humeur négative », données expérimentales concordantes ; l'exercice est
  « un outil du moment ») ; REP l. 106 (plans « si… alors… » ciblés sur le stress).
- Quand en parler : REP l. 113 (antécédent ou présence de dépression ou de trouble anxieux : en
  parler au médecin avant ou au début) et l. 114 (humeur qui se dégrade au-delà de quelques semaines,
  ou nettement : médecin, tabacologue, Tabac Info Service) ; LISTE l. 105 (renvoi si la crainte porte
  sur l'anxiété ou la dépression). Ligne 3114 : REP l. 115, texte de `lignesAide`.
- Écartées :
  - « La respiration lente calme le stress. » : REP l. 109, « pas d'essai sur l'arrêt du tabac pour
    la respiration » (l'outil existe, mais la phrase en ferait une preuve).
  - « Le stress disparaît après l'arrêt. » : promesse (LISTE l. 103), contredite par LISTE l. 121.
  - « Accepter l'envie sans y céder » (ACT) : REP l. 107, données d'app (iCanQuit), mais la revue
    Cochrane sur la pleine conscience est sans bénéfice clair ; et c'est le travail de
    `outil-surfer`, pas une réponse à la crainte du stress.
  - Programmes d'humeur et varénicline en cas de dépression : REP l. 113, **transposition
    hasardeuse** signalée par le rapport (programmes menés par des soignants, populations déprimées) ;
    rien n'en est affiché, seul le renvoi au médecin reste.

### 2. « J'ai peur du manque » (`manque`)

- **Ce qu'on sait**
  1. « Pour la plupart des gens, le manque est le plus fort dans les premiers jours, puis diminue
     nettement au fil des semaines. » **[validée]**
  2. « Irritabilité, nervosité, tristesse, mal à se concentrer, sommeil perturbé, faim : ce sont
     souvent des signes de manque. » **[validée]**
  3. « Des envies peuvent revenir plus tard, surtout dans certaines situations. » **[validée]**
- **Ce qui aide** : « Il existe des aides contre le manque : un pharmacien ou un médecin peut
  conseiller. » **[validée]** → `outil-substituts` (second renvoi possible : dossier
  `pourquoi-si-dur`).
- **Invite** : « Si le manque se fait sentir, alors je… »

Appuis :
- Phrase 1 : PSD a4, phrase 1 ; LISTE l. 111 (affichable : le manque culmine dans les premiers jours,
  diminue nettement en quelques semaines). Phrase 2 : PSD a3, phrase 2 ; REP l. 120-121 (sommeil,
  concentration, irritabilité : signes de sevrage). Phrase 3 : PSD a4, phrase 2 ; LISTE l. 111 (« les
  envies peuvent persister par épisodes »). La phrase 3 est là exprès : REP l. 127, « le risque de
  rassurer à tort est réel » ; il faut annoncer l'existence des signes, leur caractère transitoire et
  leur traitement.
- Ce qui aide : retour du choix `c2` de PSD q2 et du choix `c3` de PDP q3, mot pour mot ; REP l. 121
  (les substituts réduisent ces signes) ; REP l. 8 (chaque réponse oriente vers les aides validées).
- Écartées :
  - « Le manque dure quatre semaines. » : durée fixe du manque (interdit de `controleDossiers.ts`) ;
    REP l. 45 dit « 4 semaines environ », non affiché.
  - « Les substituts font disparaître le manque. » : promesse ; la phrase de l'outil `outil-substituts`
    existe déjà, ce module n'en rajoute pas.

### 3. « J'ai peur d'être à cran avec mes proches » (`a-cran`)

- **Ce qu'on sait**
  1. « Être plus irritable est un signe de manque fréquent au début de l'arrêt. »
  2. « Comme les autres signes de manque, l'irritabilité est la plus forte les premiers jours, puis
     diminue au fil des semaines. »
- **Ce qui aide** : « Prévenir ses proches que les premiers jours peuvent être tendus, et se faire
  conseiller contre le manque par un pharmacien ou un médecin. » → `outil-substituts`.
- **Invite** : « Si je sens que je m'emporte, alors je… »

Appuis :
- Phrase 1 : PSD a3 (l'irritabilité en tête des signes de manque) ; REP l. 121 (« signes de sevrage,
  maximaux la première semaine »). Phrase 2 : PSD a4 ; REP l. 121 (« atténués en 4 semaines
  environ », non chiffré ici).
- Ce qui aide : prévenir ses proches est déjà dans l'app (défi `prepare-entourage`, « Dire à un
  proche que j'arrête, et quand. », `src/patient/defis/registreDefis.ts`) et le prompt de REP le range
  parmi l'acquis (REP l. 1) ; « que les premiers jours peuvent être tendus » vient de PSD a6 (« Les
  premiers jours sans fumer, on peut se sentir plus nerveux ou à fleur de peau ») ; REP l. 121 (les
  substituts les réduisent).
- Pourquoi une crainte à part : LISTE l. 32 la propose « comme item distinct, puisqu'elle est citée
  par 51 % des fumeurs dans FOCUS ». **Revers** : ce 51 % est le même chiffre que l'irritabilité de
  la ligne « manque » (LISTE l. 23), compté deux fois ; et la réponse recoupe celle du manque. Voir
  arbitrage 1.
- Écartée : « Vous risquez d'être irritable avec vos proches. » : pronostic sur la personne.

### 4. « J'ai peur de perdre mes moments à moi » (`moments-a-moi`)

- **Ce qu'on sait**
  1. « Avoir moins de goût pour les choses les premiers jours fait partie du manque, et les substituts
     nicotiniques l'atténuent. »
  2. « En moyenne, l'humeur positive s'améliore chez les personnes qui arrêtent. »
- **Ce qui aide** : « Le moment peut rester : c'est ce qu'on y met qui change. » → `outil-routine`.
- **Quand en parler** : « Si plus rien ne vous fait plaisir pendant plusieurs semaines, parlez-en à
  un médecin. »
- **Invite** : « Pour mon café ou ma pause, je… »

Appuis :
- Phrase 1 : REP l. 43 (l'anhédonie est un symptôme de sevrage, en U inversé sur les dix premiers
  jours ; les substituts « la suppriment presque complètement », essai contrôlé, données en temps
  réel) ; formulation de REP l. 64 (« les substituts nicotiniques l'atténuent ») et table l. 136
  (« Oui » à l'affichage). « Atténuent » est en deçà du rapport, exprès.
- Phrase 2 : REP l. 44 (Cochrane 2021 : affect positif plus élevé chez ceux qui arrêtent ;
  observationnel, hétérogène) ; table l. 137 (« Oui, sans chiffre » ; message proposé : « En moyenne,
  l'humeur positive s'améliore chez ceux qui arrêtent »).
- Ce qui aide : REP l. 64, mot pour mot ; REP l. 54 (« Garder le moment, en changer le contenu »).
  Renvoi : `outil-routine` (« changer un détail du rituel : lieu, ordre, boisson »). Nuance : REP l. 54
  propose de garder le lieu et l'horaire ; l'outil propose aussi de changer de lieu. Les deux changent
  « ce qu'on y met » ; la phrase ne tranche pas.
- Quand en parler : REP l. 60 (« humeur sans plaisir marquée ou qui dure au-delà de quelques
  semaines »).
- R9 : aucune phrase ne dit que la cigarette donnait du plaisir ; le moment est celui de la personne.
- Écartées :
  - « Le plaisir de fumer est une illusion. » : REP l. 65, disqualifie le vécu.
  - « Vous ne regretterez rien. » : promesse (REP l. 65).
  - « Les substituts oraux procurent une partie de la satisfaction. » (REP l. 54) : sous-entend une
    satisfaction tirée du tabac (R9).
  - « Prévoir chaque jour un plaisir » (activation comportementale) : REP l. 56, **transposition
    hasardeuse** signalée (fumeurs déprimés, essais menés par des soignants).
  - « Se récompenser en fin de journée » : REP l. 57, l'auto-récompense « n'a pas été étudiée ». (L'outil
    `outil-recompense` reste dans l'app ; il n'est pas le renvoi ici.)
  - « Réduire le café limite la nervosité et les troubles du sommeil. » : REP l. 58 sans référence ;
    voir « Signalé, non tranché ».

### 5. « J'ai peur de prendre du poids » (`poids`)

- **Ce qu'on sait**
  1. « La plupart des personnes prennent un peu de poids après l'arrêt, mais pas toutes : environ une
     sur six en perd. » **[validée]**
  2. « Même avec quelques kilos de plus, arrêter protège nettement le cœur et allonge la vie. »
     **[validée]**
- **Ce qui aide** : « Pendant l'arrêt, mieux vaut des repas réguliers et équilibrés qu'un régime
  strict. » **[validée]** → dossier `prise-de-poids`.
- **Invite** : « Si j'ai envie de grignoter, alors je… »

Appuis :
- Phrase 1 : PDP p1, phrase 1. Phrase 2 : PDP p7, phrase 3. Ce qui aide : PDP p5, phrase 1. Sources de
  ces phrases : `docs/patient/L4-apprendre-suite.md` §A (G1 du 2026-12-13). Concordant : LISTE l. 112
  (prise de poids variable, certaines personnes n'en prennent pas ; elle n'annule pas le bénéfice
  cardiovasculaire).
- Réserve d'objectif : PDP p0 dit que, pour qui diminue, « les études ne disent pas ce qui se passe
  pour le poids ». Les deux phrases parlent de « l'arrêt » ; elles restent justes pour qui diminue.
- Écartées :
  - « Vous ne grossirez pas si… » : promesse (LISTE l. 103).
  - « 4 à 5 kilos la première année » : chiffre affichable selon LISTE l. 112, déjà dans le dossier
    (PDP p2) ; inutile ici, le renvoi y mène.
  - « 80 à 84 % prennent du poids », « 10 à 15 % prennent 10 kilos ou plus » : non affichables (LISTE
    l. 119).

### 6. « J'ai peur de ne pas y arriver » (`ne-pas-y-arriver`)

- **Ce qu'on sait**
  1. « La plupart des ex-fumeurs ont essayé plusieurs fois. »
  2. « Une tentative passée renseigne sur ce qui a manqué : une aide plus forte, un moment mal
     préparé. »
  3. « Si c'est difficile, ce n'est pas un manque de volonté : la nicotine crée une vraie dépendance. »
     **[validée]**
- **Ce qui aide** : « Préparer à l'avance ce qu'on fera dans un moment précis aide ; avec un
  traitement et un accompagnement, les chances augmentent nettement. » → `outil-si-alors` (second
  renvoi possible : dossier `faux-pas-et-rechute`).
- **Quand en parler** : « Si vous avez repris rapidement plusieurs fois malgré une aide, un
  tabacologue ou Tabac Info Service peut revoir le traitement avec vous. »
- **Invite** : « Ce qui m'a manqué la dernière fois, et ce que je prévois cette fois : si…, alors
  je… »

Appuis :
- Phrase 1 : REP l. 20 (« environ 6 tentatives en moyenne avant un arrêt durable », Rigotti 2022
  [13]) ; table REP l. 134 (« Oui, en qualitatif » ; message proposé mot pour mot) ; LISTE l. 114
  (« la plupart des ex-fumeurs ont fait plusieurs tentatives », sans chiffre). Proche de FPR f6
  (« Plusieurs tentatives sont parfois nécessaires avant d'arrêter pour de bon. ») ; voir arbitrage 7.
- Phrase 2 : REP l. 36, formulation proposée, mot pour mot.
- Phrase 3 : PSD a1, phrase 1 ; REP l. 36 (« Plus la dépendance est forte, plus une aide compte. Ce
  n'est pas une question de volonté. »).
- Ce qui aide : première partie, table REP l. 140 (message proposé : « Préparer à l'avance ce qu'on
  fera dans un moment précis aide. ») et REP l. 26 (plans « si… alors… » : stratégie la mieux étayée
  pour cette ligne ; essai en ligne auto-administré) ; seconde partie, FPR f7, phrase 2, mot pour mot.
- Quand en parler : REP l. 32 (« plusieurs reprises rapides dans l'année malgré une aide » :
  tabacologue ou Tabac Info Service).
- Invite : LISTE l. 96 (la ligne écrite comme un plan « si… alors… ») ; REP l. 36 (ce qui a manqué).
- Écartées :
  - « Cette fois sera la bonne. », « Il suffit de vouloir. » : REP l. 37.
  - « Chaque tentative rapproche du succès. » : REP l. 21 et l. 37, **non établi** (les données vont
    dans les deux sens).
  - « Vous avez déjà tenu : vous savez donc le faire. » (FPR f3) : suppose une tentative passée, que
    la personne n'a pas forcément eue.
  - Tout nombre de tentatives, et « 15,1 % contre 27,1 % » : REP l. 135, décourageant et contredit.

### 7. « J'ai peur de ne pas tenir quand on fume autour de moi » (`entourage`)

- **Ce qu'on sait**
  1. « Être entouré de personnes qui fument rend l'arrêt plus difficile : ce n'est pas une question
     de volonté. »
  2. « Des proches qui encouragent et aident concrètement vont de pair avec la réussite ; les reproches
     et la surveillance, non. »
- **Ce qui aide** : « Faire des demandes précises : qu'on ne fume pas devant soi, ni à la maison ni en
  voiture, et qu'on ne propose pas de cigarette. » → `outil-refus` (second renvoi possible :
  `outil-si-alors`).
- **Invite** : « Si quelqu'un fume à côté de moi, alors je… »

Appuis :
- Phrase 1 : REP l. 86 (« Vivre avec des fumeurs réduit les chances d'arrêt » ; domicile sans tabac et
  moins d'amis fumeurs associés à l'arrêt) ; LISTE l. 55 (la présence d'autres fumeurs déclenche des
  reprises tardives). « Ce n'est pas une question de volonté » : reprise de PSD a1 et REP l. 36, pour
  que la phrase ne charge pas la personne.
- Phrase 2 : REP l. 89 (reproche et surveillance « s'associent » à une reprise plus précoce, aide
  concrète et encouragements à la réussite ; Cochrane [41]). Lien d'association, pas de cause : d'où
  « vont de pair ». Réserve de REP l. 88 : **renforcer** le soutien du conjoint n'a pas d'effet
  démontré (RR 1,04, certitude faible) ; la phrase ne dit donc pas aux proches quoi faire.
- Ce qui aide : REP l. 93 (demandes précises, mot pour mot dans le fond) ; REP l. 94 (plan « si…
  alors… » pour la pause ou la soirée). Le libellé de la crainte : LISTE l. 27 (pression, tentation).
- Écartées :
  - « Votre entourage vous fera reprendre. » : REP l. 97 ; mise en cause des proches.
  - « Si votre conjoint arrête aussi, vos chances sont bien meilleures. » : REP l. 97 et table l. 139,
    l'OR de 6 « fait dépendre la réussite d'autrui » ; « vos chances » est aussi un interdit de
    `controleDossiers.ts`.
  - « Arrêter à deux » : REP l. 95, une option, aucun essai ; voir arbitrage 8.
  - Libellé « J'ai peur de craquer quand on fume autour de moi » : « craquer » est un interdit
    (`controleDossiers.ts`).

### 8. « J'ai peur de ne plus me reconnaître sans cigarette » (`me-reconnaitre`)

- **Ce qu'on sait**
  1. « Se voir comme quelqu'un qui ne fume pas vient surtout en ne fumant pas. »
  2. « Chaque journée sans fumer rend ce choix un peu plus familier. »
- **Ce qui aide** : « Choisir ses mots aide : « j'ai choisi de ne pas fumer » est plus ferme que
  « j'essaie d'arrêter ». » → `outil-refus`.
- **Invite** : « Pour le dire à moi-même ou aux autres, je dirai… »

Appuis :
- Phrase 1 : REP l. 73 (« Le comportement change l'identité plus que l'inverse », cohorte néerlandaise).
  Pas de « peu à peu » : le même passage dit que 80 % des ex-fumeurs récents se disent déjà
  non-fumeurs (chiffre non affiché), ce qui ne va pas dans le sens d'un changement lent. Le « peu à
  peu » reste porté, comme message, par la phrase 2 (REP l. 79).
- Phrase 2 : REP l. 79, message proposé, mot pour mot.
- Ce qui aide : REP l. 72 (cohorte ITC : le groupe « fumeur qui essaie d'arrêter » reprend nettement
  plus que « fumeur qui a choisi de ne plus fumer », ex-fumeur ou non-fumeur ; « une règle ferme
  protège ») ; REP l. 79 (laisser la personne choisir son mot ; « je ne fume pas » comme règle plutôt
  que « j'essaie ») ; table l. 138. Renvoi : `outil-refus`, dont la phrase type est « Non merci, j'ai
  arrêté ».
- Limite dite : **aucune intervention identitaire utilisable seul n'est validée** (REP l. 75 : essai
  du « soi futur » négatif ; approches non consolidées). La fiche donne des mots, pas un exercice.
- Écartées :
  - « Vous êtes non-fumeur. » dès le premier jour : REP l. 80, peut sonner faux en cas de forte
    dépendance.
  - « Fumeur qui se prive » : REP l. 80.
  - « Une identité de fumeur fait reprendre. » : pronostic ; les rapports de cotes ne s'affichent pas
    (LISTE l. 120, REP l. 138).

## Craintes écartées faute de source, ou regroupées

| Crainte | Statut | Ce que disent les rapports | Ce qui manquerait pour l'afficher |
| --- | --- | --- | --- |
| L'ennui (« J'ai peur de m'ennuyer ») | **écartée faute de source** | LISTE l. 36 : « aucune donnée identifiée ; ne pas l'inclure sur une base factuelle ». REP l. 122 : motif de reprise « fréquemment rapporté », aucun essai d'intervention, « en rester à un message de préparation des temps creux » | Une étude qui documente l'ennui comme **crainte déclarée** avant ou pendant l'arrêt. La personne peut l'écrire comme crainte libre ; l'outil `outil-anti-ennui` reste dans l'app |
| Les effets indésirables des traitements | **écartée faute de réponse sourcée** | LISTE l. 35 : « inquiétude rapportée en clinique » (une revue [13]) ; aucune réponse dans REP (la question n'a pas été posée) | Une réponse tirée des RCP et de la HAS, relue en G1 (matière au dépôt : `docs/patient/L2-agir.md` §I). La crainte libre la couvre en attendant |
| Mal dormir, ne plus se concentrer | **regroupées** dans « le manque » | LISTE l. 33 : signes de sevrage reconnus, « fréquence en tant que crainte non mesurée » ; REP l. 120-121 | Rien : elles sont nommées dans la phrase 2 du manque (PSD a3) |
| Les situations à risque (alcool, soirées, coups durs) | **hors du module** | LISTE l. 34 : déclencheurs de reprise, pas des craintes | Rien : les outils `outil-refus` et `outil-si-alors` les traitent |
| « Perdre le contrôle » | **écartée** | LISTE l. 104 : items catastrophistes du questionnaire SAEQ, à éviter | — |

## Les textes des écrans

Voix : « vous » pour l'app, « je » pour les libellés et les lignes de la personne (comme les dossiers
et les défis). Toutes ces phrases sont **proposées** (non sourcées au sens clinique : ce sont des
textes d'usage, qui disent comment se servir de l'écran), sauf mention.

### Titre et introduction

- **Titre du module** : « Je dépasse mes craintes » (décision du 2026-12-15).
- **Introduction** :
  1. « Arrêter de fumer fait souvent naître des craintes, et beaucoup de personnes se posent les
     mêmes questions. »
  2. « Choisissez une crainte : vous verrez ce qu'on en sait, ce qui aide, et vous pourrez noter ce
     que vous ferez. »
  3. « C'est une aide pour y réfléchir. Chaque écran peut être passé. »
- **Bouton** : « Commencer » ; **lien** : « Plus tard ».

Appuis : phrase 1, consigne qui normalise (LISTE l. 93, avis d'experts) ; phrase 3, « aide à la
réflexion » (décision du 2026-12-15, « Revers assumés » ; LISTE l. 76 et REP l. 8 : aucun effet
démontré d'un tel contenu lu seul). L'introduction vaut pour les trois objectifs (« Arrêter » couvre
celui qui prépare, diminue ou a arrêté).

### Écran de choix

- **Consigne** : « Laquelle compte le plus pour vous aujourd'hui ? »
- **Sous la consigne** : « Vous pourrez en choisir d'autres. »
- **Les huit cases** : les libellés du tableau plus haut, dans cet ordre.
- **Sous la liste** : « Écrire la mienne » ; « Aucune de ces craintes » ; « Je préfère passer ».

Appuis : consigne et « commencer par une seule crainte, avec la possibilité d'en ajouter » : LISTE
l. 93 ; « aucune de ces craintes » et « je préfère passer » toujours prévus : LISTE l. 95. Voir
arbitrage 2 (une à la fois ou plusieurs).

### Une crainte ouverte

- **Intitulés des trois temps** : « Ce qu'on sait » · « Ce qui aide » · « Ce que je ferai ».
- **Sous « Ce que je ferai »** : « Facultatif. Écrire un plan précis aide : « si…, alors je… ». »
- **Bouton du renvoi** : le titre de l'outil ou du dossier visé (« Bouger 10 minutes », « Et le
  poids ? »…), tel qu'il est déjà écrit dans l'app.
- **Ligne fixe, en bas de chaque crainte** : « Tabac Info Service répond au 39 89, sans surtaxe. »
  **[validée, FPR f7, première partie]** (voir arbitrage 4).
- **Boutons** : « Garder » (enregistre la ligne) ; « Revenir à mes craintes ».

Appuis : « Écrire un plan précis aide » : LISTE l. 81 et l. 96, REP l. 26 (méta-analyse des plans
« si… alors… », hétérogène ; donnée la plus proche du module : « obstacle et plan, jamais l'obstacle
seul »). Ligne fixe : REP l. 128 (« À rappeler à chaque réponse, en ligne fixe et consultable sans
réseau : Tabac Info Service, 39 89 »).

### Écrire sa crainte

- **Titre** : « Ma crainte »
- **Amorce du champ** : « J'ai peur de… »
- **Bouton** : « Garder » ; **lien** : « Annuler ».
- Une crainte écrite n'est jamais relue ni classée par l'app : elle s'affiche telle quelle dans la
  liste, avec ses trois temps ci-dessous.

### Réponse à une crainte écrite par la personne

Pas de réponse sourcée propre : la personne a écrit ce qu'elle veut, l'app ne la connaît pas. Texte
générique, le même pour toute crainte libre :

- **Ce qu'on sait** : « Pour cette crainte-là, l'app n'a pas de réponse toute faite. »
- **Ce qui aide** : « Vous pouvez en parler à un médecin, une sage-femme, un infirmier ou un
  pharmacien, ou appeler Tabac Info Service au 39 89, sans surtaxe. »
- **Invite** : « Si cette crainte se présente, alors je… »

Appuis : liste des professionnels, PDP p8 et PSD a7 (mêmes mots, même ordre) ; « sans surtaxe », FPR
f7 ; REP l. 128 (rappel du 39 89) ; REP l. 127 (ne pas rassurer à tort : aucune réponse inventée). La
première phrase dit franchement qu'il n'y a pas de réponse ; c'est voulu (invariant 5).

## Signalé, non tranché (doute clinique)

- **Le café.** REP l. 58 : sans le tabac, la caféine s'élimine moins vite et son effet augmente ;
  réduire le café limiterait nervosité et troubles du sommeil. **Aucune référence propre** dans le
  rapport. Au dépôt, `docs/patient/L2-agir.md` §I range la caféine parmi les substances citées par
  plusieurs RCP de substituts (« Médicaments à réévaluer »), sans conseil de réduire le café. Non
  affiché.
- **Retirer le patch au coucher** (REP l. 120, pour le sommeil) : **contredit** par les sources
  françaises du dépôt (`L2-agir.md` §I, ligne « Sommeil » : retrait au coucher prévu pour le seul patch
  de 16 h ; les patchs de 24 h restent en place). Non affiché.
- **Traitement psychiatrique en cours** (REP l. 116 : clozapine, olanzapine ; prévenir le prescripteur
  avant l'arrêt) : sans référence propre dans le rapport, mais appuyé par les RCP (`L2-agir.md` §I) et
  déjà couvert dans l'app (« Bien utiliser mes substituts », section « Les limites »). Voir
  arbitrage 6.

## Arbitrages

1. **« À cran avec mes proches » : crainte à part, ou fondue dans « le manque » ?** (fiche 3)
   - (a) **À part** : huit craintes. *À raison* : LISTE l. 32 la propose comme item distinct ; la
     crainte porte sur la relation, pas sur le corps, et l'invite diffère. *Revers* : la réponse
     recoupe celle du manque, et le 51 % qui la justifie est le même chiffre compté deux fois.
   - (b) **Fondue** : sept craintes ; la phrase 2 du manque nomme déjà l'irritabilité. *Revers* : la
     personne qui pense à ses proches ne se reconnaît pas dans « J'ai peur du manque ».
   - **Recommandation : (a).** *Revers* : une ligne de plus à l'écran de choix.

2. **Une crainte à la fois, ou plusieurs cochées ?** (écran de choix)
   - (a) **Une à la fois** : on en choisit une, on la travaille, on peut en ajouter ensuite. *À
     raison* : avis d'experts, LISTE l. 93. *Revers* : la décision dit « coche ses craintes ».
   - (b) **Plusieurs cochées d'un coup**, puis chacune s'ouvre. *À raison* : la décision ; on voit
     tout de suite ce qui compte. *Revers* : plusieurs craintes ouvertes d'un coup, c'est l'attention
     portée au négatif dont parle LISTE l. 76 (aucune étude ne le mesure, dans un sens ou l'autre).
   - **Recommandation : (b), avec la consigne « Laquelle compte le plus pour vous aujourd'hui ? »** qui
     invite à commencer par une. *Revers* : la consigne au singulier sur une liste à cases multiples
     peut surprendre ; la maquette (S4) le montrera.

3. **« Quand en parler » : un quatrième temps sur trois craintes (stress, moments à moi, ne pas y
   arriver), ou rien ?**
   - (a) **Le garder**, sous « ce qui aide ». *À raison* : REP donne pour ces trois craintes un seuil
     d'orientation précis (l. 113-114, l. 60, l. 32), et pour le stress c'est une question de
     sécurité (dépression, 3114). *Revers* : la fiche passe de trois temps à quatre.
   - (b) **Le fondre dans la ligne fixe du 39 89.** *Revers* : on perd le seuil (« pendant plusieurs
     semaines », « avant le début de l'arrêt ») et le 3114.
   - **Recommandation : (a).** *Revers* : trois fiches plus longues que les autres.

4. **La ligne fixe : quoi, et où ?** REP l. 128 demande à chaque réponse le 39 89, les substituts et
   le 3114.
   - (a) **Le 39 89 sur chaque crainte, le 3114 sur la seule crainte du stress.** *À raison* : le
     3114 est déjà dans l'app (point du jour, Mon parcours) ; le répéter sur « J'ai peur de prendre du
     poids » serait déplacé. *Revers* : un écart avec la consigne de REP.
   - (b) **Les trois sur chaque crainte.** *Revers* : trois lignes d'aide sous chaque fiche ; « les
     substituts » sur « J'ai peur de ne plus me reconnaître » n'a pas de sens.
   - (c) **Une seule fois, à l'introduction.** *Revers* : la personne qui ouvre une crainte depuis
     Outils ne la voit pas.
   - **Recommandation : (a).**

5. **Une même liste pour les trois objectifs ?** LISTE l. 97 propose d'adapter : pour « j'ai arrêté »,
   privilégier l'identité, les situations à risque et la reprise.
   - (a) **Même liste, même ordre pour tous.** *À raison* : chaque fiche est juste pour les trois
     objectifs (relu) ; « J'ai arrêté » n'a pas le module d'office (décision), il l'ouvre depuis
     Outils. *Revers* : pour qui a arrêté, « J'ai peur du manque » arrive avant « ne plus me
     reconnaître » ; pour qui diminue, la fiche 8 (« Chaque journée sans fumer… ») parle d'un arrêt
     qui n'est pas encore son objectif — juste, mais moins proche de lui.
   - (b) **Ordre propre à « J'ai arrêté »** : identité et entourage en tête. *Revers* : deux listes à
     maintenir, sans donnée de fréquence propre à ce profil.
   - **Recommandation : (a).**

6. **Le traitement en cours (crainte du stress) : ajouter une phrase ?**
   - (a) **Ajouter**, à « Quand en parler » du stress, la phrase validée de PDP p8 : « Si vous avez une
     maladie ou un traitement en cours, prévenez votre médecin de votre projet d'arrêt : certains
     suivis et certains traitements changent à l'arrêt du tabac. » *À raison* : REP l. 116, et la
     phrase a déjà passé la G1. *Revers* : la fiche du stress devient la plus longue.
   - (b) **Ne rien ajouter** : « Bien utiliser mes substituts » le dit déjà. *Revers* : qui ouvre la
     crainte du stress sans substituts ne le lira pas.
   - **Recommandation : (a).**

7. **Reprendre les phrases validées des dossiers mot pour mot, ou réécrire ?**
   - (a) **Mot pour mot** (dix phrases marquées [validée], plus la ligne du 3114 et la ligne fixe). *À raison* : déjà relues en G1 ; une seule
     voix dans l'app. *Revers* : qui a lu le dossier relit les mêmes phrases.
   - (b) **Réécrire** plus court. *Revers* : une nouvelle relecture, et deux formulations du même fait
     dans l'app.
   - **Recommandation : (a).** Une exception, fiche 6 : « La plupart des ex-fumeurs ont essayé
     plusieurs fois » (REP, plus net) plutôt que FPR f6 (« Plusieurs tentatives sont parfois
     nécessaires… »). *Revers* : deux phrases voisines dans l'app, l'une plus affirmative.

8. **« Arrêter à deux » : le dire dans la crainte de l'entourage ?**
   - (a) **Non.** *À raison* : REP l. 95, aucun essai ; la proposer ferait dépendre l'arrêt d'un autre
     (REP l. 97).
   - (b) **Oui, en option** : « Si un proche veut arrêter aussi, il peut appeler Tabac Info Service. »
     *Revers* : une phrase de plus, sur une donnée seulement observationnelle.
   - **Recommandation : (a).**

## Ce que tu rends à cet arrêt

1. **La liste des huit craintes**, validée, corrigée ou réduite (libellés compris).
2. **Pour chaque crainte, « ce qu'on sait », « ce qui aide » avec son renvoi, « quand en parler » s'il
   y a lieu, et l'invite** : validés mot pour mot, ou corrigés.
3. **Les textes d'écran** (introduction, écran de choix, crainte ouverte, crainte écrite, réponse à
   une crainte écrite) : validés ou corrigés.
4. **Une réponse à chacun des huit arbitrages.**
5. **Les craintes écartées** : d'accord pour ne pas afficher l'ennui ni les effets des traitements ?

S4 (maquette) et S6 (code) ne partent pas sans (1) à (4).

## Ce que le code devra savoir (pour S6)

- Huit craintes, identifiants `stress`, `manque`, `a-cran`, `moments-a-moi`, `poids`,
  `ne-pas-y-arriver`, `entourage`, `me-reconnaitre`, dans cet ordre ; une crainte libre n'a pas
  d'identifiant de la liste et prend le texte générique.
- Renvois vérifiés au 2026-12-15 : `outil-bouger`, `outil-si-alors`, `outil-substituts`,
  `outil-routine`, `outil-refus` (`src/content/tabac/outils.ts`) ; dossiers `pourquoi-si-dur`,
  `prise-de-poids`, `faux-pas-et-rechute` (`src/content/tabac/dossiers/index.ts`). Les défis ouvrent
  déjà un outil par identifiant (`LienDefi`, `registreDefis.ts`) : même forme possible.
- Le contrôle automatique des textes (`controlerTextes` de `controleTextes.ts`, et les interdits de
  `controleDossiers.ts` s'ils s'appliquent) se fait sur le texte codé. Relu à la main ici, puis les
  61 textes retenus (libellés, phrases, invites, textes d'écran) passés une fois par `controlerTexte`
  et les motifs de `INTERDITS_L4` (script de session, hors dépôt) : 0 infraction. Aucune
  phrase retenue ne contient de pourcentage, de dose, de marque, de « votre / vos » suivi d'un mot de
  la liste, de « vos chances », de « craquer », « rechuté » ou « échoué », ni de durée chiffrée.
- Rien de « Formulations écartées » ni de « Signalé, non tranché » n'entre au code.
