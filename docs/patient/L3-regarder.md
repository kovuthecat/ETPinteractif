# L'outil « Regarder » — doc d'autorité du texte de l'outil et des phrases des cinq animations

> **Statut : texte validé (G1 du 2026-12-14).** Thibault a relu chaque ligne à l'arrêt de la
> vague 2 du plan P15, tranché les huit arbitrages et rendu ses choix sur la maquette et sur la
> planche du logo ; S6 les a reportés ici le 2026-12-14 (source : ses messages du 2026-12-14,
> relayés par l'orchestrateur dans `plans/P15/S5.reponses.md`). Chaque texte porte son statut :
> **validé**, **corrigé** (avec la correction de Thibault, mot pour mot) ou **refusé** (barré, gardé
> pour qu'un test vérifie qu'il ne s'affiche pas). La forme des écrans est dans « Forme arrêtée ».
>
> Rédigé le 2026-12-14 (plan P15, session S5). Étape 4 du circuit `recherche-preuve-etp` : la source
> brute est déposée (P15/S2), ce doc la cite sans la retoucher.
>
> **Sources** :
> - **Rapports OpenEvidence** (bruts, posés le 2026-12-14, P15/S2) :
>   `docs/evidence-tabac/2026-12-14-rapport-openevidence-app-patient-regarder-q1.md` (« Q1 » :
>   regarder, sons, durée, pour qui, niveau de preuve) et `…-q2.md` (« Q2 » : phrases d'acceptation,
>   durée d'une envie, risques, formulations, métaphores). Prompt à côté :
>   `…-prompt-openevidence-app-patient-regarder.md`. Deux requêtes sur deux accordées.
> - **Relevé public français** (P15/S2) : `docs/evidence-tabac/2026-12-14-sources-documentaires-regarder.md`
>   (« H1 » à « H4 » : trois réponses de Tabac Info Service et le référentiel HAS de 2016).
> - **Textes déjà validés, repris** : la formule « faire autre chose pendant que l'envie est là »
>   (`docs/patient/L3-tenir-ajouts.md` §P, « L3-aj §P ») ; la règle « L'exercice dure 3 minutes. »
>   (`docs/patient/L4-apprendre.md` §C, ligne 10 du tableau, « L4 §C ») ; la provenance des sons
>   (`docs/patient/sons-regarder.md`, « Sons »).
> - **Maquette** : `design/maquettes/regarder.html` (P15/S3, « la maquette ») — où chaque mot
>   s'affiche, combien de phrases par animation, et à quel moment de la séquence.
>
> **Convention de citation** : « Q1 §3 [10] » = rapport Q1, section 3, référence n° 10 de ce
> rapport ; « Q1 synthèse » = paragraphe d'ouverture ; « Q1 carte » = son tableau « Carte des preuves
> et des transpositions » ; « Q2 §3 tableau » = le tableau de la section 3 de Q2. Une phrase marquée
> **« consigne d'usage, sans source »** dit comment se servir de l'écran, rien de médical (même
> convention qu'en L4 §C, G1 n° 6). Une phrase marquée **« image seule, n'affirme rien »** décrit ce
> qu'on voit à l'écran et ne dit rien de l'envie ni de la personne.

## En attente — ne se code pas

Le texte de l'outil, les mots des écrans et toutes les phrases sont validés (G1 du 2026-12-14) :
**rien de ce qui suit n'empêche S8 à S12 de démarrer.** Un seul point reste ouvert :

- **`son-retenu`** — « Le son est allumé : vous l'aviez choisi. » (ligne de 3 secondes à
  l'ouverture quand « son allumé » a été retenu). **Non tranché** par Thibault ; sa recommandation
  est de ne pas l'afficher. Bloque : **S8** pour ce seul message — S8 ne l'affiche pas, ne l'écrit pas
  dans `textes.ts`, et code le reste du son tel que « Forme arrêtée » le dit (le son monte en
  2 secondes, rien d'autre). S'il est tranché « afficher » plus tard, il entre par une session à part.

**Signalement clinique (non bloquant, à l'attention de Thibault)** : à la relecture G1, tu as retiré
du `principe` la phrase « Regarder une scène comme celles-ci pendant une envie de fumer n'a pas
encore été étudié ». C'était le seul endroit où l'outil disait que **son usage précis n'a jamais été
étudié** (C1). Avec l'arbitrage n° 1 (d), aucune étiquette de preuve ne l'affiche non plus. Le texte
restant ne promet rien sur l'envie, mais ne le dit plus. Ta réponse à l'arbitrage n° 1 disait que
cette phrase « reste en place » ; la relecture G1, plus précise (« Le principe devient : … »), est
celle qui est reportée. Aucune mention n'est ajoutée ailleurs : S6 n'écrit pas de phrase nouvelle.
Si tu veux garder ce point quelque part, c'est une phrase à poser et à relire (plan à part).

## En trois lignes

- **Ce que ça change pour toi** : ici sont tous les mots de « Regarder » — la carte, l'écran de
  choix, le bouton du son, la fin de séquence, les phrases des cinq animations (treize retenues, plus
  leurs variantes pour le mouvement réduit) et la mention des auteurs des sons —, chacun avec sa
  source et son statut après ta relecture du 2026-12-14 ; c'est ce que les sessions S8 à S12
  recopieront mot pour mot, dans la forme écrite sous « Forme arrêtée ».
- **Ce que disent les études, sans détour** : personne n'a jamais étudié le fait de regarder une
  animation pendant une envie de fumer. L'outil se justifie au plus par la détente sur le moment,
  appuyée sur des études en population générale ; le texte ne promet rien sur l'envie. Depuis la
  relecture G1, il ne dit plus que cet usage n'a pas été étudié (signalement en tête).
- **Ce que tu as rendu le 2026-12-14** : ta relecture ligne par ligne (une phrase retirée du
  principe, la seule correction), tes réponses aux huit arbitrages (dont : **aucune étiquette de
  preuve** sur la carte, et une phrase unique pour les pierres), tes choix sur la maquette de l'outil
  et sur la planche du logo (ceux du logo sont dans `docs/patient/animations-envie.md`). Reste ouvert :
  le seul message `son-retenu` (« En attente »).

## Ce qui manque, dit d'emblée

- **Les deux rapports existent et sont complets** : aucun ne porte la mention d'une réponse
  incomplète (code 1). Aucune phrase de ce doc n'est donc marquée « sans source — à ne pas valider »
  pour cause de rapport absent.
- **Le relevé français est mince et lu par un outil qui résume** : trois réponses de Tabac Info
  Service, toutes « à revérifier au navigateur » avant reprise mot pour mot (relevé, « Règle de
  lecture ») ; le référentiel HAS de 2016 n'a pas pu être ouvert (H4, fichier trop lourd) ; aucune page
  de Santé publique France hors Tabac Info Service ; la Société francophone de tabacologie n'a pas été
  ouverte. **Aucun texte de l'outil ne s'appuie sur une citation française** : les sources françaises
  ne servent ici que de contre-exemples (durée d'une envie) ou d'arrière-plan (« changer d'activité »,
  relaxation) pour l'arbitrage n° 1.
- **Aucune source française ne parle de regarder une scène ou d'écouter des sons de nature face à
  l'envie** (relevé §4, attendu).
- **Le doc jumeau de « Jouer » n'existe pas** : `docs/patient/L3-jouer.md` (plan P13, session S4)
  n'est pas encore écrit. La règle « mêmes mots d'outil » est tenue par la formule déjà validée de
  L3-aj §P, reprise mot pour mot ; **le niveau de preuve n'a pas été tranché pour « Jouer »** : cet
  arbitrage (n° 1) se pose ici le premier. Revers : quand P13/S4 posera le sien, les deux réponses
  devront être comparées pour ne pas se contredire.
- **Quelques renvois des rapports sont faibles** : Q1 [25] et Q2 [4] (une revue de cardiologie) sont
  cités pour la position de l'OMS 2024 ; Q1 [20] (une étude d'imagerie cérébrale sur les sons) l'est
  pour la théorie de la restauration de l'attention. Aucun texte de l'outil ne repose sur ces seuls
  renvois.

## Ce que disent les sources

Constats numérotés, repris par les textes plus bas (« C3 » = constat n° 3).

**Sur l'effet de l'outil**

1. **Rien n'a été étudié pour cet usage.** Aucune étude n'a testé le fait de regarder passivement une
   animation de nature, avec ou sans son, pendant une envie de fumer, chez des fumeurs qui arrêtent,
   en mesurant l'envie (Q1 synthèse ; Q2 synthèse). Tout ce qui suit est **transposé**.
2. **La nature apaise, en population générale — preuve faible.** L'exposition à la nature (réelle ou
   virtuelle) baisse l'affect négatif, avec une hétérogénéité extrême et un risque de biais élevé ;
   les vidéos de nature baissent le stress, plus nettement avec des sons naturels qu'en silence
   (Q1 §1 [1-2] ; Q1 carte). Transpositions signalées : population générale → fumeurs ; photos et
   vidéos → animation dessinée (Q1 carte).
3. **Chez le fumeur, deux études de laboratoire, contradictoires — preuve très faible.** Des fumeurs
   qui n'essayaient pas d'arrêter ont fumé un peu moins après des photos de nature, sans que l'envie
   soit mesurée (Wu 2019) ; une étude de 2026 ne retrouve aucun effet sur la demande de cigarettes
   (Q1 §1 [4][6]).
4. **Regarder est probablement moins efficace qu'une tâche active**, et rien ne le compare à « ne rien
   faire ». Chez le fumeur, une tâche visuelle active réduit l'envie davantage qu'un écran passif ; un
   regard passif occupe peu la mémoire visuelle (Q1 §1 [5][9]). Dans l'essai de référence, l'envie
   baissait aussi devant l'écran passif : la décroissance naturelle de l'envie peut suffire à
   expliquer un effet « regarder » (Q1 §1). **Conséquence** : aucune comparaison avec « Jouer » ni
   avec un autre outil.
5. **La distraction aide sur le moment, pas au-delà** : elle réduit l'envie sur le moment autant que
   la réévaluation, mais seule la réévaluation garde un effet lors d'une nouvelle exposition
   (Q1 §1 [14]).
6. **Le son n'agit pas sur l'envie d'après ce qu'on sait.** Chez le fumeur : aucune étude, et une
   tâche d'imagerie auditive ne réduisait pas l'envie (Q1 §2 [5] ; Q2 « Ce qui complète » [6]). En
   population générale : les sons naturels abaissent la fréquence cardiaque, la tension et la
   respiration, sans changer le stress perçu ; le chant d'oiseaux réduit l'anxiété (Q1 §2 [8][15-16]).
   **Conséquence** : le son est un confort, jamais présenté comme agissant sur l'envie ; son coupé
   par défaut, adapté à l'usage en public (Q1 §2 ; Q2 §3 tableau).

**Sur la durée**

7. **Trois minutes n'ont aucun appui propre** : le repère vient d'une tâche active (Tetris), pas du
   regard ; aucune étude dose-réponse. À présenter comme une durée **courte**, jamais comme une
   durée **efficace** ; proposer d'enchaîner un autre outil si l'envie est encore là (Q1 §3).
8. **Aucune mesure solide ne dit combien dure une envie** : les études par mesures répétées montrent
   qu'elle varie et prédit la consommation, pas la durée d'un épisode ; les durées « de quelques
   minutes » des messages grand public ne reposent pas sur ce type de mesure (Q2 §2 [15-18]). Tabac
   Info Service donne trois formulations différentes sur trois pages (« deux minutes » en moyenne,
   « 2 à 3 minutes », aucune durée), sans source (relevé §1, H1, H2, G2). **Ce sont des
   contre-exemples, non repris.**
9. **Promettre qu'elle « sera passée » est nocif** : les interventions brèves ne réduisent pas l'envie
   immédiate ; une promesse non tenue fait lire l'outil comme raté et le moment comme un échec
   personnel, terrain du « c'est fichu, autant fumer » (Q2 §2 [1-2]). Formulations soutenues par Q2
   §2 : « Cette séquence dure environ 3 minutes. » « Vous pouvez l'arrêter quand vous voulez. »

**Sur le cadre et les mots**

10. **Accepter l'envie, plutôt que la chasser, est la transposition la moins fragile** : dans les
    essais brefs de « surfer sur l'envie » et de pleine conscience, l'envie ne baisse pas, mais la
    personne fume moins ensuite (laboratoire, étudiants, consignes guidées de 6 à 11 minutes ; Q2 §1
    [1-2][12]). La revue Cochrane ne montre pas de bénéfice net de la pleine conscience sur l'arrêt
    (Q2 synthèse [3]).
11. **Chasser l'envie expose au rebond** (suppression de pensée : Q2 « Ce qui complète » [7]) :
    jamais « chassez », « n'y pensez plus », « oubliez l'envie » (Q2 §1 tableau ; L3-aj §P).
12. **Un seul cadre, pas deux** : présenter l'outil à la fois comme distraction et comme
    acceptation donne une consigne contradictoire (Q2 §1 [7][13-14]). Le cadre retenu ici est celui
    de « Jouer », déjà validé en L3-aj §P : **faire autre chose pendant que l'envie est là** — on ne
    cherche pas à la faire partir, on pose les yeux ailleurs. Q2 §1 propose d'aller plus loin
    (l'image comme point d'ancrage, avec des allers-retours vers l'envie) : c'est l'arbitrage n° 2.
13. **Inviter à suivre l'image des yeux** (« Suivez la vague des yeux ») pourrait ajouter un peu de
    charge visuelle : **inférence, pas résultat** (Q1 §1, « Piste de conception » [5] ; Q2 §1 tableau,
    « Ancrage visuel »). C'est l'appui des phrases d'invitation plus bas.
14. **Pour qui** : une personne trop fatiguée ou tendue pour une tâche active pourrait tirer bénéfice
    d'un regard passif — plausible, non démontré pour l'envie (Q1 §4 [20]). Chez qui l'envie est très
    forte ou la dépendance élevée, renvoyer vers les substituts nicotiniques (Q1 §4 [11-12]).
15. **Aucune recommandation n'évalue un outil à regarder** : ni la HAS 2014, ni la Société
    francophone de tabacologie, ni Santé publique France / Tabac Info Service, ni NICE ; la HAS met au
    centre l'accompagnement de type TCC et les traitements ; l'OMS 2024 dit que la pleine conscience
    seule ne remplace pas les stratégies validées (Q1 §5 ; Q2 « Recommandations » [5][30][32]). Tabac
    Info Service conseille de « S'occuper ou changer d'activité » (H1) et des exercices de relaxation
    (H2, H3) — à revérifier au navigateur, et aucune de ces pages ne parle de regarder quelque chose.
16. **Ce que le rapport propose d'afficher, et d'éviter** (Q1 §5) : « Les paysages naturels aident
    beaucoup de personnes à se détendre. Leur effet sur l'envie de fumer a encore été peu étudié. C'est
    une aide pour traverser un moment, pas un traitement. » À éviter : « scientifiquement prouvé »,
    tout chiffre ou pourcentage, toute promesse sur l'arrêt, toute comparaison favorable avec les
    traitements.

**Sur les images** (rien de ce qui suit n'est un texte ; ce sont des repères pour le dessin et pour
ton œil)

17. **Signaux du tabac** : les objets du tabac et les lieux où l'on fumait déclenchent l'envie ;
    aucune étude ne dit si un ciel gris agit comme signal. Repères : pas de volutes fines grises, de
    braise, de point orange lumineux, de cendre ; nuages blancs et volumineux ; pas de café, de balcon
    ni de fenêtre au lever du jour (Q2 §3 tableau [18-21]).
18. **Métaphores** (Q2 §5) : seule la **vague** est documentée dans l'accompagnement du sevrage
    (« surfer sur l'envie ») — la montrer qui monte puis redescend, sans déferlante qui submerge ; le
    **ciel** (nuages qui passent) est un classique de la pleine conscience, non évalué chez le fumeur,
    et « se dégage » peut se lire comme une fin promise ; le **lever du jour** est le plus exposé (le
    matin est le moment de la première cigarette) ; les **ronds dans l'eau** forment un motif à
    risque s'ils sont contrastés ; les **pierres** : jamais de chute (elle se lirait comme une
    rechute). Aucune métaphore n'est à écarter sur preuve ; le ciel et le lever du jour sont à tester
    auprès de fumeurs avant diffusion.
19. **Sécurité visuelle** (Q2 §3 tableau : ligne « Épilepsie photosensible » [25-26] pour les
    éclairs, les reflets, les cercles et le rouge ; ligne « Mouvement, vertiges » [27-29] pour la
    suite) : au plus trois éclairs par seconde ; pas de
    scintillement du soleil sur l'eau ; ronds et vagues à faible contraste ; pas de saut brusque de
    lumière ni de rouge saturé au lever du jour ; respecter « réduire les animations » ; pas de zoom,
    de parallaxe ni d'horizon qui tangue ; le rapport demande un bouton de pause toujours visible
    (arbitrage n° 7).
20. **Le soir** : l'écran avant le sommeil est associé à un sommeil moins bon, et l'envie au lit est un
    moment difficile ; pas d'enchaînement automatique, écran de fin calme (Q2 §3 tableau [22-24]).

**Ce qui n'est pas étayé, dit comme tel** : un effet de l'outil sur l'envie (C1, C3) ; un effet du
son sur l'envie (C6) ; trois minutes comme durée utile (C7) ; toute durée d'une envie (C8) ; un
bénéfice pour l'arrêt (C15, C16).

## Le texte de l'outil   — texte validé (G1 du 2026-12-14)

Aux champs de `Outil` (`src/content/tabac/outils.ts`). Contrôle fait à la main : chaque texte passe
les `INTERDITS` de `src/content/tabac/controleTextes.ts` (aucune tournure « votre envie » ni « vos
envies », aucun pourcentage, aucune promesse de traitement), et ne contient ni « cigarette » ni
« fumée ». Depuis la correction du `principe`, « envie de fumer » n'est plus écrit dans le texte de
l'outil (les autres outils l'écrivent dans leur `principe`) ; « envie » reste dans l'accroche, la
proposition et la consigne.

| Champ | Texte | Statut (G1 du 2026-12-14) | Motif sourcé |
| --- | --- | --- | --- |
| `titre` | « Regarder » | validé | Nom tranché par la décision du 2026-12-14. |
| `accroche` | « Faire autre chose pendant que l'envie est là : regarder une scène calme. » | validé | Formule de « Jouer », validée en L3-aj §P, mot pour mot (C12). Aucune durée : la phrase contient « envie » (C8, et le contrôle de S8). |
| `principe` | « Les paysages de nature aident beaucoup de personnes à se détendre. C'est une aide pour traverser un moment, pas un traitement. » | **corrigé** — Thibault a retiré « Regarder une scène comme celles-ci pendant une envie de fumer n'a pas encore été étudié » ; texte ci-contre mot pour mot (voir le signalement en tête) | Q1 §5, « affirmation exacte » (C16). « Se détendre » : population générale, preuve faible (C2). Texte proposé par S5, refusé dans cette forme : « Les paysages de nature aident beaucoup de personnes à se détendre. Regarder une scène comme celles-ci pendant une envie de fumer n'a pas encore été étudié : c'est une aide pour traverser un moment, pas un traitement. » |
| `proposition` (« Comment faire ») | « Choisissez une scène et laissez vos yeux la suivre. Pas besoin de lutter contre l'envie : elle peut rester là pendant que vous regardez. Quand on est trop fatigué ou trop tendu pour faire quelque chose, regarder peut suffire à se poser. Le son est coupé au départ : vous pouvez l'allumer, avec des écouteurs si vous êtes entouré. Si l'envie reste très forte, recommencez, choisissez un autre outil, ou pensez aux substituts nicotiniques, qui peuvent aider. » | validé (phrase 5 gardée : arbitrage n° 8 a) | Phrase 1 : Q2 §1 tableau, « Ancrage visuel » ; Q1 §1, piste (C13, inférence). Phrase 2 : Q2 §1 tableau (« Pas besoin de lutter ») ; acceptation sans suppression (C10, C11), dans le cadre unique de C12. Phrase 3 : Q1 §4, formulation soutenue (C14, plausible, non démontré). Phrase 4 : Q2 §3 tableau, « Son en public », formulation soutenue (C6). Phrase 5 : Q1 §3 (proposer un autre outil, C7) ; Q1 §4 et Q1 synthèse (associer aux traitements validés, C14). |
| `preuve` | **aucune étiquette** | arbitrage n° 1 (d) : rien ne s'affiche — motif de Thibault : un affichage de preuve pourrait produire un effet nocebo | Changement de contrat : voir la tête de « Ce que le code devra savoir ». |
| `consigneFiche` | « Je regarde une scène calme pendant que l'envie est là, sans lutter. » | validé | Champ obligatoire du type, **jamais imprimé** : l'outil n'entre pas dans la consultation ni dans son livret (`reserveApp`). Mêmes appuis que l'accroche et la phrase 2 de la proposition. |

**Déjà tranché, écrit comme acquis** (décision du 2026-12-14 et fiche S5, sans arbitrage) : outil
**transverse** (`situations: []`, `transverse: true`, pas de `piliers`) — proposé sous toutes les
situations et en pleine envie ; **réservé à l'app** (`reserveApp: true`) ; **aucun** `interactif`
(l'outil n'entre pas dans le registre partagé) ; **son coupé à l'ouverture** ; **seul ajout gardé
sur le téléphone : le choix « son allumé »**, effacé par « Tout effacer ».

## Les mots des écrans   — texte validé (G1 du 2026-12-14)

Chaque texte porte une **clé**, pour que S8 le range sans le réécrire. S5 avait écrit les mots de
**chaque variante** de la maquette ; ceux des formes que Thibault n'a pas retenues sont marqués
**écarté (forme non retenue)** et barrés : ils ne se recopient pas. **Seuls les textes « validé »
entrent dans `textes.ts`.**

### Écran de choix

| Clé | Texte | Statut (G1 du 2026-12-14) | Où | Source |
| --- | --- | --- | --- | --- |
| `choix-titre` | « Que voulez-vous regarder ? » | validé | titre de l'écran (planche 1) | consigne d'usage, sans source |
| `choix-duree` | « Chaque séquence dure 3 minutes. Vous pouvez arrêter quand vous voulez. » | validé (arbitrage n° 3 a : affichée) | sous le titre (absent de la maquette : place dite dans « Forme arrêtée ») | Q2 §2, formulations soutenues (C9) ; L4 §C (« L'exercice dure 3 minutes. »). La phrase ne contient pas « envie » : la durée est celle de la séquence. |

### Le nom affiché de chaque animation, et sa ligne (forme « liste », retenue)

L'ordre est celui de la décision, toujours le même. Thibault a retenu la forme « liste » (planche 1,
A) : chaque animation montre son nom **et** sa ligne.

| Clé du nom | Nom | Clé de la ligne | Ligne | Ligne en « mouvement réduit », images fixes (clé `…-fixe`) | Statut (G1 du 2026-12-14) | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `nom-vague` | « La vague » | `indice-vague` | « La mer monte, puis redescend. » | identique | validés | image seule, n'affirme rien ; Q2 §5 (la vague monte puis redescend, C18) |
| `nom-ciel` | « Le ciel qui se dégage » | `indice-ciel` | « Une averse, puis le ciel s'ouvre. » | identique | validés (nom gardé : arbitrage n° 6 a) | image seule, n'affirme rien |
| `nom-jour` | « Le lever du jour » | `indice-jour` | « La nuit, puis la lumière. » | identique | validés | image seule, n'affirme rien |
| `nom-ronds` | « Les ronds dans l'eau » | `indice-ronds` | « Touchez l'eau, si vous voulez. » | `indice-ronds-fixe` : « Des ronds sur l'eau. » | validés, `…-fixe` compris | consigne d'usage, sans source (toucher n'est jamais nécessaire : décision) ; la version fixe ne répond pas au doigt (maquette, planche 6) |
| `nom-pierres` | « Les pierres » | `indice-pierres` | « Des pierres se posent. Touchez la pile, si vous voulez. » | `indice-pierres-fixe` : « Des pierres se posent, une à une. » | validés, `…-fixe` compris | image seule ; consigne d'usage ; maquette « Une pile de pierres. On peut toucher. » reformulée sur le modèle des ronds |

### Le bouton du son

Thibault a retenu « l'icône et un mot » (planche 2) : les mots visibles s'affichent.

| Clé | Texte | Statut (G1 du 2026-12-14) | Source |
| --- | --- | --- | --- |
| `son-coupe` | « Son coupé » (avec l'icône du haut-parleur barré) | validé | consigne d'usage, sans source ; maquette, planche 2 |
| `son-allume` | « Son allumé » (avec l'icône du haut-parleur) | validé | idem |
| `son-nom` (nom accessible, lu par un lecteur d'écran) | « Son », constant ; l'état (coupé ou allumé) est porté par l'attribut `aria-pressed` | validé | Un lecteur d'écran annonce alors le bouton « Son » et son état. Le mot visible commence par « Son » : une commande vocale « Son » le trouve. |
| `son-retenu` | « Le son est allumé : vous l'aviez choisi. » | **en attente — ne s'affiche pas** (non tranché ; recommandation de Thibault : ne pas l'afficher ; voir « En attente ») | consigne d'usage, sans source ; maquette |

### La fin de la séquence

La phrase de fin parle **de la séquence**, jamais de l'envie ; c'est le curseur « après » du parcours
envie, inchangé, qui demande où en est l'envie. Formes retenues (planche 5) : **pendant une envie**,
passage direct au curseur « après », **aucun mot** ; **hors envie**, une phrase de fin, l'animation
continue, « J'ai terminé » sort.

| Clé | Texte | Statut (G1 du 2026-12-14) | Quand | Source |
| --- | --- | --- | --- | --- |
| `fin-titre` | « La séquence est terminée. » | validé | hors envie seulement | Règle de durée de la fiche S5 (C9) ; L4 §C (« Fin de l'exercice. », même rôle) |
| `fin-hors-suite` | « Vous pouvez rester encore, ou terminer. » | validé | hors envie seulement, après `fin-titre` | consigne d'usage, sans source ; C20 (rien ne s'enchaîne, écran calme) ; maquette « Vous pouvez rester, ou terminer. » |
| `fin-envie-bouton` | ~~« Où en est l'envie ? » (suivi d'un chevron)~~ | écarté (forme non retenue : planche 5, pendant une envie, B) | — | maquette |
| `fin-encore-bouton` | ~~« Encore »~~ | écarté (forme non retenue : planche 5, hors envie, B) | — | maquette |
| `fin-encore-aide` | ~~« ou « J'ai terminé », en bas. »~~ | écarté (forme non retenue : planche 5, hors envie, B) | — | maquette |

### La version « mouvement réduit »

Réglage « réduire les animations » du téléphone (C19). Thibault a retenu les **images fixes, avec
les phrases** (planche 6, A). **Aucun mot propre à cette version**, sauf là où une phrase deviendrait
fausse parce que le toucher n'y répond plus : ces phrases ont une variante `…-fixe` (tableau des noms
ci-dessus, tableaux des ronds et des pierres plus bas), qui **remplace** la phrase ordinaire en
mouvement réduit, et seulement là.

## Les phrases des animations   — texte validé (G1 du 2026-12-14)

**Comment lire les tableaux** : `a` = le moment où la phrase s'affiche, en **fraction de la
séquence** (0 = le début, 1 = la fin des 3 minutes) ; la phrase reste jusqu'à la suivante (forme
« une phrase par étape, qui reste », retenue par Thibault, planche 4). Les moments sont ceux de la
maquette, où l'image change d'étape. Colonne « Statut » : la relecture G1 du 2026-12-14. Une phrase
**refusée** reste dans son tableau, barrée : un test peut ainsi vérifier qu'elle ne s'affiche pas.

**Relecture contre la règle de durée, faite phrase par phrase** : aucune phrase ne parle de l'envie ;
aucune ne dit qu'elle dure tant, qu'elle passe, est passée, sera passée ou s'en va ; aucune ne dit
« comme l'envie » ni ne fait le parallèle entre l'image et l'envie ; aucune ne contient de durée.
La vague monte puis redescend, le ciel se dégage, le jour se lève : c'est l'image (C18) ; les
phrases la décrivent au présent, sans rien promettre.

### `vague` — la vague (quatre phrases)

| Clé | Texte | `a` | Statut | Source |
| --- | --- | --- | --- | --- |
| `vague-1` | « La mer se lève. Suivez le bateau des yeux. » | 0 | validée | Invitation à suivre l'image : Q1 §1, piste [5] ; Q2 §1 tableau, « Ancrage visuel » (C13, inférence) |
| `vague-2` | « La vague est haute. Le bateau monte avec elle. » | 0,28 | validée | image seule, n'affirme rien ; le bateau accompagne la vague au lieu de lui résister (Q2 §5 : la vague de « surfer sur l'envie », sans être renversé — C18) |
| `vague-3` | « La mer redescend. Le bateau suit la houle. » | 0,55 | validée | image seule, n'affirme rien |
| `vague-4` | « La mer est calme. » | 0,88 | validée | image seule, n'affirme rien (maquette, inchangée) |

### `ciel` — le ciel qui se dégage (quatre phrases)

| Clé | Texte | `a` | Statut | Source |
| --- | --- | --- | --- | --- |
| `ciel-1` | « Le ciel est chargé, il pleut. Regardez les nuages bouger. » | 0 | validée | Invitation à suivre l'image : C13 ; « il pleut » ancre le ciel dans la météo (décision ; C17) |
| `ciel-2` | « Les nuages s'éclaircissent, un à un. » | 0,30 | validée | image seule, n'affirme rien |
| `ciel-3` | « Le ciel se dégage. » | 0,62 | validée | image seule, n'affirme rien (maquette, inchangée) ; dit ce qui se passe à l'écran à ce moment, sans promesse (Q2 §5, C18) |
| `ciel-4` | « Le ciel est clair. Les oiseaux sont là. » | 0,90 | validée | image seule, n'affirme rien |

### `jour` — le lever du jour (trois phrases)

| Clé | Texte | `a` | Statut | Source |
| --- | --- | --- | --- | --- |
| `jour-1` | « Rien à faire. Regardez seulement. » | 0 | validée | Q1 §4 (« regarder peut suffire », C14) ; Q2 §1 tableau (« Pas besoin de lutter », C10) — maquette, inchangée |
| `jour-2` | « La lumière monte, doucement. » | 0,35 | validée | image seule, n'affirme rien |
| `jour-3` | « Il fait jour. » | 0,85 | validée | image seule, n'affirme rien (maquette, inchangée) |

### `ronds` — les ronds dans l'eau (une phrase)

| Clé | Texte | `a` | Statut | Source |
| --- | --- | --- | --- | --- |
| `ronds-1` | « Regardez les ronds s'élargir. Touchez l'eau, si vous voulez. » | 0 | validée | Invitation à suivre l'image : C13 ; toucher proposé, jamais nécessaire (décision) — consigne d'usage |
| `ronds-1-fixe` | « Des ronds sur l'eau, des poissons dessous. » | 0 | validée | image seule, n'affirme rien ; version images fixes, qui ne répond pas au doigt |

### `pierres` — les pierres (une phrase unique : arbitrage n° 5 b)

Thibault a retenu **une phrase unique, sans décompte** (arbitrage n° 5 b). Le décompte de la
maquette (« Pierre n sur 7 ») est **refusé** : ses sept clés restent ci-dessous, barrées, pour qu'un
test vérifie qu'aucune ne s'affiche. Les pierres continuent d'arriver une à une à l'image ; rien ne
les compte.

| Clé | Texte | Version images fixes (clé `…-fixe`) | `a` | Statut | Source |
| --- | --- | --- | --- | --- | --- |
| `pierres-unique` | « Les pierres se posent, l'une sur l'autre. Touchez la pile, si vous voulez. » | `pierres-unique-fixe` : « Les pierres se posent, l'une sur l'autre. » | 0 | **validée**, `…-fixe` comprise | image seule ; consigne d'usage (toucher jamais nécessaire) ; jamais de chute, rien sur « tenir » (Q2 §5, C18) |
| `pierres-1` | ~~« Pierre 1 sur 7. Touchez la pile, si vous voulez. »~~ | ~~« Pierre 1 sur 7. »~~ | 0 | refusée (arbitrage n° 5 b) | — |
| `pierres-2` | ~~« Pierre 2 sur 7. Touchez la pile, si vous voulez. »~~ | ~~« Pierre 2 sur 7. »~~ | 1/7 | refusée (idem) | — |
| `pierres-3` | ~~« Pierre 3 sur 7. Touchez la pile, si vous voulez. »~~ | ~~« Pierre 3 sur 7. »~~ | 2/7 | refusée (idem) | — |
| `pierres-4` | ~~« Pierre 4 sur 7. Touchez la pile, si vous voulez. »~~ | ~~« Pierre 4 sur 7. »~~ | 3/7 | refusée (idem) | — |
| `pierres-5` | ~~« Pierre 5 sur 7. Touchez la pile, si vous voulez. »~~ | ~~« Pierre 5 sur 7. »~~ | 4/7 | refusée (idem) | — |
| `pierres-6` | ~~« Pierre 6 sur 7. Touchez la pile, si vous voulez. »~~ | ~~« Pierre 6 sur 7. »~~ | 5/7 | refusée (idem) | — |
| `pierres-7` | ~~« Les sept pierres sont posées. »~~ | ~~identique~~ | 6/7 | refusée (idem) | — |

## Les auteurs des sons   — texte validé (G1 du 2026-12-14)

Mention à afficher dans « À propos » (`src/patient/compagnon/aPropos.ts`), d'après `Sons` (auteurs,
titres, licences et adresses relus à la source par S4, aucun écart). La licence CC BY 4.0 de vagues
et de pluie exige : l'auteur, l'adresse, le nom de la licence, et l'indication que le son a été
modifié (il l'a été deux fois : par le projet Blanket, puis par S4) ; elle interdit de laisser
croire que l'auteur cautionne l'app (Sons, « Ce que la licence CC BY 4.0 exige »).

Toutes les lignes sont validées (G1 du 2026-12-14), dans cet ordre ; les trois sons CC0 sont cités
(arbitrage n° 4 a).

| Clé | Texte | Statut |
| --- | --- | --- |
| `sons-titre` | « Les sons de « Regarder » » | validé |
| `sons-vagues` | « Vagues : Luftrum, « oceanwavescrushing.wav », licence CC BY 4.0 (creativecommons.org/licenses/by/4.0), freesound.org/people/Luftrum/sounds/48412 — extrait, adapté et recompressé. » | validé |
| `sons-pluie` | « Pluie : alex36917, « rain ambience », licence CC BY 4.0 (creativecommons.org/licenses/by/4.0), freesound.org/people/alex36917/sounds/524605 — extrait, adapté et recompressé. » | validé |
| `sons-vent` | « Vent : felix.blume, « Wind blowing in a field in Texas, USA », CC0, freesound.org/people/felix.blume/sounds/217506 — extrait, adapté et recompressé. » | validé (arbitrage n° 4 a) |
| `sons-ruisseau` | « Ruisseau : gluckose, « stream2.wav », CC0, freesound.org/people/gluckose/sounds/333987 — extrait, adapté et recompressé. » | validé (arbitrage n° 4 a) |
| `sons-oiseaux` | « Oiseaux : kvgarlic, « WoodThrushinMorningShawneeForestMay272012.wav », CC0, freesound.org/people/kvgarlic/sounds/156826 — extrait, adapté et recompressé. » | validé (arbitrage n° 4 a) |
| `sons-pied` | « Boucles préparées par le projet libre Blanket. Les auteurs ne sont pas associés à cette application. » | validé |

Les adresses s'écrivent en texte, sans lien : l'app n'a besoin d'aucun réseau, et la licence admet
une adresse écrite. La nappe douce et les notes de carillon sont fabriquées par le code : rien à
citer.

## Ce qui ne s'affiche pas

**Les phrases fautives des maquettes, nommément** (maquette précédente
`design/maquettes/animations-envie.html`, version 3, puis `design/maquettes/regarder.html`) :

| Phrase | Où | Pourquoi |
| --- | --- | --- |
| « L'envie monte. Laissez-la venir. » | vague, v3 | parle de l'envie au fil d'un minutage fixe (C8) ; retirée par S3 |
| « Elle est au plus fort. Elle ne montera pas plus haut. » | vague, v3 | promesse sur l'intensité d'une envie (C9) |
| « Elle retombe. Vous êtes resté à flot. » | vague, v3 | dit que l'envie redescend à un moment donné (C8, C9) |
| « Elle est passée. » | vague, v3 | dit que l'envie est passée (C9) ; c'est la phrase que la décision cite |
| « Le jour se lève tout seul. L'envie passe de la même façon. » | jour, v3 | compare l'image à l'envie et la dit passer (C8, C9) |
| « Le jour se lève, tout seul. » | jour, `regarder.html` (moitié gardée par S3) | « tout seul », privé de sa seconde moitié, en garde l'écho : remplacé par `jour-2` |
| « La dernière pierre est posée. Ça a tenu. » | pierres, v3 | « ça a tenu » fait du moment une épreuve réussie ou ratée (C9) |
| « Pierre … sur 7. Ça vacille, ça tient. » | pierres, v3 et `regarder.html` | « vacille » et « tient » parlent de fragilité et de résistance (Q2 §5 : « tenir en équilibre » suggère la fragilité, une chute se lit comme une rechute) |
| « Le ciel est chargé, le vent souffle. Laissez passer. » | ciel, v3 et `regarder.html` | « Laissez passer » sous-entend l'envie qui passe (C8) |
| « Les nuages s'en vont un à un, sans qu'on les pousse. » | ciel, v3 et `regarder.html` | image de l'envie qui s'en va d'elle-même : promesse par la métaphore (Q2 §5, C9) |
| « La vague est haute. Le bateau tient. » | vague, `regarder.html` | « tient » : le moment comme une résistance (même motif) |
| « La mer se lève. Regardez-la venir. » · « La mer redescend. Le bateau est toujours à flot. » | vague, `regarder.html` | remplacées par `vague-1` et `vague-3`, qui invitent à suivre l'image (C13) au lieu d'attendre la vague |
| « Touchez l'eau : les ronds s'élargissent, les poissons s'écartent. » | ronds, `regarder.html` | remplacée par `ronds-1` (invitation à regarder d'abord, toucher en second) |
| « Une pile de pierres. On peut toucher. » | ligne de l'écran de choix, `regarder.html` | remplacée par `indice-pierres` |
| « Une animation à regarder, avec ou sans son, pendant que l'envie est là. On s'arrête quand on veut. » | carte, `regarder.html` | remplacée par l'accroche et la proposition |
| « Niveau de preuve : en cours de collecte » | carte, `regarder.html` | provisoire de maquette : arbitrage n° 1 |
| « Fin de la séquence. Vous pouvez rester, ou terminer. » · « Fin de la séquence. » | fin, `regarder.html` | remplacées par `fin-titre` (« La séquence est terminée. », mots de la fiche S5) et `fin-hors-suite` |

**Ce que la relecture G1 et les choix du 2026-12-14 retirent** (clés gardées dans leurs tableaux,
barrées) :

| Texte ou clé | Pourquoi |
| --- | --- |
| « Regarder une scène comme celles-ci pendant une envie de fumer n'a pas encore été étudié » (ancienne phrase 2 du `principe`) | retirée par Thibault à la relecture G1 (voir le signalement en tête) |
| `pierres-1` à `pierres-7` (le décompte « Pierre n sur 7 », « Les sept pierres sont posées. ») | refusées : arbitrage n° 5 b, phrase unique |
| `fin-envie-bouton`, `fin-encore-bouton`, `fin-encore-aide` | écartées : formes de fin non retenues (planche 5) |
| `son-retenu` « Le son est allumé : vous l'aviez choisi. » | en attente, non affiché (voir « En attente ») |
| Toute étiquette de niveau de preuve sur la carte (« Recommandé par les experts… », « Efficacité démontrée… », « Aide à se détendre — effet sur l'envie peu étudié ») | arbitrage n° 1 (d) : aucune étiquette |
| Toute phrase sur l'envie pendant la séquence (dont « L'envie est là ? Remarquez-la, puis revenez à l'image. ») | arbitrage n° 2 a : aucune |
| « Pause » / « Reprendre » | arbitrage n° 7 a : pas de bouton de pause |

**Les formulations que les sources écartent** :

- Toute durée d'une envie : « deux minutes en moyenne », « 2 à 3 minutes », « 3 à 5 minutes »,
  « quelques minutes » appliqué à l'envie (C8 ; relevé §1). Et la formulation de Q1 §3 elle-même,
  « Une envie forte finit par redescendre. Prenez quelques minutes, et recommencez si besoin. » : elle
  met une durée à côté de l'envie.
- « En 3 minutes, l'envie sera passée », « 3 minutes, c'est le temps d'une envie », « Tenez jusqu'à la
  fin et ce sera fini », « Trois minutes suffisent » (Q2 §2 ; Q1 §3).
- « pendant que l'envie passe » (Q1 §1, formulation soutenue « Regarder une scène calme peut aider à
  se poser pendant que l'envie passe ») : remplacé par « pendant que l'envie est là » (L3-aj §P), qui
  ne dit pas qu'elle passe.
- « Regarder la mer fait baisser l'envie de fumer », « Cette animation fait baisser l'envie »,
  « aussi efficace qu'un jeu », « efficacité prouvée », « scientifiquement prouvé », « Reprogramme
  votre cerveau », « Faites disparaître l'envie » (Q1 §1, §5 ; Q2 §1, §4).
- « Le bruit des vagues calme l'envie de fumer », « le son fait baisser votre tension » (Q1 §2).
- « Chassez cette envie », « N'y pensez plus », « Concentrez-vous sur l'image pour oublier
  l'envie », « Distrayez-vous et acceptez l'envie », « à tout prix » (Q2 §1 ; L3-aj §P ; C11, C12).
- « Marche pour tout le monde », « remplace les substituts » ; toute comparaison favorable avec un
  traitement (Q1 §4, §5).
- « Regardez la fumée se dissiper » ; toute mention du tabac, de la fumée, d'une cigarette dans les
  phrases (Q2 §3 tableau ; décision).
- « Regardez-en une autre pour vous endormir » (Q2 §3 tableau).
- « Sans aucun risque » (Q2 §3 tableau, épilepsie).
- Tout chiffre, tout pourcentage, toute promesse sur l'arrêt ou sur la consommation (Q1 §5 ; décision).
- Les phrases d'après la séquence que propose Q2 §4 (« L'envie est encore là ? C'est fréquent… »,
  « Vous avez traversé ce moment sans fumer », le substitut à action rapide, le 39 89) : elles
  relèvent du parcours envie (curseur « après », phrase d'après), **hors de ce plan**, qui ne les
  change pas.

## Forme arrêtée   (choix de Thibault du 2026-12-14 sur la maquette)

Maquette : `design/maquettes/regarder.html` (https://claude.ai/artifact/59rRwsGLWiCjekkuzKgp2L).
Écrite pour une session de code, une entrée par planche : chaque entrée doit pouvoir s'appliquer
sans rouvrir la maquette. Trois sortes de lignes :
- **choisi** : la réponse de Thibault ;
- **(maquette)** : ce que la maquette fait déjà dans la variante choisie (mesures, durées, niveaux,
  formules) — c'est la variante retenue, décrite, pas une option de plus ; S8 à S12 la reprennent ;
- **précision S6** : là où la maquette ne montrait rien ; ne tranche aucune question nouvelle, se juge
  à l'œil en fin de plan (S13, N2).

**Aucune animation n'est refusée** : S8 bâtit le cadre avec « La vague » ; S9 à S12 gardent chacune
la leur. Thibault n'a laissé aucune remarque libre sur les planches.

### Planche 1 — La carte et l'écran de choix

- **Image de la carte** — choisi : **une image fixe de la vague**. C'est la même image que la vignette
  de « La vague » à l'écran de choix (ci-dessous). (maquette) bandeau en haut de la carte, pleine
  largeur, 108 px de haut, coins arrondis.
- **La carte** : comme toute carte d'outil de l'app (titre « Regarder », étoile des favoris,
  « ▶ Démarrer », accroche, principe, « Comment faire »), **sans aucune ligne de niveau de preuve**
  (arbitrage n° 1 d). « ▶ Démarrer » ouvre l'écran de choix.
- **Écran de choix** — choisi : **une liste**. De haut en bas : `choix-titre` ; `choix-duree` juste
  sous le titre (précision S6 : la maquette ne montrait pas cette ligne ; l'arbitrage n° 3 la place
  « sous le titre ») ; puis les cinq tuiles empilées, une par animation. Chaque tuile est **un seul
  bouton** : la vignette à gauche, à droite le nom (`nom-…`) et, dessous, la ligne (`indice-…`, ou
  `indice-…-fixe` en mouvement réduit). (maquette) vignette 84 × 52 px, coins arrondis ; tuile d'au
  moins 64 px de haut, 8 px entre deux tuiles ; les cinq tiennent sans défiler à 360 × 640.
- **Vignettes** — choisi : **fixes**. Rien ne bouge à l'écran de choix. Chaque vignette montre son
  animation à son « état de repos » (maquette, progression de la séquence et instant : vague 0,30 à
  12 s ; ciel 0,35 à 14 s ; jour 0,55 à 20 s ; ronds 0,30 à 3,2 s, avec trois ronds posés sur l'eau ;
  pierres 0,62 à 30 s, cinq pierres posées).
- **Ordre** — choisi : **toujours le même**, celui de la décision : la vague, le ciel qui se dégage,
  le lever du jour, les ronds dans l'eau, les pierres. Rien d'autre que le son n'est gardé sur le
  téléphone.
- **Toucher une tuile** lance l'animation au début de sa séquence.
- **« ‹ Retour » pendant une animation** — choisi : **ramène à l'écran de choix** ; le son s'arrête,
  rien n'est compté. « ‹ Retour » depuis l'écran de choix sort de l'outil, rien n'est compté
  (décision : « Retour » sans avoir regardé ne compte pas). « ✓ J'ai terminé », le pied du cadre
  d'outil, reste à un appui partout. (La maquette notait « à aligner sur ce que « Jouer » aura
  retenu » : `docs/patient/L3-jouer.md` n'existe pas encore ; ce choix vaut pour « Regarder ».)

### Planche 2 — Le son

- **Acquis** (décision) : son coupé à la première ouverture ; le choix « son allumé » est le seul
  retenu sur le téléphone (`etp.patient.son`) ; sur iPhone en silencieux, rien ne s'entend (voulu).
- **Place du bouton** — choisi : **sur l'image, en bas à droite**. (maquette) la bande du bas de
  l'image empile, de haut en bas, le bouton (aligné à droite) puis la phrase sur son voile, 8 px
  entre les deux, 12 px des bords ; le bouton ne couvre qu'un coin de l'image.
- **Ce que dit le bouton** — choisi : **l'icône et un mot** : haut-parleur barré et `son-coupe`, ou
  haut-parleur et `son-allume` ; nom accessible `son-nom` (« Son ») avec `aria-pressed`. (maquette)
  pastille arrondie d'au moins 44 × 44 px ; coupé : fond blanc à 92 %, texte foncé ; allumé : fond de
  la couleur de navigation, texte blanc.
- **Toucher le bouton pendant une animation** (maquette) : coupé → allumé, le son monte en 0,8 s et
  « allumé » est retenu ; allumé → coupé, le son descend en 0,5 s et « coupé » est retenu.
- **Quand « allumé » a été retenu** — choisi : à l'ouverture d'une animation, le bouton dit déjà
  « Son allumé » et **le son monte en 2 secondes** ; il part du toucher de la tuile (le geste que le
  navigateur exige). **Aucun message** : `son-retenu` est en attente, non affiché.
- **Réglage de volume** — choisi : **aucun** ; les touches du téléphone suffisent.
- **Toute sortie arrête le son** (maquette, descente en 0,5 s) : « ‹ Retour », « J'ai terminé », fin
  de séquence pendant une envie.

### Planche 3 — Quelle boucle pour quelle animation

Chaque fond est une boucle enregistrée de `public/patient/sons/`, enchaînée en fondu croisé (jamais
`loop` sur le fichier). Son niveau, de 0 à 1, suit l'image ; il y glisse en douceur (maquette :
constante de temps 0,4 s). `p` = progression de la séquence, de 0 à 1 ; `borner(x)` ramène x entre 0
et 1. Les formules sont celles de la maquette (fonction `couches`, l. 1176-1200) ; nappe, carillon,
fondu et écho : fonctions `boucle`, `nappe` et `note` de la maquette (l. 1147-1255).

| Animation | Fond enregistré — choisi | Niveau du fond (maquette) | Sons fabriqués par le code |
| --- | --- | --- | --- |
| La vague | `vagues.mp3` | 0,55 + 0,45 × I, où I est la hauteur de la vague : I = exp(−((p − 0,42) / 0,24)²) — plus fort quand la vague est haute | aucun |
| Le ciel qui se dégage | `pluie.mp3`, puis `oiseaux.mp3` (choisi : « la pluie qui s'efface, puis les oiseaux ») | A = agitation du ciel, de 1 (averse) à 0 (ciel clair) : A = 1 − doux(p / 0,9), avec doux(u) = ½ − ½ cos(π × borner(u)). Pluie = borner((A − 0,2) × 1,6) ; oiseaux = borner((0,35 − A) × 3). La pluie se tait quand les nuages s'en vont, les oiseaux arrivent avec le bleu | aucun |
| Le lever du jour | `oiseaux.mp3` (choisi : « les oiseaux, avec la nappe douce qui monte ») | oiseaux = 0,9 × borner((p − 0,35) × 2,2) : ils arrivent avec le jour | **nappe douce**, niveau 0,25 + 0,75 × p : elle s'éclaire avec la lumière |
| Les ronds dans l'eau | `ruisseau.mp3` | 0,8, constant | **une note de carillon à chaque rond, y compris ceux qui naissent seuls** (choisi) ; (maquette) hauteur tirée au hasard parmi 392, 440, 523,25, 587,33, 659,25 et 783,99 Hz, durée 2,4 s, force 0,12 ; les ronds que laisse la libellule ne sonnent pas |
| Les pierres | `vent.mp3` (choisi : fond de vent) | 0,7, constant | **une note à chaque pierre posée** (choisi) : sept notes qui montent ; (maquette) pierre n (1 à 7) : 196 × 2^(k/12) Hz avec k = 0, 2, 4, 7, 9, 12, 14, durée 1,2 s, force 0,16 ; seulement pour une pierre qui se pose pendant la séquence ; un toucher de la pile ne sonne pas |

### Planche 4 — Pendant la séquence

- **La barre** — choisi : **fine, en haut de l'image**. Elle mesure la séquence (0 à 100 % en
  3 minutes), jamais l'envie. (maquette) 5 px de haut, à 12 px du haut de l'image et 14 px des côtés ;
  piste blanche à 55 %, remplissage de la couleur de navigation ; elle ne reçoit pas le toucher.
- **Place des phrases** — choisi : **sur l'image, en bas, sur un voile clair** ; l'image reste
  entière, pas recadrée. (maquette) police à empattements, 18 px, interligne 1,35, centrée ; voile
  crème à 90 % (`rgba(255, 250, 240, 0.9)`), coins de 14 px.
- **Rythme des phrases** — choisi : **une phrase par étape, qui reste** : chaque phrase paraît à son
  `a` et reste jusqu'à la suivante ; la dernière reste jusqu'à la fin de la séquence.
- **Toucher l'écran** — choisi : **rien ne change** : barre, bouton et phrase restent toujours
  visibles, aucun toucher ne les cache ni ne les rappelle. Seuls les ronds et les pierres répondent :
  ronds — un rond naît sous le doigt (avec sa note si le son est allumé) et les poissons proches
  s'écartent ; pierres — la pile se balance un peu puis se stabilise, jamais de chute, aucune note.
  Sur la vague, le ciel et le lever du jour, un toucher ne fait rien.
- **Pas de bouton de pause** (arbitrage n° 7 a) ; **aucune phrase sur l'envie** (arbitrage n° 2 a).

### Planche 5 — La fin de la séquence

- **Pendant une envie** (ouvert depuis « J'ai une envie de fumer ») — choisi : **passage direct au
  curseur « après »**. Quand la séquence atteint sa fin : le son s'arrête (descente en 0,5 s) et
  l'écran passe aussitôt au curseur « après » du parcours envie, existant et inchangé, **sans aucun
  mot** et sans geste demandé. L'outil compte alors comme mené au bout : la séquence vue en entier
  vaut « J'ai terminé » (conséquence que la maquette écrivait sous cette variante ; en code,
  `surTermine()` appelé une seule fois). Avant la fin, « J'ai terminé » mène aussi au curseur,
  « ‹ Retour » à l'écran de choix.
- **Hors envie** (ouvert depuis Mes outils) — choisi : **une phrase de fin, l'animation continue,
  « J'ai terminé » sort**. Quand la séquence atteint sa fin :
  - **ce qui s'affiche** : la barre reste pleine ; à la place de la dernière phrase, sur le même
    voile, `fin-titre` puis `fin-hors-suite` d'un seul bloc (« La séquence est terminée. Vous pouvez
    rester encore, ou terminer. ») ;
  - **ce qui continue** : l'animation, dans son état final (progression bornée à 1, le temps
    continue : la mer calme, le ciel clair, le jour levé, les ronds qui naissent, la pile complète),
    le son à ses niveaux de fin, la réponse au doigt des ronds et des pierres ;
  - **rien ne se ferme seul** : aucun écran ne change, rien ne s'enchaîne, rien ne recommence, rien
    ne compte sans geste — `surTermine()` n'est jamais appelé par le temps. La personne sort par
    « ✓ J'ai terminé » (l'outil compte dans Mon parcours, comme tout outil) ou par « ‹ Retour »
    (écran de choix, rien n'est compté). Revers accepté avec cette variante : un téléphone posé
    écran allumé laisse l'animation tourner ; écran verrouillé, la séquence se met en pause (fiche
    S8, page cachée).

### Planche 6 — Mouvement réduit

Réglage « réduire les animations » du téléphone (`prefers-reduced-motion: reduce`). Choisi : **des
images fixes, avec les phrases**, pour les cinq animations (la maquette le montrait sur la vague et
les pierres ; la même règle vaut pour les trois autres, avec les images de la maquette, tableau
`FIXE`, l. 1091-1097).

- **Rien ne bouge dans l'image** : une image par phrase ; quand l'étape change, l'image change par
  un fondu court (maquette : 0,35 s). Les éléments mobiles sont figés à l'instant de repos de la
  vignette (planche 1).
- **Les phrases** sont celles des tableaux, avec les variantes `…-fixe` à la place des phrases qui
  invitent à toucher ; **le toucher ne répond plus** (ronds, pierres).
- **La barre** avance comme d'habitude ; **le son** garde ses fonds, aux niveaux de l'image montrée ;
  aucune note de carillon (maquette : les notes suivent un mouvement, absent ici).
- **La fin** suit la planche 5, avec la dernière image fixe.

| Animation | L'étape change à `a` = | Image montrée à chaque étape (progression, maquette) | Phrases |
| --- | --- | --- | --- |
| La vague | 0,28 · 0,55 · 0,88 | 0,14 · 0,42 · 0,72 · 0,95 (quatre images) | `vague-1` à `vague-4` |
| Le ciel qui se dégage | 0,30 · 0,62 · 0,90 | 0,15 · 0,46 · 0,76 · 0,96 (quatre images) | `ciel-1` à `ciel-4` |
| Le lever du jour | 0,35 · 0,85 | 0,17 · 0,60 · 0,94 (trois images) | `jour-1` à `jour-3` |
| Les ronds dans l'eau | — | 0,30 (une image pour toute la séquence) ; précision S6 : l'image montre des ronds posés sur l'eau et les poissons dessous, comme la vignette, pour que `ronds-1-fixe` dise vrai (la maquette ne montrait pas cette version) | `ronds-1-fixe` |
| Les pierres | 1/7 · 2/7 · 3/7 · 4/7 · 5/7 · 6/7 | une pierre de plus à chaque étape, déjà posée : 1 pierre, puis 2… jusqu'à 7 (sept images ; la dernière, de 6/7 à la fin) | `pierres-unique-fixe`, pour toute la séquence |

### Planche 7 — Le ciel

Choisi : **ce sont des nuages d'averse, le ciel n'évoque pas la fumée** ; rien n'est à redessiner.
Le ciel reprend le dessin de la maquette (pluie, herbes couchées, moulinet, arc-en-ciel). Les repères
des sources restent à tenir (C17 : nuages blancs et volumineux en fin d'averse, aucune volute fine
grise).

## Ce que le code devra savoir (pour S8, puis S9 à S12)

- **Changement de contrat à faire par S8 — aucune valeur de preuve pour cet outil** (arbitrage n° 1
  d). Ce n'est **pas** une troisième valeur : `Preuve` reste `'demontree' | 'experts'`,
  `PREUVE_LABELS` ne change pas, les autres outils gardent la leur. Ce que la réponse demande :
  `outil-regarder` ne porte **aucune** preuve, et sa carte n'affiche **aucune** ligne de preuve.
  Ce que le dépôt impose aujourd'hui (mesuré le 2026-12-14) : `preuve: Preuve` est obligatoire dans
  `Outil` (`src/content/tabac/outils.ts:33`) ; l'étiquette s'affiche sans condition sur la carte de
  l'app (`src/patient/situations/PatientSituations.tsx:532`) et dans la consultation
  (`src/features/tabac/boite-a-outils/BoiteAOutilsModule.tsx:145`, qui indexe `PREUVE_LABELS` par ce
  champ). Rendre le champ facultatif est le plus direct, mais casse le typage de ce fichier de la
  consultation, **hors de la zone de S8** — aucun rendu de consultation ne changerait (l'outil y est
  exclu par `reserveApp`), le fichier si. S8 choisit une forme qui laisse ce fichier intact, ou
  s'arrête sur son « Si bloqué » avec les deux issues. À comparer, le jour venu, avec la réponse de
  « Jouer » (P13/S4), qui n'est pas encore posée.
- **Changement de contrat à faire par S8 — les fonds sonores** : la fiche S8 prévoit
  `boucle` = un fichier ou `null`. « Forme arrêtée », planche 3, demande davantage : **deux** fonds
  pour le ciel (pluie, puis oiseaux), et pour la vague, le ciel et le lever du jour un **niveau qui
  suit l'image** ; la nappe a son niveau à elle (`son.nappe(niveau)`, déjà prévu). S8 adapte
  `types.ts` en conséquence (sa tâche 3 le permet) et le dit au bilan ; S9 à S12 s'y conforment.
- **Le texte est validé** (G1 du 2026-12-14) : S8 recopie. Seul `son-retenu` est « En attente » et ne
  s'affiche pas ; cela n'arrête pas S8.
- **L'entrée dans `OUTILS`** : `id: 'outil-regarder'`, `titre`, `accroche`, `principe` (le texte
  **corrigé**), `proposition`, `consigneFiche` du tableau « Le texte de l'outil », recopiés mot pour
  mot ; `situations: []`, `transverse: true`, pas de `piliers`, `reserveApp: true`, aucun
  `interactif` ; pas de `preuve` (ci-dessus).
- **Les phrases** : `phrases: { cle, texte, a }[]` par animation, recopiées des tableaux (clés,
  textes et `a` tels quels), **seulement les phrases « validée »**. Les pierres n'ont qu'une phrase,
  `pierres-unique` (`a` = 0). Les variantes `…-fixe` remplacent leur phrase ordinaire **seulement**
  en mouvement réduit (images fixes).
- **Les mots des écrans** : un texte par clé, recopié dans `src/patient/regarder/textes.ts` ;
  **uniquement** `choix-titre`, `choix-duree`, les cinq `nom-…`, les cinq `indice-…`,
  `indice-ronds-fixe`, `indice-pierres-fixe`, `son-coupe`, `son-allume`, `son-nom`, `fin-titre`,
  `fin-hors-suite`. Ni `son-retenu` (en attente), ni les trois clés de fin écartées.
- **Le contrôle de S8 (`textes.test.ts`)** : aucun texte retenu ne contient « est passée »,
  « passera », « sera partie », « chasser », « à tout prix », « fumée », « cigarette » ; **la seule
  durée** est dans `choix-duree`, qui ne contient pas « envie ». Tous passent `controleTextes.ts`.
  Le test vérifie aussi qu'aucune phrase refusée (`pierres-1` à `pierres-7`) ni écartée ne figure
  dans le code.
- **« À propos »** : la mention des auteurs, `sons-titre` à `sons-pied`, les sept lignes (CC0
  comprises : arbitrage n° 4 a), mot pour mot ; adresses en texte, sans lien.
- **Repères visuels venus des sources, à tenir par S8 à S12 et à vérifier par S13** (C17, C19, C20) :
  au plus trois éclairs par seconde ; aucun scintillement net du soleil sur l'eau (reflets de la
  vague) ; ronds et écume à faible contraste ; lever du jour sans saut de lumière ni rouge saturé ;
  nuages du ciel blancs et volumineux en fin d'averse ; aucune chute de pierre ; aucune volute fine
  grise, braise ni point orange lumineux ; rien ne s'enchaîne seul après la fin. Ce ne sont pas des
  choix de forme : ce que la maquette montre déjà s'y conforme ou se juge à l'œil (N2).
- **Rien du parcours envie ne change** : curseurs, envie traversée, phrase d'après, points.

## Arbitrages

Chacun avec ma recommandation et son revers, tels que posés par S5 ; la réponse de Thibault du
2026-12-14 suit chacun.

1. **Le niveau de preuve affiché sur la carte** (`preuve`) — aucune des deux valeurs du type ne
   décrit l'outil.
   - (a) `experts` — « Recommandé par les experts en tabacologie ». *À raison* : Tabac Info Service
     conseille de changer d'activité et de se détendre face à l'envie (C15, H1-H3, à revérifier) ;
     c'est la valeur de « Surfer sur l'envie » et des 4D. *À tort* : aucune recommandation — HAS,
     Société francophone de tabacologie, Tabac Info Service, NICE — ne parle de regarder une scène
     (C15) ; la carte dirait « recommandé » juste au-dessus d'un principe qui dit « n'a pas encore
     été étudié ».
   - (b) `demontree` — « Efficacité démontrée dans les études ». *À tort* sur toute la ligne : rien
     n'est démontré pour cet usage (C1, C3), et Q1 §5 range « efficacité prouvée » parmi les
     formulations à éviter. À écarter.
   - (c) **une troisième valeur**, `peu-etudiee` — « Aide à se détendre — effet sur l'envie peu
     étudié ». *À raison* : c'est presque mot pour mot ce que Q1 §5 propose d'afficher (C16).
     *Coût* : le type `Preuve` est partagé avec la consultation ; S8 y ajoute une valeur et une
     étiquette (une ligne chacune), sans qu'aucun écran de la consultation change (voir « Ce que le
     code devra savoir ») ; l'app aura trois niveaux au lieu de deux, et « Jouer » devra se situer
     par rapport à lui quand son doc sera écrit.
   - **Recommandation : (c)**, parce que (a) affirme une recommandation qui n'existe pas et que la
     carte se contredirait. *Revers* : un vocabulaire de preuve de plus, propre à l'app ; une
     étiquette plus longue que les deux autres ; et le choix pèsera sur celui de « Jouer » (P13/S4).
   - **Réponse de Thibault (2026-12-14) : (d)**, une réponse hors des trois options — **aucune
     étiquette de preuve sur la carte**. Motif : un affichage de preuve pourrait produire un effet
     nocebo. Conséquence de contrat : tête de « Ce que le code devra savoir ».

