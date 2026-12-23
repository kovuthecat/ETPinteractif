# Cinq fiches neuves à relire (app patient, décembre 2026)

> **Relu et validé par Thibault le 2026-12-22 (G1).** Le texte qui fait foi est la section « Texte
> validé, à coder » ; les propositions d'origine restent au-dessus pour leurs sources.
>
> **Codé le 2026-12-22** : les six fiches sont dans l'app (`src/patient/compagnon/fiches.ts`), et
> l'arbitrage 3 (a) est appliqué dans `src/content/tabac/modulation.ts`.
>
> Rédigé le 2026-12-22 (plan P22, session S6 ; décision
> `docs/decisions/2026-12-22-app-patient-corrections-audit.md`, « Textes », point 19).
>
> Chaque phrase porte sa source entre crochets (fichier, section, ligne), ou la mention
> **[sans source dans le dépôt]**. Une phrase sans source n'est pas retirée : c'est à toi de trancher.
>
> Abréviations :
> - **FR** : `docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md` (HAS 2014, Tabac Info
>   Service, ameli, HCSP). « [E] » y désigne une page connue par un extrait de moteur, non ouverte.
> - **RCP** : `docs/evidence-tabac/2026-12-09-sources-francaises-L2-rcp.md` (résumés des
>   caractéristiques et notices des produits)
> - **L2-Q2** : `docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L2-q2.md`
> - **SRC-L4** : `docs/evidence-tabac/2026-12-12-sources-documentaires-L4.md`
> - **SEV** : `docs/evidence-tabac/2026-07-10-rapport-openevidence-sevrage.md`
> - **AIDE** : `docs/evidence-tabac/2026-12-11-sources-officielles-numeros-aide.md`
> - **M3** : `docs/contenu-modules-tabac.md`, module 3, « Contenu validé par Thibault (2026-07-01) »
> - **PROMPT** : `docs/evidence-tabac/2026-12-22-prompt-openevidence-app-patient-fiches.md`

## En trois lignes

- **Ce que ça change pour le patient** : cinq fiches courtes de plus, sur des sujets que l'audit a
  relevés comme cherchés et absents, au même format que les sept fiches actuelles.
- **Ce qui manque** : la partie **cannabis est entièrement sans source** dans le dépôt. Ailleurs,
  il manque l'achat sans ordonnance, le geste du spray, deux phrases sur la grossesse et la mise en
  garde sur la dépendance à l'alcool. Le prompt qui comblerait ces manques est écrit, **pas posé**.
- **Ce que tu rends** : chaque phrase gardée, corrigée ou retirée, et huit arbitrages (en fin de document).

## Tableau de tête

| Fiche | Phrases sourcées | Phrases sans source | Question posée dans le prompt |
|---|---|---|---|
| 1. Obtenir des substituts | 5 | 1 (phrase 5) | n° 1 |
| 2. Combien de temps garder les substituts | 6 | 0 | n° 2 et 3 (sources qui divergent) |
| 3. Gommes, pastilles, spray : les gestes | 5 | 2 (phrases 1 et 4) | n° 4 ; n° 5 et 6 (sources incomplètes ou qui divergent) |
| 4. Grossesse et allaitement | 5 | 2 (phrases 2 et 7) | n° 7 et 10 ; n° 8 et 9 (sources qui divergent) |
| 5. Alcool et cannabis | 3 | 5 (phrases 4 à 8) | n° 12 à 15 ; n° 11 (sources qui divergent) |
| **Total** | **24** | **10** | 15 questions, en trois requêtes |

---

## Fiche 1 — Obtenir des substituts

**À savoir avant de lire**

- Le texte actuel de l'app sur ce sujet (`src/patient/profil/MessageAide.tsx`, commentaire en tête du
  composant) est marqué **« sans référence »** pour les prescripteurs et le remboursement. Il ne l'est
  plus dans les faits : deux pages d'ameli ont été ouvertes depuis (FR §9), et
  `docs/patient/L2-agir.md` (§I, « Prescripteurs, remboursement ») le note « sourcé ». Le commentaire
  du code est à mettre à jour, hors de ce plan.
- Aucune page d'ameli lue ne cite le **pharmacien** parmi les prescripteurs (FR §9, l. 326). Les
  textes de loi n'ont pas été ouverts : on les connaît par ameli.

