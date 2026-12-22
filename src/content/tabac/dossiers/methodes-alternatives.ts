/**
 * Dossier 7 — « Hypnose, acupuncture et autres » (plan P12, S17).
 *
 * Autorité : `docs/patient/L4-apprendre-suite.md`, §C (écrans C1 à C7 et quiz C-1 à C-4, **texte
 * validé** à la gate G1 du 2026-12-13). Chaque phrase est recopiée MOT POUR MOT, un paragraphe par
 * phrase ; ses sources sont dans le doc, à côté d'elle. Ne rien reformuler ici sans repasser par le
 * doc : `src/patient/dossiers/rendu.test.tsx` vérifie que chaque texte s'y trouve tel quel.
 *
 * Identifiants : ceux du doc (`m1` à `m7` pour les écrans C1 à C7, illustrations `alt-m1` à
 * `alt-m7`, vignette `alt-vignette`). Les sept écrans valent pour les trois objectifs : aucune
 * restriction par objectif, aucun écran propre à « je diminue ».
 *
 * **En attente au doc, donc pas codé ici** (« En attente », point 2) : le lien de C5 vers l'outil
 * « Surfer sur l'envie » (décision n° 6 a) — le type des dossiers ne connaît pas encore de cible
 * « outil ». Le texte de C5, lui, est complet. Le dossier ne porte aucun autre lien : C7 renvoie à
 * un professionnel et au 39 89 par son texte, sans lien de sécurité (le doc n'en écrit pas pour C).
 *
 * Aucun chiffre sauf le 39 89 de C7 (décision n° 3 a : aucun chiffre d'efficacité).
 */
import type { Dossier } from './types';

