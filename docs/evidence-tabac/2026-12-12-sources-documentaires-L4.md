# Sources publiques françaises pour les quatre dossiers de L4 — dépendance, nicotine et fumée, risques et bénéfices, faux pas et rechute

Date de lecture de toutes les pages ci-dessous : 2026-12-12.
Objet : dire, pour chacun des quatre dossiers de `docs/decisions/2026-12-12-app-patient-plan-unique-fin-l3-ergonomie-l4.md`, ce que disent les pages publiques françaises (HAS, Tabac Info Service, Santé publique France, Assurance maladie, INCa, Société francophone de tabacologie), pour que la rédaction du doc d'autorité (S4) puisse écrire « la HAS dit… » ou « Tabac Info Service dit… » en pointant une page lue, et dire nettement quand aucune source française ne porte une affirmation. Ce fichier est un relevé : il ne propose aucune phrase pour l'app et ne recommande rien.

## Règle de lecture de ce fichier

- Les phrases entre guillemets « … » sont celles que l'outil de lecture a restituées de la page citée. **Limite à connaître** : pour les pages web, l'outil de lecture (WebFetch) passe par un petit modèle qui résume la page et ne restitue que des citations courtes (moins de 125 caractères) ; une citation peut donc être légèrement tronquée ou recomposée. **Toute citation à reprendre mot pour mot dans l'app doit être revérifiée dans un navigateur** (les pages visées sont dans le tableau).
- Les lignes « Lecture » sont de moi, pas de la source.
- **[O]** = page ouverte et lue par l'outil de lecture (réserve ci-dessus) ; **[P]** = PDF lu page par page à l'image (citation fiable, page imprimée donnée) ; **[E]** = extrait de moteur de recherche seulement, à ouvrir avant usage ; **« non ouvert »** = adresse tentée, non obtenue.
- Numérotation : **F1, F2…** pour les pages ouvertes ici ; **D1-D21** renvoient à `2026-12-09-sources-francaises-L2-has-sft.md`, **E1-E27** à `2026-12-11-sources-documentaires-L3-ajouts.md`.
- Hiérarchie : une source institutionnelle ouverte vaut ; Tabac Info Service (TIS) est le service de Santé publique France ; ses « Questions / Réponses » sont des réponses de tabacologues à des usagers, **non datées** (« non datée » ci-dessous), et ne sont pas des recommandations. Une revue médicale, un mémoire d'étudiant, un site de vapoteurs ne servent qu'à situer une idée et ne sont pas cités comme autorité.
- Dans les adresses TIS, le préfixe commun est `https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/` ; il est abrégé en `TIS-QR/` dans le tableau.

## Documents ouverts dans cette session

| # | Statut | Page | Émetteur | Date affichée | Adresse |
|---|---|---|---|---|---|
| F1 | [O] | « Je me libère de ma dépendance » | TIS | « Publié le 19 août 2020 », « Mis à jour le 5 octobre 2026 » | https://www.tabac-info-service.fr/je-trouve-ma-motivation/je-me-libere-de-ma-dependance |
| F2 | [O] | Q/R « Définition de la dépendance » | TIS | non datée | TIS-QR/definition-de-la-dependance |
| F3 | [O] | Q/R « Pourquoi on fume » | TIS | non datée | TIS-QR/pourquoi-on-fume |
| F4 | [O] | Q/R « Dépendance à la nicotine » | TIS | non datée | TIS-QR/dependance-a-la-nicotine5 |
| F5 | [O] | Q/R « L'envie » | TIS | non datée | TIS-QR/l-envie21 |
| F6 | [O] | Q/R « Symptômes de sevrage tabagique » | TIS | non datée | TIS-QR/symptomes-sevrage-tabagique |
| F7 | [O] | Q/R « Durée sevrage tabagique » | TIS | non datée | TIS-QR/duree-sevrage-tabagique |
| F8 | [O] | « Évaluer sa consommation et sa motivation » | Assurance maladie (ameli) | « 13 juin 2025 » (sans libellé) | https://www.ameli.fr/assure/sante/themes/tabac/evaluer-consommation-motivation |
| F9 | [O] | « Tabac : quels sont les risques pour la santé ? » | ameli | « 17 février 2026 » (sans libellé) | https://www.ameli.fr/assure/sante/themes/tabac/risques-tabagisme |
| F10 | [O] | « Addiction à l'alcool et au tabac » | ameli | « 22 octobre 2025 » (sans libellé) | https://www.ameli.fr/assure/sante/themes/addictions/addiction-l-alcool-et-au-tabac |
| F11 | [O] | « Suis-je dépendant au tabac ? » | ameli | « 14 mars 2025 » (sans libellé) | https://www.ameli.fr/assure/sante/assurance-maladie/comment-reduire-mon-risque-cardiovasculaire/mieux-prevenir-le-risque-cardiovasculaire/les-tests-pour-connaitre-mes-facteurs-de-risque/suis-je-dependant-au-tabac |
| F12 | [O] | « Sevrage tabagique : quels sont les traitements efficaces » | Santé publique France (hôte invs) | « Mis à jour le 15 octobre 2025 » | https://invs.santepubliquefrance.fr/index.php/tabac/sevrage-tabagique-quels-sont-les-traitements-efficaces |
| F13 | [O] | Q/R « Composition d'une cigarette » | TIS | non datée | TIS-QR/composition-d-une-cigarette |
| F14 | [O] | Q/R « Que contient une cigarette » | TIS | non datée | TIS-QR/que-contient-une-cigarette |
| F15 | [O] | Q/R « Composition du tabac » | TIS | non datée | TIS-QR/composition-du-tabac |
| F16 | [O] | Q/R « Effets de la nicotine » | TIS | non datée | TIS-QR/effets-de-la-nicotine3 |
| F17 | [O] | Q/R « Cigarette électronique ou pastille de nicotine » | TIS | non datée | TIS-QR/cigarette-electronique-ou-pastille-de-nicotine |
| F18 | [O] | Q/R « Tabagisme passif » | TIS | non datée | TIS-QR/tabagisme-passif63 |
| F19 | [O] | Q/R « Additifs » | TIS | non datée | TIS-QR/additifs2 |
| F20 | [O] | Q/R « Substitution » (surtout vapoteuse) | TIS | non datée | TIS-QR/substitution13 |
| F21 | [O] | « L'info accessible à tous : tabac » | Santé publique France | « Mis à jour le 4 octobre 2024 » | https://www.santepubliquefrance.fr/index.php/linfo-accessible-a-tous/tabac |
| F22 | [O] | « What are the health consequences of smoking? » (version anglaise de la page « conséquences du tabagisme ») | Santé publique France | « Updated on 15 October 2025 » | https://www.santepubliquefrance.fr/en/tabac/what-are-health-consequences-smoking |
| F23 | [O] | « Le tabac, premier facteur de risque évitable de cancers » | INCa (cancer.fr) | « mise à jour le 22 octobre 2025 » | https://www.cancer.fr/toute-l-information-sur-les-cancers/prevenir-les-risques-de-cancers/facteurs-de-risque-lies-aux-modes-de-vie/tabac/le-premier-facteur-de-risque-evitable-de-cancers |
| F24 | [O] | « Arrêter de fumer et ne pas rechuter » — dossier d'information patient | HAS | « Mis en ligne le 21 janv. 2014 » | https://www.has-sante.fr/jcms/c_1719733/fr/arreter-de-fumer-et-ne-pas-rechuter-dossier-d-information-patient |
| F25 | [O] | Q/R « Récepteurs nicotine » | TIS | non datée (bandeau « très belle année 2022 ») | TIS-QR/recepteurs-nicotine |
| F26 | [O] (deux lectures) | Q/R « Mode de fonctionnement du patch » | TIS | non datée | TIS-QR/mode-de-fonctionnement-du-patch |
| F27 | [O] (deux lectures) | Q/R « Efficacité des patchs » | TIS | non datée | TIS-QR/efficacite-des-patchs |
| F28 | [O] (deux lectures) | Q/R « Patch et élimination de la nicotine » | TIS | non datée | TIS-QR/patch-et-elimination-de-la-nicotine |
| F29 | [O] (deux lectures) | Q/R « 1 patch ne suffit pas » | TIS | non datée | TIS-QR/1-patch-ne-suffit-pas |
| F30 | [O] | « Médicaments contre la dépendance à la nicotine » | ameli | « 11 août 2025 » | https://www.ameli.fr/assure/sante/medicaments/utiliser-recycler-medicaments/utiliser-medicaments-contre-dependance-nicotine |
| F31 | [O] | Q/R « Patch » (récepteurs « en veille ») | TIS | non datée | TIS-QR/patch1034 |
| F32 | [O] | « Sevrage tabagique » (K. Sauvage, La Revue du Praticien Médecine Générale 40(1105):135-9) — revue, pas une institution ; article réservé aux abonnés, corps du texte lisible | La Revue du Praticien | « 16 mars 2026 » | https://www.larevuedupraticien.fr/article/sevrage-tabagique-0 |
| F33 | [O] (rouverte en entier ; était D17 [E]) | « Je choisis un traitement adapté pour arrêter de fumer » | TIS | « Publié le 12 août 2020 », « Mis à jour le 5 octobre 2026 » | https://www.tabac-info-service.fr/j-arrete-de-fumer/je-choisis-un-traitement-adapte-pour-arreter-de-fumer |
| F34 | [O] (rouverte ; était D16 [E]) | Q/R « Les substituts nicolitiques » [sic] | TIS | non datée | TIS-QR/les-substituts-nicolitiques |
| F35 | [O] (relue ; D6) | « Arrêt du tabac : quelle prise en charge pour les substituts nicotiniques ? » | ameli | « 04 décembre 2025 » (sans libellé) | https://www.ameli.fr/assure/remboursements/rembourse/medicaments-vaccins-dispositifs-medicaux/prise-charge-substituts-nicotiniques |
| F36 | [O] | Q/R « Les patchs nicotiniques sont-ils addictifs comme la nicotine ? » | TIS | non datée | TIS-QR/les-patch-nicotiniques-sont-il-addictif-comme-la-nicotine |
| F37 | [O] | Q/R « Substituts nicotiniques » | TIS | non datée | TIS-QR/substituts-nicotiniques152 |
| F38 | [O] | « Je préserve ma santé » | TIS | « Publié le 19 août 2020 », « Mis à jour le 5 octobre 2026 » | https://www.tabac-info-service.fr/je-trouve-ma-motivation/je-preserve-ma-sante |
| F39 | [O] | Q/R « Risques du tabac » | TIS | non datée | TIS-QR/risques-tabac2 |
| F40 | [O] (après redirection 301) | « Les décès attribuables au tabagisme — mise à jour des estimations pour l'année 2023 » | Santé publique France | « Publié le 16 février 2026 » | http://www.santepubliquefrance.fr/tabac/rapportsynthese/les-deces-attribuables-au-tabagisme-mise-a-jour-des-estimations-pour-lannee-2023 |
| F41 | [O] | « Je trouve ma motivation » (page-rubrique) | TIS | non datée | https://tabac-info-service.fr/je-trouve-ma-motivation |
| F42 | [O] | Q/R « Économie santé » | TIS | non datée | TIS-QR/economie-sante |
| F43 | [O] | Q/R « Estimation gain financier » | TIS | non datée | TIS-QR/estimation-gain-financier |
| F44 | [O] | Q/R « Diminuer ma consommation de tabac » | TIS | non datée | TIS-QR/diminuer-ma-consomation-de-tabac |
| F45 | [O] | Q/R « Diminution plutôt que l'arrêt » | TIS | non datée | TIS-QR/diminution-plutot-que-l-arret |
| F46 | [O] | Q/R « Arrêter ou réduire » | TIS | non datée | TIS-QR/arreter-ou-reduire |
| F47 | [O] | Q/R « Comment diminuer les cigarettes » | TIS | non datée | TIS-QR/comment-diminuer-les-cigarettes2 |
| F48 | [O] | Q/R « Fumer de temps en temps » | TIS | non datée | TIS-QR/fumer-de-temps-en-temps3 |
| F49 | [O] | « Arrêter de fumer » | INCa (cancer.fr) | « Mis à jour le 30 mars 2023 » | https://www.cancer.fr/toute-l-information-sur-les-cancers/prevenir-les-risques-de-cancers/facteurs-de-risque-lies-aux-modes-de-vie/tabac/arreter-de-fumer |
| F50 | [O] (relue ; E8) | « Les bienfaits de l'arrêt du tabac » | Santé.fr (reprise TIS) | « Publié le 05/10/2026 » | https://www.sante.fr/les-bienfaits-de-larret-du-tabac |
| F51 | [O] (relue ; E6) | « Les bonnes raisons d'arrêter de fumer » | ameli | « 27 juin 2025 » | https://www.ameli.fr/assure/sante/themes/tabac/bonnes-raisons-arreter-fumer |
| F52 | [O] | Q/R « Une clop » | TIS | non datée | TIS-QR/une-clop |
| F53 | [O] | Q/R « Arrêt craquage » | TIS | non datée | TIS-QR/arret-craquage |
| F54 | [O] | Q/R « Craquage » | TIS | non datée | TIS-QR/craquage |
| F55 | [O] | Q/R « Pourquoi j'ai craqué » | TIS | non datée | TIS-QR/pourquoi-j-ai-craque |
| F56 | [O] | Q/R « Rechute » | TIS | non datée | TIS-QR/rechute118 |
| F57 | [O] | Q/R « J'ai craqué » | TIS | non datée | TIS-QR/j-ai-craque80 |
| F58 | [O] | Q/R « Rechute après arrêt » | TIS | non datée | TIS-QR/rechute-apres-arret |
| F59 | [O] | « J'ai refumé quelques cigarettes » | TIS | « Publié le 4 août 2020 », « Mis à jour le 14 septembre 2022 » | https://www.tabac-info-service.fr/j-arrete-de-fumer/j-ai-refume-quelques-cigarettes |
| F60 | [O] | « Astuces pour arrêter de fumer : le sevrage » | ameli | « 04 décembre 2025 » (sans libellé) | https://www.ameli.fr/assure/sante/themes/tabac/astuces-arreter-fumer-sevrage |
| F61 | [O] | « Tabacologue » (espace diabète adulte) | ameli | « 04 décembre 2025 » (sans libellé) | https://www.ameli.fr/assure/sante/themes/diabete-adulte/diabete-interlocuteurs/les-autres-profesionnels-de-sante/tabacologue |
| F62 | [O] | BEH n° 1, « Tentatives d'arrêt du tabac, aides utilisées et maintien de l'abstinence tabagique : une analyse… » | Santé publique France (BEH) | « publié le 5 janvier 2021 » | https://beh.santepubliquefrance.fr/beh/2021/1/2021_1_1.html |