**Texte proposé** — titre : « Obtenir des substituts »

> 1. « Un médecin, une sage-femme, un infirmier, un chirurgien-dentiste ou un masseur-kinésithérapeute peut prescrire des substituts nicotiniques. » [FR §9, l. 308 et 324 : ameli, 4 décembre 2025 et 6 octobre 2026 [E]]
> 2. « Avec cette ordonnance, l'Assurance maladie rembourse une partie du prix de la plupart d'entre eux. » [FR §9, l. 308 et 310 : ameli, 4 décembre 2025]
> 3. « Une complémentaire santé peut prendre en charge le reste. » [FR §9, l. 310 : ameli, 4 décembre 2025]
> 4. « Certains produits, dont certains sprays, ne sont pas remboursés, et leur prix varie d'une pharmacie à l'autre. » [FR §9, l. 310 : ameli, 4 décembre 2025]
> 5. « Les substituts s'achètent aussi en pharmacie sans ordonnance, mais sans remboursement. » **[sans source dans le dépôt]** pour l'achat sans ordonnance ; la seconde moitié suit de FR §9, l. 308
> 6. « Pour une question, Tabac Info Service répond au 39 89. » [AIDE, tableau de tête, l. 31]

**Renvois possibles** : `outil-substituts`, section `limites`.

**Formulations écartées**

- Le taux de remboursement : ameli le donne (FR §9, l. 310), mais l'app n'affiche aucun pourcentage.
  « Une partie du prix » le remplace.
- « Votre pharmacien peut vous en prescrire. » : aucune page lue ne le dit.
- « Vous n'aurez rien à avancer. » : ameli écrit que les pharmacies « peuvent » le faire, pas qu'elles le font.

---

## Fiche 2 — Combien de temps garder les substituts

**Points cliniques à trancher**

- **Pas de limite, ou une limite ?** La HAS écrit « au minimum 3 mois », puis « aussi longtemps que
  nécessaire » (FR §5, l. 180 et 182), sauf le spray, limité à 6 mois (note 6). Les notices
  recommandent de ne pas dépasser 6 ou 12 mois selon la forme, certaines « sans avis médical »
  (RCP §7). La phrase 3 renvoie donc au soignant.
- **Baisser peu à peu, ou d'un coup ?** Tabac Info Service et la SFT conseillent une baisse
  progressive (FR §5, l. 190 et 194). Cochrane ne trouve pas de différence nette entre les deux
  (L2-Q2 §4, l. 42). La HAS n'en dit rien (FR §5, l. 188). La phrase 5 dit ce qui est conseillé, sans
  promettre un meilleur résultat.

**Texte proposé** — titre : « Combien de temps garder les substituts »