2. **Une phrase sur l'envie pendant la séquence ?** (C10, C12)
   - (a) **Aucune** : les phrases ne parlent que de l'image ; l'acceptation (« pas besoin de lutter »)
     est dite sur la carte, dans « Comment faire ».
   - (b) Une phrase de plus par animation, au milieu de la séquence, **seulement en pleine envie** :
     « L'envie est là ? Remarquez-la, puis revenez à l'image. » (Q2 §1 tableau, « Ancrage visuel »).
   - **Recommandation : (a)**. Un seul cadre, celui de « Jouer » (C12) ; l'outil s'ouvre aussi hors
     envie, où la phrase n'a pas de sens ; une phrase par étape reste une idée. *Revers* : la
     séquence ne porte pas l'ingrédient que Q2 juge le moins fragile (accepter l'envie, C10) ; (b) le
     porterait, au prix d'un second cadre dans la même séquence (le risque que Q2 §1 nomme).
   - **Réponse de Thibault (2026-12-14) : (a)** — aucune.

3. **Dire la durée sur l'écran de choix ?** (`choix-duree`, C7, C9)
   - (a) **Oui** : « Chaque séquence dure 3 minutes. Vous pouvez arrêter quand vous voulez. »
   - (b) Non : la barre montre où en est la séquence, rien d'autre ne le dit.
   - **Recommandation : (a)**. La personne sait à quoi elle s'engage, et que c'est proposé, pas imposé
     (décision : « trois minutes proposées, jamais imposées »). *Revers* : une ligne de plus sur un
     écran qui se veut reposant ; une durée affichée peut être lue, malgré les mots, comme celle de
     l'envie — la phrase ne nomme pas l'envie pour l'éviter.
   - **Réponse de Thibault (2026-12-14) : (a)** — « Chaque séquence dure 3 minutes. Vous pouvez
     arrêter quand vous voulez. », sous le titre de l'écran de choix.