Documents HAS déjà numérotés, relus ou lus plus loin pour cette session :

| # | Statut | Ce qui a été lu | Adresse |
|---|---|---|---|
| D1 | [P] | Recommandation 2014 (60 p.) : p. 1 à 10, 14, 31, 32, 33 lues à l'image ; **les 58 pages lues à l'image une à une pour la recherche des mots « récepteur », « saturation », « désensibilis », « pic », « repos », « apaise »** | https://www.has-sante.fr/upload/docs/application/pdf/2014-01/recommandations_-_arret_de_la_consommation_de_tabac.pdf |
| D2 | [P] | Argumentaire scientifique 2014 : p. 2-3, 8-10, 56-58 | https://www.has-sante.fr/upload/docs/application/pdf/2014-01/argumentaire_scientifique-_arret_de_la_consommation_de_tabac.pdf |
| D3 | [P] | Outil « Les TNS en pratique » (3 p.), lu en entier pour les mots ci-dessus | https://www.has-sante.fr/upload/docs/application/pdf/2014-11/outil_les_tns_en_pratique_2014-11-14_12-18-51_242.pdf |
| E20 | [P] | Note de cadrage 2023 (12 p.) : cherchée pour « faux pas », « lapse », « rechute » | https://www.has-sante.fr/upload/docs/application/pdf/2023-07/reco_actualisation_arret_tabac.pdf |

## Déjà relevé et daté ailleurs : on n'y revient pas

À renvoyer tel quel depuis le doc d'autorité, sans nouveau relevé :

