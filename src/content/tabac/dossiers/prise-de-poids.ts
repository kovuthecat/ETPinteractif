/**
 * Dossier 5 — « Et le poids ? » (plan P12, S16).
 *
 * Autorité : `docs/patient/L4-apprendre-suite.md`, §A (écrans A0 à A8 et quiz A-1 à A-4, **texte
 * validé** à la gate G1 du 2026-12-13). Chaque phrase est recopiée MOT POUR MOT, un paragraphe par
 * phrase ; ses sources sont dans le doc, à côté d'elle. Ne rien reformuler ici sans repasser par le
 * doc : `src/patient/dossiers/rendu.test.tsx` vérifie que chaque texte s'y trouve tel quel.
 *
 * Identifiants : ceux du doc (`p0` à `p8` pour les écrans A0 à A8, illustrations `pdp-p0` à
 * `pdp-p8`). Une seule restriction par objectif : l'écran A0 n'est montré qu'à « je diminue »
 * (décision n° 8 b) ; tous les autres valent pour les trois objectifs.
 *
 * **En attente au doc, donc pas codé ici** (« En attente », points 1 et 2) :
 *  - la phrase 3 de A5 et la phrase 3 de A6 (« preuve à compléter » : repères de `mangerbouger.fr`
 *    non relevés au navigateur) — A5 et A6 s'affichent avec leurs deux premières phrases ;
 *  - les liens de A3 et A6 vers un outil (décision n° 6 a) : le type des dossiers ne connaît pas
 *    encore de cible « outil ».
 *
 * Aucun lien : le lien de sécurité de A8 (n° 6 c) est retiré, il est réservé au dossier des
 * substituts (décision 2026-12-23, n° 16).
 *
 * Les seuls chiffres du dossier : « 4 à 5 kilos » (A2, décision n° 3 a) et le 39 89.
 */
import type { Dossier } from './types';