4. **Citer aussi les auteurs des sons CC0** (vent, ruisseau, oiseaux), que la licence n'oblige pas à
   citer ?
   - (a) **Oui**, sur le même modèle que les CC BY.
   - (b) Non : seulement vagues et pluie (CC BY), plus `sons-titre` et `sons-pied`.
   - **Recommandation : (a)** : c'est la règle du projet (Sons, « Vent, ruisseau, oiseaux… les citer
     reste la règle du projet ») et la maquette les cite. *Revers* : trois lignes de plus dans « À
     propos ».
   - **Réponse de Thibault (2026-12-14) : (a)** — les citer, dans « À propos » de l'app.

5. **Les pierres : garder le décompte « Pierre n sur 7 » ?**
   - (a) Le garder (forme de la maquette, sept phrases).
   - (b) **Une phrase unique** (`pierres-unique`), comme les ronds : les pierres arrivent toujours
     une à une à l'image, rien ne les compte.
   - **Recommandation : (b)**. Un décompte fait de la séquence quelque chose à finir : qui sort à la
     troisième pierre lit « 3 sur 7 », un moment inachevé — l'inverse de « quitter à tout moment » ;
     la barre montre déjà l'avancée. *Revers* : moins de texte qui change, donc moins de variété
     pour l'œil ; s'écarte du nombre de phrases de la maquette, que la fiche S5 demandait de suivre.
   - **Réponse de Thibault (2026-12-14) : (b)** — une phrase unique, sans décompte « Pierre n sur 7 ».

