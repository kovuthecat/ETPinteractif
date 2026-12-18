/**
 * Sortie d'un outil et fin d'une envie (app patient, P7/S11, `L3-tenir-ajouts.md` §J, §K et
 * compléments du 2026-12-11) : la suite des étapes en fonctions pures `(état, action) → état`,
 * et la liste des gestes que chaque pas enregistre.
 *
 * Règles :
 *  - « outil mené au bout » = la personne a appuyé sur « J'ai terminé » ; le retour ne compte pas ;
 *  - hors envie, « J'ai terminé » compte l'outil hors envie (ses points) et ramène à la liste ;
 *  - en mode envie, « J'ai terminé » comme le retour mènent à la seconde échelle (onze cases, comme au
 *    début) et à la question « vous l'avez laissée passer ? », puis à « Ce que j'ai remarqué ». L'outil terminé dans une
 *    envie compte comme outil, sans ses points (compris dans ceux de l'envie, `gestes.ts`) ;
 *  - « Oui » ajoute une envie traversée ; « Pas cette fois » n'ajoute ni ne retire rien (la proposition
 *    de noter la cigarette est une navigation, pas un geste : P18/S5) ;
 *  - les deux chiffres de l'échelle ne sortent jamais de cet état d'écran (jamais enregistrés).
 *
 * Les compteurs s'écrivent par les fonctions de `progression/gestes.ts` : aucune clé nouvelle.
 */
import {
  ajouterPhrase,
  ecrireProgression,
  jourLocal,
  lireProgression,
  terminerOutil,
  traverserEnvie,
  type EtatProgression,
  type ResultatEcriture,
} from '../progression/gestes';

export type Reponse = 'oui' | 'pas-cette-fois';

/** Ce qui se passe quand la personne quitte un outil. */
export interface SortieOutil {
  outilId: string;
  /** Vrai : « J'ai terminé ». Faux : le retour. */
  termine: boolean;
  /** L'outil était ouvert en mode envie (arrivée par le bouton « Envie » de la barre). */
  envie: boolean;
  /** Curseur d'avant : sa valeur, ou `null` s'il a été passé (ou jamais touché). */
  avant: number | null;
}

/** Un geste à enregistrer dans le registre de `gestes.ts`. */
export type Geste =
  | { type: 'outil'; outilId: string; horsEnvie: boolean }
  | { type: 'envie' }
  | { type: 'phrase'; texte: string };

/**
 * `mesure` : l'échelle d'après (onze cases, facultative) et la question de l'envie traversée, sur le
 * même écran ; `remarque` : la phrase après la réponse, et « Ce que j'ai remarqué » ; `fini` : on sort.
 */
export type Etape = 'mesure' | 'remarque' | 'fini';

export interface EtatFin {
  etape: Etape;
  avant: number | null;
  /** Échelle d'après : `null` tant qu'aucune case n'est touchée (aucun réglage par défaut). */
  apres: number | null;
  reponse: Reponse | null;
}

export type ActionFin =
  /** Une case de l'échelle d'après ; `null` : la case choisie est touchée de nouveau, elle se décoche. */
  | { type: 'regler'; valeur: number | null }
  | { type: 'repondre'; reponse: Reponse }
  | { type: 'garder'; texte: string }
  | { type: 'pas-maintenant' };

/** Un pas du parcours : l'état suivant et les gestes à enregistrer. */
export interface Pas {
  etat: EtatFin;
  gestes: Geste[];
}

function echelle(v: number | null): number | null {
  return v !== null && Number.isInteger(v) && v >= 0 && v <= 10 ? v : null;
}

/** La personne quitte un outil (« J'ai terminé » ou le retour). */
export function sortirOutil(sortie: SortieOutil): Pas {
  const gestes: Geste[] =
    sortie.termine && sortie.outilId !== ''
      ? [{ type: 'outil', outilId: sortie.outilId, horsEnvie: !sortie.envie }]
      : [];
  return {
    etat: {
      etape: sortie.envie ? 'mesure' : 'fini',
      avant: sortie.envie ? echelle(sortie.avant) : null,
      apres: null,
      reponse: null,
    },
    gestes,
  };
}

/**
 * La question « vous l'avez laissée passer ? » est sur l'écran dès l'arrivée, sous l'échelle : celle-ci
 * est facultative (onze cases, sans « Passer »), la réponse n'attend donc pas qu'on y ait touché.
 */
export function questionVisible(etat: EtatFin): boolean {
  return etat.etape === 'mesure';
}

/** « 6 → 3 » si les deux curseurs ont une valeur ; sinon `null` : ni flèche, ni phrase sur l'envie. */
export function fleche(etat: EtatFin): string | null {
  return etat.avant !== null && etat.apres !== null ? `${etat.avant} → ${etat.apres}` : null;
}

/** Un pas du parcours. Une action qui n'a pas de sens à l'étape courante ne change rien. */
export function avancer(etat: EtatFin, action: ActionFin): Pas {
  const rien: Pas = { etat, gestes: [] };
  if (etat.etape === 'mesure') {
    switch (action.type) {
      case 'regler': {
        // `null` : la case se décoche ; une valeur hors échelle est ignorée.
        if (action.valeur === null) return { etat: { ...etat, apres: null }, gestes: [] };
        const valeur = echelle(action.valeur);
        return valeur === null ? rien : { etat: { ...etat, apres: valeur }, gestes: [] };
      }
      case 'repondre':
        return {
          etat: { ...etat, etape: 'remarque', reponse: action.reponse },
          gestes: action.reponse === 'oui' ? [{ type: 'envie' }] : [],
        };
      default:
        return rien;
    }
  }
  if (etat.etape === 'remarque') {
    switch (action.type) {
      case 'garder': {
        const texte = action.texte.trim();
        return { etat: { ...etat, etape: 'fini' }, gestes: texte === '' ? [] : [{ type: 'phrase', texte }] };
      }
      case 'pas-maintenant':
        return { etat: { ...etat, etape: 'fini' }, gestes: [] };
      default:
        return rien;
    }
  }
  return rien;
}

/** Applique des gestes au registre (pur). `jour` : AAAA-MM-JJ local ; `dateIso` : date de la phrase. */
export function appliquerGestes(
  prog: EtatProgression,
  gestes: readonly Geste[],
  jour: string,
  dateIso: string,
): EtatProgression {
  return gestes.reduce((etat, geste) => {
    switch (geste.type) {
      case 'outil':
        return terminerOutil(etat, geste.outilId, geste.horsEnvie);
      case 'envie':
        return traverserEnvie(etat, jour);
      case 'phrase':
        return ajouterPhrase(etat, geste.texte, dateIso);
    }
  }, prog);
}

/**
 * Enregistre des gestes sur l'appareil (relit, applique, écrit). Aucun geste : rien n'est écrit.
 * Stockage indisponible : `{ ok: false }`, l'écran continue (rien ne quitte l'appareil).
 */
export function enregistrerGestes(gestes: readonly Geste[], maintenant: Date = new Date()): ResultatEcriture {
  if (gestes.length === 0) return { ok: true };
  return ecrireProgression(appliquerGestes(lireProgression(), gestes, jourLocal(maintenant), maintenant.toISOString()));
}
