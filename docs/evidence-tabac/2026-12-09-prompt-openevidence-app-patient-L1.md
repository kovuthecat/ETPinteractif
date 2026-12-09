# Prompt OpenEvidence — app patient sevrage, lot L1 « Se comprendre »

> À poser dans OpenEvidence, **une question à la fois** (3 questions). **But** : sourcer les
> auto-tests et la page « mon profil » de l'app patient (décision
> `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`, lot L1).
> Réponses à déposer telles quelles dans
> `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L1-q<n>.md` → elles alimentent le
> doc d'autorité `docs/patient/L1-se-comprendre.md`, puis ta relecture clinique (gate G1) avant tout
> code.

## Cadrage — quel écran a besoin de quoi

| # | Écran de L1 | Ce qu'il faut sourcer | Question |
| --- | --- | --- | --- |
| A | Auto-test « ma dépendance » (CDS-12, forme courte CDS-5) | barème exact, bornes d'interprétation, limites | Q1 |
| B | Auto-test « pourquoi je fume » (test de Horn) | dimensions, barème, valeur réelle de la mesure | Q2 |
| C | Auto-test « ma motivation » (Q-MAT) | barème, seuils (deux versions circulent), valeur prédictive | Q2 |
| D | Page « mon profil » expliquée | comment restituer un score sans décourager ni étiqueter ; ce qu'un profil autorise à suggérer | Q3 |
| E | Outil « mes motivations » (raisons, valeurs, importance/confiance) | apport de l'affirmation des valeurs | Q3 |
| F | Questions des tests réparties dans l'app (reprise partielle, interactive) | ce qu'un item isolé vaut, ce qui fait perdre la validité d'un score | Q3 |

**Déjà établi dans le projet, non redemandé** : échelles importance/confiance 0–10 et leurs relances
(module 7, validées le 2026-07-08) ; balance décisionnelle écartée (R9) ; Fagerström abandonné au
profit du CDS (décision du 2026-12-09) ; droits d'usage tranchés par Thibault
(`docs/patient/droits-questionnaires.md`).

---

## Cadre commun (à coller en tête de chaque question)

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en
France, utilisée seule par le patient sur son téléphone, sans soignant présent et sans collecte de
données. Elle propose des auto-questionnaires facultatifs dont le résultat sert à **mettre en avant
des outils et des contenus**, jamais à poser un diagnostic ni à suggérer une dose de traitement.
Ce sont des messages d'éducation. Les scores et seuils servent à concevoir des paliers qualitatifs ;
dis-moi lesquels peuvent être montrés au patient et lesquels ne devraient pas l'être. Signale toute
transposition hasardeuse (population de validation différente du fumeur adulte français tout-venant,
version anglaise vers version française, usage clinique vers auto-passation sans soignant). Cite les
recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie,
NICE, USPSTF, guideline américaine de 2008 et ses mises à jour) et les études de validation d'origine.
Si la preuve manque, dis-le explicitement plutôt que d'extrapoler.

## Question 1 — Cigarette Dependence Scale (CDS-12 et CDS-5) — pour l'écran A

1. Barème exact du CDS-12 et du CDS-5 (Etter, Le Houezec, Perneger, 2003) : recodage de chaque item,
   étendue du score total.
2. Existe-t-il des **seuils d'interprétation validés** (dépendance faible / modérée / forte), ou le
   score est-il conçu comme un indice continu sans catégories ? Si des bornes circulent, d'où
   viennent-elles (étude, usage, convention d'un site) ?
3. Propriétés de mesure par rapport au test de Fagerström (FTND) et à l'indice court HSI : validité
   prédictive de l'arrêt, sensibilité au changement, chez le petit fumeur et le fumeur occasionnel.
4. Le CDS-5 suffit-il pour une auto-évaluation rapide, ou perd-on une information utile au patient ?
5. Limites : le CDS ne mesure pas la tolérance ; validité chez l'utilisateur de cigarette
   électronique, de tabac à rouler, chez le fumeur déjà sous substitut nicotinique.
6. La version française est-elle la version d'origine, et a-t-elle été validée en France (et pas
   seulement en Suisse romande) ?