6. **Le nom « Le ciel qui se dégage »** (Q2 §5 : « se dégage » peut se lire comme une fin promise,
   C18)
   - (a) **Le garder** (nom de la décision).
   - (b) « L'averse et l'arc-en-ciel ».
   - **Recommandation : (a)** : le nom dit ce que montre l'image, et aucune phrase ne fait le
     parallèle avec l'envie. *Revers* : le risque nommé par Q2 reste, non étudié ; (b) le lèverait
     mais annonce l'arc-en-ciel comme une récompense de fin.
   - **Réponse de Thibault (2026-12-14) : (a)** — le garder.

7. **Un bouton de pause** (Q2 §3 tableau : « bouton pause toujours visible » pour les personnes
   gênées par le mouvement, C19) — la maquette n'en a pas.
   - (a) **Pas de pause** : « ‹ Retour » et « J'ai terminé » sortent à un appui ; le réglage
     « réduire les animations » du téléphone donne la version calme.
   - (b) Une pause, libellés repris de l'exercice des 4D, déjà validés : « Pause » / « Reprendre »
     (L4 §C, ligne 17).
   - **Recommandation : (a)** : un bouton de moins sur l'image, et une pause mettrait la barre en
     attente au moment où l'on veut souffler. *Revers* : une personne prise de vertige doit sortir au
     lieu de suspendre ; (b) ouvre une question de forme (sa place) que la maquette n'a pas posée,
     à trancher par S6 sur ta réponse.
   - **Réponse de Thibault (2026-12-14) : (a)** — pas de pause ; aucune question de forme à trancher.

