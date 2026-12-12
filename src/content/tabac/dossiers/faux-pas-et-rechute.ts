/**
 * Dossier 4 — « Un écart, et après ? » (plan P11, S14 ; titre de travail « Faux pas et rechute »,
 * remplacé à la gate G1, n° 5 : option b ; l'identifiant et le nom du fichier gardent le titre de
 * travail, comme `ce-que-l-arret-repare` pour le dossier 3).
 *
 * Autorité : `docs/patient/L4-apprendre.md`, §F (écrans F0 à F7, **texte validé** à la gate G1 du
 * 2026-12-12) et §G (quiz du dossier 4). Chaque phrase est recopiée MOT POUR MOT, un paragraphe par
 * phrase ; ses sources sont dans le doc, à côté d'elle. Ne rien reformuler ici sans repasser par le
 * doc : `src/patient/dossiers/rendu.test.tsx` vérifie que chaque texte s'y trouve tel quel.
 *
 * Le dossier ne lit ni le carnet ni la date d'arrêt : il ne dit rien de la personne. Une seule
 * restriction par objectif : l'écran F0 (cadre posé à qui diminue, avant F1) n'est montré qu'à
 * « je diminue » ; tous les autres écrans valent pour les trois objectifs. Il tient le même discours
 * que `ECART_SUITE` et la fiche `fiche-apres-cigarette` (lecture seule), dont F2 et F4 reprennent
 * les mots.
 *
 * Ce que le dossier ne dit jamais : « retour à zéro », « ce n'est pas votre faute », « une de temps
 * en temps, ça va », un nombre de tentatives, un pourcentage de rechute ; ni « craqué », « échoué »,
 * « rechuté » appliqués à la personne (`controleDossiers.ts`).
 */
import type { Dossier } from './types';

