/**
 * Données des minuteurs guidés (S5, OI8 — plans/outils-interactifs-2026-07/S5.md).
 * Un seul composant (`MinuteurGuide.tsx`) sert deux outils de la boîte à outils —
 * `bouger` (« Bouger 10 minutes ») et `surfer` (« Surfer sur l'envie ») : les étapes/durées
 * propres à chacun vivent ici, PAS dans `content/tabac/outils.ts`. Textes dérivés de
 * `proposition`/`principe` (outils.ts, `outil-bouger` l.88-99, `outil-surfer` l.116-127) sans
 * en changer le sens.
 */

export type MinuteurOutilId = 'bouger' | 'surfer';

/** Invite affichée à partir de la seconde `aSec` écoulée depuis le départ du minuteur. */
export interface EtapeMinuteur {
  aSec: number;
  texte: string;
  /**
   * Forme de l'app seulement (P18/S6) : l'invite rappelle le mot choisi avant de commencer ; sans mot
   * (on a passé la question), c'est `texteSansMot` qui s'affiche à la place de `texte`.
   */
  avecMot?: boolean;
  texteSansMot?: string;
}

/** Exercice guidé assis de « Bouger » (P18/S6, planche 9) : `tours` fois, serrer puis relâcher. */
export interface ExerciceGuide {
  tours: number;
  serrerSec: number;
  relacherSec: number;
}

export interface MinuteurDef {
  /** Durée totale du minuteur, en secondes. */
  dureeSec: number;
  /** Invites qui défilent au fil du temps (ex. `surfer`) — triées par `aSec` croissant. */
  etapes?: EtapeMinuteur[];
  /** Rappel fixe affiché pendant tout le minuteur (ex. `bouger` : exercices + repli). */
  rappel?: string;
  /** Message de clôture sobre affiché en fin de minuteur. */
  clotureTexte?: string;
  /**
   * Variantes de la forme de l'app (P18/S6) : la consultation garde `etapes` et `rappel`, inchangés.
   * `etapesApp` remplace `etapes` (Surfer ne repose plus la question déjà posée avant de commencer) ;
   * `rappelApp` remplace `rappel` (Bouger : le repli « sans bouger » est un exercice, plus une phrase) ;
   * `clotureTexteApp` remplace `clotureTexte` (P23/S5 : l'app ne promet plus de durée à l'effet de Bouger).
   */
  etapesApp?: EtapeMinuteur[];
  rappelApp?: string;
  clotureTexteApp?: string;
  /** Exercice guidé assis, proposé dans l'app seulement. */
  guide?: ExerciceGuide;
}

/** Mots de l'exercice guidé assis de « Bouger » (à revalider (Thibault) : textes de la planche 9). */
export const BOUTON_GUIDE = 'Je ne peux pas bouger';
export const PRESENTATION_GUIDE = 'Un exercice assis : serrez les poings et les bras, puis relâchez, cinq fois.';
export const GESTE_SERRER = 'Serrez';
export const GESTE_RELACHER = 'Relâchez';
export const tourSur = (tour: number, tours: number): string => `Tour ${tour} sur ${tours}`;

/** Durée totale de l'exercice guidé : tous ses tours, serrer et relâcher. */
export function dureeGuide(guide: ExerciceGuide): number {
  return guide.tours * (guide.serrerSec + guide.relacherSec);
}

/**
 * Où en est l'exercice guidé après `ecouleSec` secondes ? Pure : le tour (de 1 à `tours`), le geste en
 * cours et les secondes qu'il reste à ce geste. Hors bornes, on reste dans le premier ou le dernier geste.
 */
export function etapeGuidee(
  guide: ExerciceGuide,
  ecouleSec: number,
): { tour: number; geste: 'serrer' | 'relacher'; resteSec: number } {
  const tour = guide.serrerSec + guide.relacherSec;
  const t = Math.min(Math.max(ecouleSec, 0), guide.tours * tour - 1);
  const dansTour = t % tour;
  const serre = dansTour < guide.serrerSec;
  return {
    tour: Math.floor(t / tour) + 1,
    geste: serre ? 'serrer' : 'relacher',
    resteSec: serre ? guide.serrerSec - dansTour : tour - dansTour,
  };
}