- **Jalons datés des bénéfices de l'arrêt** (20 minutes à 15 ans) : E1-E10 et tableaux 1a/1b de `2026-12-11-sources-documentaires-L3-ajouts.md` (P6/S2).
- **Substituts : association patch + forme orale, ajustement de la dose, sous-dosage, découpe, durée, fumer sous substitut** : `2026-12-09-sources-francaises-L2-has-sft.md`, sections 1 à 6 (D1 p. 22-23, 27, 37 ; D3 ; D10-D13 ; E18, E19).
- **Innocuité des TNS à long terme** : D1 p. 22 (« Ces traitements ne présentent pas d'effet indésirable grave identifié. ») et p. 37 (« l'utilisation des TNS sur une longue période (5 ans) a montré leur innocuité à long terme (jusqu'à 7,5 ans) ») ; L2 sections 1 et 5.
- **Réduction avec substituts, étape vers l'arrêt** : D1 p. 7 (message clé n° 7) et p. 37-38 ; L2 section 6 ; E23.
- **Gestion du faux pas et de la rechute dans la HAS 2014** : D1 §4.5.7 ; L2 section 2 en cite une ligne (« Face à un faux pas ou une rechute, rechercher… ») ; le texte complet est relevé plus bas (§4), car la page imprimée de L2 est à corriger (voir §4).
- **Accompagnement par un professionnel** : E24, E25, E23 et L3-ajouts section 5.
- **Actualisation de la recommandation HAS** : L3-ajouts section 3 ; rien de nouveau ici (voir « Non trouvé »).

---

## 1. Dossier « Pourquoi c'est si dur » — les trois dépendances, les signes du manque

### 1a. Les trois composantes : qui les nomme, avec quels mots

**Tabac Info Service nomme les trois dépendances, en mots différents d'une page à l'autre.**

- **F1** (« Je me libère de ma dépendance », mise à jour le 5 octobre 2026) : physique : « C'est tout simplement le manque physique de nicotine dans l'organisme. » ; psychologique : « Fumer pour répondre à ces besoins renforce la dépendance psychologique au tabac. » ; comportementale : « On parle de dépendance comportementale ou environnementale. » Ne dit pas : aucune durée, aucun pic.
- **F3** (« Pourquoi on fume ») : « la dépendance physique, c'est le fait d'avoir besoin de nicotine. » ; « la dépendance psychologique, c'est le fait d'avoir recours au tabac en fonction de ses émotions (stress, tristesse ...) » ; « la dépendance comportementale, c'est le fait d'avoir pris l'habitude de fumer en faisant une certaine action » (exemples cités par la page : café, conduite). Ne dit pas : aucun signe de manque, aucune durée ; le mot « environnementale » n'y figure pas.
- **F2** (« Définition de la dépendance ») : « elle est due essentiellement à la présence de nicotine dans le tabac. » (physique) ; « la cigarette est un moyen de se faire plaisir, de gérer son stress ou son anxiété » (psychologique) ; « elle dépend de la pression sociale et conviviale. » (appelée « environnementale »). Ne dit pas : aucune durée.
- **F5** (« L'envie ») : « La dépendance au tabac est en fait une triple dépendance ». Ne dit pas : le détail de chaque dépendance (la page renvoie à la durée des envies, voir 1b).

**Assurance maladie** :

- **F8** : physique : « Les doses de nicotine réclamées par le cerveau étant de plus en plus importantes » ; psychologique : « Cela correspond à la cigarette que les fumeurs fument pour faire face ponctuellement à un stress, une anxiété » ; comportementale : « La dépendance comportementale est très liée aux habitudes de vie. » ; la page parle aussi de « cigarette réflexe » et de « un rituel quotidien ». Ne dit pas : aucun signe de manque, aucune durée.
- **F9** : « Le tabac crée une dépendance due aux effets de la nicotine. » ; « Fumer permet de diminuer son stress ou son anxiété, de surmonter ses émotions... » ; « Fumer est associé à un environnement, des personnes, des situations ou des lieux... ». Ne dit pas : aucun signe de manque, aucune durée.
- **F10** : « La nicotine agit sur le système nerveux, en créant une dépendance, tout comme le ferait une drogue telle que l'héroïne. » ; « Cette dépendance est liée aux effets psychoactifs de la nicotine qui procure plaisir, détente, stimulation intellectuelle. » ; la dépendance s'installe « en quelques semaines ». Ne dit pas : aucun signe du sevrage tabagique (le « manque » de la page concerne l'alcool), aucune durée.
- **F11** : « La dépendance physique correspond à un besoin physiologique de fumer. » ; « Elle est due à la nicotine, et se traduit, lorsque vous ne fumez pas, par une sensation de manque désagréable. » Ne dit pas : les dimensions psychologique et comportementale.

**Santé publique France** : **F12** ne nomme pas les trois dépendances ; seule phrase utile : « Petit à petit, le besoin diminue jusqu'à ne plus se manifester » (à propos des traitements). Ne dit pas : liste de symptômes, durée de sevrage (« 3 à 6 mois » y concerne le traitement).

**HAS** (lecture de D1 et D2, citations fiables) : **aucune des trois composantes n'est nommée comme telle** dans les pages lues de la recommandation 2014 (p. 1-10, 14, 31-33) : les mots « dépendance comportementale », « dépendance psychologique » et « dépendance gestuelle » n'y figurent pas. Ce qui s'y lit :
- D1 p. 6, glossaire : « Dépendance. La caractéristique essentielle de la dépendance, ou addiction, est la perte de la liberté de s'abstenir. Elle se caractérise par un désir compulsif de consommer associé à la perte de contrôle de la consommation (cf. Critères de dépendance de la CIM-10). » ; « Craving. Besoin irrépressible de consommer. Le craving est un symptôme de la dépendance. »
- D2 p. 10 (argumentaire) : parle de « dépendance physiologique » ; p. 56, le test de Fagerström « avait pour vocation de mesurer la dépendance physique » ; p. 57, une conception « multidimensionnelle de la dépendance ».
- Lecture : la HAS 2014 ne découpe pas la dépendance en trois composantes dans les pages lues ; le découpage « physique, psychologique, comportementale » est celui de TIS et d'ameli. Les pages 11-13, 15-30 et 32-60 de D1 n'ont pas été lues pour ce mot précis (lecture ciblée, pas exhaustive), sauf la recherche des mots « récepteur », « saturation »… (voir §2c).

**Société francophone de tabacologie** : site non obtenu (voir « Ce que je n'ai pas pu ouvrir »). Aucune position de la SFT sur ce point.

Divergence de vocabulaire : la troisième composante s'appelle « comportementale » (F1, F2, F3, F8), « environnementale ou comportementale » (F1), « environnementale » (F2) et « gestuelle » n'est écrit nulle part dans les pages lues ; les exemples varient (café, conduite : F3 ; « pression sociale et conviviale » : F2 ; « cigarette réflexe », « rituel quotidien » : F8).

### 1b. Les signes du manque et leur durée annoncée

| Page | Signes cités | Durée annoncée |
|---|---|---|
| F1 (TIS, 2026) | « la prise de poids, l'irritabilité, les troubles du sommeil ou les sensations de manque » | aucune |
| F4 (TIS) | « irritabilité, tristesse, changements d'humeurs, fatigue, obsession de la cigarette, troubles du sommeil » ; « augmentation de l'appétit » | « Pendant les premières semaines sans cigarette, des symptômes de manque de nicotine peuvent survenir » ; « La dépendance physique disparaît en moyenne en 2 à 3 mois » (la page ne dit pas que ce délai vaut pour les symptômes) |
| F5 (TIS) | — | « Il faut compter environ 2 à 3 mois pour que les récepteurs nicotiniques du cerveau reviennent à un taux normal. » ; « Plusieurs mois sont parfois nécessaires pour ne plus avoir de fortes envies de cigarettes. » |
| F6 (TIS) | « les problèmes de sommeil font partie des symptômes du manque de nicotine » | « Ces symptômes peuvent durer de quelques jours à quelques semaines en fonction des personnes » ; « puis tout rentre dans l'ordre » |
| F7 (TIS) | fatigue : « Elle a tendance à augmenter tout au long des 6 premières semaines de l'arrêt » ; pulsions et émotions négatives « qui s'améliorent au bout de 2 semaines » | période de transition qui « dure en général 4 à 8 semaines » |
| D1 p. 31, §4.5.5 (HAS 2014) [P] | « troubles de l'humeur, insomnie, irritabilité, frustration, colère, anxiété, difficultés de concentration, augmentation de l'appétit, fébrilité » ; « Il est recommandé d'anticiper la survenue possible de symptômes de sevrage » | aucune |
| D2 p. 10 (argumentaire HAS 2014) [P] | humeur dysphorique ou dépressive, insomnie, irritabilité, frustration, colère, anxiété, difficultés de concentration, fébrilité, diminution de la fréquence cardiaque, augmentation de l'appétit | « Le syndrome de sevrage tabagique a la caractéristique de durer plus longtemps que, par exemple, les syndromes de sevrage à l'alcool ou aux opiacés : 2 à 4 semaines contre moins d'une semaine » ; sur le craving : « Chez les sujets dépendants, le craving peut persister pendant des années ou être réactivé » |

Ce que ces pages ne disent pas : **aucune page ouverte ne donne de « pic »** des symptômes ni de jour où le manque culminerait (un « pic à 48-72 h » vu dans un extrait de moteur n'a été trouvé dans aucune page ouverte : non retenu). Les durées sont de trois ordres qui ne se recoupent pas : « quelques jours à quelques semaines » (F6), « 4 à 8 semaines » (F7), « 2 à 4 semaines » (HAS, argumentaire), « 2 à 3 mois » pour la dépendance physique ou les récepteurs (F4, F5). La phrase « 3 à 5 minutes » pour une envie n'est pas dans ces pages (voir §4, F55, pour « 2 à 3 minutes »).

---

## 2. Dossier « Nicotine et fumée »

### 2a. Ce que disent les pages de la nicotine et de la fumée

**La nicotine** :
- F16 (TIS, « Effets de la nicotine ») : « la nicotine est la molécule responsable des syndromes de manque et de dépendance » ; « La molécule de nicotine en elle-même ne présente pas de danger et n'est pas cancérigène. » ; la page ajoute que la diffusion « sous forme de shoots » est dangereuse. Ne dit pas : goudrons, CO, combustion.
- F13 (TIS) : « La nicotine est la substance qui entraîne la dépendance. » ; « dès les premières semaines d'exposition ». Ne dit pas : rien sur la nicotine et les maladies.
- F14 (TIS, « Que contient une cigarette ») : « Et la nicotine, responsable de notre dépendance physique » ; **la même page rattache la nicotine à une accélération cardiaque et une vasoconstriction, « causant infarctus, AVC, HTA, artérite »** (l'attribution est ambiguë dans la restitution de l'outil). Cette page est en tension avec F16, F23 et F9 ci-dessous : à rouvrir dans un navigateur avant de s'en servir.
- F23 (INCa, 22 octobre 2025) : « La nicotine, naturellement présente dans le tabac, favorise l'addiction mais elle n'est pas cancérigène. »
- F9 (ameli, 17 février 2026) : « Le tabac crée une dépendance due aux effets de la nicotine » ; la nicotine « favorise l'addiction mais elle n'est pas cancérigène ».
- F21 (SPF, 4 octobre 2024) : « Dans le tabac, la nicotine rend dépendant. » ; « Ça provoque des maladies graves : cancer, maladies du coeur. » (la page n'attribue pas ces maladies à la nicotine).
- F22 (SPF, version anglaise, 15 octobre 2025) : « Nicotine is the substance (a powerful alkaloid) that causes addiction. » (sens rendu par l'outil) ; la page n'attribue pas les maladies à la nicotine.
- F24 (HAS, patient, 2014) : « Le tabagisme tue un fumeur sur deux d'une maladie liée à son tabagisme. » ; attribution au tabagisme, pas à la nicotine.

**La fumée** :
- F15 (TIS, « Composition du tabac ») : « jusqu'à 4 000 composés chimiques, dont au moins 50 sont cancérigènes. » ; « dont les goudrons, des gaz toxiques comme le monoxyde de carbone » ; « La combustion du tabac produit des nombreuses substances toxiques pour l'organisme ».
- F14 : « Il y a plus de 4000 produits chimiques dans la fumée de cigarette » ; « dont le monoxyde de carbone (CO), qui s'installe sur vos globules rouges à la place de l'oxygène ».
- F23 (INCa) : « 7 000 substances chimiques, dont 70 sont des cancérigènes connus » ; goudrons parmi les cancérigènes ; « Les cigarettes à moindre teneur en nicotine et en goudrons ne sont pas moins cancérigènes que les autres. »
- F9 (ameli) : « la fumée du tabac contient 7 000 substances chimiques, dont 70 sont des cancérigènes connus » ; goudrons cités parmi les cancérigènes ; CO évoqué pour le fœtus.
- F19 (TIS, « Additifs ») : « plus de 7 000 substances chimiques » par cigarette fumée.
- F21 (SPF) : « Le tabac dégage une fumée de nicotine et de produits dangereux : goudron, plomb, gaz toxiques. »
- F22 (SPF, anglais) : « more than 4,000 substances, many of which are toxic » ; « more than 50 carcinogens » ; fumée à 1 000-1 500 °C pendant la combustion ; CO et goudrons listés comme toxiques.
- F18 (TIS, tabagisme passif) : « On retrouve 7000 substances dans la fumée secondaire contre 4000 pour la fumée primaire. » ; la fumée secondaire « contient trois fois plus de goudron » et « deux fois plus de monoxyde de carbone » ; combustion « à une température plus basse et qu'elle est plus incomplète ».

**Divergences** : nombre de substances et de cancérogènes — « 4 000 dont au moins 50 » (F15, F22) contre « 7 000 dont 70 » (F23, F9, F19) ; F18 écrit 7 000 pour la fumée secondaire contre 4 000 pour la primaire. Les deux jeux de chiffres coexistent dans des pages de 2024-2026.

**Ce qui n'a pas été trouvé mot pour mot** : « ce sont les goudrons, la combustion ou le monoxyde de carbone qui provoquent les maladies, pas la nicotine » : **aucune page ouverte ne contient cette phrase d'un seul tenant.** Elle se reconstitue de deux phrases de pages différentes (nicotine « n'est pas cancérigène », F16/F23/F9 ; cancérogènes de la fumée, F23/F9/F15). Une phrase « Les cancers sont provoqués par les goudrons contenus dans la fumée de tabac » est apparue dans un extrait de moteur d'un document SPF (spf00002415_0.pdf) : [E], document non lu (texte non extrait), non citable.

### 2b. Ce que disent les pages des substituts

- **Innocuité** : F17 (TIS) : pastilles et gommes : « Ils ne sont pas dangereux pour la santé » ; pour la vapoteuse : « l'absence de goudrons et de monoxyde de carbone dans la vapeur ». F21 (SPF) : les substituts « remplacent la nicotine et diminuent l'envie de fumer ». F24 (HAS, 2014) : « il est moins nocif pour une femme enceinte de recourir à des traitements à base de nicotine que de continuer à fumer. » La HAS 2014 sur l'innocuité à long terme : voir « Déjà relevé ».
- **Association patch + forme orale** : F33 (TIS, 2026) : « il est recommandé de les associer pour plus d'efficacité » ; le patch diffuse lentement, la forme orale apporte la nicotine ponctuellement en cas de forte envie ; la complémentarité est déduite, non explicitée. F35 (ameli, 04 décembre 2025) : patch = diffusion continue, formes orales = libération rapide pour les envies urgentes, « La Haute Autorité de santé préconise de combiner les deux » (raison non formulée). F34 (TIS) : phase de réduction : pastilles seules, puis patch pour les cigarettes restantes et « vous gardez toujours quelques pastilles » ; la page ne dit pas pourquoi garder les pastilles. La HAS (association, grade A et texte non gradé) : L2 section 1.
- **Dépendance aux substituts** : F36 (TIS) : « de rares cas de dépendance aux substituts » signalés, présentés comme des exceptions ; raison donnée : diffusion progressive, « n'entraînant pas de sensation de plaisir » ; les dépendances surtout psychologiques ou comportementales (« béquille »). F37 (TIS) : les substituts « présentent normalement peu de risques de dépendance » ; raison mécanique : nicotine passant « très lentement » dans le sang et le cerveau, contre quelques secondes pour une cigarette, d'où un risque de dépendance physique fortement réduit ; dépendance comportementale possible avec les formes orales si elles remplacent systématiquement une cigarette. F29 (TIS) : les substituts « ne créent pas » d'addiction comparable à celle de la cigarette, car ils diffusent la nicotine lentement (sens rendu par l'outil). F28 (TIS) : à la question d'une « petite dépendance aux patchs », la réponse porte sur l'élimination et le sevrage progressif par paliers d'au moins 4 semaines, pas sur la dépendance. F33 (TIS, 2026) : durée « entre 3 et 6 mois », prolongeable ; « n'essayez pas d'arrêter trop vite vos substituts nicotiniques ». **ameli (F35, F30) ne traite pas du risque de dépendance aux substituts.**
  Ce que ces pages ne disent pas : aucune ne dit que la dépendance « s'apaise » avec une nicotine continue ; aucune HAS, SPF ou ameli ne traite le risque de dépendance aux substituts dans les pages lues (la HAS 2014 écrit seulement l'innocuité et la durée prolongeable, voir « Déjà relevé »).

### 2c. Les récepteurs nicotiniques : saturation, désensibilisation, « mise au repos » (demande de Thibault)

La question posée aux pages : une phrase qui parle des récepteurs ET de leur saturation, désensibilisation, mise au repos, ou du fait qu'une nicotine continue apaise les mécanismes de la dépendance.

**Résultat : aucune institution (HAS, ameli, Santé publique France, INCa, SFT) n'écrit, dans les documents ouverts, qu'une saturation continue des récepteurs aide à lutter contre les mécanismes de l'addiction.** Ce qui existe :

1. **HAS (recommandation 2014, 58 pages lues à l'image ; outil « Les TNS en pratique », 3 pages)** : aucune occurrence de « récepteur », « saturation », « désensibilis », « pic », « repos », « apaise ». Phrases voisines sans récepteur : D1 p. 22 : « La prise persistante de cigarettes sous TNS traduit le plus souvent un sous-dosage. » ; D3 p. 1 : le patch « permet d'obtenir une nicotinémie relativement constante au cours du traitement ». (La restitution de cette phrase de D3 vient de la lecture de l'agent ; à contrôler sur le PDF avant citation.)
2. **Tabac Info Service** — les seules pages qui parlent de récepteurs, avec des mots qui **se contredisent d'une page à l'autre** :
   - F25 (« Récepteurs nicotine ») : « En fait c'est la nicotine qui agit sur les récepteurs nicotiniques. » ; « Les récepteurs nicotiniques sont stimulés par ce shoot et c'est ce qui entretient la dépendance nicotinique. » ; les substituts libèrent la nicotine lentement, sans effet « shoot » ; le « shoot » de la cigarette atteint les récepteurs en 7 secondes environ (sens rendu par l'outil ; F29 écrit « environ 9 secondes »).
   - F26 (« Mode de fonctionnement du patch ») : « Le patch diffuse de la nicotine par voie transdermique de façon lente et continue. » ; une lecture rend « Avec le patch, vous donnez donc de la nicotine à vos récepteurs sans les stimuler. », une seconde lecture rend « sans stimuler fortement les récepteurs » : **l'adverbe est à vérifier dans le navigateur**.
   - F27 (« Efficacité des patchs ») : « la nicotine des substituts nicotiniques ne stimule pas les récepteurs nicotiniques » (phrase complète rendue : « Contrairement à la nicotine fumée, la nicotine des substituts nicotiniques ne stimule pas les récepteurs nicotiniques et c'est ce qui permet le sevrage progressif. ») ; les 4 semaines par dosage « permettent à vos récepteurs nicotiniques… de s'habituer au dosage » ; « vos récepteurs nicotiniques auront eu le temps de s'habituer au nouveau dosage ».
   - F28 (« Patch et élimination de la nicotine ») : « les récepteurs nicotiniques sont sevrés au bout d'un mois environ » (sans substitution) ; avec les patchs, le sevrage se fait « en douceur, sans manque » (sens rendu par l'outil) ; arrêter en cours de route peut laisser les récepteurs « non sevrés ».
   - F29 (« 1 patch ne suffit pas ») : « En d'autres termes, malgré la nicotine des substituts, vos récepteurs nicotiniques vont tout de même se fermer petit à petit. » (phrase rendue par l'outil dans deux lectures concordantes) — dite à propos des substituts, **elle va dans le sens inverse de « ne stimule pas les récepteurs » de F26/F27**.
   - F31 (« Patch ») : « ces récepteurs seront présent à vie, il est juste possible de les mettre en veille » ; « nous ne pouvons pas les supprimer » (sens : la baisse progressive des doses par paliers d'au moins un mois permet de sortir de la dépendance physique ; les récepteurs ne disparaissent pas mais peuvent être « mis en veille »). **C'est la seule page lue qui parle de « mettre en veille » ; elle ne dit pas que le patch le fait, elle dit que la baisse progressive des doses y conduit.**
   - F5 (« L'envie ») : « Il faut compter environ 2 à 3 mois pour que les récepteurs nicotiniques du cerveau reviennent à un taux normal. »
   - Lecture : TIS écrit selon les pages que le patch ne stimule pas les récepteurs (F26, F27), qu'ils « s'habituent » au dosage (F27), qu'ils sont « sevrés » en un mois (F28), qu'ils « se ferment petit à petit » (F29), qu'ils reviennent à la normale en 2 à 3 mois (F5), qu'ils sont « mis en veille » à vie (F31). Ce n'est pas une position unique, et aucune page ne dit « saturation ».
3. **ameli** : F30 (« Médicaments contre la dépendance à la nicotine », 11 août 2025) : une seule phrase utile, sans récepteur : « même après retrait du patch, de la nicotine continue d'être délivrée ». F35 : aucun récepteur.
4. **La Revue du Praticien** (F32, revue médicale, 16 mars 2026, hors institution) : la seule phrase trouvée qui emploie « saturer » : « ce qui permet de saturer progressivement les récepteurs nicotiniques », dans la sous-partie « Bien utiliser le patch », à propos de la pose du patch dès le réveil sur peau saine ; l'article ne dit pas, dans le passage lu, que cette saturation agit sur l'envie ou la dépendance ; il attribue explicitement le rôle sur le craving aux formes orales (sens rendu par l'outil). Article réservé aux abonnés, corps du texte lisible, tableaux non chargés.
5. **Société francophone de tabacologie** : site non obtenu (voir plus bas). Un mémoire d'étudiant primé par la SFT en 2022 (Tadiotto, hébergé sur societe-francophone-de-tabacologie.fr) est signalé par un moteur de recherche comme avançant qu'une « désensibilisation lente » des récepteurs réduirait la dépendance : **[E], document non ouvert** (« Socket is closed »), travail étudiant, pas une position de la SFT.

Ce que les pages ne disent pas, résumé : ni la HAS ni ameli ne parlent de récepteurs ; la HAS ne dit rien de « mécanisme » du patch ; aucune page lue ne relie « nicotine continue » à « dépendance qui s'apaise ». La phrase de l'app « avec une nicotine présente en continu, ce fonctionnement s'apaise peu à peu, et la dépendance avec lui » (`IDEES_FAUSSES`) n'a, dans les pages lues, ni source institutionnelle ni formulation de TIS équivalente.

---

## 3. Dossier « Risques et bénéfices »

### 3a. Les risques présentés au grand public

| Sujet | Formulation (page) | Année / unité |
|---|---|---|
| Mortalité, France | SPF, F40 (16 février 2026) : « le tabagisme a été responsable de plus de 68 000 décès prématurés et évitables » ; 11 % de l'ensemble des décès (16 % des décès masculins, 6 % des féminins) ; cancers 57 % des décès attribuables, maladies respiratoires chroniques un tiers, maladies cardio-neuro-vasculaires un décès sur dix. ameli (F9) reprend « plus de 68 000 décès prématurés et évitables en 2023 ». | décès en 2023, par an |
| Mortalité, ancien chiffre | TIS (F38, mise à jour le 5 octobre 2026) : « 75 000 personnes meurent chaque année du tabagisme » (sans année, source non citée). INCa (F23, 22 octobre 2025) : « environ 75 000 décès par an, dont 46 000 par cancer », référence « Bonaldi et al., 2016 ». | par an, estimation de 2016 pour l'INCa |
| Espérance de vie | HAS patient (F24, 2014) : « réduite de 20 à 25 ans » par rapport à un non-fumeur ; « Le tabagisme tue un fumeur sur deux d'une maladie liée à son tabagisme. » | sans année |
| Cancers, part | HAS patient (F24) : « Le tabagisme est responsable de 25 % de l'ensemble des cancers » ; « 81 % des décès par cancers broncho-pulmonaires en France » (sans année). TIS (F38) : « 20 % des cancers en France liés au tabagisme actif » ; « 85 à 90 % des cancers du poumon liés au tabac ». INCa (F23) : n'écrit pas de part globale. | divergence : 25 % (HAS, 2014) et 20 % (TIS), sans année |
| Cancer du poumon | INCa (F23) : « plus de 8 cancers du poumon sur 10 » ; ameli (F9) : « Le tabac est responsable de plus de 8 cancers du poumon sur 10 » | sans année |
| Autres cancers | INCa (F23) : voies aérodigestives supérieures « près de 70 % » ; vessie « 35 % » ; 17 localisations au total (foie, pancréas, estomac, rein, col de l'utérus, sein, côlon-rectum, ovaire, certaines leucémies, sans chiffre). ameli (F9) : voies aérodigestives « près de 70 % », vessie « 50 % ». | **vessie : 35 % (INCa) contre 50 % (ameli)**, sans année |
| Cardio-vasculaire | TIS (F38) : « Le tabagisme est la première cause des maladies cardio-vasculaires » ; infarctus, anévrisme, AVC, hypertension, artérite ; « 80 % des victimes d'infarctus de moins de 45 ans sont fumeurs » (sans année). ameli (F9) : angine de poitrine, infarctus, AVC, artérite, hypertension ; phlébite chez les femmes sous contraception estroprogestative. TIS (F39) : « au niveau cardio vasculaire surtout (infarctus, AVC, embolie pulmonaire, phlébite...) ». | |
| Respiratoire | TIS (F38) : « Le tabac est le facteur de risque principal des maladies respiratoires » ; BPCO « la 3ème cause de décès en France » ; « 85 % des BPCO surviennent chez des fumeurs ou anciens fumeurs ». ameli (F9) : BPCO « essentiellement due au tabagisme », 85 % des cas. | sans année |
| Autres maladies | TIS (F38) : risque de diabète de type 2 environ 40 % de plus ; forme grave de Covid-19 (hausse de 80 % « selon une étude citée »). ameli (F9) : diabète de type 2, maladie de Crohn, polyarthrite rhumatoïde, Alzheimer et démence vasculaire. HAS patient (F24) : ostéoporose, infections sévères, maladie de Crohn, fertilité réduite, petits poids de naissance. | sans année |
| Faible consommation | TIS (F39) : « Une seule cigarette par jour est déjà nocive » (sans chiffre). HAS patient (F24) : « Le taux de mortalité est augmenté même chez les fumeurs qui fument peu » (sans chiffre). INCa (F49, 30 mars 2023) : « La durée du tabagisme joue un rôle plus important que la quantité de tabac fumé ». | |
| Tabagisme passif | ameli (F9) : « près de 1 100 décès par an en France, dont 150 par cancer du poumon » (sans année) ; enfants : asthme, rhinopharyngite, otite, bronchite, pneumonie, mort subite du bébé. INCa (F23) : « près de 1 100 décès seraient liés au tabagisme passif chaque année », dont 150 par cancer du poumon. TIS (F38) : le terme n'apparaît pas. | par an |
| Grossesse | ameli (F9) : fausse couche, accouchement prématuré, hypotrophie ; mort fœtale « risque augmenté de 47 % » (sans année) | |

Ce que ces pages ne disent pas : l'année de la plupart des pourcentages (sauf la mortalité 2023 de SPF et la référence 2016 de l'INCa) ; la source de ceux de TIS ; le risque cardio-vasculaire n'est pas dans la page INCa lue. **Aucun risque n'est exprimé en fonction du nombre de cigarettes par jour dans les pages lues** (sauf « même chez les fumeurs qui fument peu » et « une seule cigarette par jour est déjà nocive », sans chiffre).

Divergences à signaler : mortalité 75 000 (TIS sans année ; INCa, étude de 2016) contre plus de 68 000 en 2023 (SPF 2026) ; part des cancers 25 % (HAS 2014) contre 20 % (TIS) ; vessie 35 % contre 50 %. Une page de SPF sur les conséquences du tabagisme (adresse française) contenait un passage adressé à des lecteurs automatiques : il a été ignoré et la page n'est pas utilisée ici (voir « Ce que je n'ai pas pu ouvrir »).

### 3b. Les bénéfices de l'arrêt, hors jalons datés

Les jalons datés (20 minutes à 15 ans) sont déjà relevés (E1-E10) ; les pages suivantes sont lues pour le reste.

| Bénéfice | Formulation (page) |
|---|---|
| Souffle, énergie | TIS (F41) : « Vous respirez mieux, vous avez plus d'énergie. » ; Santé.fr (F50, 05/10/2026) : « vous allez très vite récupérer du souffle » ; ameli (F51, 27 juin 2025) : « votre respiration est plus facile et votre énergie augmente » |
| Peau | TIS (F41) : « Votre peau est plus belle et vous avez meilleure mine. » ; F50 : « votre teint est plus lumineux » ; F51 : « votre teint s'éclaircit, vos rides sont moins marquées » |
| Humeur, stress | F50 : « le stress et l'anxiété diminueront » ; F51 : « vous devenez plus calme, plus concentré(e) et plus serein(e) » ; « Votre stress physique diminue » |
| Sommeil | F50 : « sommeil paisible » (ailleurs, le sommeil n'est cité que comme signe de manque) |
| Argent | F50 : « arrêter de fumer, c'est une sacrée économie » (sans chiffre) ; TIS (F43) : « Vous avez quand même économisé 1230 € » (un cas individuel, 15 € par semaine pendant 82 semaines : non généralisable) ; TIS (F42) : aucun chiffrage d'économies |
| Fertilité | F50 : « L'arrêt du tabac améliore la fertilité, chez l'homme comme chez la femme. » ; F51 : « la fertilité, chez l'homme comme chez la femme augmente » |
| Grossesse | F51 : « Cela permet de réduire les risques obstétricaux » ; TIS (F41) : seulement une invitation (« Et si devenir parent était la bonne occasion pour vous lancer dans une vie sans tabac ? ») |
| Entourage | F51 : « vous préservez votre entourage du tabagisme passif » ; TIS (F41) : l'intitulé « Je protège mon entourage », sans contenu lu |
| Général | INCa (F49) : « S'arrêter de fumer est toujours bénéfique pour la santé. » ; TIS (F42) : « Passé ces troubles, vous verrez que la vie sans cigarette est bien agréable ! » ; F38 (TIS, 2026) : « En arrêtant de fumer, vous diminuez de jour en jour votre risque d'être touché… » |

Ce que ces pages ne disent pas : le montant moyen des économies (aucun chiffre général) ; le délai du bénéfice sur le sommeil, l'humeur ou la fertilité ; la page « Je préserve ma santé » (F38) ne porte aucun bénéfice général, seulement des risques de maladies.

### 3c. Diminuer sans arrêter

Pages TIS (toutes non datées) : F44, F45, F46, F47, F48.

- **F44** : « cette réduction n'entraine pas l'annulation des risques liés au tabagisme » ; « cela peut être une stratégie intéressante » ; « La condition est de bien vous fixer l'arrêt complet comme objectif final » ; compensation : « tirer des bouffées plus fortes ou plus fréquentes » ; le fumeur « avale quasiment autant de fumée qu'avant ».
- **F45** : mêmes formulations que F44 ; ajoute « préparer le terrain et de commencer à modifier vos habitudes quotidiennes ».
- **F46** : « la réduction de la consommation ne peut être qu'une étape » ; « à partir du moment où l'on fume tous les jours, au moins une cigarette par jour » (c'est la phrase la plus proche d'une idée de seuil) ; en cas de dépendance, elle « doit être accompagnée d'un traitement de substitution nicotinique ».
- **F47** : « Bravo pour votre volonté de réduire votre consommation cigarettes. » ; « l'arrêt progressif est une bonne manière de commencer » ; « Elle doit être limitée dans le temps pour ne pas retomber dans votre consommation antérieure. »
- **F48** : « vous compensez la réduction et avalez quasiment autant de fumée qu'avant ».
- **INCa F49** : n'aborde pas la réduction sans arrêt.
- **ameli** : aucune page sur la réduction sans arrêt trouvée.
- **HAS** : déjà relevé (D1 p. 37 : la réduction « n'entraîne pas l'annulation des risques » et peut être une étape ; voir L2 section 6). La page TIS « J'arrête de fumer seul ou accompagné ? » (E24, mise à jour le 16 décembre 2021) écrit : « Les deux méthodes sont efficaces » à propos d'arrêter progressivement ou d'un coup (déjà relevé).

Ce que ces pages ne disent pas : **les phrases « diminuer ne suffit pas » et « il n'y a pas de seuil sans risque » ne figurent mot pour mot dans aucune page ouverte.** Un titre « Il n'y a pas de petit tabagisme sans risque » est apparu dans un extrait de moteur (sante.fr/node/1876357) : [E], page non ouverte. Aucun risque chiffré à 4-5 cigarettes par jour. Les formulations les plus proches : « n'entraine pas l'annulation des risques » (F44, F45) et « Une seule cigarette par jour est déjà nocive » (F39).

---

## 4. Dossier « Faux pas et rechute »

### 4a. Une cigarette fumée pendant l'arrêt, la rechute

**HAS 2014, D1** [P] — définitions et conduite, citations lues à l'image :

- **p. 6, glossaire** : « **Faux pas.** Prise isolée de tabac chez un sujet abstinent dans une démarche d'arrêt. On distingue le faux pas (lapse en anglais) de la rechute (relapse en anglais) par le fait que le faux pas est ponctuel. » ; « **Rechute.** Reprise non souhaitée de l'usage quotidien après une période d'abstinence volontaire dans le cadre d'une tentative d'arrêt. »
- **p. 32, §4.5.7 « Gestion de la rechute »** (texte non gradé) : « Les fumeurs sevrés peuvent prévenir un écart d'abstinence en faisant face de manière appropriée à une situation à risque qui n'a pas pu être évitée, à condition que des stratégies adaptées aient été anticipées et les situations à risque repérées. » ; la page décrit « l'effet de violation de l'abstinence » : « Cette dissonance cognitive engendre des sentiments de honte et de culpabilité ainsi qu'un sentiment de perte de contrôle. Le risque de rechute est alors très important. » (modèle de Marlatt et Gordon, note 10).
- **p. 33, grade AE** : « Il est recommandé : de distinguer un faux pas (consommation ponctuelle) d'une rechute (consommation prolongée) ; d'envisager la possibilité de faux pas et de rechute afin de la dédramatiser et de la considérer comme une étape éventuelle vers la réussite. » ; « En cas de faux pas ou de rechute, la méthode suivante est recommandée » (grade AE) : réévaluer le stade de changement, analyser le contexte et les conséquences ; « Se méfier de l'effet de violation de l'abstinence qui fait que, par déception, dévalorisation, ou culpabilité, le faux pas se transforme en rechute. Penser à le faire verbaliser par le patient pour lui rappeler que les faux pas sont prévisibles et font partie des étapes vers la réussite. » ; « Prévenir l'effet de violation de l'abstinence en aidant le patient à : contrer le sentiment de culpabilité ; repérer les conditions dans lesquelles il a repris une cigarette ; reprendre le contrôle sur sa consommation. » ; « Face à un faux pas ou une rechute, rechercher : une dépendance physique mal substituée (traitement substitutif insuffisant) ; un trouble anxio-dépressif sous-jacent ; une prise de poids ; des situations à risque. » **Correction de L2** : le fichier de L2 donne « § 4.5.7, p. 33 » ; le titre §4.5.7 est p. 32, le texte recommandé est p. 33.
- Autres passages : §4.5.6 p. 32 (suivi hebdomadaire puis mensuel 3 à 6 mois, grade B ; « signaler sa disponibilité au patient en cas de besoin aussi bien pendant la période de sevrage qu'au-delà, pour prévenir les risques de rechute », AE) ; §4.5.8 p. 34 : orientation en cas d'« échecs répétés » (restitution de l'agent, non relue à l'image).
- **HAS, note de cadrage 2023 (E20)** : aucune occurrence de « faux pas » ni de « lapse » ; « rechute » seulement dans une liste d'outils (p. 2). **HAS patient (F24, 2014)** : le dossier « Arrêter de fumer et ne pas rechuter » : le contenu lu porte sur les risques et les TNS (voir §2, §3), pas sur la rechute (aucune citation relevée).

**Tabac Info Service** (toutes non datées sauf F59) :

- **F52** (« Une clop ») : « un petit accident de parcours, pas une rechute » ; « ce qui est important c'est de ne pas réitérer » ; formes orales 1,5 ou 2 mg en « roue de secours » ; pharmacien ; 39 89.
- **F53** (« Arrêt craquage ») : « Votre craquage ne remet pas du tout en cause votre arrêt » ; risque de « cercle vicieux » si cela se répète ; « faire diversion le plus possible » ; 39 89.
- **F54** (« Craquage ») : « Réitérer, mettrait votre sevrage en danger » ; sensations bronchiques « passagers » ; tabacologue gratuit au 39 89.
- **F55** (« Pourquoi j'ai craqué ») : analyser la cigarette (« était-elle si géniale ? Efficace ? ») ; « une rechute ne veut pas dire que vous avez échoué » ; envies « 2 à 3 minutes » ; 39 89.
- **F56** (« Rechute ») : « Craquer pour une cigarette, cela peut arriver dans un parcours de sevrage » ; analyser « pour ne pas retomber dans le même écueil » ; substitut oral ; 39 89.
- **F57** (« J'ai craqué ») : « il arrive très souvent que l'on rechute et reprenne une ou 2 voire 4 cigarettes » ; « profitez de ces rechutes pour ajuster votre stratégie » ; 39 89.
- **F58** (« Rechute après arrêt ») : « Vous avez raté une marche ? Ce n'est pas pour cela que vous n'allez pas monter l'escalier. » ; « Ne baissez pas les bras ! »
- **F59** (« J'ai refumé quelques cigarettes », publié le 4 août 2020, mis à jour le 14 septembre 2022) : « Ne soyez pas trop dur avec vous-même ! » ; « Dès que possible arrêtez de nouveau » ; un tableau anti-rechute ; numéro 3989 ; médecin, pharmacien ; substituts non cités.

**Assurance maladie** : **F60** (04 décembre 2025) : un coaching est proposé à qui « vient de rechuter » ; 39 89 « de 8 h à 20 h du lundi au samedi, sans surtaxe » ; si les substituts ont échoué, le médecin peut prescrire varénicline ou bupropion.

**Santé publique France** : **F62** (BEH n° 1, 5 janvier 2021) : aucune définition du faux pas ou de la rechute.

Ce que ces pages ne disent pas : aucune page TIS ne cite de source ni de chiffre sur le faux pas ; **aucune ne dit qu'une cigarette « n'efface pas le chemin fait »** dans ces mots ; la HAS écrit que les faux pas « font partie des étapes vers la réussite » (D1 p. 33) ; TIS écrit « ne remet pas du tout en cause votre arrêt » (F53) et que le craquage répété « mettrait votre sevrage en danger » (F54).

Tension à noter : TIS (F52, F53, F59) parle d'un « accident de parcours » à ne pas réitérer, et conseille de reprendre l'arrêt au plus vite ; la HAS (D1 p. 33) demande de rechercher d'abord « une dépendance physique mal substituée » et de ne pas laisser la culpabilité transformer le faux pas en rechute. Les deux textes ne se contredisent pas, mais n'insistent pas sur la même chose.

### 4b. Le nombre de tentatives

- **ameli F61** (« Tabacologue », 04 décembre 2025) : « Plusieurs tentatives sont parfois nécessaires. » (aucun chiffre).
- **SPF F62** (BEH n° 1, 5 janvier 2021) : « les chances de succès diminueraient à mesure que le nombre de tentatives d'arrêt augmente » ; source citée par la page : Chaiton et coll., BMJ Open 2016 ; pas de moyenne chiffrée. **Cette phrase va à l'encontre d'un message du type « chaque essai augmente les chances »**.
- **SPF baromètre 2024** (publié le 24 novembre 2025) [E] : « 17,3 % ont fait une tentative d'au moins une semaine dans les 12 derniers mois » (extrait de la page de résumé ; c'est une fréquence, pas un nombre de tentatives avant arrêt durable).
- **HAS 2014 (D1)** : aucune phrase sur un nombre de tentatives dans les pages lues ; « tentative d'arrêt » apparaît p. 14 et p. 30 ; seul chiffre de rechute à un an : p. 43, « 80 % des femmes sevrées en cours de grossesse rechutent dans l'année suivant l'accouchement » (restitution de l'agent, sous-population, non relue à l'image).
- **TIS** : F57 (« il arrive très souvent que l'on rechute… ») ; aucune page TIS lue ne donne de nombre.

Ce que ces pages ne disent pas : **aucun nombre moyen de tentatives ni taux de rechute à un an général dans les pages ouvertes.** « 5 à 6 tentatives » (attribué à la présidente de la SFT) et « en moyenne quatre tentatives » (SPF 2013, modélisation) sont apparus dans des extraits de moteur seulement ([E]) : non retenus.

### 4c. Ce qui est dit pour reprendre

Résumé des pages ouvertes : 39 89 (F52, F53, F54, F55, F56, F57, F60) ; analyser le contexte (F55, F56, F57 ; D1 p. 33) ; ajuster les substituts, forme orale en « roue de secours » (F52, F56) ; reprendre l'arrêt « dès que possible » (F59) ; consulter médecin ou pharmacien (F52, F59) ; coaching et prescription de varénicline ou bupropion (F60).

---

## 5. Phrases de l'app actuelle à confronter (`IDEES_FAUSSES`, `src/content/tabac/modulation.ts`, lecture seule)

Pour chaque phrase du champ `fait`, la source trouvée ou « aucune ». Les références D et E renvoient aux deux fichiers déjà relevés.

| Idée et phrase de l'app | Ce que les sources trouvées écrivent | Verdict |
|---|---|---|
| **1. « On devient dépendant aux substituts. »** — « Cela arrive rarement. » | TIS F36 : « de rares cas de dépendance aux substituts » ; TIS F37 : « présentent normalement peu de risques de dépendance ». | **soutenue par TIS** (deux pages non datées) ; aucune source HAS/ameli/SPF sur ce point |
| « Même utilisés longtemps, les substituts n'ont pas montré de danger : ils sont moins nocifs que de continuer à fumer. » | D1 p. 37 : « l'utilisation des TNS sur une longue période (5 ans) a montré leur innocuité à long terme (jusqu'à 7,5 ans) » ; D1 p. 22 : « Ces traitements ne présentent pas d'effet indésirable grave identifié. » ; HAS patient F24 : « moins nocif pour une femme enceinte de recourir à des traitements à base de nicotine que de continuer à fumer ». | **soutenue** (HAS 2014 ; « moins nocifs que continuer à fumer » est écrit par la HAS pour la femme enceinte, pas en général dans les pages lues) |
| « …la cigarette fonctionne par à-coups : un pic de nicotine, puis le manque, puis l'envie de rallumer. » | TIS F25 : le « shoot » stimule les récepteurs et « c'est ce qui entretient la dépendance nicotinique » ; TIS F18/F37 : quelques secondes pour la fumée contre une arrivée très lente pour le patch. Le cycle « pic, manque, envie de rallumer » n'est pas écrit comme tel. | **partiellement soutenue** (le « pic » ; pas le cycle) |
| « Une forme continue (le patch) associée à une forme ponctuelle (gomme, pastille…) casse ce cycle. » | HAS D1 p. 22 : la combinaison est plus efficace et recommandée pour ajuster la dose ; TIS F33 et ameli F35 : patch lent et forme orale ponctuelle, combinaison recommandée. **Le mot « casse ce cycle » n'est écrit nulle part.** | **association soutenue ; « casse ce cycle » : aucune source** |
| « Avec une nicotine présente en continu, ce fonctionnement s'apaise peu à peu, et la dépendance avec lui. » | Aucune page institutionnelle. TIS F31 : baisse progressive des doses, récepteurs « mis en veille » ; F26/F27 : « sans les stimuler » / « ne stimule pas » ; F29 : « se fermer petit à petit ». Revue du Praticien F32 : « saturer progressivement ». Aucun ne dit que la dépendance s'apaise. | **aucune source** pour la phrase telle quelle |
| **2. « La nicotine, c'est toxique. »** — « La nicotine est ce qui entretient la dépendance… » | TIS F16, F13 ; INCa F23 ; ameli F9, F10 ; SPF F21. | **soutenue** |
| « …mais ce n'est pas elle qui rend le tabac dangereux : ce sont la combustion et les produits de la fumée. » | « n'est pas cancérigène » : TIS F16 (« ne présente pas de danger et n'est pas cancérigène »), INCa F23, ameli F9. Cancérogènes de la fumée : F23, F9, F15 ; « combustion » : F15 (« La combustion du tabac produit des nombreuses substances toxiques ») et F18. **La phrase d'un seul tenant n'existe sur aucune page.** TIS F14 rattache à la nicotine accélération cardiaque et vasoconstriction « causant infarctus, AVC, HTA, artérite » : tension à lever. | **soutenue pour les cancers ; nuance à examiner pour le cardio-vasculaire (F14)** |
| « Fumer est dangereux pour la santé ; les substituts, utilisés comme prévu, n'apportent pas ces dangers. » | TIS F17 : pastilles et gommes « ne sont pas dangereux pour la santé » ; HAS D1 p. 22. Pas de page qui dise « pas de goudrons dans les substituts ». | **soutenue (innocuité) ; « n'apportent pas ces dangers » : reconstitution** |
| **3. « Il ne faut jamais fumer avec un patch. »** — « Fumer sous substitut signale le plus souvent un manque, pas une faute… » | HAS D1 p. 22 (« traduit le plus souvent un sous-dosage ») ; D18 (SFT via Medscape, [E]) ; E19 : « il n'est pas dangereux de fumer en étant patché ». | **soutenue** (L2 section 4, L3-ajouts section 2) |
| « On peut même commencer son sevrage ainsi, en associant encore quelques cigarettes aux substituts… » | HAS D1 p. 23 et p. 37 (réduction sous TNS) ; E18 ; E19 ; TIS F46 : la réduction « doit être accompagnée d'un traitement de substitution nicotinique ». | **soutenue** (L2 section 6) |
| **4. « Il faut y arriver par la volonté, sans aide. »** — « La volonté compte, mais la dépendance est aussi physique. » | TIS F3, F8 (physique) ; E25 : « Plus de neuf fois sur dix, la volonté ne suffit pas » (sans source). | **soutenue par TIS ; le chiffre n'est pas sourcé** |
| « Les substituts et l'accompagnement d'un soignant augmentent les chances d'arrêter… » | HAS D1 p. 22 et p. 29 (L3-ajouts section 5) ; TIS E24. | **soutenue** (L3-ajouts section 5) |
| **5. « J'ai déjà rechuté, donc ça ne marchera pas. »** — « Beaucoup de personnes arrêtent après plusieurs tentatives. » | ameli F61 : « Plusieurs tentatives sont parfois nécessaires. » ; TIS F57 : « il arrive très souvent que l'on rechute » ; **SPF F62 : les chances de succès « diminueraient à mesure que le nombre de tentatives d'arrêt augmente »** (Chaiton 2016). Aucun nombre de personnes ni de tentatives. | **partiellement soutenue ; le « beaucoup » n'est pas chiffré, et F62 nuance** |
| « Chaque essai apprend quelque chose : ce qui a aidé, ce qui était difficile, ce qui a fait reprendre. » | HAS D1 p. 33 : « les faux pas sont prévisibles et font partie des étapes vers la réussite » ; analyser le contexte ; TIS F55, F57 : « profitez de ces rechutes pour ajuster votre stratégie ». La phrase « chaque essai apprend » n'est pas écrite comme telle. | **soutenue dans l'esprit (HAS, TIS) ; formulation non attestée** |

---

## Non trouvé

- **Phrase institutionnelle française sur la saturation, la désensibilisation ou la mise au repos des récepteurs par une nicotine continue** : non trouvée dans la recommandation HAS 2014 (58 pages lues à l'image, mots cherchés : « récepteur », « saturation », « désensibilis », « pic », « repos », « apaise »), dans l'outil HAS « Les TNS en pratique », dans les pages ameli lues, ni sur SPF ; **document de la SFT : non obtenu, donc non conclu pour la SFT**.
- **« Ce sont les goudrons, la combustion, le CO qui provoquent les maladies, pas la nicotine »** en une phrase : non trouvée.
- **Pic des symptômes de sevrage** (jour ou semaine du pic) : non trouvé dans les pages ouvertes.
- **Durée d'une envie « de 3 à 5 minutes »** : non trouvée ; TIS F55 écrit « 2 à 3 minutes » (à propos des envies, sans source).
- **Nombre moyen de tentatives avant arrêt durable, taux de rechute à un an (général)** : non trouvés dans une page ouverte.
- **« Diminuer ne suffit pas » et « il n'y a pas de seuil sans risque »** : non trouvés mot pour mot.
- **Montant moyen des économies à l'arrêt** : non trouvé dans une page institutionnelle ; seul un cas individuel (F43).
- **Risque de dépendance aux substituts dans une page ameli, HAS ou SPF** : non trouvé.
- **Définition HAS des trois composantes (physique, psychologique, comportementale)** : non trouvée dans les pages lues.
- **Recommandation HAS actualisée** : toujours non trouvée (voir L3-ajouts section 3).
- **Page de l'OMS** : non consultée (non nécessaire).

## Ce que je n'ai pas pu ouvrir

- **Site de la SFT** (societe-francophone-de-tabacologie.org, avec et sans www ; .fr en http et https) : « connexion refusée » (ECONNREFUSED, 217.70.184.38:443) ou « Socket is closed », plusieurs tentatives le 2026-12-12 ; aucun code HTTP reçu. Documents SFT signalés par un moteur de recherche, non ouverts : La Lettre de la SFT n° 161 (juin 2025, http://societe-francophone-de-tabacologie.fr/wp-content/uploads/2025/07/0625-SFT_Lettremensuelle-1.pdf ; extrait : recommandations européennes 2025 sur la dépendance au tabac et à la nicotine, [E]) ; mémoire Tadiotto, prix 2022 (http://societe-francophone-de-tabacologie.fr/wp-content/uploads/Prix2022-Tadiotto-memoire.pdf, [E]).
- **HAS** : recommandation de 2016 « référentiel tabac » (https://www.has-sante.fr/upload/docs/application/pdf/2016-06/referentiel_tabac.pdf) : refusé par l'outil (taille supérieure à 10 Mo) ; un extrait de moteur évoque « trois dépendances » : [E], non cité. Pages jcms HAS : non servies à l'outil (voir L2).
- **Santé publique France** : le baromètre 2024 (PDF spf00006251) redirige en 301 vers l'accueil, non lu ; l'article de 2021 (« Tentatives d'arrêt… ») n'est lu qu'en extrait ([E]) ; le PDF spf00002415_0.pdf et le PDF de 2013 (« en moyenne quatre tentatives ») : texte non extrait ou redirection, non lus.
- **Page de SPF « Quelles sont les conséquences du tabagisme sur la santé ? »** (https://www.santepubliquefrance.fr/tabac/quelles-sont-les-consequences-du-tabagisme-sur-la-sante) : elle contenait un passage adressé aux agents de lecture automatique, **ignoré**. Ses citations ne sont pas reprises ici ; la version anglaise (F22) a été lue à part.
- **Vidal** (« Les différentes formes de dépendance au tabac », trois formes citées dans un extrait) : [E], page non ouverte, source non institutionnelle.
- **Le Quotidien du médecin** (deux articles sur la SFT) : texte tronqué (abonnés) ; le « 5 à 6 tentatives » n'y est pas affiché.
- **pro.tabac-info-service.fr** (livret « Premiers gestes ») : non ouvert.
- **Pages TIS** (« Pourquoi c'est difficile », « Combien de temps dure le sevrage ») : extraits de moteur seulement.
- **Sources secondaires non citées comme autorité** : jesuisvapoteur.org, tabacologue.fr, mémoires et thèses signalés par le moteur de recherche.