## Question 2 — Test de Horn et Q-MAT — pour les écrans B et C

**Test de Horn** (« Why do you smoke? », Horn, 1969 ; version française à 18 items) :
1. Dimensions mesurées, barème, seuils usuels par dimension.
2. Qualité psychométrique réelle : structure factorielle, fidélité, validité prédictive. Est-il
   défendable de le présenter comme une **aide à la réflexion** et non comme une mesure ?
3. Existe-t-il une preuve qu'adapter les stratégies d'arrêt au « type de fumeur » ainsi identifié
   améliore l'arrêt ? Sinon, que peut-on honnêtement en tirer pour orienter vers des outils (gestion
   du stress, gestes de remplacement, routines) ?
4. Alternatives mieux validées pour les raisons de fumer (WISDM, Modified Reasons for Smoking Scale)
   et existence d'une version française validée.

**Q-MAT** (Aubin, Lagrue, Légeron et al., 2004) :
5. Barème exact et seuils d'origine. Deux jeux de bornes circulent (≤ 6 / 7 à 13 / > 13, et < 6 /
   6 à 12 / > 12) : lequel est celui de la publication ?
6. Valeur prédictive du score sur l'arrêt : a-t-elle été établie depuis 2004 ?
7. Risque connu à restituer un score de motivation « insuffisante » à un fumeur seul devant son
   écran (découragement, réactance) ? Que recommandent les sources sur la restitution ?
8. Place des échelles simples importance / confiance (0–10) par rapport au Q-MAT.

## Question 3 — Restituer un profil et travailler les motivations — pour les écrans D et E

1. Auto-évaluation avec retour personnalisé (« tailored feedback ») dans les interventions
   numériques d'arrêt du tabac : quel effet sur l'arrêt ou les tentatives (revues Cochrane sur les
   interventions par internet et par application mobile, matériel d'auto-aide personnalisé) ?
2. Formulation du retour : quelles pratiques sont recommandées pour restituer un niveau de
   dépendance élevé ou une motivation basse sans étiqueter ni culpabiliser (principes de l'entretien
   motivationnel, communication du risque) ? Y a-t-il des formulations à proscrire ?
3. Qu'est-ce qu'un niveau de dépendance élevé autorise à **dire** au patient dans un outil
   d'éducation, sans prescrire : intérêt d'une aide médicamenteuse et d'un accompagnement, intérêt
   d'en parler à un professionnel ? Où est la limite avec un conseil de dose ?
4. Affirmation des valeurs (« self-affirmation », « values affirmation ») appliquée au tabac : effet
   démontré sur la réceptivité aux messages, l'intention ou l'arrêt ? Forme d'exercice la mieux
   étayée, et limites de la preuve.
5. Refaire un auto-test au fil du sevrage : y a-t-il un intérêt démontré à montrer l'évolution d'un
   score de dépendance ou de motivation dans le temps, et un risque en cas de faux pas ?
6. **Reprise partielle des questionnaires.** L'app peut poser les questions du CDS, du Horn et du
   Q-MAT séparément, à différents endroits et sous forme interactive, plutôt qu'en un test d'un bloc.
   (a) Quels items isolés gardent une valeur propre démontrée (délai de la première cigarette,
   nombre de cigarettes par jour, auto-évaluation de la dépendance de 0 à 100, intention à 4 semaines
   et à 6 mois) ? (b) Un score reste-t-il valide si les items sont posés à des moments différents, dans
   un autre ordre, ou avec un autre mode de réponse (curseur au lieu de cases) ? (c) Reformuler un
   item fait-il perdre la validité du score ? (d) Risques connus à interpréter un sous-ensemble
   d'items comme s'il s'agissait du test entier.
7. Preuve que l'entretien motivationnel **auto-administré** (sans soignant) garde un effet, ou
   transposition non démontrée depuis l'entretien en face à face ?
