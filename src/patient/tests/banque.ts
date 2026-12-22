/**
 * Banque d'items des trois tests de L1 (CDS-12, test de Horn à 18 items, Q-MAT).
 *
 * Source des textes : `docs/patient/L1-banque-items.md` (CDS-12 : reprise Stop-tabac.ch 2016,
 * « Libellés retenus pour l'app » ; Horn : annexe HAS 2014 ; Q-MAT : document SPLF 2023).
 * Les textes sont recopiés tels quels : aucune reformulation, ponctuation comprise — c'est la
 * formulation d'origine qui porte la validité des questions. Une exception, assumée : `cds-1`
 * (`docs/decisions/2026-12-22-app-patient-corrections-audit.md`, point 17).
 *
 * La valeur stockée pour une réponse est la RÉPONSE BRUTE (nombre saisi, ou indice du choix dans
 * `choix`), jamais le recodage. Les points de recodage (CDS, Horn) vivent dans `points`, alignés
 * sur `choix` ; les points du Q-MAT ne sont volontairement PAS saisis : sans eux, aucun total ne
 * peut être calculé par erreur (décision G1 : score Q-MAT jamais affiché).
 */

export type TestId = 'cds' | 'horn' | 'qmat';

/** `curseur` : 0 à 100 (le seul item continu d'origine, `cds-1`) ; `nombre` : saisie ; `choix` : liste ordonnée. */
export type ModeReponse = 'curseur' | 'nombre' | 'choix';

export type DimensionHorn =
  | 'stimulation'
  | 'plaisir-du-geste'
  | 'relaxation'
  | 'anxiete-soutien'
  | 'besoin-absolu'
  | 'habitude-acquise';

export interface Item {
  /** Identifiant stable : `cds-1`…`cds-12`, `horn-a`…`horn-r`, `qmat-1`…`qmat-4`. */
  id: string;
  test: TestId;
  /** Texte d'origine, mot pour mot (sauf `cds-1`, réécrit le 2026-12-22). */
  texte: string;
  /** Consigne d'origine commune à un groupe d'items (items 5 à 12 du CDS, Horn). */
  consigne?: string;
  mode: ModeReponse;
  /** Libellés d'origine, dans l'ordre d'origine ; la valeur stockée est l'indice dans cette liste. */
  choix?: readonly string[];
  /** Points de recodage alignés sur `choix` (CDS, Horn). Jamais renseigné pour le Q-MAT. */
  points?: readonly number[];
  /** Unité affichée près d'un champ numérique (aide à la saisie, ne fait pas partie du texte d'origine). */
  unite?: string;
  /** Ce que veulent dire les deux extrémités du curseur (`cds-1`), écrit sous lui. */
  bornes?: readonly [string, string];
  /** Phrase de l'app affichée sous la réponse ; ne fait pas partie du texte d'origine. */
  repere?: string;
  /** Dimension de restitution (Horn seulement). */
  dimension?: DimensionHorn;
}

/** Réponses brutes par identifiant d'item. */
export type Valeurs = Partial<Record<string, number>>;

export const NOMS_TESTS: Record<TestId, string> = {
  cds: 'CDS-12',
  horn: 'Test de Horn',
  qmat: 'Q-MAT',
};

/**
 * Noms montrés à l'écran : le Horn s'y présente comme une exploration, sans le mot « test » (décision
 * du 2026-12-22, point 17). `NOMS_TESTS` reste le nom des instruments (titre du document).
 */
export const NOMS_A_L_ECRAN: Record<TestId, string> = {
  ...NOMS_TESTS,
  horn: 'Questionnaire de Horn', // à revalider (Thibault)
};

// ---------------------------------------------------------------------------------------
// CDS-12
// ---------------------------------------------------------------------------------------

const CONSIGNE_CDS = 'Veuillez indiquer si vous êtes d\'accord avec les affirmations suivantes :';

/** Réponses des items 5 à 12, dans l'ordre d'origine : 1 à 5 points. */
const ACCORD = [
  'Pas du tout d\'accord',
  'Plutôt pas d\'accord',
  'Plus ou moins d\'accord',
  'Plutôt d\'accord',
  'Tout à fait d\'accord',
] as const;
const POINTS_ACCORD = [1, 2, 3, 4, 5] as const;