export const PRISE_DE_POIDS: Dossier = {
  id: 'prise-de-poids',
  titre: 'Et le poids ?',
  vignette: 'pdp-vignette',
  ecrans: [
    {
      id: 'p0',
      // Titre repris de L4 F0, son modèle (décision n° 8 b).
      titre: 'Si vous diminuez',
      texte: [
        "Ce dossier parle du poids à l'arrêt complet du tabac.",
        'Quand on diminue, les études ne disent pas ce qui se passe pour le poids.',
      ],
      illustration: 'pdp-p0',
      // Montré seulement à « je diminue », avant A1 ; objectif non déclaré : pas de A0.
      pourObjectifs: ['diminue'],
    },
    {
      id: 'p1',
      titre: 'Fréquente, pas obligatoire',
      texte: [
        "La plupart des personnes prennent un peu de poids après l'arrêt, mais pas toutes : environ une sur six en perd.",
        "D'une personne à l'autre, les différences sont grandes.",
        "Personne ne peut prévoir à l'avance ce qui se passera pour vous.",
      ],
      illustration: 'pdp-p1',
    },
    {
      id: 'p2',
      titre: 'Combien, et quand',
      texte: [
        'En moyenne, on prend environ 4 à 5 kilos la première année, surtout pendant les trois premiers mois.',
        'Ensuite, la prise de poids ralentit nettement.',
        'Une minorité prend nettement plus : dans ce cas, mieux vaut en parler à un médecin.',
      ],
      illustration: 'pdp-p2',
    },
    {
      id: 'p3',
      titre: 'Pourquoi',
      texte: [
        "Sans tabac, l'appétit revient et le corps dépense un peu moins d'énergie.",
        "On peut aussi manger pour calmer l'envie de fumer, ou remplacer le geste de la cigarette par du grignotage.",
        'Repérer ces moments aide à choisir une autre réponse.',
      ],
      illustration: 'pdp-p3',
      // Lien vers « Occuper les mains et la bouche » : retenu (n° 6 a), en attente (point 2).
    },
    {
      id: 'p4',
      titre: 'La faim du manque, et les substituts',
      texte: [
        "Avoir plus faim est un signe de manque fréquent au début de l'arrêt.",
        "Les substituts aident à arrêter ; sur le poids, leur effet est faible : ils peuvent retarder un peu la prise de poids, pas l'empêcher.",
        "Les garder plus longtemps pour ne pas grossir n'a pas montré d'effet.",
      ],
      illustration: 'pdp-p4',
    },
    {
      id: 'p5',
      titre: 'Un défi à la fois',
      texte: [
        "Pendant l'arrêt, mieux vaut des repas réguliers et équilibrés qu'un régime strict.",
        "L'arrêt du tabac passe d'abord : on cherche à limiter la prise de poids, pas à l'éviter à tout prix.",
        // Phrase 3 (repères nationaux) : « preuve à compléter », en attente (point 1).
      ],
      illustration: 'pdp-p5',
    },
    {
      id: 'p6',
      titre: 'Bouger',
      texte: [
        'Bouger régulièrement est bon pour la santé et aide à gérer les envies de fumer.',
        'Cela pourrait aussi limiter un peu la prise de poids sur le long terme.',
        // Phrase 3 (repère des 30 minutes) : « preuve à compléter », en attente (point 1).
      ],
      illustration: 'pdp-p6',
      // Lien vers « Bouger 10 minutes » : retenu (n° 6 a), en attente (point 2).
    },
    {
      id: 'p7',
      titre: 'Le poids et la santé',
      texte: [
        "Beaucoup de personnes s'inquiètent pour leur poids : c'est une crainte légitime, qui mérite d'être prise au sérieux.",
        "Fumer n'est ni une façon fiable ni une façon sûre de contrôler son poids.",
        'Même avec quelques kilos de plus, arrêter protège nettement le cœur et allonge la vie.',
      ],
      illustration: 'pdp-p7',
    },
    {
      id: 'p8',
      titre: 'Quand en parler',
      texte: [
        "Si vous avez une maladie ou un traitement en cours, prévenez votre médecin de votre projet d'arrêt : certains suivis et certains traitements changent à l'arrêt du tabac.",
        'Si votre poids vous inquiète beaucoup, ou si vous sautez souvent des repas pour le contrôler, parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89.',
      ],
      illustration: 'pdp-p8',
    },
  ],
  // Quiz A-1 à A-4, validé en propre (G1 du 2026-12-13). Le choix juste est `c1` dans chaque question
  // (le ✔ du doc) ; l'ordre d'affichage des choix varie.
  quiz: [
    {
      id: 'q1',
      enonce: "Inès va arrêter de fumer et craint de grossir. Qu'est-ce qui est le plus juste ?",
      choix: [
        {
          id: 'c2',
          texte: "Tout le monde grossit à l'arrêt.",
          juste: false,
          retour: 'Pas tout à fait : la plupart des personnes prennent un peu de poids, mais pas toutes ; environ une sur six en perd.',
        },
        {
          id: 'c1',
          texte: 'La plupart des personnes prennent un peu de poids, mais pas toutes.',
          juste: true,
          retour: "Oui : les différences sont grandes d'une personne à l'autre, et environ une sur six perd même du poids.",
        },
        {
          id: 'c3',
          texte: "Avec un peu d'attention, personne ne prend de poids.",
          juste: false,
          retour:
            'Pas tout à fait : on ne peut pas promettre de ne pas prendre de poids. On peut le limiter, en bougeant et en gardant des repas réguliers.',
        },
      ],
    },
    {
      id: 'q2',
      enonce: "Pendant l'arrêt, que vaut-il mieux faire pour son poids ?",
      choix: [
        {
          id: 'c1',
          texte: 'Garder des repas réguliers et équilibrés.',
          juste: true,
          retour: "Oui : c'est plus utile qu'un régime strict pendant l'arrêt. L'arrêt du tabac passe d'abord.",
        },
        {
          id: 'c2',
          texte: 'Commencer un régime strict en même temps.',
          juste: false,
          retour:
            "Pas tout à fait : mener les deux à la fois est difficile. Mieux vaut des repas réguliers, et chercher à limiter la prise de poids, pas à l'éviter à tout prix.",
        },
        {
          id: 'c3',
          texte: 'Sauter des repas.',
          juste: false,
          retour:
            "Pas tout à fait : mieux vaut ne pas compenser en se privant. Si l'on saute souvent des repas pour contrôler son poids, en parler à un médecin aide.",
        },
      ],
    },
    {
      id: 'q3',
      enonce: "Paul a arrêté de fumer il y a quelques jours, et il a souvent faim. Qu'est-ce que c'est, le plus probablement ?",
      choix: [
        {
          id: 'c2',
          texte: "Le signe qu'il s'y prend mal.",
          juste: false,
          retour: "Pas tout à fait : avoir plus faim au début de l'arrêt est un signe de manque fréquent, pas une faute de sa part.",
        },
        {
          id: 'c3',
          texte: "Le signe que l'arrêt n'est pas fait pour lui.",
          juste: false,
          retour:
            'Pas tout à fait : cette faim est attendue au début. Il existe des aides contre le manque : un pharmacien ou un médecin peut conseiller.',
        },
        {
          id: 'c1',
          texte: 'Un signe de manque fréquent.',
          juste: true,
          retour: "Oui : l'appétit augmente souvent au début de l'arrêt. C'est attendu, et l'on peut s'y préparer.",
        },
      ],
    },
    {
      id: 'q4',
      enonce: 'Même avec quelques kilos de plus, arrêter de fumer…',
      choix: [
        {
          id: 'c2',
          texte: "… n'apporte plus grand-chose pour la santé.",
          juste: false,
          retour: 'Pas tout à fait : même avec quelques kilos de plus, arrêter protège nettement le cœur et allonge la vie.',
        },
        {
          id: 'c1',
          texte: '… protège nettement le cœur.',
          juste: true,
          retour: "Oui : le bénéfice de l'arrêt l'emporte, même avec une prise de poids.",
        },
      ],
    },
  ],
};
