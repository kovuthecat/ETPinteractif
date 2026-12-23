/**
 * Les fiches du compagnon (app patient) : sept du lot L2 (`docs/patient/L2-agir.md` §G corrigé par
 * §I), six ajoutées le 2026-12-22 (`docs/patient/fiches-a-relire-2026-12.md`).
 *
 * Une fiche est un TEXTE GÉNÉRIQUE, identique pour toutes les personnes qui le reçoivent. Elle est
 * écrite en général (« les envies du matin sont fréquentes »), jamais en constat sur la personne
 * (« vos envies… »), et ne contient ni dose, ni marque, ni seuil de consommation. Toutes les fiches
 * restent consultables par tous : les règles (`regles.ts`) ne font que choisir lesquelles remonter.
 *
 * Les textes sont de nous, pas des formulations d'origine ; ceux du lot L2 sont marqués
 * `// à revalider (Thibault)`, les six autres sont validés.
 */

import type { IdIllustrationPatient } from '../illustrations';

/** Les six sections du protocole de modulation, identifiants figés par P4/S1
 *  (`src/content/tabac/modulation.ts`, qui n'existe pas encore quand ce fichier est écrit). */
export const SECTIONS_PROTOCOLE = [
  'associer',
  'observer',
  'ajuster',
  'dans-le-temps',
  'limites',
  'idees-fausses',
] as const;

export type SectionProtocoleId = (typeof SECTIONS_PROTOCOLE)[number];

/** Renvoi d'une fiche : un outil de `src/content/tabac/outils.ts` ou une section du protocole. */
export type Renvoi =
  | { type: 'outil'; id: string }
  | { type: 'section'; id: SectionProtocoleId };

export interface Fiche {
  id: string;
  titre: string;
  /** Corps court : un ou deux paragraphes, en général. */
  corps: string;
  /** Au plus deux. */
  renvois: Renvoi[];
  /** Image de la fiche (`public/patient/illustrations/scenes/<id>.webp`, montée par
   *  `src/patient/illustrations/`), sur son écran et en vignette dans la liste ; décorative, le texte
   *  suffit. Absente : la fiche se rend sans image. */
  illustration?: IdIllustrationPatient;
}

