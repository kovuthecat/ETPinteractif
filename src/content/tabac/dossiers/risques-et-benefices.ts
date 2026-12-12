/**
 * Dossier 3 — « Ce que l'arrêt répare » (plan P11, S13 ; titre de travail « Risques et bénéfices »,
 * remplacé à la gate G1, n° 5 : option b).
 *
 * Autorité : `docs/patient/L4-apprendre.md`, §D (écrans D1 à D7, **texte validé** à la gate G1 du
 * 2026-12-12) et §G (quiz du dossier 3). Chaque phrase est recopiée MOT POUR MOT, un paragraphe par
 * phrase ; ses sources sont dans le doc, à côté d'elle. Ne rien reformuler ici sans repasser par le
 * doc : `src/patient/dossiers/rendu.test.tsx` vérifie que chaque texte s'y trouve tel quel.
 *
 * **Trois contenus du doc ne sont PAS codés** (bilan de P11/S13, à trancher par Thibault) :
 *  - **l'écran D2** (« Sur 100 personnes ») : sa première phrase, son titre et son illustration sont
 *    « En attente » au doc (point n° 1 : « environ une sur deux » avec le pictogramme, ou « jusqu'à la
 *    moitié » sans lui), « à ne pas coder en l'état » ; sa seconde phrase (« … fait baisser ce
 *    risque ») ne tient pas sans la première ;
 *  - **l'écran D6** (« Et si je diminue ? ») et **la question 3.3** (Marc) : une phrase validée de
 *    chacun (« même quelques cigarettes par jour… ») est refusée par le contrôle de contenu (règle
 *    commune « seuil de consommation », `../controleTextes.ts`). Ni la phrase ni la règle ne sont
 *    retouchées ici : c'est l'une ou l'autre qui est à arbitrer.
 * Les identifiants des écrans suivent ceux du doc (d1, d3…) : un écran ajouté reprendra le sien.
 *
 * Aucun bénéfice de santé n'est attribué à la diminution ; les jalons de l'arrêt ne sont ni recopiés
 * ni reformulés : l'écran D5 renvoie à la frise (Mon parcours), pour « j'ai arrêté » seulement.
 */
import type { Dossier } from './types';

export const CE_QUE_L_ARRET_REPARE: Dossier = {
  id: 'ce-que-l-arret-repare',
  titre: "Ce que l'arrêt répare",
  vignette: 'reb-vignette',
  ecrans: [
    {
      id: 'd1',
      titre: 'Ce que fait le tabac',
      texte: [
        'Le tabac abîme presque tout le corps, surtout le cœur, les vaisseaux et les poumons, et il cause de nombreux cancers.',
        "Ce qui rend malade, c'est surtout la fumée du tabac qui brûle, pas la nicotine.",
        'Arrêter fait baisser ces risques.',
      ],
      illustration: 'reb-d1',
    },
    {
      id: 'd3',
      titre: "Il n'est jamais trop tard",
      texte: [
        "Il n'est jamais trop tard : arrêter fait du bien à tout âge, même après des années de tabac.",
        "Le cœur est l'un des premiers à en profiter.",
        "Les poumons s'abîment moins vite dès l'arrêt.",
      ],
      illustration: 'reb-d3',
    },
    {
      id: 'd4',
      titre: 'Ce qui revient',
      texte: [
        "Arrêter, c'est aussi retrouver du souffle, du goût, et garder l'argent pour autre chose.",
        "Beaucoup de gens se sentent moins stressés et moins anxieux quelques mois après l'arrêt.",
        "Et votre entourage n'est plus exposé à la fumée.",
      ],
      illustration: 'reb-d4',
    },
    {
      id: 'd5',
      titre: 'Le corps répare, peu à peu',
      texte: [
        "Après l'arrêt, le corps répare peu à peu : certains effets se voient en quelques heures, d'autres en quelques années.",
        "Plus l'arrêt dure, plus le corps en profite.",
        "Au bout de quelques années, le risque se rapproche de celui de quelqu'un qui n'a jamais fumé, surtout pour le cœur.",
      ],
      illustration: 'reb-d5',
      // La frise des jalons, déjà validée (L3), n'est montrée qu'à « j'ai arrêté » (doc, D5).
      lien: { cible: 'frise', pourObjectifs: ['arrete'] },
    },
    {
      id: 'd7',
      titre: "Vous n'êtes pas seul(e)",
      texte: [
        'Avec un traitement et un accompagnement, les chances augmentent nettement.',
        'Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89.',
      ],
      // « Le chemin à deux rampes du dossier 1 (écran A7), en écho » (doc, D7) : le même dessin.
      illustration: 'psd-a7',
    },
  ],
  // à revalider (Thibault) : quiz du dossier 3 NON RELU en G1 (L4-apprendre.md, En attente n° 5) —
  // recopié mot pour mot de l'état de S4 (§G, 3.1, 3.2 et 3.4 ; la 3.3 n'est pas codée, voir l'en-tête).
  // Le choix juste est `c1` dans chaque question (le ✔ du doc) ; l'ordre d'affichage des choix varie.
  quiz: [
    {
      id: 'q1',
      enonce: 'Arrêter de fumer après des années de tabac…',
      choix: [
        {
          id: 'c2',
          texte: '… ne sert plus à grand-chose.',
          juste: false,
          retour: 'Pas tout à fait : arrêter fait du bien à tout âge, même après des années de tabac.',
        },
        {
          id: 'c1',
          texte: '… fait du bien, à tout âge.',
          juste: true,
          retour: "Oui : il n'est jamais trop tard, même après des années de tabac.",
        },
      ],
    },
    {
      id: 'q2',
      enonce: "Après l'arrêt, que se passe-t-il pour le cœur et les poumons ?",
      choix: [
        {
          id: 'c1',
          texte: "Le cœur est l'un des premiers à en profiter, et les poumons s'abîment moins vite.",
          juste: true,
          retour: "Oui : et plus l'arrêt dure, plus le corps en profite.",
        },
        {
          id: 'c2',
          texte: 'Les poumons redeviennent comme neufs en quelques semaines.',
          juste: false,
          retour: "Pas tout à fait : les poumons s'abîment moins vite dès l'arrêt, mais ce qui a été perdu ne revient pas entièrement.",
        },
        {
          id: 'c3',
          texte: 'Rien ne change avant des années.',
          juste: false,
          retour:
            "Pas tout à fait : certains effets se voient en quelques heures, d'autres en quelques années ; le cœur est l'un des premiers à en profiter.",
        },
      ],
    },
    {
      id: 'q4',
      enonce: "Quelques mois après l'arrêt, comment se sentent en moyenne les personnes qui ont arrêté ?",
      choix: [
        {
          id: 'c2',
          texte: 'Plus stressées, pour toujours.',
          juste: false,
          retour: "Pas tout à fait : les premiers jours peuvent être plus tendus, puis, en moyenne, le stress et l'anxiété diminuent.",
        },
        {
          id: 'c1',
          texte: 'Moins stressées et moins anxieuses.',
          juste: true,
          retour: 'Oui, en moyenne. Les premiers jours peuvent être plus tendus ; ensuite, cela passe.',
        },
      ],
    },
  ],
};
