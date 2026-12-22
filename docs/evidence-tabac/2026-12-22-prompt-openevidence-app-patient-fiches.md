# Prompts OpenEvidence — app patient sevrage, cinq fiches neuves

> **Requête C lancée le 2026-12-22, sans résultat utilisable** : la page capturée répond à une tout
> autre question (coachs virtuels d'exercice physique). Fichier non gardé ici ; conversation
> `77c87575-eed6-45a2-a46d-734a435347c3`. Requêtes A et B : non posées.
> Écrits le 2026-12-22 (plan P22, session S6). L'accord
> de Thibault est demandé avant tout appel (`docs/OUTIL-INTERFACE-OE.md`). Aucun rapport n'existe donc
> pour ces questions.
> Ils servent les cinq fiches de `docs/patient/fiches-a-relire-2026-12.md`. Chaque question comble une
> phrase sans source, ou départage deux sources qui divergent. La numérotation court sur les trois
> requêtes ; le tableau ci-dessous la relie aux fiches.
> Chaque prompt se pose d'un bloc, sur une seule ligne (les retours à la ligne perdus font refuser
> l'appel) : le cadre commun, puis les questions de la requête.

| Question | Fiche | Ce qu'elle comble |
|---|---|---|
| 1 | 1. Obtenir des substituts | phrase 5, sans source |
| 2 | 2. Durée | phrases 5 et 6 : baisse progressive ou non, retour en arrière |
| 3 | 2. Durée | phrase 3 : la HAS et les notices divergent |
| 4 | 3. Gestes | phrases 1 et 4, sans source |
| 5 | 3. Gestes | phrase 5 : boissons, délai |
| 6 | 3. Gestes | phrase 7 : la HAS et le RCP du spray divergent |
| 7 | 4. Grossesse | phrase 2, sans source |
| 8 | 4. Grossesse | phrases 3 et 4 : place des substituts, forme, qui consulter |
| 9 | 4. Grossesse | phrase 6 : allaitement, la HAS et les RCP divergent |
| 10 | 4. Grossesse | phrase 7, sans source |
| 11 | 5. Alcool et cannabis | phrases 2 et 3 : limiter ou éviter, combien de temps |
| 12 | 5. Alcool et cannabis | phrase 4, sans source |
| 13 | 5. Alcool et cannabis | phrases 5 et 6, sans source |
| 14 | 5. Alcool et cannabis | phrase 7, sans source |
| 15 | 5. Alcool et cannabis | phrase 8, sans source |

## Cadre commun (en tête des trois requêtes)

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare elle-même son objectif : « je diminue », « je prépare un arrêt » ou « j'ai arrêté ». Le contenu étudié est une fiche d'un seul paragraphe, de trois à six phrases courtes, qui parle en général et ne donne pas d'avis individuel. Ce sont des messages d'éducation, jamais des posologies : l'app ne donne aucune dose, aucune marque et aucun pourcentage. Les chiffres servent à concevoir la fiche et ne sont pas affichés, sauf mention contraire : dis-moi lesquels pourraient l'être et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (essai encadré par un soignant vers une app utilisée seule ; autre substance ou autre addiction vers le tabac ; population d'un autre pays vers la France ; population générale vers la grossesse). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209, USPSTF 2021, OMS), les revues Cochrane et les essais clés. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler. Pour chaque affirmation que tu juges soutenue, donne une formulation grand public que la preuve soutient et une formulation à éviter. Aucune donnée personnelle de patient dans cette question.

## Requête A — Obtenir, durée, gestes (questions 1 à 6)

Texte à poser (une seule ligne) : cadre commun, puis :

Déjà établi, ne pas redévelopper : l'efficacité des substituts nicotiniques, l'intérêt d'associer un patch et une forme orale, la durée d'au moins trois mois, la sécurité d'un usage prolongé. Questions :

1. En France, les substituts nicotiniques s'achètent-ils en pharmacie sans ordonnance, et le pharmacien peut-il en prescrire ? Cite un texte officiel et sa date, ou dis que tu n'en as pas.
2. Pour arrêter les substituts, baisser peu à peu fait-il mieux qu'arrêter d'un coup, pour le patch et pour les formes orales ? À quels signes une personne peut-elle reconnaître qu'elle est prête ? Revenir à l'étape précédente quand les envies reviennent est-il étudié ?
3. La HAS permet de prolonger les substituts aussi longtemps que nécessaire, alors que les notices recommandent de ne pas dépasser 6 ou 12 mois selon la forme. Quelles données soutiennent ces limites, et comment le dire à une personne seule sans l'inquiéter ni la laisser sans suivi ?
4. Gomme, pastille, comprimé sublingual, spray buccal : quels gestes ont une influence démontrée sur l'absorption ou sur les effets gênants (mâcher puis garder contre la joue, laisser fondre, viser l'intérieur de la joue ou le dessous de la langue, éviter la gorge) ? Que devient la nicotine avalée ?
5. Manger, boire, prendre un café ou une boisson acide avant ou pendant la prise d'une forme orale : quel effet démontré chez l'humain, et un délai est-il justifié ?
6. Peut-on fumer pendant un traitement par spray buccal à la nicotine ? La HAS demande de s'en abstenir, le résumé des caractéristiques du produit prévoit un usage pour diminuer. Quelles données de sécurité départagent ces deux positions ?

## Requête B — Grossesse et allaitement (questions 7 à 10)

Texte à poser (une seule ligne) : cadre commun, puis :

Déjà établi, ne pas redévelopper : la HAS juge les substituts moins nocifs que de continuer à fumer pendant la grossesse ; le Haut Conseil de la santé publique y déconseille la cigarette électronique ; varénicline et bupropion y sont contre-indiqués. Questions :

7. Arrêter de fumer pendant la grossesse apporte-t-il un bénéfice à tout moment, y compris au troisième trimestre ? Pour quels risques, et avec quel niveau de preuve ?
8. Quelle est la place des substituts pendant la grossesse : d'emblée, ou après l'échec d'un accompagnement sans médicament ? Forme orale ou patch, et que change le sixième mois ? Quels professionnels consulter en France ? Que peut dire une app utilisée seule ?
9. Pendant l'allaitement, les substituts sont-ils compatibles, avec quelles précautions ? La HAS les permet, plusieurs notices conseillent de les éviter : comment le dire honnêtement ?
10. Quelles formulations aident une femme enceinte qui fume à demander de l'aide, sans culpabilité ni peur ? Que sait-on de l'effet de la stigmatisation sur la déclaration du tabagisme et sur le recours aux soins ?

## Requête C — Alcool et cannabis (questions 11 à 15)

Texte à poser (une seule ligne) : cadre commun, puis :

Déjà établi, ne pas redévelopper : la consommation d'alcool est associée à moins d'arrêts réussis et déclenche l'envie de fumer. Questions :

11. Pendant un arrêt du tabac, faut-il conseiller de limiter l'alcool ou de l'éviter, et pendant combien de temps ? Existe-t-il des essais, ou seulement des avis d'experts ? Tenir un verre sans alcool ou préparer une phrase de refus a-t-il été évalué ?
12. Une fiche qui invite à moins boire doit-elle mettre en garde contre l'arrêt brutal de l'alcool chez une personne dépendante ? Quels signes simples doivent faire consulter avant de diminuer, et quelle phrase courte est à la fois sûre et non alarmante ?
13. En France et en Europe, à quelle fréquence le cannabis est-il fumé mélangé à du tabac ? Fumer des joints avec du tabac entretient-il la dépendance à la nicotine, et réduit-il les chances d'arrêter la cigarette ou de rester abstinent ?
14. Pour une personne qui fume du tabac et des joints : arrêter les deux ensemble ou l'un après l'autre ? Arrêter la cigarette fait-il augmenter le cannabis ? Les substituts nicotiniques aident-ils quand une partie du tabac vient des joints, et que faut-il signaler au soignant ?
15. Vers quels professionnels ou services orienter, en France, une personne que sa consommation d'alcool ou de cannabis inquiète ? Que peut dire honnêtement une app utilisée seule, et où doit-elle s'arrêter ?

## À relever sur des pages officielles, pas dans OpenEvidence

Ces points sont des faits français, administratifs ou locaux. OpenEvidence peut les ignorer ou les
donner périmés : ils se vérifient au navigateur, comme les numéros d'aide l'ont été
(`docs/evidence-tabac/2026-12-11-sources-officielles-numeros-aide.md`).

- **Achat sans ordonnance** (question 1) : base de données publique des médicaments, rubrique des
  conditions de prescription et de délivrance.
- **Prescripteurs** : textes de loi sur Légifrance, connus seulement par la citation d'ameli
  (`docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md`, §9).
- **Lignes d'écoute alcool et cannabis** (question 15) : nom, numéro, horaires et coût, sur le site de
  chaque service.
- **Tabac Info Service, « Je surmonte les difficultés du quotidien »**
  (`j-arrete-de-fumer/je-surmonte-les-difficultes-du-quotidien`) : ses passages sur l'alcool et le
  cannabis, repérés mais non relevés (`docs/patient/comprendre-enrichi.md`, l. 76 et 233).
- **ameli, « Addiction à l'alcool et au tabac »** : page déjà ouverte pour le tabac (F10 dans
  `docs/evidence-tabac/2026-12-12-sources-documentaires-L4.md`), à relire pour l'arrêt de l'alcool.