> 1. « Les substituts se gardent en général plusieurs mois, au moins trois. » [FR §5, l. 180 : HAS 2014, p. 23, grade B]
> 2. « Les arrêter trop tôt expose à reprendre la cigarette. » [L2-Q2 §3, l. 37 ; FR §5, l. 192 : Tabac Info Service, « n'essayez pas d'arrêter trop vite »]
> 3. « S'il faut plus de temps, c'est possible : la suite se décide avec un soignant. » [FR §5, l. 182 : HAS 2014, p. 23, accord d'experts ; RCP §7 pour l'avis médical]
> 4. « Utiliser un substitut longtemps est bien moins dangereux que fumer. » [L2-Q2 §3, l. 37 ; FR §5, l. 184 : HAS 2014, p. 37, grade B, pour l'innocuité à long terme]
> 5. « Pour les arrêter, il est conseillé de baisser peu à peu. » [FR §5, l. 190 : Tabac Info Service [E] ; l. 194 : SFT [E]]
> 6. « Si l'envie de fumer, l'irritabilité ou le mauvais sommeil reviennent après une baisse, on peut revenir à l'étape précédente : ce n'est pas un échec. » [L2-Q2 §4, l. 45 et 46 : pratique d'experts, aucun essai]

**Renvoi possible** : section `dans-le-temps`.

**Formulations écartées**

- « Arrêter d'un coup expose à plus de risque de reprendre. » : L2-Q2 §4 ne le soutient pas. Cette
  phrase est **déjà dans l'app** (`src/content/tabac/modulation.ts`, section « Dans le temps ») :
  voir l'arbitrage 3.
- Les paliers chiffrés de Tabac Info Service (FR §5, l. 190) : ils contiennent des doses.
- « Six mois au maximum. » : contredit la HAS pour toutes les formes sauf le spray.

---

## Fiche 3 — Gommes, pastilles, spray : les gestes

**Points cliniques à trancher**

- **Spray et cigarette.** La HAS demande de ne pas fumer du tout pendant un traitement par spray (FR §4,
  l. 162). Le RCP du spray prévoit pourtant un usage « entre les périodes de tabagisme » pour diminuer
  (RCP §2, l. 89). La phrase 7 suit la HAS ; elle concerne surtout les personnes qui diminuent.
- **Délais.** Le délai d'effet n'est pas écrit : M3 donne quelques minutes pour la pastille et une
  minute pour le spray, un rapport donne nettement plus
  (`docs/evidence-tabac/2026-12-09-rapport-openevidence-app-patient-L2-q3.md`, l. 47). La
  contradiction touche aussi le module 3, déjà en ligne.

**Texte proposé** — titre : « Gommes, pastilles, spray : les bons gestes »

> 1. « Avec ces formes, la nicotine passe par la bouche : avalée, elle agit moins bien. » **[sans source dans le dépôt]** ; l'idée est dans M3 (gomme, « nicotine avalée »), que tu as validé sans référence notée
> 2. « Gomme : mâchez-la lentement, gardez-la contre la joue, puis recommencez. » [L2-Q2 §6, l. 61 et 62 ; même geste dans M3]
> 3. « Pastille : laissez-la fondre lentement, sans la croquer. » [L2-Q2 §6, l. 61 ; RCP §3, l. 122 : « sucer lentement » ; même geste dans M3]
> 4. « Spray : visez l'intérieur de la joue, pas le fond de la gorge, sans inspirer. » **[sans source dans le dépôt]** ; le geste est dans M3, que tu as validé sans référence notée
> 5. « On ne mange pas et on ne boit pas pendant la prise. » [L2-Q2 §6, l. 63 ; RCP §11 : comprimé à sucer, pastille et spray ; rien dans la notice de la gomme]
> 6. « Un hoquet, une bouche irritée ou des brûlures d'estomac sont fréquents, souvent passagers et liés au geste. » [L2-Q2 §6, l. 61 à 65]
> 7. « Pendant un traitement par spray, on ne fume pas. » [FR §4, l. 162 : HAS 2014, p. 27 et note 12, p. 37]

**Renvois possibles** : `outil-substituts`, section `associer`.

**Formulations écartées**

- « Cinq ou six fois », « deux minutes », « trente minutes » (gomme) : dans M3, sans référence notée.
- « Rien à boire dans le quart d'heure qui précède. » : le délai vient d'un rapport (L2-Q2 §6, l. 63),
  aucune notice française lue ne le donne (RCP §11). Il avait déjà été retiré (`L2-agir.md`, §I).
- « Pas de café avant une gomme. » : aucune notice lue ne le dit (RCP §11).
- « Hors de portée des enfants » : important, mais relevé pour les patchs (RCP §10) ; l'app a déjà une
  consigne « enfant » dans la section `limites`.

---

## Fiche 4 — Grossesse et allaitement

**Points cliniques à trancher**

- **La place des substituts.** La HAS les dit moins nocifs que continuer à fumer (FR §7, l. 224). Mais
  ameli les propose « en cas d'échec d'une prise en charge non médicamenteuse » (FR §7, l. 234), et
  les RCP demandent d'abord un arrêt sans substitut, puis de la prudence après le sixième mois (RCP
  §8, Grossesse). L'efficacité pendant la grossesse n'est pas démontrée dans les essais (L2-Q2 §7,
  l. 69). La phrase 3 dit « possibles », sans dire « d'abord » ni « efficaces ».
- **Qui consulter.** La phrase 4 nomme la sage-femme et le médecin. Le pharmacien n'y est pas.
- **Quelle forme.** La HAS privilégie les formes orales (FR §7, l. 232) ; un RCP préfère le patch en
  cas de nausées (RCP §8, NQT). Rien n'est écrit : le choix revient au soignant.
- **Allaitement.** La HAS permet les substituts (FR §7, grade C) ; les RCP écrivent qu'ils « doivent
  être évités », puis préfèrent les formes orales si l'arrêt échoue (RCP §8, Allaitement).

**Texte proposé** — titre : « Enceinte ou allaitante : se faire aider »

> 1. « Arrêter de fumer réduit les risques pour la grossesse. » [SRC-L4 §3b, l. 244 : ameli, 27 juin 2025]
> 2. « C'est utile à tout moment de la grossesse. » **[sans source dans le dépôt]**
> 3. « Les substituts nicotiniques sont possibles pendant la grossesse : c'est moins nocif que de continuer à fumer. » [FR §7, l. 224 : HAS 2014, p. 43, grade B ; SRC-L4 §2b, l. 180 : HAS, document patient]
> 4. « Le choix et le réglage se font avec une sage-femme ou un médecin. » [L2-Q2 §7, l. 69 ; RCP §8, Grossesse, pour l'avis d'un professionnel]
> 5. « La vapoteuse est déconseillée pendant la grossesse. » [FR §8, l. 290 : HCSP 2021, recommandation n° 3 ; l. 298 : ameli, 4 décembre 2025]
> 6. « Pendant l'allaitement, les substituts sont possibles aussi : demandez conseil avant. » [FR §7, Allaitement : HAS 2014, p. 44, grade C ; L2-Q2 §7, l. 70]
> 7. « Si c'est difficile, dites-le : les soignants sont là pour aider, pas pour juger. » **[sans source dans le dépôt]**

**Renvoi possible** : section `limites` (elle porte déjà deux phrases, « Grossesse » et
« Allaitement », cohérentes avec celles-ci).

**Formulations écartées**

- « Les substituts n'ont aucun risque, même enceinte. » : à éviter, dit le rapport
  `docs/evidence-tabac/2026-12-12-rapport-openevidence-app-patient-L4-q2.md`, §1.
- La liste des complications (fausse couche, prématurité, petit poids ; SRC-L4 §3a, ameli) : sourcée,
  mais lue seule, sans soignant, elle risque d'effrayer.
- « Diminuer suffit. » : la HAS vise l'arrêt, car on tire plus sur chaque cigarette (FR §7, l. 226).
- « Une sage-femme peut aussi en prescrire à l'entourage. » : sourcé (FR §9, l. 308), écarté pour la
  longueur. À reprendre si tu retires une autre phrase.

---

## Fiche 5 — Alcool et cannabis

**Points cliniques à trancher**

- **Alcool et rechute.** Le lien est documenté : dans une revue de 27 études, boire est associé à
  moins d'arrêts réussis dans 20 d'entre elles (SEV, « Cigarette avec l'alcool », l. 121). Le rapport
  conseille d'éviter complètement l'alcool les premières semaines (l. 123) ; l'app dit déjà « mieux
  vaut le limiter » (`src/content/tabac/outils.ts`, `outil-refus`). La phrase 2 garde les deux.
- **Dépendance à l'alcool.** Rien dans le dépôt sur le danger d'un arrêt brutal de l'alcool chez une
  personne dépendante. La phrase 4 est une précaution de ma part, **sans source** : à valider ou à
  corriger en priorité, car la phrase 2 invite à moins boire.
- **Tabac dans le joint.** Aucune source dans le dépôt : ni sur la fréquence du mélange, ni sur son
  effet pendant un arrêt, ni sur ce qu'il faut dire au soignant. La seule trace est une page de Tabac
  Info Service repérée pour un « court passage », dont le contenu n'a pas été relevé
  (`docs/patient/comprendre-enrichi.md`, l. 76 et 233).

**Texte proposé** — titre : « Alcool, cannabis et envie de fumer »

> 1. « L'alcool donne souvent envie de fumer et fait baisser la garde. » [SEV, « Cigarette avec l'alcool », l. 121 et 123]
> 2. « Les premières semaines, mieux vaut le limiter, ou s'en passer si c'est possible. » [SEV, même section, l. 123 ; `outil-refus` pour « limiter »]
> 3. « En soirée, un verre sans alcool à la main et une phrase de refus déjà prête aident à tenir. » [SEV, même section, l. 123 : conseil du rapport, sans essai propre]
> 4. « Si vous buvez tous les jours, parlez-en à un médecin avant d'arrêter l'alcool d'un coup. » **[sans source dans le dépôt]**
> 5. « Le cannabis se fume souvent mélangé à du tabac. » **[sans source dans le dépôt]**
> 6. « Un joint peut alors relancer l'envie de cigarette. » **[sans source dans le dépôt]**
> 7. « Si vous fumez les deux, dites-le au soignant qui vous suit : le tabac du joint compte aussi. » **[sans source dans le dépôt]**
> 8. « Des lignes d'écoute existent pour l'alcool et pour le cannabis. » **[sans source dans le dépôt]**

**Renvois possibles** : `outil-refus`, `outil-si-alors`.

**Formulations écartées**

- « L'alcool est le piège numéro un de la rechute. » (SEV, l. 123) : aucun classement ne l'établit.
- « Pendant les quatre à six premières semaines » (SEV, l. 123) : le rapport ne donne pas d'étude pour
  cette durée. « Les premières semaines » suffit.
- Tout numéro de ligne d'écoute pour l'alcool ou le cannabis : aucun n'est vérifié dans le dépôt.
- « Arrêtez les deux en même temps. » ou « l'un après l'autre. » : aucune source ; question n° 14.

---

## Arbitrages

1. **Grossesse : dire que les substituts viennent après un essai sans médicament ?** (a) Non, dire
   « possibles » et renvoyer à la sage-femme ou au médecin. (b) Oui, comme ameli et les RCP.
   **Recommandation : (a)**. Revers : la fiche tait un ordre que les notices donnent.
2. **Durée : dire la limite des notices ?** (a) Non, « la suite se décide avec un soignant ».
   (b) Oui. **Recommandation : (a)**. Revers : une personne qui lit sa notice y verra six mois et
   pourra s'inquiéter.
3. **La phrase déjà en ligne « arrêter d'un coup expose à plus de risque de reprendre »** : (a) la
   ramener à « il est conseillé de baisser peu à peu », comme ici. (b) La garder.
   **Recommandation : (a)**, dans un autre plan. Revers : un texte déjà en ligne change.
4. **Spray : garder « on ne fume pas » (phrase 7) ?** (a) Oui, comme la HAS. (b) La retirer.
   **Recommandation : (a)**. Revers : une personne qui diminue avec un spray, comme le RCP le permet,
   peut croire qu'elle fait mal.
5. **Alcool : « limiter », ou « éviter » ?** (a) Les deux, comme écrit. (b) « Éviter » seul.
   **Recommandation : (a)**. Revers : consigne moins nette que celle du rapport.
6. **Alcool et cannabis : une fiche ou deux ?** Ta réponse du plan P12 disait « plusieurs fiches »
   (`docs/patient/arbitrages-tranches-p12.md`, l. 30), celle du 2026-12-22 les réunit.
   **Recommandation : deux**. La partie alcool est presque prête, la partie cannabis attend tout ;
   et huit phrases font une fiche longue. Revers : une fiche de plus dans la liste.
7. **Cannabis : coder avant d'avoir une source ?** **Recommandation : non**. Revers : le sujet reste
   absent de l'app jusque-là.
8. **Poser le prompt ?** Trois requêtes OpenEvidence, à accorder ou non. **Recommandation : la
   troisième d'abord** (alcool et cannabis, cinq phrases sans source sur dix). Revers : OpenEvidence
   connaît mal les règles françaises ; les numéros d'écoute et l'achat sans ordonnance se vérifient
   plutôt sur des pages officielles (liste à la fin du PROMPT).

**Longueur** : les fiches actuelles font trois à cinq phrases, celles-ci six à huit. S'il faut couper,
je retirerais d'abord : fiche 1, phrase 3 ; fiche 2, phrase 6 ; fiche 3, phrases 1 et 6 ; fiche 4,
phrases 2 et 7 ; fiche 5, la partie cannabis (arbitrage 6).

## Décisions rendues par Thibault (relecture G1, ouverte le 2026-12-22)

- **Fiche 1** : phrases 1, 2, 4, 5 et 6 gardées ; phrase 3 retirée. La phrase 5 a désormais sa
  source pour l'achat sans ordonnance : Tabac Info Service, question-réponse « médicament sans
  ordonnance », page non datée, relevée le 2026-12-22
  (https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/medicament-sans-ordonnance).
  Phrase 2 vérifiée à sa demande : 65 % sur ordonnance (ameli, 4 décembre 2025 ; service-public,
  F21760, vérifiée le 1er octobre 2026). Prise en charge à 100 % (affection de longue durée,
  Complémentaire santé solidaire, maternité) : non confirmée sur une page officielle, donc non écrite.
- **Fiche 2** : décision de Thibault, « pas de limite de durée, on les arrête quand on est prêt »
  (arbitrage 2 tranché). La phrase 3 devient : « Il n'y a pas de durée limite : on les arrête quand on
  se sent prêt·e. » [FR §5, l. 182 : HAS 2014, « aussi longtemps que nécessaire »]. Écart connu : la
  HAS limite le spray à 6 mois (note 6) et les notices donnent 6 ou 12 mois (RCP §7). Phrase
  ajoutée à sa demande : « Pour le spray, voyez avec votre soignant. » Phrases 1, 2, 4 et 5 gardées,
  phrase 6 retirée, arbitrage 3 (a) : proposés et non contredits.
- **Fiche 3** : phrases 2 à 6 gardées (la 4 sur son avis, sans source dans le dépôt) ; phrases 1 et 7
  retirées. Arbitrage 4 tranché (b) : la consigne de la HAS « ne pas fumer sous spray » n'est pas écrite.

- **Fiche 4** : phrases 1 et 2 réunies : « Arrêter de fumer réduit les risques pour la grossesse, et
  c'est utile à tout moment. » (« à tout moment » sur son avis, sans source dans le dépôt). Phrases 3 à
  7 gardées, la 7 à sa demande. Arbitrage 1 (a), « possibles » sans ordre : proposé et non contredit.
  Source à ajouter à la phrase 3 : Tabac Info Service, « Je choisis la vapoteuse », mise à jour du
  16 février 2026 (`2026-12-13-sources-documentaires-comprendre-suite.md`, l. 42).
  Phrase 5 complétée à sa demande : « La vapoteuse est déconseillée pendant la grossesse, mais elle
  reste moins nocive que la cigarette. » Source de l'ajout : Tabac Info Service, en population générale
  (« il semble que vapoter reste moins dangereux que fumer des cigarettes », même page que ci-dessus).
  Rien de propre à la grossesse : le HCSP 2021 y note l'absence de données sur les risques (FR §8, l. 290).

- **Fiche 5** : séparée en deux (arbitrage 6). « Alcool et envie de fumer » : phrases 1 à 4 gardées,
  la 4 sur son avis en attendant sa source ; arbitrage 5 (a), « limiter, ou s'en passer ». Cannabis,
  phrases 5 à 7 : en attente de sources, rien au code avant (arbitrage 7). Phrase 8 : en attente des
  lignes d'écoute vérifiées. Requête C accordée le 2026-12-22 (arbitrage 8) ; A et B non posées.

### Fiches alcool et cannabis après recherche — validées par Thibault le 2026-12-22

Sources : `docs/evidence-tabac/2026-12-22-sources-officielles-alcool-cannabis.md` (**OFF**).
La requête C d'OpenEvidence n'a rien donné d'utilisable.

**« Alcool et envie de fumer »** : phrases 1 à 4 validées ; la 2 et la 3 ont aussi OFF §1, la 4 a le
risque en OFF §2 (formulation plus prudente que la source). Ajout proposé :

> 5. « Pour en parler, Alcool Info Service répond au 0 980 980 930. » [OFF §3]

**« Cannabis et envie de fumer »** :

> 1. « Un joint contient souvent du tabac : il entretient la dépendance à la nicotine. » [OFF §1]
> 2. « Il peut relancer l'envie de cigarette et rendre l'arrêt plus difficile. » [OFF §1]
> 3. « Quand on arrête le tabac, mieux vaut arrêter aussi le cannabis. » [OFF §1]
> 4. « Si vous fumez les deux, dites-le au soignant qui vous suit : le tabac du joint compte aussi. » [OFF §1 pour le conseil d'en parler ; « compte aussi » validé sur son avis, sans source]
> 5. « Pour en parler, Drogues Info Service répond au 0 800 23 13 13. » [OFF §3]

## Texte validé, à coder (six fiches)

**« Obtenir des substituts »**
1. Un médecin, une sage-femme, un infirmier, un chirurgien-dentiste ou un masseur-kinésithérapeute peut prescrire des substituts nicotiniques.
2. Avec cette ordonnance, l'Assurance maladie rembourse une partie du prix de la plupart d'entre eux.
3. Avec la complémentaire santé solidaire et une ordonnance, les substituts remboursables sont pris en charge sans rien avancer.
4. Certains produits, dont certains sprays, ne sont pas remboursés, et leur prix varie d'une pharmacie à l'autre.
5. Les substituts s'achètent aussi en pharmacie sans ordonnance, mais sans remboursement.
6. Pour une question, Tabac Info Service répond au 39 89.

Phrase 3 ajoutée le 2026-12-23 (décision `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`,
point 15, validée mot pour mot). Source : « Tableau de garanties C2S », janvier 2026, ligne « Sevrage
tabagique », reste à payer 0 € (complementaire-sante-solidaire.gouv.fr). La réserve ci-dessus sur la
Complémentaire santé solidaire (« non confirmée sur une page officielle ») est levée.

**« Combien de temps garder les substituts »**
1. Les substituts se gardent en général plusieurs mois, au moins trois.
2. Les arrêter trop tôt expose à reprendre la cigarette.
3. Il n'y a pas de durée limite : on les arrête quand on se sent prêt·e.
4. Pour le spray, voyez avec votre soignant.
5. Utiliser un substitut longtemps est bien moins dangereux que fumer.
6. Pour les arrêter, il est conseillé de baisser peu à peu.

**« Gommes, pastilles, spray : les bons gestes »**
1. Gomme : mâchez-la lentement, gardez-la contre la joue, puis recommencez.
2. Pastille : laissez-la fondre lentement, sans la croquer.
3. Spray : visez l'intérieur de la joue, pas le fond de la gorge, sans inspirer.
4. On ne mange pas et on ne boit pas pendant la prise.
5. Un hoquet, une bouche irritée ou des brûlures d'estomac sont fréquents, souvent passagers et liés au geste.

**« Enceinte ou allaitante : se faire aider »**
1. Arrêter de fumer réduit les risques pour la grossesse, et c'est utile à tout moment.
2. Les substituts nicotiniques sont possibles pendant la grossesse : c'est moins nocif que de continuer à fumer.
3. Le choix et le réglage se font avec une sage-femme ou un médecin.
4. La vapoteuse est déconseillée pendant la grossesse, mais elle reste moins nocive que la cigarette.
5. Pendant l'allaitement, les substituts sont possibles aussi : demandez conseil avant.
6. Si c'est difficile, dites-le : les soignants sont là pour aider, pas pour juger.

**« Alcool et envie de fumer »**
1. L'alcool donne souvent envie de fumer et fait baisser la garde.
2. Les premières semaines, mieux vaut le limiter, ou s'en passer si c'est possible.
3. En soirée, un verre sans alcool à la main et une phrase de refus déjà prête aident à tenir.
4. Si vous buvez tous les jours, parlez-en à un médecin avant d'arrêter l'alcool d'un coup.
5. Pour en parler, Alcool Info Service répond au 0 980 980 930.

**« Cannabis et envie de fumer »**
1. Un joint contient souvent du tabac : il entretient la dépendance à la nicotine.
2. Il peut relancer l'envie de cigarette et rendre l'arrêt plus difficile.
3. Quand on arrête le tabac, mieux vaut arrêter aussi le cannabis.
4. Si vous fumez les deux, dites-le au soignant qui vous suit : le tabac du joint compte aussi.
5. Pour en parler, Drogues Info Service répond au 0 800 23 13 13.

## Ce que le code devra savoir

- Format : `src/patient/compagnon/fiches.ts` (`corps` d'un seul paragraphe, deux renvois au plus).
  Chaque fiche demandera aussi son entrée dans `src/patient/sources/sources.ts`.
- Les phrases modifiées ou ajoutées à la relecture (fiches 2, 4, alcool, cannabis) restent à passer par
  `controlerTexte`. Les cinq titres et les 34 phrases d'origine ont été passés par `controlerTexte`
  (`src/content/tabac/controleTextes.ts`) avec un script hors dépôt : aucune infraction.
- Le mot « enceinte » est refusé par `controleDossiers.ts`, qui ne contrôle que les dossiers. Les
  fiches ne passent que par `controlerTexte` : la fiche 4 peut donc entrer telle quelle.
- Rien des « Formulations écartées » ni des « Points cliniques » n'entre au code.