export const METHODES_ALTERNATIVES: Dossier = {
  id: 'methodes-alternatives',
  titre: 'Hypnose, acupuncture et autres',
  vignette: 'alt-vignette',
  ecrans: [
    {
      id: 'm1',
      titre: 'De quoi on parle',
      texte: [
        'Hypnose, acupuncture, auriculothérapie, huiles essentielles : on les appelle méthodes « alternatives » ou « naturelles ».',
        'Leur efficacité pour arrêter de fumer n\'a pas été prouvée, contrairement à celle des substituts nicotiniques.',
        'Pas prouvée ne veut pas dire inefficace : les études sont encore trop peu nombreuses ou trop fragiles pour conclure.',
      ],
      illustration: 'alt-m1',
    },
    {
      id: 'm2',
      titre: 'L\'hypnose',
      texte: [
        'On ne sait pas encore si l\'hypnose aide à arrêter : les études sont trop peu nombreuses et de qualité insuffisante.',
        'Si elle aide, l\'effet serait au plus modeste.',
        'Méfiez-vous d\'une promesse d\'arrêt en une séance.',
      ],
      illustration: 'alt-m2',
    },
    {
      id: 'm3',
      titre: 'Acupuncture, auriculothérapie, laser',
      texte: [
        'L\'acupuncture pourrait aider un peu dans les premières semaines, mais aucun effet n\'est démontré à plus long terme.',
        'Pour l\'auriculothérapie et le laser, les études sont trop peu nombreuses pour savoir.',
        'Si vous essayez l\'acupuncture, adressez-vous à un professionnel de santé formé.',
      ],
      illustration: 'alt-m3',
    },
    {
      id: 'm4',
      titre: 'Huiles essentielles et plantes',
      texte: [
        'Ni les huiles essentielles ni les compléments à base de plantes n\'ont montré qu\'ils aident à arrêter.',
        'Naturel ne veut pas dire sans danger : une huile essentielle ne s\'avale pas, et se garde hors de portée des enfants.',
        'Une plante peut aussi gêner l\'effet d\'un médicament : demandez à un pharmacien avant d\'en prendre.',
      ],
      illustration: 'alt-m4',
    },
    {
      id: 'm5',
      titre: 'Ce qui a fait ses preuves',
      texte: [
        'Les substituts nicotiniques et l\'accompagnement par un professionnel augmentent nettement les chances d\'arrêter : c\'est démontré.',
        'Il existe aussi des médicaments sur ordonnance pour arrêter de fumer.',
        'Votre médecin peut vous dire s\'ils vous conviennent.',
        'Associer deux formes de substituts fait mieux qu\'une seule.',
        'Bouger quelques minutes, ou observer l\'envie sans y céder, aide aussi sur le moment : ce sont des outils contre l\'envie, pas des méthodes d\'arrêt.',
      ],
      illustration: 'alt-m5',
      // Lien vers l'outil « Surfer sur l'envie » : retenu (n° 6 a), en attente (point 2).
    },
    {
      id: 'm6',
      titre: 'Si vous voulez essayer',
      texte: [
        'Si une de ces méthodes vous tente, vous pouvez l\'essayer en plus de ce qui a fait ses preuves, pas à la place.',
        'Méfiez-vous d\'un résultat garanti, d\'un prix élevé payé d\'avance, ou d\'un conseil d\'arrêter un traitement.',
        'Si cela n\'a pas marché, ce n\'est pas un échec : les méthodes qui ont fait leurs preuves restent là.',
      ],
      illustration: 'alt-m6',
    },
    {
      id: 'm7',
      titre: 'Se faire aider',
      texte: [
        'Ces séances sont en général payantes et pas toujours remboursées ; les substituts, eux, sont pour la plupart remboursés sur prescription.',
        'Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89.',
      ],
      illustration: 'alt-m7',
    },
  ],
  // Quiz C-1 à C-4, validé en propre (G1 du 2026-12-13). Le choix juste est `c1` dans chaque question
  // (le ✔ du doc) ; l'ordre d'affichage des choix varie.
  quiz: [
    {
      id: 'q1',
      enonce: 'Que veut dire « l\'efficacité de l\'hypnose n\'a pas été prouvée » ?',
      choix: [
        {
          id: 'c1',
          texte: 'Les études ne permettent pas encore de conclure.',
          juste: true,
          retour: 'Oui : elles sont trop peu nombreuses ou trop fragiles pour conclure, dans un sens comme dans l\'autre.',
        },
        {
          id: 'c2',
          texte: 'L\'hypnose ne marche pas, c\'est démontré.',
          juste: false,
          retour: 'Pas tout à fait : on ne sait pas encore. Pas prouvée ne veut pas dire inefficace.',
        },
        {
          id: 'c3',
          texte: 'L\'hypnose est interdite.',
          juste: false,
          retour: 'Pas tout à fait : on peut l\'essayer si on le souhaite, en plus de ce qui a fait ses preuves.',
        },
      ],
    },
    {
      id: 'q2',
      enonce: 'Chloé utilise des substituts pour arrêter, et voudrait essayer aussi l\'acupuncture. Qu\'est-ce qui est le plus juste ?',
      choix: [
        {
          id: 'c2',
          texte: 'Elle peut arrêter ses substituts, puisque l\'acupuncture suffit.',
          juste: false,
          retour:
            'Pas tout à fait : aucun effet de l\'acupuncture n\'est démontré à long terme. Les substituts et l\'accompagnement, eux, ont fait leurs preuves.',
        },
        {
          id: 'c1',
          texte: 'Elle peut l\'essayer en plus des substituts et d\'un accompagnement.',
          juste: true,
          retour: 'Oui : en plus de ce qui a fait ses preuves, pas à la place. Mieux vaut s\'adresser à un professionnel de santé formé.',
        },
      ],
    },
    {
      id: 'q3',
      enonce: 'Les huiles essentielles sont naturelles. Donc…',
      choix: [
        {
          id: 'c2',
          texte: '… elles aident forcément à arrêter.',
          juste: false,
          retour: 'Pas tout à fait : aucune étude ne montre qu\'elles aident à arrêter. Naturel ne veut pas dire efficace.',
        },
        {
          id: 'c3',
          texte: '… on peut en prendre sans demander conseil.',
          juste: false,
          retour:
            'Pas tout à fait : une plante ou une huile peut gêner l\'effet d\'un médicament, ou être toxique si on l\'avale. Mieux vaut demander à un pharmacien avant.',
        },
        {
          id: 'c1',
          texte: '… elles ne sont pas forcément sans danger.',
          juste: true,
          retour: 'Oui : une huile essentielle ne s\'avale pas, et se garde hors de portée des enfants. Et aucune étude ne montre qu\'elle aide à arrêter.',
        },
      ],
    },
    {
      id: 'q4',
      enonce: 'Un cabinet promet d\'arrêter de fumer en une séance, résultat garanti, à payer d\'avance. Qu\'en penser ?',
      choix: [
        {
          id: 'c2',
          texte: 'C\'est sûrement une bonne méthode.',
          juste: false,
          retour:
            'Pas tout à fait : aucune méthode ne garantit l\'arrêt en une séance. Les substituts et l\'accompagnement augmentent les chances, sans rien promettre.',
        },
        {
          id: 'c1',
          texte: 'Mieux vaut s\'en méfier.',
          juste: true,
          retour: 'Oui : aucune méthode ne garantit l\'arrêt. Un résultat garanti ou un prix élevé payé d\'avance sont des signaux d\'alerte.',
        },
      ],
    },
  ],
};
