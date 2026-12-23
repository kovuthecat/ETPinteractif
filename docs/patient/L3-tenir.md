# L3 « Tenir » — doc d'autorité (app patient sevrage)

> **Statut : validé à la gate G1 le 2026-12-11 (réponses en fin de doc, reportées dans les
> sections).** Restent ouverts : la formulation du renvoi vers un professionnel pour l'arrêt et la
> préparation (réponse n° 3), la lecture de la page Tabac Info Service des jalons (réponse n° 11), les
> seuils du rappel de l'arrêt (réponse n° 8). Complément pour les ajouts du 2026-12-11 :
> `docs/patient/L3-tenir-ajouts.md` (P6/S4, brouillon soumis à la G1). Il propose aussi la
> formulation du renvoi (réponse n° 3) et confronte les jalons à la page Tabac Info Service
> (réponse n° 11), dans son §R ; les points de « Ce qui reste à chercher » y sont repris un à un.
>
> Rédigé le 2026-12-11 (plan P5, session S1) à partir d'un rapport OpenEvidence
> brut, non retouché, recoupé avec les sources françaises déjà lues pour L2.
>
> Sources :
> - **Rapport** : `docs/evidence-tabac/2026-12-10-rapport-openevidence-app-patient-L3-reduction.md`
>   (prompt à côté : `…-prompt-openevidence-app-patient-L3.md`).
> - **FR** : `docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md` (HAS 2014 et son
>   argumentaire, HCSP, ameli, Tabac Info Service). Ses documents sont numérotés D1 à D21 ; D1 est la
>   recommandation HAS d'octobre 2014.
> - **RCP** : `docs/evidence-tabac/2026-12-09-sources-francaises-L2-rcp.md` (notices et RCP français de
>   neuf substituts).
> - Décision qui fait foi : `docs/decisions/2026-12-10-app-patient-l3-tenir-cadrage-clos.md`.
>
> Convention de citation : « rapport §3 [7] » = rapport, section 3, référence n° 7 de ce rapport ;
> « FR D1 p. 37 (B) » = fichier des sources françaises, document D1, page 37, grade B de la HAS
> (A, B, C ou AE = accord d'experts) ; « RCP » = fichier des RCP. **Les sources françaises priment sur
> le rapport quand elles divergent** (§I). Tout ce qui est de ma plume est marqué **[proposition]** ;
> les phrases entre guillemets proposées pour l'app sont toutes des propositions, sauf mention
> contraire.
>
> Ce doc décide **les mots**. La forme des écrans se décide dans la maquette écrite en parallèle
> (`design/maquettes/L3-tenir-etats.html`, plan P5, S2) : un texte qui y figure est un exemple, celui
> d'ici l'emporte.

## 0. Contraintes arrêtées (non rediscutées ici)

Reprises de la décision du 2026-12-10, sauf mention :

1. **Trois objectifs, déclarés par la personne** : « je diminue », « je prépare un arrêt », « j'ai
   arrêté ». « Je prépare un arrêt » est un état à part, avec ses textes et ses défis de préparation.
2. **La question de l'objectif est l'une des toutes premières cartes d'Aujourd'hui**, au rang de celle
   des motivations ; on peut la passer, elle revient ; l'objectif se change à tout moment dans Mon
   parcours. Sans réponse, l'app se comporte comme aujourd'hui.
3. **Qui diminue voit un chiffre qu'il donne lui-même** : une fois par semaine, « combien par jour en
   ce moment ? », à côté du chiffre de départ ; plus un compteur de **journées sans tabac déclarées**.
   Le carnet n'est pas la source de ce chiffre.
4. **Aucun jalon de santé pour qui diminue** : la frise ne s'affiche que pour « j'ai arrêté ».
5. **Jamais de pourcentage, jamais de risque chiffré pour une réduction.** Le chiffre est un
   comportement (« 6 cigarettes en moins par jour »).
6. **Changer d'objectif n'efface rien.** Passer à « j'ai arrêté » demande la date (aujourd'hui par
   défaut) ; revenir à « je diminue » garde la date, l'historique et les journées sans tabac, sans
   compteur remis à zéro sous les yeux de la personne. Complété le 2026-12-23 (§E, « J'ai repris ») : la
   durée du dernier arrêt est gardée à part, pour qu'un nouvel arrêt ne l'écrase plus.
7. **Hors L3, les textes qui supposent l'arrêt sont réécrits une seule fois**, valables pour tous. Le
   compagnon gagne une seule règle : les fiches sur l'écart ne se proposent qu'à qui a déclaré avoir
   arrêté. Les défis de diminution se limitent à ce que les sources étayent.
8. **Acquis de L1 et L2** (`docs/patient/BRIEF.md`, « Ce qu'elle ne fait pas ») : aucune dose, aucune
   marque, aucun constat sur la personne ou son traitement, aucun palier ni catégorie, rien de
   verrouillé ; le compagnon ne connaît pas le traitement de la personne.
9. **Choix de maquette L3 du 2026-12-10** (variante A partout, pour « j'ai arrêté ») : durée depuis la
   date d'arrêt · frise des jalons dans le temps · un seul défi à la fois · après une cigarette notée,
   une phrase et la fiche sur l'écart. Pour les autres états, choix du 2026-12-11 (variante A
   partout, `design/maquettes/L3-tenir-etats.html`, détail dans `docs/patient/BRIEF.md`) : la carte
   de l'objectif sous les deux gestes d'Aujourd'hui, trois réponses visibles · pour qui diminue, les
   deux chiffres en tête et la tendance du carnet dessous · la question de la semaine en carte sur
   Aujourd'hui, une journée sans tabac déclarable à tout moment · pour qui prépare, la date, le
   chiffre (proposé, G1 n° 2) et un défi de préparation à la fois · un écran « Mon objectif » pour
   changer d'objectif.
10. **État du code** : l'app ne connaît aujourd'hui ni objectif ni date d'arrêt. Les jalons n'existent
    que dans un fichier de la consultation (`src/features/tabac/benefices-arret/data.ts`), que l'app
    patient n'a pas le droit d'importer (§D). Chaque règle du compagnon porte la garde
    `justeAvantEtApresArret` (`src/patient/compagnon/regles.ts`) : elle devra être revue, puisque l'app
    connaîtra désormais l'objectif (§G).

**Interdits de contenu, sous leur forme opérationnelle** : aucune phrase proposée pour « je diminue »
ou « je prépare un arrêt » ne contient un pourcentage, un risque chiffré, un jalon de santé ou un
bénéfice santé de la réduction ; le chiffre est toujours un comportement. Aucune dose, aucune marque,
aucun constat sur la personne. Chaque phrase proposée ci-dessous a été relue contre ces interdits.

## 1. Ce qui affaiblit la preuve, à lire avant le reste

### En tête : une source contredit un choix déjà fait (critère 3 du plan, non corrigé ici)

**Les jalons de court terme ne valent que pour une période réellement sans tabac.** Le rapport le dit
en toutes lettres : les effets des premières heures et des premiers jours « s'appliquent à une journée
réellement sans tabac » et il faut « les rattacher au compteur « depuis votre dernière cigarette » »
(rapport §6 [15]). Or le choix de maquette du 2026-12-10 (§0 n° 9) fait partir la frise de la **date
d'arrêt**, et une cigarette notée ne la change pas. Après un écart, la frise montrerait donc comme
« passés » des jalons comme « 24 heures : le monoxyde de carbone est totalement éliminé », qui ne sont
plus vrais ce jour-là. Je ne corrige pas ce choix : il protège la personne d'un compteur qui punit, et
c'est à toi de dégeler ou non. Tranché (G1, n° 10) : la frise reste ancrée sur la date d'arrêt, avec
en tête la phrase « Ces repères décrivent ce qui se passe quand on ne fume plus. » (§D point 3).
Amendé le 2026-12-23 : une cigarette notée met les repères des trois premiers jours « En cours » pendant
72 h (« Décisions tranchées », n° 10).

### Le reste

| # | Constat | Conséquence pour L3 |
| --- | --- | --- |
| 1 | **Les essais positifs ont été menés avec un soignant ; l'app s'utilise seule.** L'effet « réduire avec des substituts aide à arrêter plus tard » vient d'essais où « la plupart comportaient un soutien et un suivi réguliers, et on ignore si l'effet persiste sans contact » (rapport §3 [7]) ; la réduction semble plus efficace avec un soutien comportemental qu'avec du matériel d'auto-assistance (rapport §3 [19]). Sans aide, aucune preuve randomisée (rapport §3 [9][20-21]). La HAS demande que la réduction soit « accompagnée d'un soutien thérapeutique par un professionnel de santé » (FR D1 p. 37 (B)). | L'app ne promet rien sur l'arrêt ultérieur sans renvoyer vers un professionnel (§B ; renvoi étendu aux trois objectifs, tranché G1 n° 3 : §A, §C, §D). Les taux des essais ne s'affichent pas. |
| 2 | **Les cohortes portent sur de gros fumeurs** (15 cigarettes ou plus par jour, réduction de moitié ou plus) : pour qui fume déjà peu, aucune donnée ne montre qu'un passage de 5 à 2 cigarettes réduise le risque, et les données sur les très faibles consommations plaident même contre (rapport, « Transpositions hasardeuses » [1-2][12-13]). Ces études reposent sur une consommation déclarée, avec un biais de sélection probable (même section [3]). | Aucune phrase ne relie un nombre de cigarettes à la santé, dans un sens ou dans l'autre. Le chiffre reste un comportement. |
| 3 | **Le tabac à rouler n'a pas été étudié** : les cohortes portent sur des cigarettes manufacturées (rapport, « Transpositions hasardeuses »). | La question hebdomadaire compte les roulées comme les autres (§B), sans rien en dire de plus. |
| 4 | **Les passages du rapport sur la HAS, les RCP français et Tabac Info Service ne portent pas de référence** (rapport §4, paragraphes « HAS 2014 », « RCP français » ; §6 pour les jalons « Tabac Info Service / OMS », qui viennent du prompt). | Recoupés un à un au §I. Ce qui ne s'y retrouve pas est marqué « non recoupé ». |
| 5 | **Aucune étude ne dit comment accompagner les allers-retours entre diminution et arrêt** (rapport §8). | Tout le §E relève du jugement, dit tel quel. |
| 6 | **Références de seconde main ou mal appariées** : le délai de la première cigarette comme « marqueur reconnu de dépendance » renvoie au rapport GOLD sur la BPCO (rapport §5 [14]) ; « les allers-retours sont fréquents » renvoie à une cohorte sur l'incidence des maladies chroniques (rapport §8 [27]) ; une réponse « Cochrane Clinical Answers » sert de référence [8]. | Sans effet sur le fond, mais ces références ne sont pas à recopier dans l'app. |
| 7 | **Les jalons de l'arrêt n'ont été ni demandés ni vérifiés pour l'arrêt lui-même** : la question portait sur leur valeur pour une réduction (rapport §6). Le texte de la page Tabac Info Service n'a jamais été ouvert dans le projet. | §D : le rapport confirme deux jalons, en nuance un, ne dit rien des autres. Recherche à faire avant code (§Z, « Ce qui reste à chercher »). |

## A. La carte « Où en êtes-vous ? »

Source : décision (§0 n° 1 et 2) ; rapport §7, §8 ; FR D1 p. 23 (AE).

### Ce que disent les sources

- **Réduire pour arrêter et arrêter d'emblée donnent les mêmes résultats** (RR 1,01) chez qui veut
  arrêter ; la bascule « je diminue » → « je prépare » doit être possible sans repartir de zéro
  (rapport §8 [26]).
- **La HAS place l'arrêt immédiat en premier** : « Dans un premier temps, l'arrêt immédiat est
  recommandé. Chez certains patients ne souhaitant pas ou n'arrivant pas à arrêter, il est possible
  d'envisager une réduction de consommation progressive sous TNS en vue d'un arrêt complet » (FR D1
  p. 23 (AE)).
- **Non-jugement, autonomie** : style défendable, efficacité en auto-administration par une app non
  démontrée (rapport §7 [25]).

### Ce que j'en retiens **[proposition]**

1. **Titre** : « Où en êtes-vous ? »
2. **Sous-titre** : « Votre réponse change ce que l'app vous montre. Vous pourrez la changer quand vous
   voulez. »
3. **Les trois réponses**, chacune avec une ligne d'explication :
   - « Je prépare un arrêt » — « J'ai une date en tête, ou je vais la choisir. »
   - « Je diminue » — « Je fume moins, sans viser l'arrêt pour l'instant. »
   - « J'ai arrêté » — « Je ne fume plus depuis une date. »

   L'ordre suit la HAS (l'arrêt d'abord, la réduction ensuite) plutôt que l'ordre de la décision, qui
   se lit comme une échelle (diminuer, puis préparer, puis arrêter). Tranché (G1, n° 9) : je prépare
   un arrêt, je diminue, j'ai arrêté.
4. **Le bouton pour passer** : « Plus tard ». Phrase dessous : « Cette question reviendra. Vous pouvez
   aussi répondre dans Mon parcours. »
5. **Juste après la réponse** :
   - « Je diminue » → une seule question : « En ce moment, combien de cigarettes par jour, à peu près ?
     Comptez les roulées comme les autres. » Ce chiffre devient le chiffre de départ (§B).
   - « Je prépare un arrêt » → « Quelle date choisissez-vous ? » avec « Je ne sais pas encore » comme
     réponse possible (§C). **Ajout du 2026-12-18 (G1 de Thibault le même jour, hors plan)** : sous la
     question, une ligne : « Inutile d'attendre une période sans souci pour arrêter : un jour proche
     convient, et les moments difficiles se préparent à l'avance. » Appui :
     `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-premiers-pas.md` l. 22 (date
     proche ; arrêts non planifiés au moins aussi réussis, données observationnelles, transposition
     depuis les États-Unis et l'Angleterre l. 122) ; « préparer à l'avance » reprend `craintes.md`.
     Piste venue de la lecture d'Allen Carr (chapitres 4 et 28).
   - « J'ai arrêté » → « Depuis quand ? », aujourd'hui par défaut (décision).
6. Aucune réponse n'est présentée comme meilleure qu'une autre, et aucune ne verrouille quoi que ce
   soit.
7. **Le renvoi vers un professionnel, au choix de l'objectif, quel qu'il soit** (tranché G1, n° 3) :
   présenté comme un outil de plus, jamais comme une condition.
   - « Je diminue » → la phrase de §B point 4, sourcée (FR D1 p. 37 (B)).
   - « Je prépare un arrêt » et « J'ai arrêté » → « Un suivi par un professionnel renforce les chances
     de succès : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien. »
     **Formulation à confirmer** : source pour l'arrêt et la préparation en cours (P6/S4) ; à défaut,
     « un suivi peut aider ».

### Non affichable

Le RR 1,01.

## B. « Je diminue »

Source : rapport §1, §2, §4, §5, §7 ; FR D1 p. 37-38 ; RCP § 2 ; décision (§0 n° 3 à 5).

### Ce que disent les sources

**Santé.**
- Réduire sans arrêter **ne baisse pas la mortalité ni le risque cardiovasculaire** de façon mesurable
  dans les grandes cohortes ; seul signal relativement constant : une baisse partielle du risque de
  cancer du poumon, **nettement plus faible que la baisse de consommation** (rapport §1 [1-4][9-10]).
- **Même quelques cigarettes par jour restent nettement risquées pour le cœur** ; la courbe dose-effet
  est la plus raide sur les premières cigarettes (rapport §1 [12-13]). La HAS le dit sans chiffre :
  « La réduction de la consommation de tabac […] n'entraîne pas l'annulation des risques de morbidité
  liée au tabagisme car il peut exister un phénomène de compensation » (FR D1 p. 37).
- Présenter la réduction comme une réduction des risques **peut créer de faux espoirs** (Tverdal,
  rapport §1 [2]).
- Goût, odorat, toux, souffle : **aucune donnée pour une réduction** (rapport §6).

**Compensation.**
- Quand on fume moins, on tire plus sur chaque cigarette ; la baisse des cigarettes surestime la baisse
  d'exposition, avec des écarts très grands d'une personne à l'autre (rapport §2 [5-6][17]).
- La HAS : la compensation « peut être évitée en recourant à des TNS » ; « l'utilisation des TNS aide à
  éviter le phénomène de compensation et augmente les chances d'arrêt à long terme » (FR D1 p. 37 (B)).
  Le rapport est plus réservé (« données peu nombreuses », rapport §2 [3][5]) : la HAS prime (§I).

**Substituts pendant qu'on fume encore.**
- Réduire avec des substituts **aide davantage de personnes à arrêter plus tard**, même sans intention
  d'arrêter au départ, avec un bon profil de sécurité ; obtenu avec un suivi (rapport §3 [5][7-8],
  constat n° 1). HAS : la réduction sous TNS « peut être considérée comme une étape possible vers
  l'objectif principal qui est l'arrêt » et « doit être accompagnée d'un soutien thérapeutique par un
  professionnel de santé » (FR D1 p. 37 (B)).
- « Il est toujours préférable d'utiliser des TNS afin de réduire son niveau de consommation plutôt que
  de continuer à fumer les mêmes quantités » ; « si l'arrêt ne peut pas être obtenu, la réduction […]
  par l'utilisation de TNS peut être maintenue aussi longtemps que nécessaire » (FR D1 p. 37 (B)).
- **Sécurité** : pas plus de décès ni d'événements graves que sous placebo ; nausées un peu plus
  fréquentes (rapport §4 [7]). HAS : innocuité à long terme (FR D1 p. 37 (B)). Fumer avec un patch
  n'est pas dangereux (Tabac Info Service, FR D15, extrait seulement).
- **Toutes les formes ne sont pas prévues pour cela** : la HAS exclut le spray buccal de la réduction
  (FR D1 p. 37, note 12) ; les RCP prévoient la réduction pour la gomme, le comprimé à sucer, la
  pastille, le spray (« arrêt progressif ») et un seul patch sur trois ; un comprimé sublingual exige
  l'arrêt complet (RCP § 2). Les notices fixent aussi des délais (tenter l'arrêt dans les 6 mois pour
  un patch, au plus tard à 12 semaines pour le spray ; voir un professionnel si rien n'a baissé après
  6 semaines pour la gomme), que la HAS ne reprend pas (RCP § 2 ; §I).
- **Signes de manque et d'excès** : ceux du protocole de L2, inchangés (rapport §4, recoupé avec
  FR D1 p. 22).