export const FAUX_PAS_ET_RECHUTE: Dossier = {
  id: 'faux-pas-et-rechute',
  titre: 'Un écart, et après ?',
  vignette: 'fpr-vignette',
  ecrans: [
    {
      id: 'f0',
      titre: 'Si vous diminuez',
      texte: [
        // « sans source » gardée par décision (G1 n° 6) : phrase de présentation du dossier, voir le doc, F0.
        "Ce dossier parle de ce qui peut arriver pendant une tentative d'arrêt.",
        "Si vous diminuez, une cigarette n'est pas un écart : c'est le chemin que vous avez choisi pour l'instant.",
        "Réduire peut être un pas vers l'arrêt.",
      ],
      illustration: 'fpr-f0',
      // Montré seulement à « je diminue », avant F1 ; objectif non déclaré : pas de F0.
      pourObjectifs: ['diminue'],
    },
    {
      id: 'f1',
      titre: "C'est fréquent",
      texte: [
        'La plupart des personnes qui arrêtent fument au moins une fois pendant leur tentative.',
        'Les premiers jours et les premières semaines sont les plus difficiles.',
        "Un écart — les soignants disent un « faux pas » —, c'est un moment, pas la fin de votre tentative.",
      ],
      illustration: 'fpr-f1',
    },
    {
      id: 'f2',
      titre: 'Deux choses vraies à la fois',
      texte: [
        "Un écart n'efface pas le chemin fait : ce que vous avez appris et les jours tenus restent.",
        "Mais il n'existe pas de petite dose sans risque pour le cœur : le but reste de ne plus fumer du tout.",
        "Plus l'arrêt dure, plus le corps en profite.",
      ],
      illustration: 'fpr-f2',
    },
    {
      id: 'f3',
      titre: 'Repartir tout de suite',
      texte: [
        "C'est fréquent, et on peut repartir tout de suite.",
        'Vous avez déjà tenu : vous savez donc le faire.',
        'Ne soyez pas trop dur avec vous-même.',
      ],
      illustration: 'fpr-f3',
    },
    {
      id: 'f4',
      titre: 'Garder son traitement',
      texte: [
        "Si vous utilisez des substituts, gardez-les : une cigarette n'est pas une raison de les arrêter.",
        'Fumer sous substitut signale le plus souvent un manque, pas une faute.',
        'Si les envies sont fortes, parlez-en à votre pharmacien, médecin, sage-femme ou infirmier : le traitement peut souvent être adapté.',
      ],
      illustration: 'fpr-f4',
    },
    {
      id: 'f5',
      titre: "Ce qui s'est passé",
      texte: [
        "Qu'est-ce qui s'est passé à ce moment-là ?",
        'Que ferez-vous la prochaine fois ?',
        "Il ne s'agit pas de se juger, seulement de préparer la prochaine fois.",
      ],
      illustration: 'fpr-f5',
    },
    {
      id: 'f6',
      titre: 'Plusieurs tentatives',
      texte: [
        "Plusieurs tentatives sont parfois nécessaires avant d'arrêter pour de bon.",
        'Chaque tentative apprend quelque chose sur ses déclencheurs et sur ce qui aide.',
        'Beaucoup de personnes qui ont fumé ont fini par arrêter.',
      ],
      illustration: 'fpr-f6',
    },
    {
      id: 'f7',
      titre: "De l'aide, tout de suite",
      texte: [
        'Après un écart ou une reprise, Tabac Info Service répond au 39 89, sans surtaxe.',
        'Avec un traitement et un accompagnement, les chances augmentent nettement.',
      ],
      illustration: 'fpr-f7',
    },
  ],
  // à revalider (Thibault) : quiz du dossier 4 NON RELU en G1 (L4-apprendre.md, En attente n° 5) —
  // recopié mot pour mot de l'état de S4 (§G, 4.1 à 4.4).
  // Le choix juste est `c1` dans chaque question (le ✔ du doc) ; l'ordre d'affichage des choix varie.
  quiz: [
    {
      id: 'q1',
      enonce: 'Karim a arrêté il y a trois semaines. Il fume une cigarette à une fête. Que peut-il faire ensuite ?',
      choix: [
        {
          id: 'c3',
          texte: "Se dire qu'une de temps en temps, ça va.",
          juste: false,
          retour: "Pas tout à fait : il n'existe pas de petite dose sans risque pour le cœur. Le but reste de ne plus fumer du tout.",
        },
        {
          id: 'c1',
          texte: 'Repartir tout de suite.',
          juste: true,
          retour: "Oui : un écart n'efface pas le chemin fait. Ce que Karim a appris et les jours tenus restent.",
        },
        {
          id: 'c2',
          texte: "Se dire que c'est fichu et reprendre comme avant.",
          juste: false,
          retour: "Pas tout à fait : un écart, c'est un moment, pas la fin de la tentative. On peut repartir tout de suite.",
        },
      ],
    },
    {
      id: 'q2',
      enonce: 'Karim utilise des substituts. Après cette cigarette, que fait-il de son traitement ?',
      choix: [
        {
          id: 'c2',
          texte: "Il l'arrête, puisqu'il a fumé.",
          juste: false,
          retour: 'Pas tout à fait : fumer sous substitut signale le plus souvent un manque, pas une faute. On garde ses substituts et on continue.',
        },
        {
          id: 'c1',
          texte: 'Il le garde.',
          juste: true,
          retour:
            "Oui : une cigarette n'est pas une raison d'arrêter ses substituts. Si les envies sont fortes, un pharmacien, un médecin, une sage-femme ou un infirmier peut souvent adapter le traitement.",
        },
      ],
    },
    {
      id: 'q3',
      enonce: 'Combien de tentatives faut-il pour arrêter de fumer ?',
      choix: [
        {
          id: 'c3',
          texte: 'Chaque échec rapproche forcément de la réussite.',
          juste: false,
          retour:
            "Pas tout à fait : ce n'est pas automatique. Ce qui aide, c'est ce que chaque tentative apprend, et un traitement avec un accompagnement augmente nettement les chances.",
        },
        {
          id: 'c2',
          texte: 'Un nombre précis, le même pour tout le monde.',
          juste: false,
          retour:
            "Pas tout à fait : il n'existe pas de nombre fixe ; les estimations varient beaucoup selon la façon de compter. Beaucoup de personnes qui ont fumé ont fini par arrêter.",
        },
        {
          id: 'c1',
          texte: "Il n'y a pas de nombre : plusieurs tentatives sont parfois nécessaires.",
          juste: true,
          retour: 'Oui : et chaque tentative apprend quelque chose sur ses déclencheurs et sur ce qui aide.',
        },
      ],
    },
    {
      id: 'q4',
      enonce: "Après un écart, à quoi sert de se demander ce qui s'est passé ?",
      choix: [
        {
          id: 'c1',
          texte: 'À préparer la prochaine fois, sans se juger.',
          juste: true,
          retour: "Oui : repérer le moment et décider de ce qu'on fera la prochaine fois.",
        },
        {
          id: 'c2',
          texte: 'À trouver un coupable.',
          juste: false,
          retour: "Pas tout à fait : il ne s'agit pas de se juger. Repérer ce qui s'est passé aide à décider quoi faire la prochaine fois.",
        },
      ],
    },
  ],
};