function itemAccord(numero: number, texte: string): Item {
  return {
    id: `cds-${numero}`,
    test: 'cds',
    texte,
    consigne: CONSIGNE_CDS,
    mode: 'choix',
    choix: ACCORD,
    points: POINTS_ACCORD,
  };
}

const CDS: Item[] = [
  {
    id: 'cds-1',
    test: 'cds',
    // Libellé décidé par Thibault le 2026-12-22, hors du libellé validé (l'original : L1-banque-items.md §1).
    texte: 'À quel point vous sentez-vous dépendant(e) de la cigarette ?',
    mode: 'curseur',
    // à revalider (Thibault) : les mots des bornes, d'après l'original
    bornes: ['0 : pas du tout', '100 : extrêmement'],
  },
  {
    id: 'cds-2',
    test: 'cds',
    texte: 'Combien de cigarettes fumez-vous par jour en moyenne ?',
    mode: 'nombre',
    unite: 'cigarettes par jour',
  },
  {
    id: 'cds-3',
    test: 'cds',
    texte: 'D\'habitude, combien de temps (en minutes) après votre réveil fumez-vous votre première cigarette ?',
    mode: 'nombre',
    unite: 'minutes',
    // à revalider (Thibault)
    repere: 'Ce délai est le repère le plus parlant de la dépendance physique.',
  },
  {
    id: 'cds-4',
    test: 'cds',
    texte: 'Pour vous, arrêter définitivement de fumer serait :',
    mode: 'choix',
    choix: ['Impossible', 'Très difficile', 'Plutôt difficile', 'Plutôt facile', 'Très facile'],
    points: [5, 4, 3, 2, 1],
  },
  itemAccord(5, 'Après quelques heures passées sans fumer, je ressens le besoin irrésistible de fumer.'),
  itemAccord(6, 'Je suis stressé(e) à l\'idée de manquer de cigarettes.'),
  itemAccord(7, 'Avant de sortir, je m\'assure toujours que j\'ai des cigarettes sur moi.'),
  itemAccord(8, 'Je suis prisonnier(ère) des cigarettes.'),
  itemAccord(9, 'Je fume trop.'),
  itemAccord(10, 'Il m\'arrive de tout laisser tomber pour aller chercher des cigarettes.'),
  itemAccord(11, 'Je fume tout le temps.'),
  itemAccord(12, 'Je fume malgré les risques que cela entraîne pour ma santé.'),
];

// ---------------------------------------------------------------------------------------
// Test de Horn (18 items, annexe HAS 2014)
// ---------------------------------------------------------------------------------------

// à revalider (Thibault) : consigne dite pour l'écran (D42). L'original, écrit pour le papier
// (« Entourez le chiffre correspondant : 5 = toujours · 4 = souvent · 3 = moyennement · 2 = parfois
// · 1 = jamais », `docs/patient/L1-banque-items.md`), montrait des chiffres que l'écran n'affiche
// pas : les réponses sont des boutons Toujours…Jamais, les points (5 à 1) restent internes,
// inchangés (`POINTS_FREQUENCES`).
const CONSIGNE_HORN = 'Touchez la réponse qui vous correspond le mieux, de « Toujours » à « Jamais ».';

const FREQUENCES = ['Toujours', 'Souvent', 'Moyennement', 'Parfois', 'Jamais'] as const;
const POINTS_FREQUENCES = [5, 4, 3, 2, 1] as const;

function itemHorn(lettre: string, texte: string, dimension: DimensionHorn): Item {
  return {
    id: `horn-${lettre}`,
    test: 'horn',
    texte,
    consigne: CONSIGNE_HORN,
    mode: 'choix',
    choix: FREQUENCES,
    points: POINTS_FREQUENCES,
    dimension,
  };
}