**Repère de suivi.**
- **Cigarettes par jour** : à montrer, comme un comportement, jamais traduit en risque (rapport §5
  [5-6]).
- **Jours sans tabac** : à montrer, et en cumul ; c'est s'exercer à ne pas fumer (rapport §5 [16]).
- **Pourcentage de réduction** : seulement sous la forme « cigarettes en moins », jamais en risque ;
  la réduction de moitié est un critère de recherche, pas un seuil de protection (rapport §5 [1-3][19]).
- **Délai avant la première cigarette du matin** : proposé par le rapport comme indicateur de
  dépendance (rapport §5 [14], référence mal appariée, constat n° 6). Non retenu par la décision ; il
  serait de plus une catégorie de dépendance, que L1 n'affiche jamais.

**Messages.**
- À éviter : toute équivalence entre cigarettes et risque ; « quelques cigarettes, ce n'est pas
  grave » ; culpabilisation, peur, rappel de l'arrêt à chaque écran (rapport §7 [12-13]).
- Recommandés : valoriser la capacité à changer ; associer réduction et substituts ; domicile et
  voiture sans tabac ; **demander la permission avant une information sur les risques** (rapport §7
  [5][9][16]).
- **Rappeler l'arrêt comme horizon** : oui, de façon espacée et sur proposition, par exemple après une
  série de jours sans tabac (rapport §7 [22]).

### Ce que j'en retiens **[proposition]**

**1. Le repère, dans Mon parcours.**
- Deux chiffres, côte à côte : « 15 au départ » · « 9 cette semaine ». Sous le chiffre de la semaine,
  sa date : « le 2 décembre ». Le chiffre de départ porte la date du choix de l'objectif.
- Si le chiffre de la semaine est plus bas que celui du départ, une ligne de plus : « 6 cigarettes de
  moins par jour qu'au départ ». S'il est égal ou plus haut : rien de plus que les deux chiffres, ni
  « + 3 », ni couleur d'alerte. Tranché (G1, n° 7) : une seule phrase, neutre, et cette ligne
  seulement quand le chiffre a baissé.
- **Les économies en euros** (tranché G1, n° 5), calculées depuis les chiffres déclarés : la
  différence entre le chiffre de départ et celui de la semaine, au prix que la personne a donné. Par
  exemple (15 puis 9 par jour, paquet de 20 donné à 12,50 €) : « Au rythme de cette semaine, environ
  110 € de moins par mois qu'au départ. » Comme la ligne « cigarettes de moins », elle ne s'affiche
  que si le chiffre de la semaine est plus bas que celui du départ : jamais un montant négatif ni une
  alerte. Le chiffre reste un comportement converti en euros : jamais un pourcentage, jamais un
  bénéfice santé. Le mode de calcul (période affichée, cumul ou non) est au plan du code : « par
  mois », dans l'exemple, n'est qu'une illustration.