export const FICHES: readonly Fiche[] = [
  {
    id: 'fiche-envies-matin',
    titre: 'Les envies du matin',
    // à revalider (Thibault)
    corps:
      "Les envies de fumer au réveil sont fréquentes. Un patch met du temps à agir : il ne répond pas à une envie qui arrive dès le lever. Des formes à action rapide existent, et c'est une question à poser à votre pharmacien ou à votre médecin. Un patch porté la nuit sert aussi à cela : ne pas se réveiller en manque.",
    renvois: [{ type: 'section', id: 'associer' }],
    illustration: 'envies-matin',
  },
  {
    id: 'fiche-envies-soir',
    titre: 'Les envies de fin de journée',
    // à revalider (Thibault)
    corps:
      "Le patch donne un niveau de nicotine stable tout au long de la journée : il ne suit pas les pics d'envie. Pour ces moments-là, des formes à action rapide existent ; votre pharmacien ou votre médecin peut en parler avec vous. En attendant, une envie monte, culmine puis retombe d'elle-même.",
    renvois: [
      { type: 'section', id: 'associer' },
      { type: 'outil', id: 'outil-vague-4d' },
    ],
    illustration: 'envies-soir',
  },
  {
    id: 'fiche-situations',
    titre: 'Les envies liées à un moment précis',
    // à revalider (Thibault)
    corps:
      "Le café, le repas, la pause : certains moments appellent la cigarette par habitude. Ils se préparent à l'avance. Décider d'avance de ce que l'on fera à ce moment-là, ou changer un détail du rituel, désamorce souvent l'envie.",
    renvois: [
      { type: 'outil', id: 'outil-si-alors' },
      { type: 'outil', id: 'outil-routine' },
    ],
    illustration: 'situations',
  },
  {
    id: 'fiche-sommeil',
    titre: 'Un sommeil perturbé',
    // à revalider (Thibault)
    corps:
      "Un sommeil perturbé peut venir d'un manque de nicotine comme d'un excès, et le café peut aussi y jouer. Un signe seul ne prouve rien : c'est l'ensemble, sur plusieurs jours, qui oriente. En cas de doute, voyez votre pharmacien ou votre médecin.",
    renvois: [
      { type: 'section', id: 'observer' },
      { type: 'section', id: 'ajuster' },
    ],
    illustration: 'sommeil',
  },
  {
    id: 'fiche-apres-cigarette',
    titre: "Un écart après l'arrêt",
    // à revalider (Thibault)
    corps:
      "En général, on ne s'arrête pas après une cigarette : ni la tentative, ni les substituts. On garde ses substituts et on continue. Fumer sous substitut signale le plus souvent un manque, pas une faute. Si les écarts se répètent, faites le point avec un soignant.",
    renvois: [
      { type: 'outil', id: 'outil-faux-pas' },
      { type: 'section', id: 'dans-le-temps' },
    ],
    illustration: 'apres-cigarette',
  },
  {
    id: 'fiche-faire-le-point',
    titre: 'Quand faire le point avec un soignant',
    // à revalider (Thibault)
    corps:
      "Un pharmacien ou un médecin peut faire le point quand l'envie de fumer ne cède pas, quand des signes gênants durent, ou dès qu'un doute apparaît sur la façon d'utiliser ses substituts. Ce n'est pas un échec : un traitement s'ajuste souvent en cours de route.",
    renvois: [{ type: 'section', id: 'limites' }],
    illustration: 'faire-le-point',
  },
  {
    id: 'fiche-confiance',
    titre: 'Quand la confiance manque',
    // à revalider (Thibault)
    corps:
      "Douter fait partie du chemin, et beaucoup de personnes y passent. Une confiance fragile se soutient avec un plan précis : décider à l'avance quoi faire dans chaque moment difficile, sous la forme « si… alors… ».",
    renvois: [{ type: 'outil', id: 'outil-si-alors' }],
    illustration: 'confiance',
  },
  // Les six fiches du 2026-12-22 : textes validés par Thibault (G1), repris mot pour mot de
  // `docs/patient/fiches-a-relire-2026-12.md`, « Texte validé, à coder » (la 3ᵉ phrase de « Obtenir des
  // substituts » vient de la décision du 2026-12-23, point 15). Images validées le 2026-12-23. Les numéros
  // d'appel portent des espaces insécables (`\u00a0`) : ils ne se coupent pas en fin de ligne.
  {
    id: 'fiche-obtenir-substituts',
    titre: 'Obtenir des substituts',
    corps:
      "Un médecin, une sage-femme, un infirmier, un chirurgien-dentiste ou un masseur-kinésithérapeute peut prescrire des substituts nicotiniques. Avec cette ordonnance, l'Assurance maladie rembourse une partie du prix de la plupart d'entre eux. Avec la complémentaire santé solidaire et une ordonnance, les substituts remboursables sont pris en charge sans rien avancer. Certains produits, dont certains sprays, ne sont pas remboursés, et leur prix varie d'une pharmacie à l'autre. Les substituts s'achètent aussi en pharmacie sans ordonnance, mais sans remboursement. Pour une question, Tabac Info Service répond au 39\u00a089.",
    renvois: [
      { type: 'outil', id: 'outil-substituts' },
      { type: 'section', id: 'limites' },
    ],
    illustration: 'obtenir-substituts',
  },
  {
    id: 'fiche-duree-substituts',
    titre: 'Combien de temps garder les substituts',
    corps:
      "Les substituts se gardent en général plusieurs mois, au moins trois. Les arrêter trop tôt expose à reprendre la cigarette. Il n'y a pas de durée limite : on les arrête quand on se sent prêt·e. Pour le spray, voyez avec votre soignant. Utiliser un substitut longtemps est bien moins dangereux que fumer. Pour les arrêter, il est conseillé de baisser peu à peu.",
    renvois: [{ type: 'section', id: 'dans-le-temps' }],
    illustration: 'duree-substituts',
  },
  {
    id: 'fiche-gestes-formes-orales',
    titre: 'Gommes, pastilles, spray : les bons gestes',
    corps:
      "Gomme : mâchez-la lentement, gardez-la contre la joue, puis recommencez. Pastille : laissez-la fondre lentement, sans la croquer. Spray : visez l'intérieur de la joue, pas le fond de la gorge, sans inspirer. On ne mange pas et on ne boit pas pendant la prise. Un hoquet, une bouche irritée ou des brûlures d'estomac sont fréquents, souvent passagers et liés au geste.",
    renvois: [
      { type: 'outil', id: 'outil-substituts' },
      { type: 'section', id: 'associer' },
    ],
    illustration: 'gestes-formes-orales',
  },
  {
    id: 'fiche-grossesse',
    titre: 'Enceinte ou allaitante : se faire aider',
    corps:
      "Arrêter de fumer réduit les risques pour la grossesse, et c'est utile à tout moment. Les substituts nicotiniques sont possibles pendant la grossesse : c'est moins nocif que de continuer à fumer. Le choix et le réglage se font avec une sage-femme ou un médecin. La vapoteuse est déconseillée pendant la grossesse, mais elle reste moins nocive que la cigarette. Pendant l'allaitement, les substituts sont possibles aussi : demandez conseil avant. Si c'est difficile, dites-le : les soignants sont là pour aider, pas pour juger.",
    renvois: [{ type: 'section', id: 'limites' }],
    illustration: 'grossesse',
  },
  {
    id: 'fiche-alcool',
    titre: 'Alcool et envie de fumer',
    corps:
      "L'alcool donne souvent envie de fumer et fait baisser la garde. Les premières semaines, mieux vaut le limiter, ou s'en passer si c'est possible. En soirée, un verre sans alcool à la main et une phrase de refus déjà prête aident à tenir. Si vous buvez tous les jours, parlez-en à un médecin avant d'arrêter l'alcool d'un coup. Pour en parler, Alcool Info Service répond au 0\u00a0980\u00a0980\u00a0930.",
    renvois: [
      { type: 'outil', id: 'outil-refus' },
      { type: 'outil', id: 'outil-si-alors' },
    ],
    illustration: 'alcool',
  },
  {
    id: 'fiche-cannabis',
    titre: 'Cannabis et envie de fumer',
    corps:
      "Un joint contient souvent du tabac : il entretient la dépendance à la nicotine. Il peut relancer l'envie de cigarette et rendre l'arrêt plus difficile. Quand on arrête le tabac, mieux vaut arrêter aussi le cannabis. Si vous fumez les deux, dites-le au soignant qui vous suit : le tabac du joint compte aussi. Pour en parler, Drogues Info Service répond au 0\u00a0800\u00a023\u00a013\u00a013.",
    renvois: [
      { type: 'outil', id: 'outil-refus' },
      { type: 'outil', id: 'outil-si-alors' },
    ],
    illustration: 'cannabis',
  },
];

/** Toutes les fiches, toujours, quelles que soient les entrées : rien n'est jamais verrouillé. */
export function toutesLesFiches(): Fiche[] {
  return [...FICHES];
}

export function trouverFiche(id: string): Fiche | undefined {
  return FICHES.find((f) => f.id === id);
}
