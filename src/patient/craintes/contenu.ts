/**
 * Contenu de « Je dépasse mes craintes » (app patient) : les huit craintes, ce qu'on en sait, ce qui
 * aide, quand en parler, et l'amorce de la ligne « ce que je ferai ».
 *
 * Du contenu, rien que des données. Les phrases sont celles de `docs/patient/craintes.md` (relu en
 * G1 le 2026-12-15), recopiées mot pour mot ; chaque phrase y donne son appui. Rien de ce que ce
 * document écarte (« formulations écartées », « signalé, non tranché ») n'entre ici.
 *
 * Règles tenues (décision du 2026-12-15) : pas de balance décisionnelle (R9 : rien sur ce que le
 * tabac apporte, aucun avantage ni inconvénient mis en regard), aucune promesse, aucun chiffre neuf,
 * aucune étiquette sur la personne. Le contrôle automatique des textes les garde (`rendu.test.tsx`).
 */

/** Un renvoi vers un outil ou un dossier de l'app, par identifiant. Le bouton porte le titre existant. */
export type Renvoi = { type: 'outil'; id: string } | { type: 'dossier'; id: string };

export interface QuandEnParler {
  /** Un paragraphe par phrase. */
  paragraphes: string[];
  /**
   * Ajoute en gras la ligne d'urgence de `lignesAide()` (3114, 15, 112), composée par l'app avec ses
   * numéros vérifiés : ce texte n'est donc pas recopié ici.
   */
  alerteCrise?: boolean;
}

export interface Crainte {
  /** Identifiant stable, gardé dans `etp.patient.craintes`. */
  id: string;
  /** Libellé de la case à cocher. */
  libelle: string;
  /** « Ce qu'on sait » : une phrase par paragraphe. */
  sait: string[];
  /** « Ce qui aide » : une phrase, puis le renvoi. */
  aide: string;
  renvoi: Renvoi;
  quandEnParler?: QuandEnParler;
  /** Amorce (placeholder) de la ligne facultative « ce que je ferai ». */
  invite: string;
}