- Un compteur : « 4 journées sans tabac », sous-titre « depuis le 18 novembre » (date du choix de
  l'objectif). Il ne baisse jamais.
- Définition, une fois, sous le compteur : « Une journée sans tabac : du lever au coucher, aucune
  cigarette. »
- Une phrase fixe, la même pour tous et quel que soit le chiffre : « Ces chiffres sont les vôtres :
  l'app compte des cigarettes, pas ce qu'elles font au corps. » Elle dit pourquoi l'écran ne parle pas
  de santé, sans le dire comme une menace.

**2. La question de la semaine**, sur Aujourd'hui, sept jours après la dernière réponse.
- « Cette semaine, combien de cigarettes par jour, à peu près ? »
- « Et combien de journées entières sans tabac ? » (de 0 à 7)
- Après la réponse, une seule phrase, la même quel que soit le chiffre : « C'est noté. Le dire chaque
  semaine, c'est déjà suivre son changement. »
- Pour passer : « Pas cette semaine ». Rien n'est dit, le chiffre précédent reste affiché avec sa date.
- Dans Mon parcours, pour qui veut la noter le jour même : « Ajouter une journée sans tabac ».

**3. Les messages honnêtes**, dans un bloc replié « Ce que montre la recherche », ouvert seulement si
la personne le demande (rapport §7, demander la permission) :
- « Fumer moins est un vrai changement. Ce peut être une étape vers l'arrêt, le jour où vous le
  déciderez. » (HAS : « étape possible », FR D1 p. 37 (B))
- « Pour le cœur et les vaisseaux, même quelques cigarettes par jour restent risquées. C'est l'arrêt
  complet qui protège vraiment. » (rapport §1 [12-13] ; HAS, FR D1 p. 37)
- « Quand on fume moins, le corps cherche souvent sa nicotine autrement : des bouffées plus profondes,
  une cigarette fumée plus loin. Les substituts aident à éviter cela. » (rapport §2 ; HAS, FR D1 p. 37
  (B))

**4. Les substituts pendant qu'on fume encore**, dans le même écran, non replié :
- « Les substituts peuvent s'utiliser en même temps que vous fumez encore. Fumer avec un patch n'est
  pas dangereux. » (FR D1 p. 37 (AE) ; FR D15)
- « La nicotine des substituts est bien moins nocive que la fumée. » (rapport §4 ; même idée que
  l'idée fausse n° 2 de L2)
- « Diminuer avec des substituts aide davantage de personnes à arrêter plus tard, surtout avec l'aide
  d'un professionnel. » (rapport §3 ; HAS, FR D1 p. 37 (B))
- « Toutes les formes de substituts ne sont pas prévues pour être utilisées en fumant encore : la
  notice le dit, et votre pharmacien aussi. » (FR D1 p. 37 note 12 ; RCP § 2) — sans nommer la forme,
  puisque HAS et RCP divergent sur le spray.
- La phrase de renvoi demandée par la HAS : « Diminuer avec des substituts se fait mieux accompagné :
  parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien. » Tranché (G1, n° 3) : elle
  s'affiche **au choix de l'objectif (§A point 7) et dans ce bloc substituts**. Le renvoi vaut pour
  les trois objectifs (§A, §C, §D), comme un outil de plus (« un suivi par un professionnel renforce
  les chances de succès »), plus comme une condition de la réduction.
- Un lien vers le protocole de L2 (« Bien utiliser mes substituts ») pour les signes et l'ajustement.
  Tranché (G1, n° 6) : la règle de l'ajustement devient, pour tous, « si vous fumez plus que vous ne
  le souhaitez » (§H, `modulation.ts` l. 257).
- Enceinte : le renvoi existant de L2 suffit (« les substituts sont possibles et préférables à la
  cigarette ; le choix et le réglage se font avec une sage-femme ou un médecin »). La HAS ajoute que la
  réduction pendant la grossesse s'accompagne de compensation et « doit donc être accompagnée » (FR D1
  p. 43 (AE)) : rien à ajouter qui ne soit déjà ce renvoi.

**5. Le rappel de l'arrêt**, espacé et sur proposition, jamais à chaque écran :
- Une carte sur Aujourd'hui, au plus une fois par mois (G1 n° 8), après des journées sans
  tabac déclarées **[seuil inventé]** : « Des journées sans tabac, c'est déjà s'entraîner à ne pas
  fumer. Si un jour vous voulez aller plus loin, vous pouvez préparer un arrêt ici. » Deux boutons :
  « Préparer un arrêt » · « Pas maintenant ».
- « Pas maintenant » la fait taire au moins un mois **[seuil inventé]**, sans un mot de plus.
- En permanence, dans Mon parcours, un lien discret : « Changer d'objectif ».
- Tranché (G1, n° 8) : après des journées sans tabac déclarées, au plus une fois par mois, « Pas
  maintenant » la fait taire. La fréquence (au plus une fois par mois) est validée ; les seuils
  (nombre de journées, délai de silence) restent à fixer par Thibault : les deux **[seuil inventé]**
  ci-dessus ne sont pas encore des valeurs validées.

### Ce qui ne s'affiche pas

- Aucun jalon, aucune frise, aucun bénéfice santé d'aucune sorte pour qui diminue (décision). Les
  économies en euros du point 1 ne sont pas un bénéfice santé : elles convertissent un comportement
  (G1 n° 5).
- Aucune phrase sur le goût, l'odorat, le souffle ou la toux pour qui diminue (rapport §6).
- Aucun pourcentage, même « − 40 % de cigarettes » (décision ; rapport §5).
- Aucune courbe, aucune liste des chiffres semaine après semaine (tranché G1, n° 4 : la règle de
  `carnetSynthese.ts` ne vaut que pour le carnet ; le repère montre deux chiffres, départ et semaine,
  sans courbe ni historique).
- Aucune réaction qui juge le sens du chiffre (« bravo », « attention ») (tranché G1, n° 7).
- Aucune phrase « quelques cigarettes, ce n'est pas grave », ni son contraire chiffré.
- Aucune forme de substitut conseillée, aucune dose, aucun délai de notice.

### Chiffres non affichables

HR et RR des cohortes (mortalité, cancer du poumon, cœur) ; « 1 à 5 cigarettes » et « 2 à 5
cigarettes » comme seuils ; pourcentages de compensation (25 %, 50 %, 64 %, 29 %, − 92 % à + 222 %) ;
RR 2,06 et 1,87, « environ le double », 73 contre 39 pour 1 000, 6,75 %, nombre de sujets à traiter de
29 ; nausées 8,7 % contre 5,3 % ; « 50 % » comme seuil ; durées des essais (6 à 18 mois) ; délais des
notices (2 semaines, 6 semaines, 12 semaines, 6 mois).

## C. « Je prépare un arrêt »

Source : décision (`OPEN` n° 2, hypothèse : date prévue, même chiffre hebdomadaire, défis de
préparation) ; rapport §8 ; FR D1 p. 21-23, p. 30 ; FR D15 ; outils existants
(`src/content/tabac/outils.ts`, rapport du 2026-07-10).

### Ce que disent les sources

- **Fixer une date** : « Conseiller au patient de fixer une date d'arrêt » (FR D1 p. 30 (B)).
  **Étayé.**
- **Diminuer avant, ou arrêter d'un coup** : résultats équivalents (rapport §8 [26]) ; le choix peut
  être laissé à la personne (déjà retenu en L2, `L2-agir.md` §D). **Étayé.** Conséquence : suivre un
  chiffre hebdomadaire n'est pas nécessaire pour préparer un arrêt ; il est utile à qui choisit de
  diminuer d'abord.
- **Prévoir ses substituts** : les substituts sont le traitement médicamenteux de première intention
  (FR D1 p. 21 (A)) ; « a priori, les patchs se posent la veille du jour où vous souhaitez arrêter »
  (Tabac Info Service, FR D15, extrait seulement). Commencer plusieurs jours avant n'est pas dans la
  HAS (FR § 6) et a été proposé « omis » en L2 (`L2-agir.md` §H n° 6). **Étayé** pour « avoir ses
  substituts et en avoir parlé avant la date » ; pas pour « commencer avant ».
- **Repérer ses automatismes une semaine avant** (outil « Une semaine d'observation ») et **faire place
  nette** (outil « Faire place nette ») : outils existants, « recommandés par les experts du sevrage »
  (rapport du 2026-07-10, `outils.ts`). **Avis d'experts.**
- **Préparer ses plans « si… alors… »** : « Cette technique a été étudiée pour l'arrêt du tabac »
  (`outils.ts`, rapport du 2026-07-10 ; atténué en P18, voir « Textes atténués (P18) »). **Étayé.**
- **Prévenir l'entourage** : **aucune source** dans les documents lus pour le projet (ni le rapport, ni
  la HAS telle que lue, ni le rapport du 2026-07-10). C'est du **jugement**, à dire tel quel,
  conservé par décision du 2026-12-11 (G1 n° 12).

### Ce que j'en retiens **[proposition]**

1. **Le repère, dans Mon parcours** : la date choisie et le temps qui reste.
   - « Mon arrêt est prévu le 20 décembre » · « dans 9 jours ».
   - Sans date : « Pas encore de date. » et un bouton « Choisir une date ».
   - Sous la date : « Choisir une date donne un repère pour se préparer. Elle se change quand vous
     voulez. » (HAS, FR D1 p. 30 (B))
2. **Diminuer d'abord, ou pas** : « Diminuer avant la date, ou arrêter d'un coup le jour venu : les deux
   se font. » (rapport §8 ; L2 §D) Le chiffre hebdomadaire de §B est **proposé, pas demandé** : un lien
   « Suivre mes cigarettes jusqu'à la date » l'active. Tranché (G1, n° 2) : date et défis ; chiffre
   hebdomadaire proposé, activé par la personne.
3. **Les défis de préparation**, un à la fois (choix de maquette n° 9), chacun renvoyant à un outil
   existant quand il y en a un — liste au §F.
4. **Le jour venu**, une carte sur Aujourd'hui : « C'est le jour que vous aviez choisi. » Trois
   boutons : « J'arrête aujourd'hui » (passe à « j'ai arrêté », date du jour) · « Choisir une autre
   date » · « Je diminue pour l'instant ».
5. **Date passée sans réponse** : la même carte reste, sans phrase de plus. Aucun « vous deviez
   arrêter le… ».
6. **Ce qui ne s'affiche pas** : aucun jalon, aucune promesse de bénéfice, aucun compte à rebours en
   heures, aucune phrase qui presse (« plus que 2 jours ! »).
7. **Le renvoi vers un professionnel** (tranché G1, n° 3), au choix de cet objectif (§A point 7) :
   « Un suivi par un professionnel renforce les chances de succès : parlez-en à un médecin, une
   sage-femme, un infirmier ou un pharmacien. » **Formulation à confirmer** : source pour l'arrêt et
   la préparation en cours (P6/S4) ; à défaut, « un suivi peut aider ».

### Chiffres non affichables

RR 1,01 ; tout délai de pré-traitement par patch.

### Ce qui relève du jugement

Le contenu de cet état était une hypothèse de Claude, que la décision laissait à confirmer
(`OPEN` n° 2) ; la G1 l'a retenue, chiffre hebdomadaire proposé et non demandé (n° 2). Seuls la date
(HAS) et l'équivalence « diminuer d'abord ou non » (rapport §8) sont sourcés ; l'écran du jour venu,
la date passée et « prévenir l'entourage » sont des choix de conception, ce dernier conservé sans
source par décision du 2026-12-11 (G1 n° 12).

## D. « J'ai arrêté » : les jalons

Source : `src/features/tabac/benefices-arret/data.ts` (`JALONS`, commentaire du code : « chiffres à
revalider (Thibault) — source : Tabac Info Service / OMS », texte à ne pas reformuler) ; rapport §6.

### Les dix jalons et ce qu'en dit le rapport

| Échéance | Texte actuel (mot pour mot) | Rapport §6 |
| --- | --- | --- |
| 20 minutes | « La pression artérielle et la fréquence cardiaque redeviennent normales. » | **Principe confirmé** : effet sur la fréquence cardiaque « dans les heures qui suivent », pour une journée réellement sans tabac [15]. « Redeviennent normales » n'est pas repris. |
| 8 heures | « Le monoxyde de carbone dans le sang diminue de moitié. L'oxygénation des cellules redevient normale. » | **Principe confirmé** (« baisse du CO ») [15] ; « de moitié » et « oxygénation normale » ne sont pas repris. « Oxygénation normale » est cité comme faux **pour une réduction** [3]. |
| 24 heures | « Le monoxyde de carbone est totalement éliminé. Les poumons commencent à évacuer le mucus et les résidus de fumée. Le risque d'infarctus commence déjà à baisser. » | « CO éliminé à 24 h » cité comme faux **pour une réduction** [3] ; rien sur sa valeur pour l'arrêt. Mucus, infarctus à 24 h : **non couverts**. |
| 48 heures | « Le goût et l'odorat s'améliorent : les terminaisons nerveuses du goût commencent à repousser. » | **Non couvert** (« aucune donnée pour la réduction », rien sur l'arrêt). |
| 72 heures | « Respirer devient plus facile : les bronches se relâchent, l'énergie augmente. » | **Non couvert**. |
| 2 semaines à 3 mois | « La circulation sanguine s'améliore, la marche et l'effort deviennent plus faciles. Le teint s'éclaircit. » | **Non couvert**. Les textes propres à chaque zone (jambes, peau) portent dans le code la mention « source […] non trouvée ». |
| 1 à 9 mois | « La toux et la fatigue diminuent. Les cils bronchiques repoussent, le souffle revient. » | **Non couvert** (toux et souffle : rien pour la réduction, rien sur l'arrêt). |
| 1 an | « Le risque d'infarctus du myocarde diminue de moitié. » | **Confirmé comme jalon de l'arrêt** (« risque coronarien divisé par deux à 1 an […] ne concernent que l'arrêt ») [15][24]. |
| 5 ans | « Le risque d'accident vasculaire cérébral rejoint celui d'une personne n'ayant jamais fumé. Le risque de cancers de la bouche, de la gorge et de l'œsophage diminue de moitié. » | **Nuancé** : le rapport écrit « risque d'AVC au niveau des non-fumeurs **en 5 à 15 ans** » [15][24], pas à 5 ans. Cancers de la bouche, de la gorge, de l'œsophage : **non couverts**. |
| 10 à 15 ans | « Le risque de cancer du poumon diminue de moitié. Le risque de maladie cardiaque et l'espérance de vie rejoignent ceux des personnes n'ayant jamais fumé. » | **Confirmé** pour le cancer du poumon (« divisé par deux à 10–15 ans ») [15][24]. Maladie cardiaque et espérance de vie : **non couverts**. |

### Ce que j'en retiens **[proposition]**

1. **Les textes restent mot pour mot** : ils sont validés pour la consultation, et le rapport n'en
   contredit aucun pour l'arrêt ; il en confirme deux, en nuance un (l'AVC), et ne dit rien des autres.
   La seule source que le code leur attribue (Tabac Info Service / OMS) n'a jamais été ouverte : à lire
   avant le plan du code (§Z, « Ce qui reste à chercher »). Tranché (G1, n° 11) : mot pour mot, après
   lecture de la page Tabac Info Service avant le code (relevé en cours, P6/S2).
2. **La frise de l'app patient prend le texte commun de chaque jalon** (`texte`), pas les textes par
   zone (`textesParZone`), qui sont sans source.
3. **Une ligne en tête de la frise**, pour l'écart (critère 3, §1) : « Ces repères décrivent ce qui se
   passe quand on ne fume plus. » Tranché (G1, n° 10) : la frise reste ancrée sur la date d'arrêt,
   avec cette phrase en tête. Amendé le 2026-12-23 : « En cours » pendant 72 h après une cigarette notée
   (« Décisions tranchées », n° 10).
4. **Contrainte pour le code** : l'app patient **ne peut pas importer** `data.ts` (ce fichier de la
   consultation n'est pas dans la liste figée de `src/patient/grapheImports.test.ts`). Pour qu'une
   correction se fasse une seule fois pour les deux (principe du brief), les jalons doivent passer dans
   le contenu partagé `src/content/tabac/`, d'où la consultation les lirait aussi. C'est au plan du
   code de le prévoir ; aucun texte ne change en chemin.
5. **Les économies en euros** (maquette L3, planche 2) supposent que la personne donne ses propres
   chiffres (cigarettes par jour, prix) ; elles ne sont pas un jalon de santé. Tranché (G1, n° 5) :
   « j'ai arrêté », et aussi « je diminue », calculées depuis le chiffre déclaré (§B point 1). La
   réponse ne dit rien de « je prépare un arrêt » quand le chiffre hebdomadaire y est activé (G1
   n° 2) : non tranché, à poser avec les arbitrages du complément (P6/S4).
6. **Le renvoi vers un professionnel** (tranché G1, n° 3), au choix de cet objectif (§A point 7) :
   « Un suivi par un professionnel renforce les chances de succès : parlez-en à un médecin, une
   sage-femme, un infirmier ou un pharmacien. » **Formulation à confirmer** : source pour l'arrêt et
   la préparation en cours (P6/S4) ; à défaut, « un suivi peut aider ».

### Chiffres non affichables

Aucun chiffre au-delà de ceux des textes validés ; en particulier, pas de RR ni de HR de l'arrêt.

## E. Changer d'objectif

Source : rapport §8 ; décision (§0 n° 6). **Aucune étude** n'évalue la façon d'accompagner ces
passages (rapport §8) : tout ce qui suit est du **jugement**, dit tel quel.

### Ce que dit le rapport

- La bascule vers l'arrêt doit être possible sans repartir de zéro (rapport §8 [26]).
- Revenir à la réduction après une tentative vaut mieux qu'une reprise au niveau antérieur, mais n'est
  pas un équivalent de l'arrêt (rapport §8 [10]). **Non affichable** : ce serait un bénéfice santé de
  la réduction.
- Les allers-retours sont fréquents ; beaucoup de personnes font plusieurs tentatives (rapport §8
  [27-28], référence mal appariée pour la première, constat n° 6).
- Le rapport propose : présenter un écart comme une information et non un échec ; conserver les jours
  sans tabac cumulés ; proposer deux options après un écart, nouvelle tentative ou réduction
  temporaire avec substituts (rapport §8, jugement du rapport).

### Les phrases de passage **[proposition]**

Toutes commencent par « C'est noté. » et ne disent jamais ce que la personne aurait dû faire.

| De → vers | Phrase |
| --- | --- |
| Je diminue → Je prépare un arrêt | « C'est noté. Vos chiffres et vos journées sans tabac restent là. Quelle date choisissez-vous ? » |
| Je diminue → J'ai arrêté | « C'est noté. Depuis quand ? » (aujourd'hui par défaut) puis « Vos repères comptent à partir du 11 décembre. » |
| Je prépare → J'ai arrêté | Même phrase que la ligne précédente, la date prévue proposée par défaut si elle est passée, sinon aujourd'hui. |
| Je prépare → Je diminue | « C'est noté. Votre date est mise de côté : vous pourrez la reprendre. » |
| J'ai arrêté → Je diminue | « C'est noté. Ce qui est fait reste fait : votre date, vos journées sans tabac et votre carnet sont gardés. » |
| J'ai arrêté → Je prépare un arrêt | « C'est noté. Beaucoup de personnes arrêtent après plusieurs tentatives. Quelle nouvelle date choisissez-vous ? » |
| N'importe lequel → le même | Rien : on ne propose pas un objectif déjà choisi. |

Ce qui ne s'affiche pas : un compteur remis à zéro sous les yeux de la personne (décision) ; « rechute »,
« échec », « recommencer à zéro » ; une question « pourquoi ? ».

**Après une cigarette notée, quand l'objectif est « j'ai arrêté »** : c'est la planche 4 de la maquette
L3 (variante A, retenue) — une phrase et la fiche sur l'écart (§G). Je n'y ajoute pas les deux options
du rapport (nouvelle tentative ou réduction temporaire) : proposer « je diminue » à chaud reviendrait
à poser la question de la date que la planche 4-C, écartée, posait. Le changement d'objectif reste
dans Mon parcours. Complété le 2026-12-23 : pas à chaud, mais après trois jours, voir ci-dessous.

### « J'ai repris » (P23/S11, ajout du 2026-12-23)

Décision : `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 20. Textes mot pour mot :
`docs/patient/textes-p23.md`, points 7 à 10. Les seuils sont **de bon sens, sans étude** ; l'app compte des
saisies et ne conclut rien sur la personne.

- **Proposé sur l'accueil** : « j'ai arrêté », et des cigarettes notées (après le jour de l'arrêt) au moins trois
  jours civils différents parmi les sept derniers, aujourd'hui compris. Trois cigarettes le même jour ne comptent
  que pour un jour.
- **À la main**, dans Mon parcours, pour qui a déclaré avoir arrêté ; la personne dit depuis quand.
- **« Je continue mon arrêt » et « Pas maintenant »** : rien ne change ; la question se tait sept jours.
- **« Je choisis une nouvelle date » et « Je diminue pour l'instant »** : l'objectif change à la validation de la
  question de suite, jamais avant. L'ancienne date prévue est remplacée ou retirée.
- **Ce qui se garde** : la dernière tentative seulement, de la date d'arrêt au premier des jours notés cette
  semaine-là, ou au jour donné à la main. 0 jour : rien n'est gardé, l'objectif change quand même. Sa date de
  début n'est plus proposée à « J'ai arrêté ».

## F. Défis

Source : décision (§0 n° 7) ; rapport §4, §5, §7 ; FR D1 ; outils existants. Un défi est choisi,
jamais imposé, un à la fois (choix de maquette n° 9).

### Les défis par état **[proposition pour le libellé ; source indiquée pour le contenu]**

**Je diminue** — limités à ce que les sources étayent :

| Défi | Libellé proposé | Source | Outil existant |
| --- | --- | --- | --- |
| Un moment sans tabac | « Choisir un moment où je fume d'habitude, et le passer sans cigarette. » | Décision ; rapport §5 (s'exercer à ne pas fumer) | « Casser la routine », « Laisser passer la vague » |
| Une journée sans tabac | « Passer une journée entière sans tabac. » | Rapport §5 [16] | « Mes plans si… alors… » |
| Associer un substitut | « Remplacer une cigarette par un substitut, après en avoir parlé à un pharmacien. » | Rapport §4, §7 [5] ; FR D1 p. 37 (B) | Protocole de L2 |
| Domicile sans tabac | « Ne plus fumer à l'intérieur de chez moi. » | Rapport §7 [16] (ACC 2018) ; **non recoupé** avec les sources françaises | « Faire place nette » |
| Voiture sans tabac | « Ne plus fumer dans la voiture. » | Même source, **non recoupé** | « Faire place nette » |

Pour domicile et voiture, le rapport motive le défi par la protection de l'entourage contre la fumée
(rapport §7). Je ne l'écris pas dans le libellé : la phrase serait juste, mais elle s'approche d'un
bénéfice santé et sa source n'est pas française.

**Je prépare un arrêt** :

| Défi | Libellé proposé | Source | Outil existant |
| --- | --- | --- | --- |
| Choisir sa date | « Choisir ma date d'arrêt. » | FR D1 p. 30 (B) | — |
| Une semaine d'observation | « Noter chaque cigarette pendant une semaine. » | Experts (rapport du 2026-07-10) | « Une semaine d'observation » (carnet) |
| Ses plans « si… alors… » | « Écrire trois plans « si… alors… » pour mes moments difficiles. » | Démontré (rapport du 2026-07-10) | « Mes plans si… alors… » |
| Prévoir ses substituts | « En parler à un pharmacien ou un médecin, et les avoir chez moi avant la date. » | FR D1 p. 21 (A) ; FR D15 (extrait) | Protocole de L2 |
| Faire place nette | « La veille, ranger cendriers et briquets hors de vue. » | Experts (rapport du 2026-07-10) | « Faire place nette » |
| Prévenir l'entourage | « Dire à un proche que j'arrête, et quand. » | **Aucune source lue : jugement, conservé par décision du 2026-12-11** (G1 n° 12) | « Ma phrase de refus » |

**J'ai arrêté** — les défis de la maquette L3 (planche 3), chacun adossé à un outil existant :

| Défi | Libellé proposé | Source | Outil existant |
| --- | --- | --- | --- |
| Laisser passer une envie | « Attendre cinq minutes avant de répondre à une envie. » | Experts (rapport du 2026-07-10) | « Laisser passer la vague — les 4D » |
| Bouger | « Marcher dix minutes quand l'envie monte. » | Démontré (rapport du 2026-07-10) | « Bouger 10 minutes » |
| Respirer | « Trois respirations lentes avant le café. » | Experts | « Respirer pour redescendre » |
| Dire non | « Dire ma phrase de refus une fois. » | Experts | « Ma phrase de refus » |
| Se récompenser | « Mettre de côté l'argent des cigarettes d'une journée. » | Experts | « Se récompenser — la tirelire » |

Ce qui ne s'affiche pas : un défi chiffré en cigarettes à atteindre (« passer à 5 par jour ») ; un défi
« réduire de moitié » ; un défi sur une dose ou une forme de substitut.

## G. Compagnon

Source : décision (§0 n° 7) ; `src/patient/compagnon/regles.ts`, `fiches.ts` ; maquette L3, planche 4.

### La règle

**Les fiches sur l'écart ne se proposent qu'à qui a déclaré avoir arrêté.** Fiches concernées : la
fiche « Après une cigarette » (`fiche-apres-cigarette`) et l'outil « Si j'ai un écart — le plan de
secours » (`outil-faux-pas`).

### Ce que j'en retiens **[proposition]**

1. **Déclencheur** : objectif « j'ai arrêté » **et** une cigarette notée au carnet à une date
   postérieure à la date d'arrêt. Alors la phrase de la planche 4 (« C'est noté. Un écart n'efface pas
   le chemin fait : vos repères restent. ») et la fiche.
2. **Pour « je diminue » et « je prépare »** : ni la fiche ni le plan de secours ne remontent jamais par
   une règle. Ils restent lisibles par tous dans Comprendre et Mes outils (rien n'est verrouillé).
3. **Une cigarette notée par qui diminue ou prépare** : le carnet reste ce qu'il est aujourd'hui, il
   note sans rien dire (maquette L3, planche 4).
4. **Fréquence** : la phrase de la planche 4 au plus une fois par jour **[seuil inventé]**, pour ne pas
   lasser (revers noté dans la maquette).
5. **Deux points pour le plan du code, sans nouvel arbitrage** :
   - cette règle lit la **date** d'une cigarette notée et la compare à la date d'arrêt ; l'en-tête de
     `regles.ts` interdit aujourd'hui au compagnon de lire autre chose que l'heure des saisies. La
     décision tranche l'exception ; l'en-tête est à mettre à jour.
   - la garde `justeAvantEtApresArret` des cinq règles existantes avait été posée parce que l'app ne
     connaissait pas la date d'arrêt. Les cinq règles restent valables dans les trois états (elles
     parlent d'envies, de moments, de confiance) ; seule la nouvelle règle dépend de l'objectif.
6. **Les textes des fiches ne changent pas** : la fiche « Après une cigarette » parle d'une tentative,
   ce qui est juste pour qui a arrêté. Seul son titre gagne à être explicite dans Comprendre, où tout le
   monde la lit (§H).

## H. Textes existants à reformuler

Relevé du 2026-12-10 revérifié ligne à ligne dans le code le 2026-12-11 (recherche de « arrêt »,
« arrêter », « sevrage », « jour J », « premières semaines », « ex-fumeur » sous `src/patient/` et
`src/content/tabac/`, puis lecture des trois outils interactifs). Les propositions remplacent
« arrêter » par une formule valable pour tous, sans jamais rien dire de faux à qui a arrêté.

Colonne « Où » : **P** = app patient seule ; **P+C** = affiché aussi en consultation ; **C** =
consultation seule (fiche imprimée, livret). Tranché (G1, n° 1) : les lignes P+C et C sont réécrites
une fois pour les deux.

Tranché (G1, n° 13) : le tableau est validé ligne à ligne, recommandations comprises ; un « inchangé
proposé » vaut donc « inchangé ».

### App patient seule

| Fichier | Texte actuel | Proposition | Où |
| --- | --- | --- | --- |
| `src/patient/compagnon/aPropos.ts` l. 15 | « Cette application réunit des informations et des outils pour accompagner l'arrêt du tabac, sans remplacer un professionnel de santé. » | « Cette application réunit des informations et des outils pour qui veut arrêter de fumer ou fumer moins, sans remplacer un professionnel de santé. » | P |
| `src/patient/compagnon/aPropos.ts` l. 16 | « … n'ont pas d'efficacité démontrée sur l'arrêt du tabac, alors que les substituts nicotiniques et l'accompagnement par un professionnel en ont une. » | **Inchangé** : la phrase décrit ce qu'ont mesuré les études. | P |
| `src/patient/espaces/MesDonnees.tsx` l. 48 | nom du fichier de sauvegarde `mon-aide-arret-<date>.json` | `mes-donnees-tabac-<date>.json` (indépendant du nom provisoire de l'app). Les anciennes sauvegardes se restaurent toujours : la restauration lit le contenu, pas le nom. | P |
| `src/patient/motivations/MesMotivations.tsx` l. 31 | « À quel point est-ce important pour vous d'arrêter ? » | « À quel point est-ce important pour vous de fumer moins ou d'arrêter ? » | P |
| `src/patient/motivations/MesMotivations.tsx` l. 32 (lu par lecteur d'écran) | « Importance d'arrêter, de 0 à 10 » | « Importance de changer, de 0 à 10 » | P |
| `src/patient/motivations/MesMotivations.tsx` l. 38 (lu par lecteur d'écran) | « Confiance en sa capacité d'arrêter, de 0 à 10 » | « Confiance en sa capacité de changer, de 0 à 10 » | P |
| `src/patient/motivations/MesMotivations.tsx` l. 98 | « Vos raisons d'arrêter, et où vous en êtes aujourd'hui. … » | « Vos raisons de changer, et où vous en êtes aujourd'hui. … » (suite inchangée) | P |
| `src/patient/situations/PatientSituations.tsx` l. 333 | « Mes raisons d'arrêter, et où j'en suis. » | « Mes raisons de changer, et où j'en suis. » | P |
| `src/patient/profil/EcranTest.tsx` l. 19 | « Quatre questions sur votre envie d'arrêter, aujourd'hui. » | **Inchangé proposé** : ce questionnaire validé mesure l'envie d'arrêter et ses items le disent mot pour mot (intouchables, `banque.ts`) ; changer l'introduction le décrirait mal. | P |
| `src/patient/profil/MonProfil.tsx` l. 26 | « Votre envie d'arrêter, aujourd'hui. » | **Inchangé proposé**, même motif. | P |
| `src/content/tabac/modulation.ts` l. 283 | « Une cigarette fumée sous substituts n'arrête pas la tentative : on garde ses substituts et on continue. » | « Une cigarette fumée sous substituts n'est pas une raison de les retirer : on les garde et on continue. » | P |
| `src/content/tabac/modulation.ts` l. 306 | « … On en tire des leçons et on s'adapte pour l'arrêt suivant. » | « … On en tire des leçons et on s'adapte pour la suite. » | P |
| `src/content/tabac/modulation.ts` l. 257 | « Si l'envie de fumer persiste, ou si des cigarettes sont encore fumées, sans signe d'excès : augmentez d'un quart ou d'un demi-patch. … » | **Tranché (G1, n° 6)** : pour qui diminue, « des cigarettes encore fumées » est voulu, et la règle pousserait à augmenter jusqu'à l'arrêt. Proposition : « Si l'envie de fumer persiste, ou si vous fumez plus que vous ne le souhaitez, sans signe d'excès : … » (HAS : adapter le dosage « pour atteindre leur objectif de diminution et d'arrêt », FR D1 p. 38 (AE)). | P |
| `src/content/tabac/modulation.ts` l. 132 | « … dans les jours qui suivent l'arrêt. » | **Inchangé** : c'est bien l'arrêt qui change l'effet de ces médicaments. Pour une diminution, aucune source lue (§Z, « Ce qui reste à chercher »). | P |
| `src/patient/compagnon/fiches.ts` l. 84 (titre) | « Après une cigarette » | « Un écart après l'arrêt » (corps inchangé : il parle d'une tentative, la règle ne la propose qu'à qui a arrêté, §G). | P |

### Affichés aussi en consultation (tranché G1, n° 1 : réécrits une fois pour les deux)

`src/content/tabac/outils.ts` porte la consigne « ne pas reformuler `principe` / `proposition` /
`consigneFiche` sans repasser par le plan » : chaque ligne ci-dessous est une demande en ce sens.

| Fichier | Texte actuel | Proposition | Où |
| --- | --- | --- | --- |
| `outils.ts` l. 14 | « Recommandé par les experts du sevrage » | « Recommandé par les experts en tabacologie » | P+C |
| `outils.ts` l. 82 (`outil-si-alors`) | « “SI un collègue me propose une cigarette, ALORS je réponds : non merci, j'ai arrêté — et je prends un verre d'eau.” » | « “SI un collègue me propose une cigarette, ALORS je réponds : non merci — et je prends un verre d'eau.” » | P+C |
| `outils.ts` l. 137 (`outil-place-nette`) | « Avant le jour J : rangez cendriers et briquets hors de vue, ne gardez plus de cigarettes à la maison, videz la voiture (cendrier, boîte à gants) et mettez des pastilles à la menthe à la place. … » | « Rangez cendriers et briquets hors de vue, videz la voiture (cendrier, boîte à gants) et mettez des pastilles à la menthe à la place. Le jour de l'arrêt, ne gardez plus de cigarettes à la maison. … » | P+C |
| `outils.ts` l. 172 (`outil-journal`, accroche) | « Avant d'arrêter : repérer ses automatismes pour préparer ses parades. » | « Repérer ses automatismes pour préparer ses parades. » | P+C |
| `outils.ts` l. 178 (`outil-journal`) | « Pendant la semaine qui précède l'arrêt, notez chaque cigarette : … » | « Pendant une semaine, avant un arrêt ou pour fumer moins, notez chaque cigarette : … » | P+C |
| `outils.ts` l. 180 (`outil-journal`, fiche) | « Avant l'arrêt : je note chaque cigarette (quand, où, avec quoi, en ressentant quoi). » | « Une semaine : je note chaque cigarette (quand, où, avec quoi, en ressentant quoi). » | C |
| `outils.ts` l. 192 (`outil-refus`) | « Préparez votre réponse avant la soirée : “Non merci, j'ai arrêté.” Courte, ferme, sans justification. … » | « Préparez votre réponse avant la soirée : “Non merci, j'ai arrêté”, ou “non merci, je fume moins en ce moment”. Courte, ferme, sans justification. … » | P+C |
| `outils.ts` l. 194 (`outil-refus`, fiche) | « “Non merci, j'ai arrêté.” Court, ferme, préparé à l'avance. » | « “Non merci.” Court, ferme, préparé à l'avance. » | C |
| `outils.ts` l. 233 (`outil-faux-pas`) | « … 3. Je relis mes raisons d'arrêter. … » | « … 3. Je relis mes raisons. … » (cohérent avec « Mes raisons de changer » ; le reste de l'outil parle d'un écart après l'arrêt et ne change pas) | P+C |
| `outils.ts` l. 82, 151, 190, 204 (« les premières semaines », « les 2-3 premières semaines ») | quatre mentions implicites du début d'un arrêt | **Inchangé proposé** : elles se lisent aussi comme le début d'un changement, et les réécrire coûterait le mot pour mot des outils. | P+C |
| `outils.ts` l. 80, 107, 231 (« sevrage comportemental », « après le sevrage », « pendant le sevrage ») | — | **Inchangé proposé** : la première décrit le domaine des études ; les deux autres parlent bien de l'arrêt (stress après l'arrêt, écart après l'arrêt). | P+C |
| `src/features/tabac/boite-a-outils/outils-interactifs/PlanSecours.tsx` l. 24 | « Je relis mes raisons d'arrêter. » | « Je relis mes raisons. » | P+C |
| `PlanSecours.tsx` l. 84 | « Mes raisons d'arrêter » (titre du bloc) | « Mes raisons » | P+C |
| `PlanSecours.tsx` l. 93 | « Notez vos raisons dans « Mon plan d'arrêt ». » | **Défaut trouvé en chemin** : dans l'app patient, ce bloc est toujours vide (aucune raison n'y est transmise) et renvoie à un module qui n'existe que dans la consultation. Proposition : dans l'app patient, « Notez vos raisons dans « Mes motivations ». » ; inchangé en consultation. | P+C |
| `src/features/tabac/boite-a-outils/outils-interactifs/PhraseRefus.tsx` l. 20-23 | quatre phrases au choix : « Non merci, j'ai arrêté. » · « Non merci, je ne fume plus. » · « Non merci, plus pour moi. » · « Non, ça va, merci. » | Ajouter une cinquième phrase : « Non merci, je fume moins en ce moment. » Les autres restent : c'est la personne qui choisit. | P+C |
| `src/features/tabac/boite-a-outils/outils-interactifs/GabaritJournal.tsx` l. 82, 114 | « À remettre pour la semaine qui précède l'arrêt : … » · « Avant l'arrêt : une ligne par cigarette » | Vérifié : l'app patient affiche l'autre branche du composant, déjà neutre (« Notez chaque cigarette dans votre carnet… »). Ces deux textes ne s'affichent qu'en consultation : **inchangés proposés**. | C |

### Textes atténués (P18)

Revue critique du 2026-12-18 (`docs/decisions/2026-12-18-app-patient-corrections-revue.md`, n° 10 et
« un seul style d'outil de respiration ») : ces textes disaient plus que ce que la preuve permet. Textes
de la planche 10 (`design/maquettes/corrections-revue.html`, colonne « Proposé »), recopiés mot pour
mot en P18/S4 ; ils disent moins, jamais autre chose, sans chiffre nouveau. Partagés : la consultation
les affiche aussi. Relecture clinique à faire (`docs/patient/VALIDATION.md`, P18/S8).

| Fichier | Texte d'avant | Texte retenu | Où |
| --- | --- | --- | --- |
| `outils.ts` (`outil-substituts`, principe) | « … Bien dosés, les substituts les font disparaître — et toutes les techniques de cette boîte à outils marchent mieux avec eux. » | « … Bien dosés, les substituts les réduisent nettement, et les autres outils marchent mieux avec eux. » | P+C |
| `outils.ts` (`outil-si-alors`, principe) | « … court-circuite la décision au moment où l'envie frappe. C'est la technique la mieux démontrée du sevrage comportemental. » | « … évite d'avoir à décider au moment où l'envie arrive. Cette technique a été étudiée pour l'arrêt du tabac. » | P+C |
| `outils.ts` (`outil-si-alors`, étiquette) | « Efficacité démontrée dans les études » | « Recommandé par les experts en tabacologie » | P+C |
| `outils.ts` (`outil-respiration`, accroche) | « Deux minutes de respiration lente calment plus durablement qu'une cigarette. » | « Quelques minutes de respiration lente aident à redescendre. » | P+C |
| `outils.ts` (`outil-respiration`, consigne : « Comment faire » et fiche) | 4-7-8 (« inspirez … jusqu'à 4, retenez jusqu'à 7, soufflez … jusqu'à 8 … » ; « Inspirez 4 s — retenez 7 s — soufflez 8 s, 3 fois. ») | « Inspirez et expirez lentement, 5 secondes chacun, quelques minutes. » (sans « Autre rythme : 4-7-8 » : un seul rythme dans l'app) | P+C |
| `outils.ts` (`outil-faux-pas`, comment faire) | « 1. Je jette immédiatement le paquet et le briquet. … Puis je continue mes substituts exactement comme avant : les 24 heures qui suivent sont décisives, et une cigarette ne fait pas de vous un fumeur — c'est acheter un paquet qui le ferait. Comprendre ce qui a déclenché l'écart, sans se blâmer, prépare la suite. » | « 1. Je me débarrasse de ce qui reste (paquet, briquet). … Si j'utilise des substituts, je les continue comme avant. Comprendre ce qui a déclenché l'écart, sans me blâmer, prépare la suite. » | P+C |
| `PlansSiAlors.tsx` (parade, forme de l'app) | « je respire (4-7-8) » | « je respire » | P |
| `VagueCraving.tsx` (4D, forme de l'app) | courbe parcourue par un point calé sur un compte à rebours de 3:00, « L'exercice dure 3 minutes. » | courbe entière sans repère de temps ; minuteur du temps passé (« 1:12 passées ») ; « Terminer l'exercice » quand on veut | P |
| `VagueCraving.tsx` (« D'eau », forme de l'app) | « Buvez un verre d'eau, lentement, en petites gorgées. » | « Buvez un grand verre d'eau, lentement. » ; « Se détendre » lance Respirer, « Détourner l'attention » propose Jouer ou Regarder | P |

Inchangé : **Bouger** garde « 20 à 30 minutes » (chiffre sourcé, choix de la planche 10). Le 4-7-8
reste dans la consultation (sélecteur de `RespirationGuidee`), pas dans l'app.

### Relevé complémentaire, sans proposition de changement

| Fichier | Texte | Motif |
| --- | --- | --- |
| `src/patient/profil/MessageAide.tsx` l. 21 | « Les substituts nicotiniques et l'accompagnement augmentent les chances d'arrêter, … » | Hors du relevé initial. Fait établi, vrai pour tous. |
| `src/features/tabac/motivation/data.ts` (`MOTIVATION_SEED`) | raisons à cocher « Le goût / l'odorat », « Mon souffle / ma forme » | Ce sont les raisons de la personne, pas une promesse de l'app ; le rapport ne donne aucune donnée sur goût et souffle pour une réduction (§B), mais l'app n'en affirme rien. |
| `src/patient/tests/banque.ts` | items du Q-MAT (« arrêter définitivement de fumer », « vous aurez arrêté de fumer ? ») | Questionnaire validé, reproduit mot pour mot : intouchable. |

## I. Recoupement avec les sources françaises

Chaque affirmation du rapport sur la HAS, les RCP français ou Tabac Info Service, confrontée au fichier
FR (et au fichier RCP). **Elles priment sur le rapport quand elles divergent.**

| Rapport | Sources françaises | Verdict | Conséquence |
| --- | --- | --- | --- |
| §4 : la HAS présente la réduction avec TNS comme une étape possible vers l'arrêt, « non comme un objectif en soi » ; l'arrêt complet reste l'objectif | « une étape possible vers l'objectif principal qui est l'arrêt » (FR D1 p. 37 (B)) ; « Dans un premier temps, l'arrêt immédiat est recommandé » (FR D1 p. 23 (AE)) | **Confirmé** | Rappel de l'arrêt (§B point 5) ; ordre des réponses de la carte (§A, tranché G1 n° 9). |
| (même passage) | « Si l'arrêt ne peut pas être obtenu, la réduction de la consommation par l'utilisation de TNS peut être maintenue aussi longtemps que nécessaire » (FR D1 p. 37 (B)) | **Nuance** : la HAS admet une réduction durable sous substituts | « Je diminue » comme état durable est compatible avec la HAS, **sous substituts**. |
| (absent du rapport) | La réduction « doit être accompagnée d'un soutien thérapeutique par un professionnel de santé » (FR D1 p. 37 (B) ; message clé 7, p. 7) | **Ajout** | Phrase de renvoi (§B point 4), tranché G1 n° 3 (renvoi étendu aux trois objectifs, §A point 7). |
| (absent du rapport) | « il est toujours préférable d'utiliser des TNS afin de réduire son niveau de consommation plutôt que de continuer à fumer les mêmes quantités » (FR D1 p. 37 (B)) | **Ajout** | Appuie le bloc « substituts pendant qu'on fume encore » (§B). |
| §2 : les TNS « pourraient limiter » la compensation, données peu nombreuses | « Ce phénomène peut être évité en recourant à des TNS » (FR D1 p. 37) ; « l'utilisation des TNS aide à éviter le phénomène de compensation » (B) | **Divergence, la HAS prime** | « Les substituts aident à éviter cela » (§B point 3). Le rapport reste une raison de ne pas écrire « évitent ». |
| §3 : réduire avec TNS augmente l'arrêt ultérieur | « augmente les chances d'arrêt à long terme » (FR D1 p. 37 (B)) | **Confirmé**, sans chiffre | Phrase qualitative (§B point 4). |
| §4 : sécurité des TNS au long cours | « innocuité à long terme (jusqu'à 7,5 ans) » (FR D1 p. 37 (B)) ; « pas d'effet indésirable grave identifié » (FR D1 p. 22) ; « aussi longtemps que nécessaire » (FR D1 p. 23 (AE)) | **Confirmé** | — |
| §4 : utiliser des substituts en continuant de fumer n'est pas dangereux | « Les TNS peuvent être utilisés comme un substitut partiel ou total du tabac » (FR D1 p. 37 (AE)) ; Tabac Info Service : « il n'est pas dangereux de fumer en étant patché » (FR D15, **extrait seulement**) | **Confirmé**, en partie sur extrait | Phrase retenue (§B point 4) ; la page D15 est à rouvrir avant diffusion. |
| §4 : les RCP français prévoient la réduction surtout pour les formes orales ; délais variables | Réduction prévue : gomme, comprimé à sucer, pastille, spray (« arrêt progressif »), un patch sur trois ; comprimé sublingual : arrêt complet exigé ; délais : 6 mois (patch), 12 semaines (spray), conseil à 6 semaines sans baisse (gomme) (RCP § 2) | **Confirmé et précisé** | Délais non affichables ; « toutes les formes ne sont pas prévues pour cela » (§B point 4). |
| (absent du rapport) | Spray buccal : « ne peut donc pas être utilisé dans une stratégie de réduction de la consommation » (FR D1 p. 37 note 12) ; le RCP du spray (2025) prévoit pourtant un « arrêt progressif » (RCP § 2) | **Divergence entre sources françaises** | L'app ne nomme pas la forme et renvoie à la notice et au pharmacien. |
| §4 : grossesse, maladie cardiaque récente : orienter vers un professionnel | Réduction sous TNS possible « y compris chez les femmes enceintes et les patients souffrant de maladie cardio-vasculaire » (FR D1 p. 23 (AE)) ; grossesse : réduction avec compensation, « doit donc être accompagnée » (FR D1 p. 43 (AE)) ; coronarien : TNS « recommandés » et « bien tolérés » (FR D1 p. 44 (B)) | **Corrige en partie** : pas une contre-indication, un accompagnement | Les renvois de L2 suffisent ; ne rien écrire qui ferait croire que les substituts sont interdits. |
| §4 : TNS remboursés sur prescription | 65 % sur prescription, sans plafond annuel (FR D6, ameli, 4 décembre 2025) | **Confirmé** | Déjà dans « Une aide peut vous être utile » (L1). |
| §4 : message « parlez-en à un pharmacien, un médecin, une sage-femme ou un infirmier » | Prescripteurs : médecins, sages-femmes, infirmiers, chirurgiens-dentistes, masseurs-kinésithérapeutes ; le pharmacien conseille (FR D6, D7) | **Confirmé** | Liste de la phrase de renvoi (§B). |
| §4 : signes de sous-dosage et de surdosage (« envies fortes, irritabilité » / « nausées, palpitations, maux de tête ») | Listes de la HAS (FR D1 p. 22 (B)) | **Confirmé** ; L2 reprend déjà les listes HAS | Renvoi au protocole de L2. |
| §1 : réduire ne protège pas comme arrêter | « n'entraîne pas l'annulation des risques de morbidité liée au tabagisme » (FR D1 p. 37) | **Confirmé**, sans chiffre | Phrase du bloc replié (§B point 3). |
| §6 : jalons « Tabac Info Service / OMS » | Aucune page de jalons dans le fichier FR | **Non recoupé** | §D, tranché G1 n° 11 ; recherche à faire. |
| (absent du rapport, pour §C) | « Conseiller au patient de fixer une date d'arrêt » (FR D1 p. 30 (B)) ; TNS en première intention (FR D1 p. 21 (A)) ; patchs posés la veille de l'arrêt (FR D15, extrait) ; commencer avant la date : non trouvé dans la HAS (FR § 6) | **Ajout** | Défis de préparation (§C, §F). |
| §5 : jours sans tabac, cigarettes par jour, première cigarette comme repères | Rien dans le fichier FR | **Non recoupé** | Repose sur le rapport seul. |
| §7 : entretien motivationnel, domicile et voiture sans tabac | Rien dans le fichier FR | **Non recoupé** | Défis domicile et voiture marqués « non recoupé » (§F). |
| Société francophone de tabacologie | Aucun document de la SFT sur la réduction dans le fichier FR (position connue par un entretien de presse, sur d'autres points) | **Non recoupé** | Recherche à faire. |

## Z. Synthèse pour la gate G1

### Arbitrages demandés

Tous tranchés le 2026-12-11, voir en fin de doc (« Décisions tranchées ») ; le tableau ci-dessous
garde les options et les revers tels qu'ils ont été soumis.

Chaque arbitrage a ses options ; ma recommandation est en gras, avec son revers.

| # | Point | Options | Recommandation et revers |
| --- | --- | --- | --- |
| 1 | **Textes partagés avec la consultation** (§H, lignes P+C et C) : la décision dit à la fois « réécrits une seule fois, version valable pour tous » et « la consultation ne change pas » | (a) réécrire une fois pour les deux ; (b) donner à l'app patient sa propre version des textes concernés (deuxième champ par texte) ; (c) réécrire les lignes P+C, laisser telles quelles les fiches imprimées de la consultation (lignes C) | **(a)** : chaque proposition reste vraie pour qui a arrêté, et une correction médicale se fait une seule fois (brief). Revers : la consultation change de quelques mots, contrairement à la ligne « périmètre » de la décision, et les outils perdent leur statut de texte transcrit mot pour mot. |
| 2 | **Contenu de « je prépare un arrêt »** (§C) | (a) l'hypothèse entière : date, chiffre hebdomadaire demandé, défis ; (b) date et défis, chiffre hebdomadaire **proposé**, activé par la personne ; (c) date et défis, sans chiffre | **(b)** : diminuer avant n'est pas nécessaire pour préparer un arrêt (rapport §8) ; qui le veut garde le suivi. Revers : une option de plus à coder et à expliquer. |
| 3 | **Renvoi demandé par la HAS** (réduction « accompagnée par un professionnel de santé ») alors que l'app s'utilise seule : phrase et place | (a) une phrase dans le bloc « substituts » de « je diminue » seulement ; (b) la même, plus une fois au moment de choisir « je diminue » ; (c) sur chaque écran de « je diminue » | **(b)**, avec la phrase « Diminuer avec des substituts se fait mieux accompagné : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien. » Revers : une phrase de plus au premier contact, qui peut sonner comme une condition. |
| 4 | **En-tête de `carnetSynthese.ts`** (« jamais de courbe de progrès, d'objectif ni de comparaison entre semaines ») face au chiffre hebdomadaire déclaré | (a) confirmer que la règle vaut pour le carnet seul ; le repère déclaré montre deux chiffres (départ, semaine), sans courbe ni historique ; (b) étendre la règle au repère : seul le chiffre de la semaine s'affiche ; (c) autoriser un historique des semaines | **(a)** : c'est ce que la décision décrit (« 15 au départ, 9 cette semaine ») et le carnet garde sa règle. Revers : « départ contre semaine » est bien une comparaison, et l'en-tête devra dire pourquoi elle est permise ici et pas dans le carnet. |
| 5 | **Les économies en euros** (maquette L3, planche 2) pour qui diminue | (a) « j'ai arrêté » seulement, comme la maquette ; (b) aussi à qui diminue, calculées depuis le chiffre déclaré ; (c) nulle part sur Mon parcours, seulement dans l'outil « tirelire » | **(a)**, l'outil « tirelire » restant ouvert à tous. Revers : qui diminue perd un chiffre concret et motivant (« Le budget » est une raison proposée) ; en échange, pas de troisième chiffre tiré d'une estimation hebdomadaire. |
| 6 | **« Ajuster » pour qui diminue** (`modulation.ts` l. 257, ton texte validé en L2) : « si des cigarettes sont encore fumées […] augmentez » pousse à augmenter jusqu'à l'arrêt | (a) inchangé ; (b) « si vous fumez plus que vous ne le souhaitez » à la place de « si des cigarettes sont encore fumées », pour tous ; (c) une phrase propre à « je diminue », le texte de L2 restant tel quel | **(b)** : la HAS lie l'adaptation de dose à « leur objectif de diminution et d'arrêt » (FR D1 p. 38 (AE)), et la phrase reste vraie pour qui a arrêté. Revers : on touche un texte que tu as tranché en L2, et « plus que vous ne le souhaitez » est moins net que « des cigarettes encore fumées » pour qui a arrêté. |
| 7 | **Réaction au chiffre de la semaine** (§B) | (a) une seule phrase, la même quel que soit le chiffre, et la ligne « X cigarettes de moins » seulement quand c'est le cas ; (b) des phrases selon le sens (baisse : valoriser ; hausse : sans reproche) ; (c) aucune phrase | **(a)** : l'app ne commente pas les données de la personne (L2 §I, limite du dispositif médical) et ne félicite pas une baisse que la compensation rend trompeuse (rapport §2). Revers : moins chaleureux, et la valorisation recommandée par le rapport (§7) reste générique. |
| 8 | **Rappel de l'arrêt** (§B point 5) : déclencheur et rythme | (a) après des journées sans tabac déclarées, au plus une fois par mois, « pas maintenant » le fait taire un mois ; (b) à rythme fixe, toutes les quatre semaines ; (c) jamais de carte, seulement le lien « Changer d'objectif » | **(a)**, avec le lien de (c) en permanence ; seuils à fixer par toi (nombre de journées, délai). Revers : des seuils inventés, sans source ; le rapport ne donne qu'un exemple (« après une série de jours sans tabac »). |
| 9 | **Ordre des réponses de la carte** (§A) | (a) ordre de la décision : je diminue, je prépare un arrêt, j'ai arrêté ; (b) je prépare un arrêt, je diminue, j'ai arrêté | **(b)** : la HAS recommande d'abord l'arrêt immédiat (FR D1 p. 23 (AE)). Revers : l'ordre perd la lecture en progression, plus intuitive. |
| 10 | **Jalons après un écart** (§1 en tête, critère 3 : la source contredit le choix de maquette) | (a) garder la frise depuis la date d'arrêt et ajouter en tête « Ces repères décrivent ce qui se passe quand on ne fume plus. » ; (b) ancrer les jalons des trois premiers jours sur la dernière cigarette notée, les autres sur la date d'arrêt ; (c) garder tel quel | **(a)** : aucun compteur qui recule, et la phrase reste vraie. Revers : après des écarts, des jalons de court terme restent affichés comme passés alors qu'ils ne le sont plus ; (b) serait plus exact mais ferait reculer une partie de la frise après chaque cigarette notée. |
| 11 | **Textes des jalons** (§D) : le rapport en confirme deux, nuance l'AVC (« 5 à 15 ans » au lieu de « 5 ans »), ne couvre pas les autres ; la source citée par le code n'a jamais été ouverte | (a) mot pour mot, après lecture de la page Tabac Info Service avant le plan du code ; (b) corriger tout de suite l'AVC en « 5 à 15 ans » ; (c) n'afficher dans l'app patient que les jalons confirmés | **(a)** : les textes sont validés pour la consultation et rien ne les contredit pour l'arrêt ; la lecture de la source dira s'il faut toucher l'AVC. Revers : un jalon peut-être trop optimiste reste en place d'ici là, en consultation déjà. |
| 12 | **Liste des défis** (§F) | (a) la liste proposée ; (b) pour « je diminue », les trois défis nommés par la décision seulement (moment, journée, substitut), sans domicile ni voiture ; (c) sans « prévenir l'entourage » pour « je prépare », faute de source | **(a)**, en retirant « prévenir l'entourage » si tu juges qu'un défi sans source n'a pas sa place. Revers : domicile et voiture ne reposent que sur une source américaine (ACC 2018), non recoupée. |
| 13 | **Tableau §H**, relu ligne à ligne, dont les « inchangé proposé » (questionnaire Q-MAT, « premières semaines ») | (a) valider le tableau tel quel ; (b) le corriger ligne à ligne | À toi : chaque ligne est une proposition, aucune n'est une décision. |

### Chiffres non affichables (tous écrans)

HR et RR des cohortes et des essais ; « 1 à 5 » ou « 2 à 5 » cigarettes comme seuil ; tout pourcentage
de réduction, de compensation, d'effet indésirable ou d'arrêt (6,75 %, 8,7 %, 50 %…) ; « environ le
double » ; nombre de sujets à traiter ; durées des essais ; délais des notices ; RR 1,01 ; tout risque
chiffré lié à une réduction. Affichables : les chiffres que la personne donne elle-même (cigarettes par
jour, journées sans tabac, date, prix), la différence « X cigarettes de moins par jour » et les
économies en euros qui en découlent, pour « j'ai arrêté » comme pour « je diminue » (G1 n° 5) : un
comportement converti en euros, jamais un pourcentage.

### Qualité de la preuve, en une ligne par écran

| Écran | Solidité |
| --- | --- |
| A — Carte « Où en êtes-vous ? » | **Correcte** : équivalence réduire puis arrêter / arrêter d'emblée (certitude modérée) ; libellés et ordre = jugement, ordre appuyé sur la HAS |
| B — Je diminue | **Solide** pour « réduire ne protège pas comme arrêter » et « quelques cigarettes restent risquées » (cohortes concordantes) ; **faible** pour « substituts → arrêt plus tard » transposé à une app seule ; repère hebdomadaire et rappel de l'arrêt = jugement |
| C — Je prépare un arrêt | **Faible** : seule la date (HAS, B) et l'équivalence diminuer d'abord ou non sont sourcées ; le reste est une hypothèse de conception |
| D — J'ai arrêté, jalons | **Partielle** : deux jalons confirmés, un nuancé, sept non couverts par le rapport ; source d'origine jamais ouverte |
| E — Changer d'objectif | **Aucune étude** : jugement entier |
| F — Défis | **Variable** : démontré (plans si… alors…, bouger), experts (la plupart des outils), recommandation américaine non recoupée (domicile, voiture), aucune source (entourage) |
| G — Compagnon | Règle tranchée par la décision ; aucune source ne traite la règle elle-même |

### Ce qui reste à chercher (aucune nouvelle requête posée : chaque question attend ton accord)

1. **Page « bénéfices de l'arrêt » de Tabac Info Service**, et sa source OMS : le texte exact des dix
   jalons, pour recouper `JALONS` mot pour mot (G1 n° 11). Recherche documentaire, pas une
   requête OpenEvidence. — **Levé** (P6/S2, E1 et E2 ; aucune source OMS trouvée) : voir
   `L3-tenir-ajouts.md` §R et arbitrage n° 9.
2. **Délai de l'AVC après l'arrêt** : « Après combien d'années d'arrêt le risque d'AVC rejoint-il celui
   d'un non-fumeur ? Cinq ans, ou cinq à quinze ans selon les cohortes ? » — **Levé** (rapport Q2
   et P6/S2 : de 2 à 15 ans selon les cohortes, 1 an sur les pages françaises) : voir
   `L3-tenir-ajouts.md` §R et arbitrage n° 9.
3. **Diminution et médicaments à réévaluer** : « Une réduction de la consommation, sans arrêt, modifie-t-
   elle le métabolisme de la clozapine, de l'olanzapine ou de la théophylline, et faut-il prévenir le
   prescripteur ? » (`modulation.ts` l. 132 ne parle que de l'arrêt). — **Levé en partie** (rapport
   Q2, synthèse seule, sources non françaises) : voir `L3-tenir-ajouts.md` §R et arbitrage n° 14.
4. **Préparer un arrêt avec l'entourage** : « Informer ses proches de sa date d'arrêt, ou chercher leur
   soutien, augmente-t-il l'arrêt ? Que disent la HAS et la Société francophone de tabacologie ? »
   — **Levé** (Tabac Info Service E24 conseille de prévenir ses proches ; Cochrane via le rapport
   Q2 : renforcer le soutien du conjoint n'augmente pas l'arrêt) : voir `L3-tenir-ajouts.md` §R.
5. **Société francophone de tabacologie sur la réduction** : position sur la réduction sous
   substituts sans intention d'arrêter, et sur sa durée. — **Reste à chercher** (non trouvée par
   P6/S2 ni par le rapport Q2) : `L3-tenir-ajouts.md` §Z.
6. **Tabac à rouler et compensation** : « La compensation et les risques diffèrent-ils pour le tabac à
   rouler, et faut-il compter une roulée comme une cigarette ? » — **Levé en partie** (rapport Q2 :
   pas moins dangereux ; le comptage reste sans réponse) : voir `L3-tenir-ajouts.md` §R et §Z.
7. **Actualisation de la recommandation HAS** (note de cadrage de juin 2023) : publiée ou non ; elle
   pourrait changer la place de la réduction. — **Levé** (P6/S2, E20 à E22 : non publiée, la HAS
   2014 reste la référence) : voir `L3-tenir-ajouts.md` §R.
8. **Pages Tabac Info Service lues en extrait** (D14, D15) : à rouvrir avant de s'en servir comme
   autorité (« fumer avec un patch n'est pas dangereux », « patchs posés la veille »). — **Levé**
   (P6/S2, E18 et E19, rouvertes en entier : les deux phrases confirmées) : voir
   `L3-tenir-ajouts.md` §R.

## Décisions tranchées (gate G1, 2026-12-11)

Réponses de Thibault aux arbitrages de la section Z. Chacune remplace la recommandation du doc quand elle diffère.

1. **Textes partagés avec la consultation** : réécrire une fois pour les deux (option a).
2. **« Je prépare un arrêt »** : date et défis ; chiffre hebdomadaire proposé et activé par la personne (option b).
3. **Renvoi vers un professionnel** : valable pour **tous les objectifs**, et non seulement pour la réduction. Formulation : un suivi par un professionnel est un outil supplémentaire qui renforce les chances de succès. Pour l'arrêt et la préparation, la source n'a pas encore été relevée : formulation à confirmer, « un suivi peut aider » à défaut.
4. **Règle du carnet** : ne vaut que pour le carnet (option a).
5. **Économies en euros** : aussi pour qui diminue, calculées depuis le chiffre déclaré (option b).
6. **« Ajuster » pour qui diminue** : « si vous fumez plus que vous ne le souhaitez », pour tous (option b).
7. **Réaction au chiffre de la semaine** : une seule phrase, neutre (option a).
8. **Rappel de l'arrêt** : au plus une fois par mois, seuils à fixer (option a).
9. **Ordre des réponses de la carte** : je prépare un arrêt, je diminue, j'ai arrêté (option b).
10. **Jalons après un écart** : on garde la frise depuis la date d'arrêt, avec la phrase en tête (option a).
    **Amendé le 2026-12-23** (`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, point 9), sans
    la renverser : pendant 72 h après une cigarette notée, les repères des trois premiers jours (délai de 72 h au
    plus) déjà atteints disent « En cours » au lieu d'« Atteint ». Seule une cigarette qui est un écart compte (notée
    un jour après celui de l'arrêt). Compteur de jours, victoires et autres repères inchangés.
11. **Textes des jalons** : mot pour mot, après lecture de la page Tabac Info Service avant le code (option a).
12. **Liste des défis** : la liste proposée, « prévenir l'entourage » gardé. Ce défi n'a **aucune source** dans les documents lus : à marquer comme tel.
13. **Tableau §H** : validé ligne à ligne, recommandations comprises.

Validation de la vague 1 (S1 et S2) par Thibault, 2026-12-11.

Compléments du 2026-12-11 (session de plan P7) :
- **Seuils du rappel de l'arrêt** (réponse n° 8) : la carte peut apparaître à partir de **3 journées
  sans tabac déclarées** ; « Pas maintenant » la fait taire **30 jours**. Les deux **[seuil inventé]**
  de §B point 5 deviennent ces valeurs.
- **Réponse n° 11 remplacée** par l'arbitrage n° 9 de `L3-tenir-ajouts.md` : les jalons non étayés sont
  corrigés, une fois pour la consultation et l'app.
- **Libellé pour passer la carte « Où en êtes-vous ? »** : « Plus tard » (§A point 4) ; le « Passer »
  de la maquette est un exemple.

