# L1 — banque d'items : textes d'origine des trois tests

> Textes **recopiés de sources en ligne** le 2026-12-09, pour tenir la contrainte « les questions des tests
> gardent leur formulation d'origine ». Rien n'est reformulé, sauf l'item 1 du CDS depuis le 2026-12-22
> (§1, « Écart au libellé d'origine »). Droits : usage décidé par Thibault
> (`docs/patient/droits-questionnaires.md`). À compléter par une relecture visuelle des PDF avant tout
> codage (les extractions de tableaux sont parfois mal alignées).
>
> Le doc d'autorité est `docs/patient/L1-se-comprendre.md` ; ce fichier n'en est que la source textuelle.

## 1. CDS-12 et CDS-5 — version française d'origine

**Source de référence (texte et recodage)** : Etter JF, Le Houezec J, Perneger TV. *Neuropsychopharmacology*
2003 ; 28 : 359-370, **Table 5 « The Cigarette Dependence Scale, French Language Version »**
https://www.nature.com/articles/1300030/tables/5 (version anglaise : Table 4).
Les items 1 à 5 (marqués d'un * dans l'article) forment le **CDS-5**. Score = somme des items recodés
(CDS-12 : 12 à 60 ; CDS-5 : 5 à 25).

| # | Question (texte d'origine) | Réponse | Recodage |
| --- | --- | --- | --- |
| 1 * | Indiquez par un chiffre entre 0 et 100 quel est votre degré de dépendance des cigarettes : Je NE suis absolument PAS dépendant des cigarettes = 0 ; Je suis extrêmement dépendant des cigarettes = 100 | nombre de 0 à 100 | 0–20 = 1 ; 21–40 = 2 ; 41–60 = 3 ; 61–80 = 4 ; 81–100 = 5 |
| 2 * | Combien de cigarettes fumez-vous par jour, en moyenne ? | cigarettes/jour | 0–5 = 1 ; 6–10 = 2 ; 11–20 = 3 ; 21–29 = 4 ; 30+ = 5 |
| 3 * | D'habitude, combien de temps après votre réveil fumez-vous votre première cigarette ? | minutes | 0–5 = 5 ; 6–15 = 4 ; 16–30 = 3 ; 31–60 = 2 ; 61+ = 1 |
| 4 * | Pour vous, arrêter définitivement de fumer serait : | Impossible = 5 ; Très difficile = 4 ; Plutôt difficile = 3 ; Plutôt facile = 2 ; Très facile = 1 | aucun |
| 5 * | Après quelques heures passées sans fumer, je ressens le besoin irrésistible de fumer | Pas du tout d'accord = 1 ; Plutôt pas d'accord = 2 ; Plus ou moins d'accord = 3 ; Plutôt d'accord = 4 ; Tout à fait d'accord = 5 | aucun |
| 6 | Je suis stressé à l'idée de manquer de cigarettes | idem item 5 | idem |
| 7 | Avant de sortir, je m'assure toujours que j'ai des cigarettes sur moi | idem | idem |
| 8 | Je suis prisonnier des cigarettes | idem | idem |
| 9 | Je fume trop | idem | idem |
| 10 | Il m'arrive de tout laisser tomber pour aller acheter des cigarettes | idem | idem |
| 11 | Je fume tout le temps | idem | idem |
| 12 | Je fume malgré les risques que cela entraîne pour ma santé | idem | idem |

### Libellés retenus pour l'app (décision de Thibault, 2026-12-09) : reprise Stop-tabac.ch 2016

Texte diffusé par le RESPADD (« © 2016 Stop-tabac.ch »,
https://www.respadd.org/wp-content/uploads/2021/11/Test-CDS.pdf), avec marques du féminin. **C'est ce
texte que l'app affiche** ; le recodage est celui du tableau ci-dessus, inchangé. Relevé sur extraction
de texte : **à confronter au PDF avant codage**.

1. Indiquez par un chiffre entre 0 et 100 quel est votre degré de dépendance des cigarettes :
   0 = je ne suis absolument pas dépendant(e) des cigarettes ; 100 = je suis extrêmement dépendant(e)
   des cigarettes
2. Combien de cigarettes fumez-vous par jour en moyenne ?
3. D'habitude, combien de temps (en minutes) après votre réveil fumez-vous votre première cigarette ?
4. Pour vous, arrêter définitivement de fumer serait : Impossible · Très difficile · Plutôt difficile ·
   Plutôt facile · Très facile
5. Après quelques heures passées sans fumer, je ressens le besoin irrésistible de fumer.
6. Je suis stressé(e) à l'idée de manquer de cigarettes.
7. Avant de sortir, je m'assure toujours que j'ai des cigarettes sur moi.
8. Je suis prisonnier(ère) des cigarettes.
9. Je fume trop.
10. Il m'arrive de tout laisser tomber pour aller chercher des cigarettes.
11. Je fume tout le temps.
12. Je fume malgré les risques que cela entraîne pour ma santé.

**Écart au libellé d'origine, item 1 (2026-12-22)** : l'app n'affiche plus ce texte mais « À quel point
vous sentez-vous dépendant(e) de la cigarette ? », avec « 0 : pas du tout » et « 100 : extrêmement » sous
le curseur. Décision de Thibault (`docs/decisions/2026-12-22-app-patient-corrections-audit.md`,
« Textes », point 17), revers accepté : l'item n'est plus dans sa formulation validée. Échelle 0–100,
recodage et identifiant (`cds-1`) inchangés : les réponses déjà données se relisent telles quelles. Le
curseur n'a plus de valeur posée d'avance : sans geste, la question n'est pas répondue.

Sous l'item 3 (délai), l'app ajoute une phrase à elle, hors du texte d'origine : « Ce délai est le
repère le plus parlant de la dépendance physique. » (même décision ; `L1-se-comprendre.md` §2).

Consigne des items 5 à 12 : « Veuillez indiquer si vous êtes d'accord avec les affirmations suivantes : »
— Pas du tout d'accord · Plutôt pas d'accord · Plus ou moins d'accord · Plutôt d'accord · Tout à fait
d'accord.

### Texte de l'article de 2003 (pour mémoire)

Introduction de l'item 5 à 12 : « Veuillez indiquer si vous êtes d'accord avec chacune des affirmations
suivantes : ».

**Notes**
- Le rapport OpenEvidence Q1 avait le bon recodage et la bonne composition du CDS-5, mais des libellés
  approximatifs (« assez facile / assez difficile » au lieu de « plutôt »). **C'est le texte de ce
  tableau qui fait foi.**
- Des variantes de libellé existent dans les reprises institutionnelles (RESPADD / Stop-tabac.ch 2016 :
  « de la cigarette », « (e) », « aller chercher des cigarettes » à l'item 10, « stressé(e) »). Le texte
  de l'article de 2003 est retenu comme **texte d'origine** ; les marques du féminin ajoutées par
  Stop-tabac.ch sont une adaptation, pas le libellé d'origine. Choix à valider en G1.
- **Paliers qui circulent (convention de Stop-tabac.ch, reprise par RESPADD et par Tabac Info Service
  pro)** : jusqu'à 24 = « dépendance modérée » ; 25 à 44 = « moyenne / intermédiaire » ; 45 et plus =
  « forte ». Ils **ne figurent pas dans l'article de 2003**, qui dit que les scores de dépendance ne
  prédisent pas l'abstinence. Sources : https://www.respadd.org/wp-content/uploads/2021/11/Test-CDS.pdf ;
  https://www.respadd.org/publications/test-de-dependance-a-la-cigarette/ ;
  https://pro.tabac-info-service.fr/var/tis/storage/original/application/0820e62dbbcebd21a995a96d26fb5bf1.pdf.
  **Non affichés dans l'app** (décision G1 n° 4).

### Correspondance items → composantes (Etter 2003, Table 3, « Items classified according to DSM-IV and ICD-10 categories »)

https://www.nature.com/articles/1300030/tables/3 — lecture de l'extraction texte, **à confirmer sur le
tableau** (colonnes mal alignées). Un item peut relever de plusieurs composantes.

| Composante (DSM-IV / CIM-10) | Items du CDS-12 cités |
| --- | --- |
| Compulsion (envie forte, usage compulsif) | 3 (délai première cigarette), 7 (avant de sortir), 8 (prisonnier), 9 (trop), 11 (tout le temps) |
| Sevrage | 3 (délai), 5 (besoin irrésistible), 6 (stress de manquer) |
| Perte de contrôle | 2 (cigarettes par jour), 8 (prisonnier), 9 (trop) |
| Désir persistant / efforts infructueux | 4 (arrêter serait difficile), 9 (trop) |
| Temps consacré | 11 (tout le temps) |
| Abandon d'autres activités | 10 (tout laisser tomber), 11 (tout le temps) |
| Persistance malgré les dommages | 12 (malgré les risques) |
| Rétrécissement du répertoire (automatisme, rituels) | 7 (avant de sortir), 11 (tout le temps) |
| Tolérance | aucun item (voulu) |

L'item 1 (auto-évaluation 0–100) n'est rattaché à aucune composante dans ce tableau.

## 2. Test de Horn — 18 items, version française institutionnelle

**Source retenue** : « Évaluation des situations liées au tabagisme : test de Horn », annexe de la
recommandation HAS 2014, document Tabac Info Service / INPES —
https://www.has-sante.fr/upload/docs/application/pdf/2014-01/annexe_test_de_horn.pdf
Même texte dans : Fédération Addiction 2016 (https://www.federationaddiction.fr/wp-content/uploads/2016/02/brochure_web.pdf),
LoireAdd (https://loireadd.org/wp-content/uploads/2020/05/loireadd-test-horn.pdf), OfficeMed.
**Provenance** : INPES / Tabac Info Service ; **aucun traducteur ni validation de cette version n'est
identifiés** (voir rapport Q2 §1). D'autres variantes de libellé circulent (SRAE Addicto PDL ; CIUSSS
de l'Est-de-l'Île-de-Montréal) : elles ne sont pas retenues.

Consigne : « Entourez le chiffre correspondant : 5 = toujours · 4 = souvent · 3 = moyennement ·
2 = parfois · 1 = jamais ».

| Lettre | Item (texte d'origine) | Dimension |
| --- | --- | --- |
| a | Les cigarettes m'aident à rester éveillé(e), concentré(e), efficace | Stimulation |
| b | C'est agréable de tenir une cigarette entre les doigts | Plaisir du geste |
| c | Fumer est pour moi une détente | Relaxation |
| d | J'allume une cigarette quand je suis soucieux(se), contrarié(e) | Anxiété-soutien |
| e | Quand je n'ai plus de cigarettes, je cours en acheter | Besoin absolu |
| f | Je ne remarque même plus quand je fume, c'est tout à fait automatique | Habitude acquise |
| g | Je fume pour me donner du courage, pour me mettre en forme | Stimulation |
| h | Le simple fait d'allumer une cigarette procure aussi du plaisir | Plaisir du geste |
| i | Il y a une quantité de plaisirs dans l'acte de fumer | Relaxation |
| j | Je fume quand je suis mal à l'aise ou quand je suis énervé(e) | Anxiété-soutien |
| k | Je ne suis pas dans le coup quand je ne fume pas | Besoin absolu |
| l | J'allume une cigarette alors qu'une autre brûle dans le cendrier | Habitude acquise |
| m | Je fume pour retrouver mon entrain | Stimulation |
| n | J'ai du plaisir à regarder les volutes de la fumée | Plaisir du geste |
| o | Je fume quand je me sens bien détendu(e) | Relaxation |
| p | Je fume pour oublier quand j'ai le cafard | Anxiété-soutien |
| q | Quand je n'ai pas pu fumer pendant un moment, le désir devient irrésistible | Besoin absolu |
| r | Je constate parfois avec étonnement que j'ai une cigarette dans la bouche | Habitude acquise |

Sous-scores (somme de trois items, de 3 à 15) : Stimulation a+g+m · Plaisir du geste b+h+n ·
Relaxation c+i+o · Anxiété-soutien d+j+p · Besoin absolu e+k+q · Habitude acquise f+l+r.

**Convention d'interprétation reprise par les relais** (Fédération Addiction, LoireAdd, SRAE) : « un
total de plus de 10 sur une ligne indique une raison qui pousse à fumer. C'est une base de travail
pour dire où agir en priorité ». Le HAS annexe extrait ne contient pas cette phrase dans le texte
récupéré (extraction partielle). **La borne « ≤ 7 = faible » donnée par OpenEvidence n'a été retrouvée
dans aucune source française.**

## 3. Q-MAT — questionnaire de motivation à l'arrêt du tabac

**Source** : échelle Q-MAT, document SPLF (Les Jeudis de l'Europe, 2023-01-04), « élaborée sous l'égide du
Dr P. Légeron, du Pr G. Lagrue » —
https://cdn2.splf.fr/wp-content/uploads/2023/01/outil_motivation-Q-MAT_Legeron-Lagrue_04-01-2023.pdf
Publication d'origine : Aubin H-J, Lagrue G, Légeron P, Azoulaï G, Pelissolo S, Humbert R, Renon D.
*Alcoologie et Addictologie* 2004 ; 26 : 311-316 (résumé : https://www.lissa.fr/rep/articles/PF_16346602 ;
fiche PsycTESTS : https://doi.apa.org/doi/10.1037/t71856-000). **Texte intégral de l'article non obtenu.**

| # | Question (texte d'origine) | Réponses et points |
| --- | --- | --- |
| 1 | Pensez-vous que dans 6 mois ? | Vous fumerez toujours autant ? = 0 ; Vous aurez diminué un peu votre consommation de cigarettes ? = 2 ; Vous aurez beaucoup diminué votre consommation de cigarettes ? = 4 ; Vous aurez arrêté de fumer ? = 8 |
| 2 | Avez-vous, actuellement, envie d'arrêter de fumer ? | Pas du tout = 0 ; Un peu = 1 ; Beaucoup = 2 ; Énormément = 3 |
| 3 | Pensez-vous que, dans 4 semaines : | vous fumerez toujours autant ? = 0 ; vous aurez diminué un peu votre consommation de cigarettes ? = 2 ; vous aurez beaucoup diminué votre consommation de cigarettes ? = 4 ; vous aurez arrêté de fumer ? = 6 |
| 4 | Vous arrive-t-il de ne pas être content(e) de fumer ? | Jamais = 0 ; Quelquefois = 1 ; Souvent = 2 ; Très souvent = 3 |

Total sur 20. Le barème d'OpenEvidence (Q2 §5) est **exact**.

**Bornes — ce que les sources donnent (réponse à la question « lequel est celui de la publication ? »)** :

| Jeu de bornes | Où on le trouve |
| --- | --- |
| **≤ 6 insuffisante · 7 à 13 moyenne · > 13 bonne et très bonne** | Document SPLF 2023 (groupe des auteurs de l'échelle) ; étude parisienne citant Aubin 2004 (Clergue-Duval 2020) ; plaquette CDG 44 (avec « < 6 » au lieu de « ≤ 6 ») ; article validation arabe 2025 (« < 6 / 7–13 / 13 ») |
| **< 6 · 7 à 12 · > 12** | Étude marocaine 2023 (citant Aubin 2004) |

- Le jeu **≤ 6 / 7–13 / > 13** est celui du **document émis par le groupe d'auteurs** ; c'est le plus
  probablement celui de la publication. **Non confirmé sur le texte de 2004** (résumé seul consulté, qui
  ne donne **aucune borne**).
- Le document SPLF précise lui-même : « *L'analyse de la valeur prédictive de ce score sur le succès du
  sevrage tabagique est en cours. Ce guide d'interprétation est donné à titre indicatif et s'appuie sur la
  seule expérience des experts ayant établi et validé cette échelle.* » **Les bornes ne sont donc pas
  dérivées d'un critère externe.**
- Le résumé de 2004 : 261 fumeurs, 30 centres de tabacologie ; corrélation de Spearman 0,75 avec la
  motivation jugée par l'investigateur sur échelle visuelle analogique ; sensibilité au changement
  faible mais significative (p = 0,04). « La validité prédictive du succès est en cours d'étude. »