const HORN: Item[] = [
  itemHorn('a', 'Les cigarettes m\'aident à rester éveillé(e), concentré(e), efficace', 'stimulation'),
  itemHorn('b', 'C\'est agréable de tenir une cigarette entre les doigts', 'plaisir-du-geste'),
  itemHorn('c', 'Fumer est pour moi une détente', 'relaxation'),
  itemHorn('d', 'J\'allume une cigarette quand je suis soucieux(se), contrarié(e)', 'anxiete-soutien'),
  itemHorn('e', 'Quand je n\'ai plus de cigarettes, je cours en acheter', 'besoin-absolu'),
  itemHorn('f', 'Je ne remarque même plus quand je fume, c\'est tout à fait automatique', 'habitude-acquise'),
  itemHorn('g', 'Je fume pour me donner du courage, pour me mettre en forme', 'stimulation'),
  itemHorn('h', 'Le simple fait d\'allumer une cigarette procure aussi du plaisir', 'plaisir-du-geste'),
  itemHorn('i', 'Il y a une quantité de plaisirs dans l\'acte de fumer', 'relaxation'),
  itemHorn('j', 'Je fume quand je suis mal à l\'aise ou quand je suis énervé(e)', 'anxiete-soutien'),
  itemHorn('k', 'Je ne suis pas dans le coup quand je ne fume pas', 'besoin-absolu'),
  itemHorn('l', 'J\'allume une cigarette alors qu\'une autre brûle dans le cendrier', 'habitude-acquise'),
  itemHorn('m', 'Je fume pour retrouver mon entrain', 'stimulation'),
  itemHorn('n', 'J\'ai du plaisir à regarder les volutes de la fumée', 'plaisir-du-geste'),
  itemHorn('o', 'Je fume quand je me sens bien détendu(e)', 'relaxation'),
  itemHorn('p', 'Je fume pour oublier quand j\'ai le cafard', 'anxiete-soutien'),
  itemHorn('q', 'Quand je n\'ai pas pu fumer pendant un moment, le désir devient irrésistible', 'besoin-absolu'),
  itemHorn('r', 'Je constate parfois avec étonnement que j\'ai une cigarette dans la bouche', 'habitude-acquise'),
];

export const DIMENSIONS_HORN: readonly DimensionHorn[] = [
  'stimulation',
  'plaisir-du-geste',
  'relaxation',
  'anxiete-soutien',
  'besoin-absolu',
  'habitude-acquise',
];

/** Intitulés d'origine des dimensions (annexe HAS 2014). */
export const NOMS_DIMENSIONS_HORN: Record<DimensionHorn, string> = {
  stimulation: 'Stimulation',
  'plaisir-du-geste': 'Plaisir du geste',
  relaxation: 'Relaxation',
  'anxiete-soutien': 'Anxiété-soutien',
  'besoin-absolu': 'Besoin absolu',
  'habitude-acquise': 'Habitude acquise',
};

// ---------------------------------------------------------------------------------------
// Q-MAT (document SPLF 2023) — aucun point saisi, volontairement
// ---------------------------------------------------------------------------------------

const QMAT: Item[] = [
  {
    id: 'qmat-1',
    test: 'qmat',
    texte: 'Pensez-vous que dans 6 mois ?',
    mode: 'choix',
    choix: [
      'Vous fumerez toujours autant ?',
      'Vous aurez diminué un peu votre consommation de cigarettes ?',
      'Vous aurez beaucoup diminué votre consommation de cigarettes ?',
      'Vous aurez arrêté de fumer ?',
    ],
  },
  {
    id: 'qmat-2',
    test: 'qmat',
    texte: 'Avez-vous, actuellement, envie d\'arrêter de fumer ?',
    mode: 'choix',
    choix: ['Pas du tout', 'Un peu', 'Beaucoup', 'Énormément'],
  },
  {
    id: 'qmat-3',
    test: 'qmat',
    texte: 'Pensez-vous que, dans 4 semaines :',
    mode: 'choix',
    choix: [
      'vous fumerez toujours autant ?',
      'vous aurez diminué un peu votre consommation de cigarettes ?',
      'vous aurez beaucoup diminué votre consommation de cigarettes ?',
      'vous aurez arrêté de fumer ?',
    ],
  },
  {
    id: 'qmat-4',
    test: 'qmat',
    texte: 'Vous arrive-t-il de ne pas être content(e) de fumer ?',
    mode: 'choix',
    choix: ['Jamais', 'Quelquefois', 'Souvent', 'Très souvent'],
  },
];

// ---------------------------------------------------------------------------------------

/** Les 34 items, regroupés par test (CDS, Horn, Q-MAT). */
export const BANQUE: readonly Item[] = [...CDS, ...HORN, ...QMAT];

export function itemsDuTest(test: TestId): Item[] {
  return BANQUE.filter((i) => i.test === test);
}

export function trouverItem(id: string): Item | undefined {
  return BANQUE.find((i) => i.id === id);
}