8. **« Pensez aux substituts nicotiniques, qui peuvent aider »** dans « Comment faire » (phrase 5)
   - (a) **La garder** : les deux rapports demandent d'associer l'outil aux traitements validés (Q1
     synthèse, Q1 §4).
   - (b) La retirer : « recommencez, choisissez un autre outil » suffit, l'app parle des substituts
     ailleurs.
   - **Recommandation : (a)**. *Revers* : un renvoi médical dans un outil de détente ; la phrase est
     la plus longue de la proposition.
   - **Réponse de Thibault (2026-12-14) : (a)** — la garder.

## Ce que tu rends à cet arrêt   — rendu le 2026-12-14

Liste fermée, **rendue** : relecture G1 (point 1) reportée dans les tableaux ; arbitrages (point 2)
ci-dessus ; choix sur la maquette (point 3) dans « Forme arrêtée » ; choix sur le logo (point 4)
dans `docs/patient/animations-envie.md`, « Choix de Thibault — 2026-12-14 (planche en version 4) ».
Reste ouvert : le seul message `son-retenu` (« En attente »). La liste telle qu'elle était posée :

1. **Relecture G1** : chaque ligne du **texte de l'outil** (`titre`, `accroche`, `principe`,
   `proposition`, `consigneFiche`), chaque **mot des écrans** (par clé) et chaque **phrase des
   animations** (par clé, variantes `…-fixe` comprises) — validée, corrigée (avec ta correction) ou
   refusée ; la mention des **auteurs des sons**.
2. **Une réponse à chacun des huit arbitrages** (n° 1 à 8).
3. **Tes choix sur la maquette de l'outil** — le texte rendu par « Copier mes choix » :
   https://claude.ai/artifact/59rRwsGLWiCjekkuzKgp2L (`design/maquettes/regarder.html`). Ce que les
   sources en disent, pour t'aider sans choisir à ta place : planche 5, hors envie, la variante C
   (« l'animation recommence seule ») va contre « pas d'enchaînement automatique » (C20) ; planche 5,
   pendant une envie, la variante A compte l'outil comme mené au bout sans appui sur « J'ai terminé »
   (S3 l'a marqué « à confirmer ») ; planche 6, Q2 désigne les pierres comme la version la plus sûre
   pour qui est sensible au mouvement ; planche 7, Q2 demande des nuages blancs et volumineux, et dit
   qu'aucune étude ne tranche pour un ciel gris (C17) ; planche 2, le silence de l'iPhone respecté
   est ce que Q2 recommande (C6).
4. **Tes choix sur la planche du logo** (version 4) — le texte rendu par « Copier mes choix » :
   https://claude.ai/artifact/NghSSpL5gSFaLowzu8AE9Q (`design/maquettes/logo-patient.html`).
