/**
 * Les sept fiches du compagnon (app patient, lot L2, `docs/patient/L2-agir.md` §G corrigé par §I).
 *
 * Une fiche est un TEXTE GÉNÉRIQUE, identique pour toutes les personnes qui le reçoivent. Elle est
 * écrite en général (« les envies du matin sont fréquentes »), jamais en constat sur la personne
 * (« vos envies… »), et ne contient ni dose, ni marque, ni seuil de consommation. Toutes les fiches
 * restent consultables par tous : les règles (`regles.ts`) ne font que choisir lesquelles remonter.
 *
 * Les textes sont de nous, pas des formulations d'origine ; chacun est marqué
 * `// à revalider (Thibault)` et se relit à l'écran en fin de vague 3 du plan P4.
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
];

/** Les sept fiches, toujours, quelles que soient les entrées : rien n'est jamais verrouillé. */
export function toutesLesFiches(): Fiche[] {
  return [...FICHES];
}

export function trouverFiche(id: string): Fiche | undefined {
  return FICHES.find((f) => f.id === id);
}