export const CRAINTES: readonly Crainte[] = [
  {
    id: 'stress',
    libelle: "J'ai peur de ne pas savoir gérer mon stress sans fumer",
    sait: [
      'La cigarette calme surtout la tension créée par le manque de nicotine entre deux cigarettes.',
      'En moyenne, les personnes qui ont arrêté se sentent moins stressées et moins anxieuses que celles qui continuent.',
    ],
    aide: "Quelques minutes de marche rapide aident à traverser un moment tendu, et préparer à l'avance ce qu'on fera dans ces moments aide aussi.",
    renvoi: { type: 'outil', id: 'outil-bouger' },
    quandEnParler: {
      paragraphes: [
        "Si vous avez déjà eu une dépression ou un trouble anxieux, parlez-en à votre médecin avant ou au début de l'arrêt, et aussi si l'humeur se dégrade nettement ou dure.",
        "Si vous avez une maladie ou un traitement en cours, prévenez votre médecin de votre projet d'arrêt : certains suivis et certains traitements changent à l'arrêt du tabac.",
      ],
      alerteCrise: true,
    },
    invite: 'Si un moment tendu arrive, alors je…',
  },
  {
    id: 'manque',
    libelle: "J'ai peur du manque",
    sait: [
      'Pour la plupart des gens, le manque est le plus fort dans les premiers jours, puis diminue nettement au fil des semaines.',
      'Irritabilité, nervosité, tristesse, mal à se concentrer, sommeil perturbé, faim : ce sont souvent des signes de manque.',
      'Des envies peuvent revenir plus tard, surtout dans certaines situations.',
    ],
    aide: 'Il existe des aides contre le manque : un pharmacien ou un médecin peut conseiller.',
    renvoi: { type: 'outil', id: 'outil-substituts' },
    invite: 'Si le manque se fait sentir, alors je…',
  },
  {
    id: 'a-cran',
    libelle: "J'ai peur d'être à cran avec mes proches",
    sait: [
      "Être plus irritable est un signe de manque fréquent au début de l'arrêt.",
      "Comme les autres signes de manque, l'irritabilité est la plus forte les premiers jours, puis diminue au fil des semaines.",
    ],
    aide: 'Prévenir ses proches que les premiers jours peuvent être tendus, et se faire conseiller contre le manque par un pharmacien ou un médecin.',
    renvoi: { type: 'outil', id: 'outil-substituts' },
    invite: "Si je sens que je m'emporte, alors je…",
  },
  {
    id: 'moments-a-moi',
    libelle: "J'ai peur de perdre mes moments à moi",
    sait: [
      "Avoir moins de goût pour les choses les premiers jours fait partie du manque, et les substituts nicotiniques l'atténuent.",
      "En moyenne, l'humeur positive s'améliore chez les personnes qui arrêtent.",
    ],
    aide: "Le moment peut rester : c'est ce qu'on y met qui change.",
    renvoi: { type: 'outil', id: 'outil-routine' },
    quandEnParler: {
      paragraphes: ['Si plus rien ne vous fait plaisir pendant plusieurs semaines, parlez-en à un médecin.'],
    },
    invite: 'Pour mon café ou ma pause, je…',
  },
  {
    id: 'poids',
    libelle: "J'ai peur de prendre du poids",
    sait: [
      "La plupart des personnes prennent un peu de poids après l'arrêt, mais pas toutes : environ une sur six en perd.",
      'Même avec quelques kilos de plus, arrêter protège nettement le cœur et allonge la vie.',
    ],
    aide: "Pendant l'arrêt, mieux vaut des repas réguliers et équilibrés qu'un régime strict.",
    renvoi: { type: 'dossier', id: 'prise-de-poids' },
    invite: "Si j'ai envie de grignoter, alors je…",
  },
  {
    id: 'ne-pas-y-arriver',
    libelle: "J'ai peur de ne pas y arriver",
    sait: [
      'La plupart des ex-fumeurs ont essayé plusieurs fois.',
      'Une tentative passée renseigne sur ce qui a manqué : une aide plus forte, un moment mal préparé.',
      "Si c'est difficile, ce n'est pas un manque de volonté : la nicotine crée une vraie dépendance.",
    ],
    aide: "Préparer à l'avance ce qu'on fera dans un moment précis aide ; avec un traitement et un accompagnement, les chances augmentent nettement.",
    renvoi: { type: 'outil', id: 'outil-si-alors' },
    quandEnParler: {
      paragraphes: [
        'Si vous avez repris rapidement plusieurs fois malgré une aide, un tabacologue ou Tabac Info Service peut revoir le traitement avec vous.',
      ],
    },
    invite: "Ce qui m'a manqué la dernière fois, et ce que je prévois cette fois : si…, alors je…",
  },
  {
    id: 'entourage',
    libelle: "J'ai peur de ne pas tenir quand on fume autour de moi",
    sait: [
      "Être entouré de personnes qui fument rend l'arrêt plus difficile : ce n'est pas une question de volonté.",
      'Des proches qui encouragent et aident concrètement vont de pair avec la réussite ; les reproches et la surveillance, non.',
    ],
    aide: "Faire des demandes précises : qu'on ne fume pas devant soi, ni à la maison ni en voiture, et qu'on ne propose pas de cigarette.",
    renvoi: { type: 'outil', id: 'outil-refus' },
    invite: "Si quelqu'un fume à côté de moi, alors je…",
  },
  {
    id: 'me-reconnaitre',
    libelle: "J'ai peur de ne plus me reconnaître sans cigarette",
    sait: [
      "Se voir comme quelqu'un qui ne fume pas vient surtout en ne fumant pas.",
      'Chaque journée sans fumer rend ce choix un peu plus familier.',
    ],
    aide: "Choisir ses mots aide : « j'ai choisi de ne pas fumer » est plus ferme que « j'essaie d'arrêter ».",
    renvoi: { type: 'outil', id: 'outil-refus' },
    invite: 'Pour le dire à moi-même ou aux autres, je dirai…',
  },
];

/**
 * Réponse à une crainte écrite par la personne : pas de réponse sourcée propre (l'app ne la connaît
 * pas, rien n'est inventé), le même texte pour toute crainte libre. Sans ligne fixe du 39 89 : la
 * réponse le donne déjà.
 */
export const REPONSE_CRAINTE_LIBRE = {
  sait: ["Pour cette crainte-là, l'app n'a pas de réponse toute faite."],
  aide: 'Vous pouvez en parler à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appeler Tabac Info Service au 39 89, sans surtaxe.',
  invite: 'Si cette crainte se présente, alors je…',
} as const;

/** Ligne fixe en bas de chaque crainte de la liste (arbitrage 4-a : le 39 89 partout, le 3114 sur le stress seul). */
export const LIGNE_FIXE_AIDE = 'Tabac Info Service répond au 39 89, sans surtaxe.';

export function trouverCrainte(id: string): Crainte | undefined {
  return CRAINTES.find((c) => c.id === id);
}
