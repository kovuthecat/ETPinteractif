/**
 * Dossier 2 — « Nicotine et fumée » (plan P11, S13).
 *
 * Autorité : `docs/patient/L4-apprendre.md`, §B (écrans B1 à B8, **texte validé** à la gate G1 du
 * 2026-12-12) et §G (quiz du dossier 2). Chaque phrase est recopiée MOT POUR MOT, un paragraphe par
 * phrase ; ses sources sont dans le doc, à côté d'elle. Ne rien reformuler ici sans repasser par le
 * doc : `src/patient/dossiers/rendu.test.tsx` vérifie que chaque texte s'y trouve tel quel.
 *
 * L'écran des récepteurs est B6, dans la variante tranchée (G1 n° 1 : B6-b, à-coups contre continu) :
 * ni le mot « récepteurs » ni l'idée de saturation ne sont à l'écran, dessin compris.
 *
 * Les écrans valent pour les trois objectifs (doc, ligne « Objectifs » de chaque écran) : aucune
 * restriction. Le lien de sécurité part de B7 (« Forme arrêtée », §1).
 */
import type { Dossier } from './types';

export const NICOTINE_ET_FUMEE: Dossier = {
  id: 'nicotine-et-fumee',
  titre: 'Nicotine et fumée',
  vignette: 'nef-vignette',
  ecrans: [
    {
      id: 'b1',
      titre: 'Deux rôles différents',
      texte: [
        'La nicotine rend dépendant.',
        "Ce qui rend surtout malade, c'est la fumée : goudrons, monoxyde de carbone, particules et des milliers de substances, dont de nombreuses cancérigènes.",
      ],
      illustration: 'nef-b1',
    },
    {
      id: 'b2',
      titre: 'Ce que fait la fumée',
      texte: [
        'Quand le tabac brûle, il produit environ 7 000 substances, dont des dizaines sont cancérigènes.',
        "Le monoxyde de carbone prend la place de l'oxygène dans le sang.",
        "C'est surtout elle qui abîme le cœur, les vaisseaux et les poumons, et qui cause des cancers.",
      ],
      illustration: 'nef-b2',
    },
    {
      id: 'b3',
      titre: "La nicotine n'est pas anodine pour autant",
      texte: [
        "La nicotine n'est pas cancérigène.",
        // à revalider (Thibault) : phrase réécrite en S5 à la demande de la relecture G1 (doc, B3 ;
        // En attente n° 6) — les effets rattachés à « beaucoup moins risqués que de fumer ».
        'Elle a tout de même des effets : elle accélère le cœur et fait monter la tension, mais les substituts restent beaucoup moins risqués que de fumer.',
        'Gardez patchs et gommes hors de portée des enfants et des animaux.',
      ],
      illustration: 'nef-b3',
    },
    {
      id: 'b4',
      titre: 'Pourquoi la cigarette accroche autant',
      texte: [
        'La nicotine agit comme une clé sur des serrures du cerveau.',
        "La cigarette l'y envoie en quelques secondes : c'est l'une des raisons pour lesquelles elle accroche autant.",
        "Avec le temps, le cerveau s'adapte à la nicotine ; sans elle, il lui faut du temps pour se réadapter.",
      ],
      illustration: 'nef-b4',
    },
    {
      id: 'b5',
      titre: 'Les substituts : la nicotine sans la fumée',
      texte: [
        'Les substituts apportent de la nicotine sans la fumée.',
        "Ils la libèrent lentement, ce qui explique qu'ils accrochent beaucoup moins.",
        'Ils sont beaucoup moins risqués que de fumer.',
      ],
      illustration: 'nef-b5',
    },
    {
      id: 'b6',
      titre: 'Le patch, en continu',
      texte: [
        'La cigarette apporte la nicotine par à-coups : un pic, puis une baisse, et le manque revient.',
        "Le patch l'apporte lentement et en continu : le niveau reste stable, sans pics.",
        "Cela diminue le manque et l'envie de fumer.",
      ],
      illustration: 'nef-b6',
    },
    {
      id: 'b7',
      titre: 'Associer deux formes',
      texte: [
        "Associer un patch et une forme à prendre au moment d'une envie (gomme, pastille…) augmente les chances de réussir son arrêt par rapport à un seul produit.",
        'La forme à prendre aide à calmer les envies soudaines.',
        'Le choix et le réglage se font avec un pharmacien, un médecin, une sage-femme ou un infirmier.',
      ],
      illustration: 'nef-b7',
      lien: { cible: 'securite' },
    },
    {
      id: 'b8',
      titre: 'Et si je garde les substituts longtemps ?',
      texte: [
        'Il arrive de continuer les substituts plus longtemps que prévu.',
        "C'est beaucoup moins risqué que de reprendre la cigarette.",
        "Si l'arrêt des substituts est difficile, il peut se faire progressivement, avec l'aide d'un professionnel.",
      ],
      illustration: 'nef-b8',
    },
  ],
  // à revalider (Thibault) : quiz du dossier 2 NON RELU en G1 (L4-apprendre.md, En attente n° 5) —
  // recopié mot pour mot de l'état de S4 (§G, 2.1 à 2.4). Le choix juste est `c1` dans chaque
  // question (le ✔ du doc) ; l'ordre d'affichage des choix varie, pour que la bonne réponse ne soit
  // pas toujours la première à l'écran.
  quiz: [
    {
      id: 'q1',
      enonce: "Dans une cigarette, qu'est-ce qui rend surtout malade ?",
      choix: [
        {
          id: 'c2',
          texte: 'La nicotine.',
          juste: false,
          retour:
            "Pas tout à fait : la nicotine rend dépendant, mais elle n'est pas cancérigène. Ce qui rend surtout malade, c'est la fumée.",
        },
        {
          id: 'c1',
          texte: 'La fumée.',
          juste: true,
          retour: 'Oui : goudrons, monoxyde de carbone, particules et des milliers de substances, dont de nombreuses cancérigènes.',
        },
      ],
    },
    {
      id: 'q2',
      enonce: 'Pourquoi la cigarette accroche-t-elle plus que les substituts ?',
      choix: [
        {
          id: 'c1',
          texte: 'Elle envoie la nicotine au cerveau en quelques secondes.',
          juste: true,
          retour:
            "Oui : c'est l'une des raisons pour lesquelles elle accroche autant. Les substituts la libèrent lentement, ce qui explique qu'ils accrochent beaucoup moins.",
        },
        {
          id: 'c2',
          texte: "Les substituts n'accrochent pas du tout.",
          juste: false,
          retour:
            'Pas tout à fait : ils accrochent beaucoup moins. Il arrive de les garder plus longtemps que prévu, ce qui est beaucoup moins risqué que de reprendre la cigarette.',
        },
      ],
    },
    {
      id: 'q3',
      enonce: 'Les substituts nicotiniques…',
      choix: [
        {
          id: 'c2',
          texte: '… sont aussi dangereux que la cigarette.',
          juste: false,
          retour:
            "Pas tout à fait : même utilisés longtemps, ils n'ont pas montré de danger : ils sont moins nocifs que de continuer à fumer.",
        },
        {
          id: 'c3',
          texte: "… n'ont aucun effet sur le corps.",
          juste: false,
          retour:
            "Pas tout à fait : la nicotine accélère le cœur et fait monter la tension, et elle est dangereuse pour un enfant qui l'avale : on garde patchs et gommes hors de sa portée. Les substituts restent beaucoup moins risqués que de fumer.",
        },
        {
          id: 'c1',
          texte: '… sont beaucoup moins risqués que de fumer.',
          juste: true,
          retour: 'Oui : ils apportent la nicotine sans la fumée.',
        },
      ],
    },
    {
      id: 'q4',
      enonce: "Que permet d'associer un patch et une forme à prendre au moment d'une envie (gomme, pastille…) ?",
      choix: [
        {
          id: 'c2',
          texte: "Cela garantit l'arrêt.",
          juste: false,
          retour: 'Pas tout à fait : cela augmente les chances, sans rien garantir. Un accompagnement compte aussi beaucoup.',
        },
        {
          id: 'c1',
          texte: 'Cela augmente les chances de réussir son arrêt.',
          juste: true,
          retour: 'Oui : par rapport à un seul produit, et la forme à prendre aide à calmer les envies soudaines.',
        },
        {
          id: 'c3',
          texte: 'Cela efface les habitudes liées à la cigarette.',
          juste: false,
          retour:
            'Pas tout à fait : les substituts agissent sur le manque. Les habitudes se travaillent à côté : repérer ses moments à risque et prévoir quoi faire à la place.',
        },
      ],
    },
  ],
};