/** Dernière invite dont `aSec` est atteint par le temps écoulé (`etapes` triées croissant). */
export function etapeCourante(etapes: EtapeMinuteur[] | undefined, ecouleSec: number): EtapeMinuteur | undefined {
  if (!etapes || etapes.length === 0) return undefined;
  let courante = etapes[0];
  for (const etape of etapes) {
    if (etape.aSec <= ecouleSec) courante = etape;
    else break;
  }
  return courante;
}

/**
 * Le texte d'une invite. Dans l'app, l'invite qui demande de garder le mot en tête (`avecMot`) dit autre
 * chose quand il n'y a pas de mot (`texteSansMot`) ; ailleurs, `texte` toujours.
 */
export function texteEtape(etape: EtapeMinuteur, formeApp: boolean, mot: string | null): string {
  return formeApp && etape.avecMot && mot === null ? (etape.texteSansMot ?? etape.texte) : etape.texte;
}

export const MINUTEURS: Record<MinuteurOutilId, MinuteurDef> = {
  bouger: {
    dureeSec: 600,
    rappel:
      "Marchez d'un bon pas pendant ces 10 minutes, ou montez et descendez un escalier 3 à 4 fois. Si vous ne pouvez pas bouger : serrez fort les poings et les bras 10 secondes, relâchez — recommencez 5 fois.",
    rappelApp: "Marchez d'un bon pas pendant ces 10 minutes, ou montez et descendez un escalier 3 à 4 fois.",
    guide: { tours: 5, serrerSec: 10, relacherSec: 10 },
    clotureTexte: "Bien joué. L'effet anti-envie persiste encore 20 à 30 minutes.",
    clotureTexteApp: 'Bien joué.',
  },
  surfer: {
    dureeSec: 180,
    etapes: [
      { aSec: 0, texte: "« Je ressens une envie. Elle est là. Je n'ai pas besoin de lui obéir. »" },
      { aSec: 30, texte: "Qu'est-ce qui vient avec elle ? Tension, ennui, colère, fatigue… Nommez-le, simplement." },
      { aSec: 70, texte: 'Où la sentez-vous dans le corps ? Gorge serrée, mains agitées, poitrine…' },
      {
        aSec: 110,
        texte: "Si une pensée insiste, dites-vous : « j'ai la pensée que… ». Inutile de discuter avec elle.",
      },
      {
        aSec: 150,
        texte: "Laissez l'envie être là. Elle monte, puis finit par redescendre, même si elle peut revenir.",
      },
    ],
    // Forme de l'app (P18/S6, planche 9) : la question « qu'est-ce qui vient avec elle ? » est déjà posée
    // avant de commencer (`NommerDabord`) ; à 30 s, l'invite garde le mot en tête. Le reste est celui d'avant.
    etapesApp: [
      { aSec: 0, texte: "« Je ressens une envie. Elle est là. Je n'ai pas besoin de lui obéir. »" },
      {
        aSec: 30,
        texte: "Gardez ce mot en tête : c'est ce qui accompagne l'envie.",
        avecMot: true,
        texteSansMot: "Gardez en tête ce qui accompagne l'envie.",
      },
      { aSec: 70, texte: 'Où la sentez-vous dans le corps ? Gorge serrée, mains agitées, poitrine…' },
      {
        aSec: 110,
        texte: "Si une pensée insiste, dites-vous : « j'ai la pensée que… ». Inutile de discuter avec elle.",
      },
      {
        aSec: 150,
        texte: "Laissez l'envie être là. Elle monte, puis finit par redescendre, même si elle peut revenir.",
      },
    ],
    clotureTexte: "Chaque fois, vous vous entraînez à laisser passer une envie sans y obéir.",
  },
};
