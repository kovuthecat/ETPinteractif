/**
 * Dossier 1 — « Pourquoi c'est si dur » (plan P11, S12).
 *
 * Autorité : `docs/patient/L4-apprendre.md`, §A (écrans A1 à A7, **texte validé** à la gate G1 du
 * 2026-12-12) et §G (quiz du dossier 1). Chaque phrase est recopiée MOT POUR MOT, un paragraphe par
 * phrase ; ses sources sont dans le doc, à côté d'elle. Ne rien reformuler ici sans repasser par le
 * doc : `src/patient/dossiers/rendu.test.tsx` vérifie que chaque texte s'y trouve tel quel.
 *
 * Les écrans valent pour les trois objectifs (doc, ligne « Objectifs » de chaque écran) : aucune
 * restriction. Aucun lien : le lien de sécurité de A3 et A6 (G1 n° 12) est retiré, il est réservé
 * au dossier des substituts (décision 2026-12-23, n° 16).
 */
import type { Dossier } from './types';

export const POURQUOI_SI_DUR: Dossier = {
  id: 'pourquoi-si-dur',
  titre: "Pourquoi c'est si dur",
  vignette: 'psd-vignette',
  ecrans: [
    {
      id: 'a1',
      titre: "Ce n'est pas une question de volonté",
      texte: [
        "Si c'est difficile, ce n'est pas un manque de volonté : la nicotine crée une vraie dépendance.",
        "Et cette dépendance diminue avec le temps et avec de l'aide.",
      ],
      illustration: 'psd-a1',
    },
    {
      id: 'a2',
      titre: 'Trois fils emmêlés',
      texte: [
        'On parle souvent de trois dépendances : au corps, aux habitudes et aux émotions.',
        "Elles ne sont pas séparées : une émotion peut déclencher l'envie, et le manque se ressent aussi dans l'humeur.",
        // « sans source » gardée par décision (G1 n° 6) : voir le doc, A2.
        'Toutes les trois se travaillent.',
      ],
      illustration: 'psd-a2',
    },
    {
      id: 'a3',
      titre: 'Le corps réclame : le manque',
      texte: [
        "Quand le taux de nicotine baisse, le corps la réclame : c'est le manque.",
        'Irritabilité, nervosité, tristesse, mal à se concentrer, sommeil perturbé, faim : ce sont souvent des signes de manque.',
        'Ils montrent que le corps se réadapte, et il existe des aides contre eux : un pharmacien ou un médecin peut vous conseiller.',
      ],
      illustration: 'psd-a3',
    },
    {
      id: 'a4',
      titre: 'Le manque passe',
      texte: [
        'Pour la plupart des gens, le manque est le plus fort dans les premiers jours, puis diminue nettement au fil des semaines.',
        'Des envies peuvent revenir plus tard, surtout dans certaines situations.',
        "Ce n'est pas un échec : elles deviennent en général moins fréquentes.",
      ],
      illustration: 'psd-a4',
    },
    {
      id: 'a5',
      titre: 'Des habitudes apprises',
      texte: [
        "Le café, un verre, la pause, voir quelqu'un fumer : le cerveau a associé ces moments à la cigarette, et l'envie peut surgir automatiquement.",
        "Un paquet par jour, c'est environ 73 000 bouffées par an : un geste aussi répété devient automatique.",
        'Repérez vos moments à risque et prévoyez quoi faire à la place.',
      ],
      illustration: 'psd-a5',
    },
    {
      id: 'a6',
      titre: 'Ce que la cigarette calme',
      texte: [
        'La cigarette calme surtout la tension créée par le manque de nicotine entre deux cigarettes.',
        "Les premiers jours sans fumer, on peut se sentir plus nerveux ou à fleur de peau : c'est attendu, et ça passe.",
        'En moyenne, les personnes qui ont arrêté se sentent moins stressées et moins anxieuses que celles qui continuent.',
      ],
      illustration: 'psd-a6',
    },
    {
      id: 'a7',
      titre: 'Se faire aider',
      texte: [
        "Utiliser une aide, ce n'est pas tricher : c'est mettre les chances de son côté.",
        'Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89.',
      ],
      illustration: 'psd-a7',
    },
  ],
  // à revalider (Thibault) : quiz du dossier 1 NON RELU en G1 (L4-apprendre.md, En attente n° 5) —
  // recopié mot pour mot de l'état de S4 (§G, 1.1 à 1.4). Le choix juste est `c1` dans chaque
  // question (le ✔ du doc) ; l'ordre d'affichage des choix varie, pour que la bonne réponse ne soit
  // pas toujours la première à l'écran (règle du doc : « jamais à l'écran avant le choix »).
  quiz: [
    {
      id: 'q1',
      enonce: "Sophie trouve l'arrêt difficile et se dit qu'elle manque de volonté. Qu'est-ce qui est le plus juste ?",
      choix: [
        {
          id: 'c2',
          texte: 'Il lui suffit de vouloir plus fort.',
          juste: false,
          retour:
            'Pas tout à fait : la volonté compte, mais la nicotine crée une vraie dépendance. Une aide pour le manque, associée à un accompagnement, augmente nettement les chances.',
        },
        {
          id: 'c1',
          texte: "C'est surtout la dépendance à la nicotine qui rend l'arrêt difficile, et elle diminue avec le temps et avec de l'aide.",
          juste: true,
          retour:
            "Oui : la difficulté vient d'une vraie dépendance, pas d'un manque de volonté. Et cette dépendance diminue avec le temps et avec de l'aide.",
        },
        {
          id: 'c3',
          texte: 'Certaines personnes sont trop dépendantes pour arrêter.',
          juste: false,
          retour: "Pas tout à fait : la dépendance n'est pas une fatalité. Elle diminue avec le temps et avec de l'aide.",
        },
      ],
    },
    {
      id: 'q2',
      enonce: "Luc a arrêté de fumer il y a deux jours. Il est irritable, dort mal et a plus faim. Qu'est-ce que c'est, le plus probablement ?",
      choix: [
        {
          id: 'c3',
          texte: 'Une maladie qui commence.',
          juste: false,
          retour:
            'Pas tout à fait : irritabilité, sommeil perturbé et faim sont des signes de manque fréquents. Si un signe inquiète ou dure, un pharmacien ou un médecin peut faire le point.',
        },
        {
          id: 'c2',
          texte: "Le signe que l'arrêt n'est pas fait pour lui.",
          juste: false,
          retour:
            'Pas tout à fait : ces signes sont attendus au début. Il existe des aides contre le manque : un pharmacien ou un médecin peut conseiller.',
        },
        {
          id: 'c1',
          texte: 'Des signes de manque.',
          juste: true,
          retour:
            'Oui : ce sont des signes de manque fréquents. Ils montrent que le corps se réadapte, et ils diminuent nettement au fil des semaines.',
        },
      ],
    },
    {
      id: 'q3',
      enonce: "Nadia boit toujours son café avec une cigarette. Ce matin, l'envie arrive dès la première gorgée. Pourquoi ?",
      choix: [
        {
          id: 'c1',
          texte: 'Son cerveau a associé le café à la cigarette.',
          juste: true,
          retour:
            "Oui : à force de répéter ce moment, le cerveau l'a associé à la cigarette, et l'envie surgit automatiquement.",
        },
        {
          id: 'c2',
          texte: "L'envie vient de nulle part.",
          juste: false,
          retour:
            "Pas tout à fait : elle vient d'un moment que le cerveau a appris à associer à la cigarette. Repérer ces moments aide à prévoir quoi faire à la place.",
        },
        {
          id: 'c3',
          texte: "Elle devrait boire des cafés exprès pour s'y habituer.",
          juste: false,
          retour:
            "Pas tout à fait : s'exposer exprès à ses déclencheurs n'a pas montré d'efficacité. Mieux vaut prévoir quoi faire à la place, ou changer un détail du rituel.",
        },
      ],
    },
    {
      id: 'q4',
      enonce: 'Que calme surtout la cigarette ?',
      choix: [
        {
          id: 'c2',
          texte: 'Tout le stress de la vie.',
          juste: false,
          retour:
            'Pas tout à fait : elle calme surtout la tension due au manque. En moyenne, les personnes qui ont arrêté se sentent moins stressées que celles qui continuent.',
        },
        {
          id: 'c1',
          texte: 'La tension créée par le manque de nicotine entre deux cigarettes.',
          juste: true,
          retour: "Oui : c'est surtout cette tension-là qu'elle soulage.",
        },
        {
          id: 'c3',
          texte: "Rien du tout, c'est une illusion.",
          juste: false,
          retour: 'Pas tout à fait : le soulagement est réel, mais il porte surtout sur le manque que la cigarette précédente a créé.',
        },
      ],
    },
  ],
};
