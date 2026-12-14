/**
 * L'état de l'outil « Jouer » pendant qu'il est ouvert (P13/S6), en fonctions pures
 * `(état, action) → état`. Rien n'en sort : il vit le temps de l'outil, jamais enregistré.
 *
 * Règles (`docs/patient/L3-jouer.md`, « Forme arrêtée ») :
 *  - chaque partie est neuve : ouvrir un jeu ou « Une autre grille » change le numéro de partie,
 *    qui sert de `key` (le jeu repart de zéro) ;
 *  - la fin d'une grille (`surFin`, Relier et Tuiles) montre le motif achevé, seul, avec « Une autre
 *    grille » (planche 6-A) ; rien ne compte, rien ne s'arrête ;
 *  - le repère des trois minutes (planche 7-B) : le temps compte depuis l'ouverture de l'outil, tous
 *    jeux confondus ; à trois minutes, la phrase paraît sous le jeu, **une seule fois**, puis
 *    s'efface d'elle-même après quelques secondes ou au premier toucher. Il informe : il ne ferme
 *    rien, ne change ni la partie ni sa fin. Si l'écran de choix est ouvert à ce moment, la phrase
 *    paraît à l'ouverture du jeu suivant (elle se pose « sous la grille ») ;
 *  - « Retour » pendant un jeu ramène à l'écran de choix ; depuis l'écran de choix, il sort de
 *    l'outil (planche 1) — dans les deux cas sans rien compter.
 */

/** Le temps après lequel la phrase des trois minutes paraît (ms). */
export const TROIS_MINUTES_MS = 3 * 60 * 1000;
/** Le temps pendant lequel la phrase reste, faute de toucher (« quelques secondes », ms). */
export const DUREE_REPERE_MS = 8 * 1000;

/** `attente` : moins de trois minutes ; `du` : à montrer ; `montre` : à l'écran ; `vu` : fini, pour de bon. */
export type Repere = 'attente' | 'du' | 'montre' | 'vu';

export interface EtatJouer {
  /** Numéro de la partie en cours (sert de `key` au jeu). */
  partie: number;
  /** La grille en cours est finie : le motif achevé, et « Une autre grille ». */
  fini: boolean;
  repere: Repere;
}

export type ActionJouer =
  | { type: 'ouvrir' } // un jeu s'ouvre depuis l'écran de choix
  | { type: 'quitter' } // retour à l'écran de choix
  | { type: 'fin' } // le jeu signale une grille finie
  | { type: 'autre-grille' }
  | { type: 'trois-minutes' }
  | { type: 'montrer' } // la phrase est à l'écran
  | { type: 'effacer' }; // quelques secondes passées, ou un toucher

export const ETAT_INITIAL: EtatJouer = { partie: 0, fini: false, repere: 'attente' };

/** Une phrase déjà montrée, qu'on quitte, ne revient pas. */
function repereQuitte(repere: Repere): Repere {
  return repere === 'montre' ? 'vu' : repere;
}

export function reduireJouer(etat: EtatJouer, action: ActionJouer): EtatJouer {
  switch (action.type) {
    case 'ouvrir':
      return { partie: etat.partie + 1, fini: false, repere: repereQuitte(etat.repere) };
    case 'quitter':
      return !etat.fini && etat.repere !== 'montre' ? etat : { ...etat, fini: false, repere: repereQuitte(etat.repere) };
    case 'fin':
      return etat.fini ? etat : { ...etat, fini: true };
    case 'autre-grille':
      return { ...etat, partie: etat.partie + 1, fini: false };
    case 'trois-minutes':
      return etat.repere === 'attente' ? { ...etat, repere: 'du' } : etat;
    case 'montrer':
      return etat.repere === 'du' ? { ...etat, repere: 'montre' } : etat;
    case 'effacer':
      return etat.repere === 'montre' ? { ...etat, repere: 'vu' } : etat;
  }
}

/** La phrase des trois minutes est à l'écran : un jeu est ouvert, et elle est due ou montrée. */
export function repereVisible(etat: EtatJouer, jeuOuvert: boolean): boolean {
  return jeuOuvert && (etat.repere === 'du' || etat.repere === 'montre');
}

/** Où mène « ‹ Retour » de la barre : à l'écran de choix si un jeu est ouvert, sinon hors de l'outil. */
export function destinationRetour(jeu: string | null): 'choix' | 'sortir' {
  return jeu === null ? 'sortir' : 'choix';
}

/**
 * Programme un rappel unique après `delaiMs` ; rend la fonction qui l'annule (à la sortie de
 * l'outil). Ne fait rien d'autre : c'est l'appelant qui décide de ce que le rappel change. Lit
 * l'horloge globale au moment de l'appel : une horloge simulée en test (`vi.useFakeTimers`).
 */
export function programmer(rappel: () => void, delaiMs: number): () => void {
  const id = globalThis.setTimeout(rappel, delaiMs);
  return () => globalThis.clearTimeout(id);
}
